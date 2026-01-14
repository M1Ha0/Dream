import { useState } from 'react'
import App1 from './App.module.scss'
import Dream from './dream/dream'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Dream/>
    </>
  )
}

export default App
