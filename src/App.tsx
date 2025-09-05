import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom'
import { HelmetProvider, Helmet } from 'react-helmet-async';
import 'antd/dist/reset.css'
import 'App.scss'
import Dashboard from 'pages/Dashboard'
import Profiles from 'pages/Profiles'
import AccountLiveMetriX from 'pages/Dashboard/AccountMetriXFree'
import AccountMetriX from 'pages/Dashboard/AccountMetriX'
import AccountsOverview from 'pages/Dashboard/AccountsOverview'
import FreeTrial from 'pages/Dashboard/AccountsOverview/FreeTrial'
import MaTrixRiskReward from 'pages/Dashboard/AccountsOverview/MaTrixRiskReward'
import Numerologist from 'pages/Dashboard/Numerologist';
import NumberlogistProduct from 'pages/Dashboard/Numerologist/Products';
import ProductDetail from 'pages/Dashboard/Numerologist/Products/ProductDetail';
import Login from 'pages/Login'
import SignUp from 'pages/SignUp'
import ForgetPassword from 'pages/SignUp/ForgetPassword'
import NewPassword from 'pages/SignUp/NewPassword';
import AccountManager from 'pages/Dashboard/Manager'
import AccountInfoPage from 'pages/Profiles/accountInfoPage'
import AccountSecurityoPage from 'pages/Profiles/accountSecurity'
import EquitySimulator from 'pages/Dashboard/EquitySimulator'
import TestHelmet from 'pages/TestHelmet';
import { AccountProvider } from 'components/Provider/account';
import Numerology from 'pages/Numerology';
import DetailStar from 'pages/Numerology/DetailStar';
import ProfileSetup from 'pages/SignUp/Step/ProfileSetup';
import BehavioralPerformance from 'pages/Dashboard/BehavioralPerformance';
import TelegramCallback from 'pages/TelegramCallback';
import CallbackLogin from 'pages/Login/CallbackLogin';
import NotificationMainPage from 'pages/Notifications';
import NotificationDetailPage from 'pages/Notifications/detail';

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
    const notLogin = ['/login','/sign-up','/forget-password','/reset-password']
    if (notLogin.includes(location.pathname) === false && !token) {
      navigate('/sign-up')
    }
    if (notLogin.includes(location.pathname) === true && token) {
      navigate('/')
    }
    setCheckLogin(true)
  }, [navigate, location.pathname, token])



  return (
    <>
      <AccountProvider>
        {checkLogin &&
          <Routes>
            <Route path='/' element={<Navigate to="/accounts-overview" replace />} />

            <Route path='/login' element={<Login />} />
            <Route path='/sign-up' element={<SignUp />} />
            <Route path='/sign-up/step' element={<ProfileSetup />} />
            <Route path='/forget-password' element={<ForgetPassword />} />
            <Route path='/reset-password' element={<NewPassword />} />

            <Route path='/profile' element={<Profiles />} />
            <Route path=':tradePlatform/account-live-metrix/:id' element={<AccountLiveMetriX />} />
            <Route path=':tradePlatform/account-metrix/:id' element={<AccountMetriX />} />
            <Route path='/accounts-overview' element={<AccountsOverview />} />
            <Route path='/accounts-overview/matrix-risk-reward' element={<MaTrixRiskReward />} />
            <Route path='/free-trial' element={<FreeTrial />} />
            <Route path='/manager' element={<AccountManager />} />
            <Route path='/profile/account' element={<AccountInfoPage />} />
            <Route path='/profile/security' element={<AccountSecurityoPage />} />
            <Route path='/equity-simulator' element={<EquitySimulator />} />
            <Route path="/test" element={<TestHelmet />} />
            <Route path="/numerology" element={<Numerology />} />
            <Route path="/detail-numerology/:slug/:id" element={<DetailStar />} />
            <Route path="/numerologist" element={<Numerologist />} />
            <Route path="/numerologist-products" element={<NumberlogistProduct />} />
            <Route path="/numerologist-products/:id" element={<ProductDetail />} />
            <Route path="/behavioral-performance/:id" element={<BehavioralPerformance />} />
            <Route path="/api/v1/telegram/callback" element={<TelegramCallback />} />
            <Route path='/callback-login' element={<CallbackLogin />} />
            <Route path='/notifications' element={<NotificationMainPage />} />
            <Route path='/notifications/:id' element={<NotificationDetailPage />} />
          </Routes >
        }
      </AccountProvider>
    </>
  )
}


export default App
