return ()=>{
console.log('组件卸载')
clearInterval(timer)
}
//clearInterval(timer)：清除定时器。
// timer 是 setInterval() 返回的定时器 ID；
// 作用：阻止定时器继续循环执行，防止组件销毁后定时器依旧运行，造成内存泄漏、报错、重复逻辑执行
