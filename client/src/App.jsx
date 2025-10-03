import React from 'react'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import Profile from './pages/Profile'

const App = () => {

  const getUser = () => {
    fetch("http://localhost:5000/api")
    .then(res => res.json())
    .then(json => console.log(json))
  }

  return (
    <div className="bg-[url('./src/assets/bgImage.svg')] bg-contain">
      <Routes>
        <Route path='/' element={<Profile />}/>
        <Route path='/login' element={<LoginPage />}/>
      </Routes>
    </div>
  )
}

export default App