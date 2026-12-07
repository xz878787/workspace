# Next.js  Blog
##  技术背景
- npx
npx 是 npm 自带工具， 可直接运行 node 包， 无需全局安装依赖。
 尝试试用， 测试电脑跑项目
 npx = npm i -g create-next-app + create-next-app
 便捷
 - create-next-app
 React 全栈开发脚手架
 SSR  服务端渲染      SEO搜索引擎优化        RSC服务端组件
 use client;    hydration 水和

## 项目需求
笔记系统， curd 笔记， 支持mearkdown 格式。
存在数据库里的是 markdown ，页面显示的是html marked 

1. 技术分为两列 左侧为笔记列表， 右侧是笔记内容
2. 点击new 增加一个Note , 增加后， 左侧笔记列表也会同时更新
3. 编辑功能， 可以删除一个笔记， 左侧同时更新
4. 可以编辑当前的Note ,支持markdown
5. 搜索功能
nextjs 数据业务开发 

/edit
  [id]
    page.js 修改
  page 新增一条  
  编辑功能， 可以删除一个笔记， 左侧同时更新

## 技术分析
### 路由
### 组件
规范驱动编程
规划需要哪些组件
 组件是工作单元，AI 生成的工作单元
 开发之前不要急的写代码
 分析需求，技术方案(next.js) 任务细节 路由 + 组件
 - Sidebar
   SidebarSearchField EditButton(复用)
   SidebarList
   NoteItem
 - Note
   NoteEditor 编辑
   NotePreview 负责笔记的预览界面

### 目录结构
- app
页面开发主目录
page.js
layout.js
[id]
- components 组件
- 

相对路径 ../../../lib/redis.js
短链接 @/lib/redis.js            alias(短链接)

jsconfig.json
  配置文件， 配置路径别名
  "@/*": ["./*"]
  "@/components/*": ["./components/*"],
  "@/lib/*": ["./lib/*"]

  @ 直接来到根组件
  ### BEM 
  Block 块
  Element 元素_
  Modifier 修改器__

  - layout
  head
    title 
    meta
  body
    - nav 侧边栏， 导航栏
    - children page.js
to be continue  注释大法
规划未来做的，  有利于团队协作，记忆， 维持， 注释写好要做的事情

## 数据服务
- 选择了redis  key:value 的NOSQL 内存数据库
6379 端口 没有数据表， 不是关系型，  不用SQL 驱动 ，在内存中
有点像localStorage 直接key:value 开搞
高级的地方 对不同类型的数据 有优化的存储方式 不同的方法
字符串 直接get/set 哈希 hget/hset
 缓存、计数器、榜单
 redis +mysql 数据库读写的I/O 瓶颈
 数据库首页，  文章列表  几分钟之内， 不变的
 第一个用户来的时候，查mysql 数据库 posts 列表 key:value 存到redis 中
 下一个用户来  ， 从redis 中读取 
 - lib 目录下有redis.js 
 next.js 数据业务逻辑都放在lib目录下
  / ->  lib notes -> sidebar  ->  seo 良好的导航
 - /app/api/route.js?
 接口的 rpc 远程调用