import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Post from './components/Posts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Post></Post>
    </>
  )
}

export default App
