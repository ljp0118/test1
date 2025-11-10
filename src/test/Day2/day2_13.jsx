import { useState } from "react";
import React from "react";
import { useEffect } from "react";

function Day2_13() {
  const [count,setcount]=useState(0)
  //1.没有依赖项：只在初始渲染和组件更新时渲染
//   useEffect(()=>{
//     console.log("组件被更新了")
//   })
  //2.空数组依赖项：只在初始渲染执行一次
//   useEffect(()=>{
//     console.log("组件被更新了")
//   },[])
//3.特定依赖项：初始渲染和特定依赖项更新时执行,类似于监听器
  useEffect(()=>{
    console.log("组件被更新了")
  },[count])
  return (
    <div>
        <button onClick={()=>setcount(count+1)}>+{count}</button>
    </div>
  );
}
export default Day2_13;
