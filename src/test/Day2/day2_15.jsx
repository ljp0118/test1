import React, { useEffect, useState } from "react";

//将其封装成一个自定义hook，便于通用
//   const [show, setshow] = useState(true);
//   const togglediv = () => {
//     setshow(!show);
//   };
function usetoggle() {
  const [show, setshow] = useState(true);
  const togglediv = () => {
    setshow(!show);
  };
  //哪些状态和回调函数需要在其他组件中用到，就return一下
  return{
    show,togglediv
  }
}
//封装自定义hook思路
//1.声明一个use开头的函数
//2.在函数体中封装可复用的逻辑（只保留可复用的）
//3.把组件中用到的状态或者回调函数return一下（以数组或者对象的形式）
//4.在哪个组件中要用到这个逻辑，就执行这个函数，解构出状态和回调进行使用
function Day2_15() {
const {show,togglediv}=usetoggle()
  return (
    <div>
      {show && <div>this is div</div>}
      <button onClick={togglediv}>隐藏div</button>
    </div>
  );
}
export default Day2_15;
