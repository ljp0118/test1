import React, { useState } from "react";
//子传父：在子组件中调用父组件的函数并传递实参
function Son(props){
    const sonMsg='this is son msg'
    return(
        <div>
            this is son
            <button onClick={()=>props.onGetSonMsg(sonMsg)}>sendmsg</button>
        </div>
    )
}
function Day2_09(){
    const [msg,setmsg]=useState("");
    const getMsg=(msg)=>{
        console.log(msg)
        setmsg(msg)
    }
    return(
        <div>
            this is div,{msg}
            <Son onGetSonMsg={getMsg}/>
        </div>
    )
}
export default Day2_09;