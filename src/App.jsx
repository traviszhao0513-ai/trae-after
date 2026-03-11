import { useState } from 'react'
import './App.css'
import navImg from './assets/nav.png'
import goImg from './assets/go.png'
import avateImg from './assets/avate.png'
import cellImg from './assets/cell.png'
import tabImg from './assets/tab.png'

function App() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="app">
      <img className="nav" src={navImg} alt="nav" />
      <div className="scroll-row">
        <img className={`go ${collapsed ? 'go-collapsed' : ''}`} src={goImg} alt="go" />
        <img className={`avate ${collapsed ? 'avate-collapsed' : ''}`} src={avateImg} alt="avate" />
      </div>
      <div className="scroll-col" onClick={() => setCollapsed(true)}>
        <img className="cell" src={cellImg} alt="cell" />
      </div>
      <img className="tab" src={tabImg} alt="tab" />
    </div>
  )
}

export default App
