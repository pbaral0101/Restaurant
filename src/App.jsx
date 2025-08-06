import React from 'react'
import Navbar from './Component/Navbar'
import Home from './Pages/Home'
import About from './Pages/About'

import { Routes, Route } from 'react-router-dom'
import Contactp from './Pages/Contactp'
import Menup from './Pages/Menup'

const App = () => {
  return (
    <div>
    <Navbar/>
    <div> 
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contactp/>}/>
        <Route path="/menu" element={<Menup/>}/>
      </Routes>
    </div>
    </div>
  )
}

export default App
