# TS 必考题之 type & interface 的区别 
- inerface 的开发用法
- interface 和type 都可以描述*对象*
用于函数参数、返回值
给对象、变量添加类型

interface User {
  name:string,
  age:number,
  avatarUrl:string
}
type Usertype = {
  name:string,
  age:number,
  avatarUrl:string
}
对象、变量做约束
## 区别
- 继承 
interface extends   type&
- 接口属性可以分头多次约束， 合并
type 不可以重复申明
- 能否表示非对象类型
  简单数据的类型别名
- 函数类型的区别
都可以表达， 有些区别，type 更方便