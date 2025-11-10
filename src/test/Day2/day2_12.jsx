import { useEffect, useState } from "react";
import React from "react";
//定义一个接口地址
const URL="http://geek.itheima.net/v1_0/channels"

function Day2_12(){
    const [list,setlist]=useState([])
    useEffect(()=>{
        //额外的操作，获得频道列表
        // 定义一个异步函数 getList，用于从 API 获取数据
        async function getlist() {
             // 使用 fetch 方法向指定 URL 发送 HTTP 请求
             // await是指的等完成了这步操作才能进行下一步操作
            const res=await fetch(URL)
            // 将响应结果解析为 JSON 格式
            const jsonRes=await res.json()
            console.log(jsonRes)
             // 使用 setList 更新状态，将获取到的频道列表数据存入 list 状态
            setlist(jsonRes.data.channels)
        }
        // 调用 getList 函数执行数据获取操作
        getlist()
         // []表示依赖数组为空，表示这个 effect 只在组件挂载时执行一次
    },[])
    return(
        <div>
            this is app
            <ul>
                {list.map(item=><li key={item.id}>{item.name}</li>)}
            </ul>
        </div>
    )
}
export default Day2_12;