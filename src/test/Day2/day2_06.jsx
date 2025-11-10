import React from "react";
//父传子
//1.父组件传递数据 子组件标签身上绑定数据
//2.子组件接收数据 props的参数

//组件首字母必须大写，形参一般必须使用props
function Son(props) {
  console.log(props)
  //直接找到需要获取的信息，利用.从props中提取想要的信息即可
  return(
    <div>{props.name}{props.child}</div>
  )
}

function Day2_06() {
  const message = "this is a question"
  //传递数据的这个name可以随便定义
  return (
    <div>
      <Son 
      name={message}
      age={18}
      isTrue={false}
      list={['vue','react']}
      obj={{name:'jack'}}
      cb={()=>console.log(123)}
      child={<span>this is a span</span>}
      />
    </div>
  );
}
export default Day2_06;
