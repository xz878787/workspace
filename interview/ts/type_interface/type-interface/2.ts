interface  Animal{
    name:string,
    avatarUrl:string
}
//接口属性可以分头多次约束， 合并
interface Animal{
    age:number,
}
const dog:Animal={
    name:'旺财',
    age:1,
    avatarUrl:'http://exaple.com/avatar/3.jpg'
}
//类型名冲突
// type AnimalType={name:string,avatarUrl:string}
// type AnimalType={age:number,avatarUrl:string}
