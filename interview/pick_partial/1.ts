//Partial：选项全都在，随便填几项；Pick：只留下你要点的几项；Omit：去掉不要的一项，剩下全都保留。
interface User{
    id:number;
    name:string;
    age:number;
    email:string;
}
// 有什么特性 一个类型挑选一些你需要的字段， 形成新的类型?
// 负责项目， 区分度
//大型的项目类型消费比较多
type UserPreview= Pick<User,'id'|'name'>;
const u:UserPreview={
    id:1,
    name:'rag',
    // age:18, 不能
}
// Omit 去掉部分字段
type UserSafe= Omit<User,'email'>;
const uSafe:UserSafe={
    id:1,
    name:'rag',
    age:18,
}
// 返回前端安全数据时，剔除邮箱、手机号、密码这类敏感字段，避免信息泄露。
const safeUser:UserSafe={
    id:1,
    name:'rag',
    age:18,
}
// 所有字段全部变成可选
type PartialUser= Partial<User>;
//path 修改 对象属性很多，
const patchUser:PartialUser={
    id:1,
    name:'rag',
    age:18,
}
const emptyObject:PartialUser={};
//json key:value Record<键类型,值类型>
type Dict=Record<string,number>;
const obj:Dict={a:1,b:2};
type ErrorMsgMap=Record<number,string>;
// http status code 状态码
//1XX 执行中
//2XX 成功
//3XX 要跳转
//4XX 用户错误
//5XX 服务器端错误
const errorMessage:ErrorMsgMap={
    400:'请求参数错误',
    401:'未登录，请登录',
    403:'登陆了，但是权限不足',
    404:'资源不存在',
    500:'服务器端错误',
}

function getErrMsg(code:number):string{
    return errorMessage[code] ?? '未知错误';
}

function fn(){return {x:1,y:2}};
type fnReturn =ReturnType<typeof fn>;
//联合类型
type All = 'id'|'name'|'age'|'email';
type AfterExclude = Exclude<All,'email'>;
//Omit? Exclude 处理联合类型。
