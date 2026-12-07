import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { RoleEntity } from './entities/role.entity';
import { UserRoleEntity } from './entities/user-role.entity';
import { PermissionEntity } from './entities/permission.entity';
import { RolePermissionEntity } from './entities/role-permission.entity';
import { UserPermissionEntity } from './entities/user-permission.entity';
import { PermissionService } from './permission.service';
import { TeamModule } from '../team/team.module';
@Module({
  imports: [
    TeamModule,
    // 把 UserEntity 实体注册进去，让 Nest 自动生成对应的 Repository，方便注入使用
    TypeOrmModule.forFeature([
      UserEntity,
      RoleEntity,
      UserRoleEntity,
      PermissionEntity,
      RolePermissionEntity,
      UserPermissionEntity,
    ]),
  ],
  controllers: [UserController],
  // 当前模块中使用的服务
  providers: [
    UserService,
    PermissionService
  ],
  // 导出UserService， 用于在其他模块中注入
  exports: [UserService]
})
export class UserModule {}
