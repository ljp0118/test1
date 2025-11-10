import React from "react";
import { useRef } from "react";
function Day2_02(){
    const inputRef = useRef(null);
    const handdom=()=>{
        console.dir(inputRef.current);
    }
    return(
        <div>
            <input type="text" ref={inputRef} />
            <button onClick={()=>handdom()}>获取Dom</button>
        </div>
    )
}
export default Day2_02;