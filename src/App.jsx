import { useState } from 'react'
import RecipeFinder from './components/RecipeFinder'
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <RecipeFinder/>
    </>
  )
}

export default App
