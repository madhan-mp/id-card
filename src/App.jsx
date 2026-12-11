import { useState } from 'react'
import Twowaybind from './Components/Twowaybind'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Twowaybind/>
    </>
  )
}

export default App