//项目入口 从这里开始运行
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

//导入项目的根组件
import App from './App.jsx'

//把app的根组件渲染到id为root的dom节点上（index.html的div里）
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
