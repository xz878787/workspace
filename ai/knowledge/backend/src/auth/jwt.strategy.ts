import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, ExtractJwt } from "passport-jwt";
import { ConfigService } from "@nestjs/config";
import { AuthService } from "./auth.service";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    private readonly authService: AuthService
  ) {
    console.log('strategy super');
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      // 加盐
      secretOrKey: config.get<string>('JWT_SECRET')
    })
  }
  // 校验 jwt成功后 
  async validate(payload) {
    console.log(payload, '--------|||||-----------');
    if (payload.type !== 'access') {
      throw new UnauthorizedException('无效的access token');
    }
    return this.authService.buildAuthUser(payload.sub)
  }
}