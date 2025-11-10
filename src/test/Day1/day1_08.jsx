import React from "react";
function Day1_08() {
  //事件函数以及事件参数e
  const changeclick = (e) => {
    alert("你好", e);
    console.log(e);
  };
  //调用自定义参数
  const changeclick1 = (name) => {
    alert("你好" + name);
  };
  //自定义参数和事件参数e均调用
  const changeclick2 = (name,e)=>{
    console.log("你好"+name,e);
  }
  return (
    <div>
      <button onClick={changeclick}>点我</button>

      <button
        onClick={() => {
          return changeclick1("ljp");
        }}
      >
        点我1
      </button>
      <button onClick={(e)=>{
        return changeclick2('ljp',e);
      }}>单击2</button>
    </div>
  );
}
export default Day1_08;
