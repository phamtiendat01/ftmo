import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import 'antd/dist/reset.css'
import 'App.scss'
import Dashboard from 'pages/Dashboard'
import Profiles from 'pages/Profiles'

declare global {
  interface Window {
    DOMAIN_API: string;
    SITE_ID: string;
  }
}

const App: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const [checkLogin, setCheckLogin] = useState(false)

  useEffect(() => {
    // const notLogin = ['/dang-nhap']
    const notLogin = ['']
    if (notLogin.includes(location.pathname) === false && !token) {
      navigate('/dang-nhap')
    }
    if (notLogin.includes(location.pathname) === true && token) {
      navigate('/')
    }
    setCheckLogin(true)
    // eslint-disable-next-line
  }, [navigate])

  //test

  return (
    <>
      {checkLogin &&
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/profile' element={<Profiles />} />
        </Routes >
      }
    </>
  )
}


export default App
