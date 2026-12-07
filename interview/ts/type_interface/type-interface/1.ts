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

const u1:User={
    name:'张三',
    age:18,
    avatarUrl:'http://exaple.com/avatar/1.jpg'
}
const u2:Usertype={
    name:'李四',
    age:20,
    avatarUrl:'http://exaple.com/avatar/2.jpg'
}

interface Person {
  name:string,
  age:number,
  avatarUrl:string
}
// 不从0开始， 继承Person 
interface Employee extends Person{
  job: string;
}
//类型的别名  合并的概念，不是继承
type PersonType= "name"|"age"|"avatarUrl"
type EmployeeType=PersonType& ("job"|"age")

// type Person = { name: string }
// // & 交叉：同时拥有 Person 的属性 + job 属性
// type Employee = Person & { job: string }


// const e1:Employee={name:'二哥去',job:'字节Agent工程师'}
// const e2:EmployeeType={name:'放个分',job:'字节Agent工程师'}
