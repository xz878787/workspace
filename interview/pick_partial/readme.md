## Docker
先在终端设置环境变量 `MYSQL_ROOT_PASSWORD`，再运行：

```sh
docker run -d --name rag-mysql8 -p 3307:3306 -e MYSQL_ROOT_PASSWORD --restart always mysql:8.0
docker exec -it rag-mysql8 /bin/bash
```

进入容器后运行 `mysql -uroot -p`，按提示输入密码。

## TS 高级类型
-Pick<T, 选取类型的联合字符串>
-Omit<T, 要排除的类型的联合字符串>

Omit <T,k> 等价于Pick<T,Exclude<keyof T,k>> 怎么理解？
- keyof T 拿到 所有键的联合类型
- Exclude 把要剔除的K 键删除， 剩余需要保留的键
- 再用Pick 把剩下的键从类型T中挑选出来， 就实现了Omit<T,k> 的效果