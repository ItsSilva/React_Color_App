import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [color, setColor] = useState("#ffffff")

  useEffect(() => {
    const randomColor = `#${Math.floor(Math.random()*16777215).toString(16)}`
    setColor(randomColor)
    console.log("El color cambió a:", randomColor)
  }, [count]) 

  return (
    <>
    <main className="app" style={{ backgroundColor: color, border: "1px solid", borderRadius: "20px"}}>
      <h1>Color Counter</h1>
      <p>You clicked <strong>{count}</strong> times</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Click me</button>
      <p className="meta">Current background: <code>{color}</code></p>
    </main>
    </>
  )
}

export default App
