import {
    useState
} from 'react';

function RegisterForm() {
    // 非受控两次useRef
    // vue ref 简单数据类型 /reactive 对象  两种响应式API
    const [form,setForm]=useState({
        username:"",
        password:""
    })
    const handleChange=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    return (
        <>
         <input 
         name="password"
         type="text"
         value={form.username}
         onChange={handleChange}
         placeholder="请输入用户名"></input>
         <button type="submit" onClick={handleSubmit}>提交</button>
         
        </>
    )
}
export default RegisterForm;
