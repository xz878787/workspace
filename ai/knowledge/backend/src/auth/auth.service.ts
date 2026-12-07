import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/auth.dto';
import { UserService } from '../user/user.service';
import { AuthUser } from './auth-user.interface';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';



// 登录结果
export interface LoginResult {
  accessToken: string; // 访问令牌
  refreshToken: string; // 刷新令牌
  tokenType: 'Bearer';
  expiresIn: number;
  userInfo: AuthUser;
}

// JWT 令牌里载荷的结构、约束类型
interface TokenPayload {
  // 不变的用户ID
  sub: string;
  username: string;
  type: 'access' | 'refresh';
}

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {

  }
  async login(dto: LoginDto) :Promise<LoginResult> {

    const user = await this.userService.validateCredentials(
      dto.username,
      dto.password
    );

    console.log(user);
    await this.userService.touchLastLogin(user.userId);

    return {
      accessToken: this.signAccessToken(user), // 签发访问令牌 身份 时间短 
      refreshToken: this.signRefreshToken(user), // 签发刷新令牌 续期 时间长
      tokenType: 'Bearer',
      userInfo: user,
      expiresIn: this.accessExpiresSeconds()
    }
  }
  private signAccessToken(user: AuthUser): string {
    const payload: TokenPayload = {
      sub: user.userId,
      username: user.username,
      type: 'access',
    };
    return this.jwtService.sign(payload, {
      expiresIn: this.accessExpires()  as `${number}${'s'|'m'|'h'|'d'}`
    })
  }

  private signRefreshToken(user: AuthUser) :string {
    const payload: TokenPayload = {
      sub: user.userId,
      username: user.username,
      type: 'refresh'
    }
    return this.jwtService.sign(payload, {
      expiresIn: this.refreshExpires() as `${number}${'s'|'m'|'h'|'d'}`
    })
  }

  private accessExpires() :string {
    return this.config.get<string>('JWT_ACCESS_EXPIRES','2h')
  }

  private refreshExpires() :string {
    return this.config.get<string>('JWT_REFRESH_EXPIRES','7d')
  }

  private accessExpiresSeconds(): number {
    const raw = this.accessExpires();
    const match = /^(\d+)([smhd])$/.exec(raw);
    if (!match) return 7200;
    const n = Number(match[1]);
    const unit = match[2];
    if (unit === 's') return n;
    if (unit === 'm') return n * 60;
    if (unit === 'h') return n * 3600;
    return n * 86400;
  }

  async refresh(refreshToken: string) :Promise<LoginResult> {
    let payload: TokenPayload;

    try {
      // 验证
      payload = this.jwtService.verify<TokenPayload>(refreshToken);
      console.log(payload, '????');
    } catch(err) {
      throw new UnauthorizedException('refresh token 无效或已过期')
    }

    const user = await this.userService.buildAuthUser(payload.sub);
    return this.buildLoginResult(user);
  }

  private buildLoginResult(user: AuthUser): LoginResult {
    return {
      accessToken: this.signAccessToken(user),
      refreshToken: this.signRefreshToken(user),
      tokenType: 'Bearer',
      expiresIn: this.accessExpiresSeconds(),
      userInfo: user,
    }
  }

  async buildAuthUser(userId: string) :Promise<AuthUser> {
    return this.userService.buildAuthUser(userId);
  }

  async getMe(userId: string):Promise<AuthUser> {
    return this.userService.buildAuthUser(userId)
  }
  async getReviewerIds() :Promise<string[]> {
    return ["111"]
    // return this.userService.listReviewerIds();
  }
}
