import React from 'react'
import LandingPage from './pages/LandingPage'
import { Route, Routes, Navigate } from 'react-router-dom'
import SelectRole from './pages/SelectRole'
import SignUp from './pages/SignUp'
import LoginPage from './pages/LoginPage'
import Home from './pages/FarmerHome'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import useAuth from './hooks/useAuth'
import FarmerHome from './pages/FarmerHome'
import BuyerHome from './pages/BuyerHome'

export const serverUrl = "http://localhost:8000"

const App = () => {

  const {userData, isLoading} = useSelector(state=>state.user)

  const {getMe} = useAuth()

  useEffect(()=>{
    getMe()
  },[getMe])

  if(isLoading){
    return <div className='min-h-screen w-full flex items-center justify-center'>...Loading</div>
  }

  

  return (
    <div>
      <Routes>
        <Route path='/' element={userData ? <Home /> : <Navigate to="/auth" replace />} />
        <Route path='/auth' element={userData ? <Navigate to="/" replace /> : <LandingPage />} />
        <Route path='/:action/select-role' element={<SelectRole />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/login' element={<LoginPage />} />

        <Route path='/' element={userData?.role === "farmer" ? <FarmerHome /> : <BuyerHome />} />



      </Routes>
    </div>
  )
}

export default App
