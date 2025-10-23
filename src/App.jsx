import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { AuthProvider } from './context/AuthContext'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ForgotPassword from './components/ForgotPassword'
import ResetPassword from './components/ResetPassword'
import Login from './components/Login'
import Register from './components/Register'
import Home from './components/Home'
import Navbar from './components/Navbar'
import ExamPage from './components/ExamPage'
import Score from './components/Score'
import Footer from './components/Footer'

function App() {

  return (
    <AuthProvider>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/' element={<Home />} />
      <Route path='/exam-page' element={<ExamPage />} />
      <Route path='/score' element={<Score />} />
      <Route path='/forgot-password' element={<ForgotPassword />} />
      <Route path='/reset-password/:token' element={<ResetPassword />} />
    </Routes>
    <Footer />
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App
