import { useState } from "react";
import React from "react";

//1.声明一个react状态通过usestate()

function Day2_01() {
  const [value, setvalue] = useState("");
  return (
    <div>
      <input
        value={value}//通过value属性绑定react状态
        type="text"
        onChange={(e) => setvalue(e.target.value)}//绑定事件onchange，通过事件参数e拿到输入框的最新值，反向修改react状态
      />

    </div>
  );
}
export default Day2_01;
