import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CounterPage1 from './CounterPage1'
import CounterPage2 from './CounterPage2'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <>
    <CounterPage1/>
    <CounterPage2/>
    </>
  )
}

export default App
