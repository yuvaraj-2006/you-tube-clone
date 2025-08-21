import React, { useState } from 'react'
import { Route,Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar/Navbar'
import Video from './pages/Video/Video.jsx'
import Home from './pages/Home/Home.jsx'
const App = () => {
  const [sidebar,setSidebar]=useState(true);
  return (
    <div>
      <Navbar setSidebar={setSidebar}/>
      <Routes>
         <Route path='/' element={<Home sidebar={sidebar}/>}/>
         <Route path='/video/:categoryId/:videoID' element={<Video/>}/>
      </Routes>
    </div>
  )
}

export default App