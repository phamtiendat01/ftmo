import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom'
import 'antd/dist/reset.css'
import 'App.scss'
import Dashboard from 'pages/Dashboard'
import Profiles from 'pages/Profiles'
import AccountLiveMetriX from 'pages/Dashboard/AccountMetriXFree'
import AccountMetriX from 'pages/Dashboard/AccountMetriX'
import AccountsOverview from 'pages/Dashboard/AccountsOverview'
import FreeTrial from 'pages/Dashboard/AccountsOverview/FreeTrial'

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
    // if (notLogin.includes(location.pathname) === false && !token) {
    //   navigate('/dang-nhap')
    // }
    // if (notLogin.includes(location.pathname) === true && token) {
    //   navigate('/')
    // }
    setCheckLogin(true)
  }, [navigate])

  //test

  return (
    <>
      {checkLogin &&
        <Routes>
          <Route path='/' element={<Navigate to="/accounts-overview" replace />} />
          {/* <Route path='/' element={<Dashboard />} /> */}
          <Route path='/profile' element={<Profiles />} />
          <Route path='/account-live-metrix/:id' element={<AccountLiveMetriX />} />
          <Route path='/account-metrix/:id' element={<AccountMetriX />} />
          <Route path='/accounts-overview' element={<AccountsOverview />} />
          <Route path='/free-trial' element={<FreeTrial />} />
        </Routes >
      }
    </>
  )
}


export default App
