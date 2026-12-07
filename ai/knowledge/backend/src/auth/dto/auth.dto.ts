import { IsString } from 'class-validator';

/** 登录 */
export class LoginDto {
  @IsString()
  username: string;

  @IsString()
  password: string;
}

/** 刷新令牌 */
export class RefreshTokenDto {
  @IsString()
  refreshToken: string;
}