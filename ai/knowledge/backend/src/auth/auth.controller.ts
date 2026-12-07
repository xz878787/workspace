import {
  Controller,
  Post,
  Get,
  Body,
  Req
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { 
  LoginDto,
  RefreshTokenDto 
} from './dto/auth.dto';
// 自定义装饰器
import { Public } from './decorators/public.decorator';
import { CurrentUser } from './decorators/current-user.decorator';
import type { AuthUser } from './auth-user.interface';
import { RoleCode } from '../common/constants/roles';
import { Roles } from './decorators/roles.decorator';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  // 装饰器设计模式 
  @Public()
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
  // 刷新令牌
  @Post('refresh')
  refresh(@Body() dto: RefreshTokenDto) {
    return this.authService.refresh(dto.refreshToken);
  }


  // 请求进来， 触发全局APP_GUARD JWT 守卫
  @Get('/me')
  // 守卫校验通过后 user 已挂在 req.user 上
  me(@CurrentUser() user: AuthUser) {
    // console.log(req.user, 'me---user');
    return this.authService.getMe(user.userId);
  }

  @Get('reviewer-ids')
  @Roles(RoleCode.ADMIN, RoleCode.REVIEWER)
  getReviewerIds() {
    return this.authService.getReviewerIds();
  }

}
