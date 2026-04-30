import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import Home from '../Component/Home/Home'
import Header from '../ShareModule/Header/Header'
import Footer from '../ShareModule/Footer/Footer'
import Register from '../Component/Register/Register'
import Login from '../Component/Login/Login'
import Verify from '../Component/Verify/Verify'
import DoctorPage from '../Component/DoctorPage/DoctorPage'
import MyBooking from '../Component/MyBooking/MyBooking'


export default function Rout() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/verify' element={<Verify />} />
        <Route path='/doctor' element={<DoctorPage />} />
        <Route path='/my-booking' element={<MyBooking />} />

      </Routes>
      <Footer />
    </Router>
  )
}