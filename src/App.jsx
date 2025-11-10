import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import List1 from './test/Day1/day1_05';
import Day1_08 from './test/Day1/day1_08';
import Day1_10 from './test/Day1/day1_10';
import Day1_13 from './test/Day1/day1_13-16';
import Day2_01 from './test/Day2/day2_01';
import Day2_02 from './test/Day2/day2_02';
import Day2_06 from './test/Day2/day2_06';
import Day2_09 from './test/Day2/day2_09';
import Day2_12 from './test/Day2/day2_12';
import Day2_13 from './test/Day2/day2_13';
import Day2_14 from './test/Day2/day2_14';
import Day2_15 from './test/Day2/day2_15';
//项目根组件
//App->main.jsx->index.html

const count=100;
function test1(){
  return 'heima'
}
function App() {

  return (
    <div>
      {/* 使用引号传递字符串
      {'this is a  quesiton'}
      {/* 识别js变量 */}
      {/* {count} */}
      {/* 函数调用*/}
      {/* {test1()} */}
      {/* 方法调用 */}
      {/* {new Date().getDate()} */}
      {/* 使用js对象 */}
      {/* 第一个{}代表识别表达式的语法，第二个{}代表识别的对象结构 */}
      {/* <div style={{color:'red'}}>this is div</div> */}
      {/* <List1></List1>
      <Day1_08></Day1_08> */}
      {/* <Day1_10></Day1_10> */}
      {/* <Day1_13></Day1_13> */}
      {/* <Day2_01></Day2_01> */}
      {/* <Day2_02></Day2_02> */}
      {/* <Day2_06></Day2_06> */}
      {/* <Day2_09></Day2_09> */}
      {/* <Day2_12></Day2_12> */}
      {/* <Day2_13></Day2_13> */}
      {/* <Day2_14></Day2_14> */}
      <Day2_15></Day2_15>
    </div>
  )
}

export default App
