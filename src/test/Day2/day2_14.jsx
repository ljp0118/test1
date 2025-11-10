import React, { useEffect, useState } from "react";

function Son() {
  //添加一个定时器
  useEffect(() => {
    const timer = setInterval(() => {
      console.log("定时器进行中..");
    }, 1000);
    return () => {
      clearInterval(timer);
      console.log("清理定时器完成");
    };
  }, []);

  return <div>this is son</div>;
}

function Day2_14() {
  const [show, setshow] = useState(true);
  return (
    <div>
      {show && <Son />}
      <button onClick={() => setshow(false)}>卸载Son组件</button>
    </div>
  );
}
export default Day2_14;
