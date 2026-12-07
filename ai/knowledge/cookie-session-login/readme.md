# 登录方案 

- 双token JWT机制
- cookie/session
  1. 用户填写登录表单
  2. 账号验证， 服务区将用户信息写入session sessionid -> 用户信息 
  将sessionid 写入cookie, 
    - 前后端通信传输字符串二进制
      jwt token 字符串编码 Bearer token (长)
      cookie 长度限制  
      设置cookie  
    - cookie 字符串 ， sessionId=12331;key2=value2
    - cookie在每次的请求中都会自动带上 
  3. 服务端根据cookie 中的sessionId 从session 中获取用户信息
- 扫码登录 oAuth2.0 机制

- 巨大缺点
  1. session 存储在服务端， 服务端需要占用大量（用户量）内存空间、
    jwt verify 就能直接拿到用户信息对象 
  2. session 不适合分布式 
  3. cookie 不安全  httpOnly XSS 攻击  js不能拿到cookie 只能通过http请求带上
    security  https:// 传输
  4. cookie 依赖浏览器， 不支持多端（电脑端， 移动端手机，pad.... ）

- 存储
  - cookie 存储在浏览器端 
    4kb  自动过期时间
    Security, HttpOnly, SameSite  安全策略
    每次请求自动带上， cookie比较大的话， 会影响http 性能 

  - localStorage(token) 存储在浏览器端 
  5Mb  不会自动过期
  容易受XSS 攻击 