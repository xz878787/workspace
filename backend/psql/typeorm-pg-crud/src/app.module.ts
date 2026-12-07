import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConversationsModule } from './conversations/conversations.module';
@Module({// 全局配置，项目任何地方都可以使用
  imports: [TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'user',
    password: '123456',
    database: 'hello_pg',
    synchronize: true,
     // 会自动根据实体类同步数据库表结构，实体改了就自动改数据库表
    logging: true,
    // 开启 TypeORM 日志，会把执行的每一条 SQL 语句打印到控制台，方便调试查看实际跑的 SQL
  entities: [] 
  // entities 用来放**实体类**
  }), ConversationsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
