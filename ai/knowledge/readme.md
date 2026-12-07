# 企业知识库全栈项目

## 目的
- 完整的将全栈Agent 项目 流程和工程理一遍

## 需求
一家本土千人规模的大型装修集团公司， 其中300人是销售。
企业资料分散在不同的系统中（erp系统、网站、各部门电脑、纸质文档）， 公司内部没有统一的知识库。沟通、培训成本高。一个销售新人需要培训2周，才能了解公司业务，服务顾客.....
1. AI 提效 
员工在权限范围内，检索资料， 完成工作
2. 数据资产
打造企业知识库，打造企业Ai大脑。

## 原型设计 

后台管理系统
AI Agent 全栈项目 
前端 react + ts
后端 nest 
- 图 1  login 
  企业智能知识库登录页 
  - 路由守卫 
  <guard>
    <guanli />
  </guard>
  - 页面布局
  layout 组件
  - ui 组件库 
  antd 企业级 后台管理系统打造
  - nestjs login api token 

### 项目初始化
- react + ts 前端 
组件思维  70% 来自组件库  30% 自定义组件 
shadcu/ui  用户端 
后台管理系统  antd  
Ant Design 是一套开箱即用、规范统一的企业级组件库 ，
它大幅降低后台管理系统的开发成本、统一UI交互，让开发者聚焦业务而非基础界面 
pnpm i antd
- 全局样式配置 国际化
- 路由配置
  - 路由懒加载
  用户系统， 要做， 每天很多新用户， 用户体验非常重要
  后台管理系统， 自己人用， 自己人每天用， 前端缓存解决了， 没有那么必要
- 路由守卫
  - Guard 组件 
  - hooks useAuth
  - 配置路由
- 自定义组件 BrandLogo 
  SVG 图标 数学图形绘制， 不会失真

#### nestjs 后端 
- docker-compose.yml
Docker Compose 通过 yaml 文件定义多容器服务，一键编排、启停整套应用。
  1. psql + vector
  关系型数据存储（用户、文档元数据、权限等）和向量储存(embedding)
  psql 容器启动 + 初始化
  psql 官方镜像约定 容器首次启动时（数据目录为空）， 会自动执行挂载到
  /docker-entrypoint-initdb.d 目录下的所有 .sql/.sh 文件
  映射到项目目录 init-scripts/postgresql/init.sql 文件
  init.sql 做了三件事
  - 建表
  - 预制种子数据 seeds 
  2. mongodb
  psql 关系型数据 
  mongodb 非关系型数据 NOSQL 
  擅长存储非结构化数据， 如 文本、图片、视频等
  psql 关联高频查询， 如果原文档（kb/mb 比较大）也放，性能不好
  文档的元数据放psql, 文档内容放mongodb 等到详情页， 可以根据id 关联查询
  init.js  建了文件表

## 表关系
### RBAC 权限管理（Role-Based Access Control，基于角色的访问控制）
- kh-user 用户表 
- kh-role 角色表
- kh-role_user 角色用户关联表
  多对多 
  一个用户可以有多个角色， 一个角色也可以有多个用户。
- kh_permission 权限表 和用户表解耦 
  parent_id 树状结构 用于多级权限展示， sort 排序
  permission_type 不同类型的权限 
  1 菜单权限 
    menu_url  null
  2 接口权限
    api_url   null
  3. 操作权限 


- kh_role_permission 角色权限关联表
- kh_user_permission 用户权限关联表 单独给某用户开设权限 

## dto 校验
data transfer object 数据传输对象
路由 -> 控制器 之前， 会根据dto 校验用户输入
class-validator 提供类型校验的装饰器 

## 双token 机制 
- 单token机制 JWT 
  用户， 提交登录表单  username + password 
  后端验证成功 user 对象  -> jwt 颁发一个token(加盐) -> Bearer + token -> localStorage 
  前端每次请求， 都在header Authorization 里带 Bearer + token 
  后端验证token 有效，verify token  接触token 里的用户对象 

- cookie + session 传统的登录
  cookie 请求头 每次请求的时候会自动带sessionId，   
   sessionId -> session 存储在后端
  后端根据sessionId 从session 存储里获取用户信息

- **客户端适配**：Cookie 受浏览器同源限制；JWT 放请求头，适配 APP、小程序、前后端分离跨域场景。
- **状态**：Cookie-Session 是有状态，服务端要存会话；JWT 无状态，服务端不用维护会话，分布式部署更简单。

## ORM  

Entity（实体）是 ORM 中**映射数据库表的类，类的实例对应表中的一行记录**。
- @nestjs/config 
- @nestjs/typeorm 
  useFactory 从环境变量中读取数据库配置
  注册实体类 entities: [UserEntity]

- auth 模块 鉴权模块
  独立模块， 处理jwt 登录， 以后换、加任何的鉴权机制
- user 模块 用户模块
  - CRUD user.entity.ts  
  - 注册

## ORM 流程
- Entity 实体类  数据库表在代码里的镜像， 
  typeorm 提供了装饰器来定义实体的字段和约束 
- DTO (数据传输对象)
  出入接口的表单校验器， 指定前端能传什么、后端返回什么，挡掉脏数据。
  class-validator + class-transformer  
  ValidationPipe 全局配置 报错
- Repository 仓储
  跟数据库对话的“专属服务员”，封装增删改查， 不用手写SQL 。
  - 在Module 里 TypeOrmModule.forFeature([UserEntity])
  注册实体类, 生成 Repository 实例
  - 在Service 里通过 @InjectRepository 注入 Repository 实例
  - Service 调用 repository 方法(find, findOne, save, update, delete....)

- nestjs 提供了丰富的错误处理机制
  - 状态码
  - 错误信息

## 角色
1. role entity 
role-code 角色编码 和role-name 解耦
role-name 可以改变 role-code 不能改变
status 角色状态 1 正常 0 禁用

## 模块划分的准则
- 每个模块负责一个功能
  entity 
- 如果业务复杂， 我们可以划分多个模块
  auth 鉴权，token 从user 模块剥离出来
  permission 有路由守卫， 从user 模块剥离出来
- 依赖注入 模块间的相互调用 

## 基于角色的权限管理
- user
- role
- permission
- role_permission
- user_permission
基于角色做权限管理， 把权限和用户解耦，用户只绑定角色，角色绑定权限，方便批量管控权限
- id & parent_id 树状结构 用于多级权限展示， sort 排序
- 既可以基于角色分配权限， 也可以基于用户分配权限（慎用）

## team 模块
- team.entity.ts
- team-member.entity.ts
把公司的组织架构搭建起来了。 

## JWT 
- 简单流程
登录验证用户名，密码成功->得到user 对象 -> 准备一个payload(userId, username, ...) -> 加盐，
由JSONWebToken sign token -> 颁发给用户-> 前端存储在localStorage
之后请求-> header Authorization -> Bearer + token -> 后端验证 verify token -> 提取对象
- 不太安全 
  令牌， 不是cookie(请求头 httpOnly|secure 自动带上) / session 
  sesionId 去 session（图书馆） 存储里获取用户信息, 
  分布式， session 不太适合？或者麻烦 要不找不到， 要不自动同步到其他节点
  登录用户越多，内存中用于存储session 对象的空间越多，   
  jwt 颁发的token 有优势， 可以在客户端存储， 服务端不用维护会话， 分布式部署更简单。
  token -> verify -> 得到对象 不需要安排内存会话空间， 
- 单 accessToken 不安全
  假如被中间人攻击得到accessToken
  1. 让它失效 
  2. accessToken 有效期 设短一点 15分钟   频繁重新登录

  单token 想让它失效只能等过期 ， 没办法主动注销。 一旦泄密， 黑客能一直用。
  为了安全只能把有效期设很短， 用户就得频繁重新登录， 体验很差。

  ### 双token 机制
  双token 本质是把 "身份"和“续期” 拆开： AccessToken(身份，有效期短一些 15min) 和 RefreshToken(续期, 有效期长一些 7天)
  这样既能秒级注销权限 ， 又不用每次请求都查库， 兼顾了安全和性能。

  用户登录-> 服务器校验账号密码->签发accessToken(15min) + RefreshToken(7天)-> 前端localStorage 保存
  AccessToken, RefreshToken-> 每次请求业务接口， header 带 AccessToken -> 服务器端验证 AccessToken
  -> 有效-> 用户对象，执行业务
  -> 过期 -> 401 -> 前端 拦截， 用 refreshToken 调刷新接口
  -> 服务器端校验RefreshToken ， 重新签发 accessToken
  -> refreshToken 过期， 来重新登录 

  前端拿到新的Token, 重试原请求，用户无感知属性

- accessToken 怎么失效了？ 
- 访问需要登录的接口， accessToken verfiry ? 

  ### 守卫
  如果接口需要登录， 没有accessToken, 或者过期， 直接拒绝访问， 到不了控制器
  用户 ->  AuthGuard (中间件)  authorization -> verify user     -> /pay

## 权限守卫
- 是否登录
  - /auth/login ... 不需要鉴权
  - /auth/me ... 需要鉴权
  ### 步骤
  1. auth module 配置全局守卫 JwtAuthGuard
  2. passport 策略  jwt
  3. canActivate 方法 true/false 是否放行
  4. 新增策略文件 jwt.strategy.ts
  怎么检查
- 是否有权限
  /user/:id  delete  需要检查permission
- decorators 自定义装饰器
  - public 免登录守卫， meta 标记 is_public 
  - current-user 基于 createParamDecorator
    context.switchToHttp().getRequest<{user: AuthUser}>();

## permission 守卫 
- 鉴权升级