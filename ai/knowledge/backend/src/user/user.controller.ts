import { Controller, Delete, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { RequirePermission } from '../auth/decorators/require-permission.decorator';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Delete(':id')
  @RequirePermission('system:user')
  async deleteUser(@Param('id') id: string) {
    await this.userService.deleteUser(id);
    return {
      message: '删除成功'
    }
  }

}
