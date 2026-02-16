import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import NavBar from './component/NavBar'
import { Route, Routes } from 'react-router-dom'
import Add from './component/Add'
import View from './component/View'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <NavBar/>
        <Routes>
        <Route path='/ad' element={<Add/>}/>
         <Route path='/vi' element={<View/>}/>
        </Routes>
        
      </div>
      
    </>
  )
}

export default App
