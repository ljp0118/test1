import React, { useState } from "react";

function Day1_10(){
    //调用usestate添加一个状态变量
    //count是状态变量，setcount是修改状态变量的方法
    const [count,setcount] = useState(0)
    const [form,setform] = useState({
        name:'Peter'
    });
    //1.定义一个函数
    // function changecount(){
    //     setcount(count+1);
    // }
    //2.定义一个点击事件回调
    const changecount = ()=>{
        setcount(count+1);
    }
    const changename = ()=>{
        setform({
            ...form,
            name:'Mary'
        })
    }
    return(
        <div>
            <button onClick={changecount}>{count}</button>
            <button onClick={changename}>修改名字：{form.name}</button>
        </div>
    )

}
export default Day1_10;