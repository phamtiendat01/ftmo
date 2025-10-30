import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom'
import { HelmetProvider, Helmet } from 'react-helmet-async';
import 'antd/dist/reset.css'
import 'App.scss'
import Dashboard from 'pages/Dashboard'
import Profiles from 'pages/Profiles'
import AccountLiveMetriX from 'pages/Dashboard/AccountMetriXFree'
//import AccountMetriX from 'pages/Dashboard/AccountMetriX'
import AccountMetriXImport from 'pages/Dashboard/AccountMetrixImport'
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
import { AccountProvider } from 'components/Provider/account';
import Numerology from 'pages/Numerology';
import DetailStar from 'pages/Numerology/DetailStar';
import ProfileSetup from 'pages/SignUp/Step/ProfileSetup';
import BehavioralPerformance from 'pages/Dashboard/BehavioralPerformance';
import TelegramCallback from 'pages/TelegramCallback';
import CallbackLogin from 'pages/Login/CallbackLogin';
import { mixGetV1, mixPostV1 } from 'services/mixin';
import { API_URL, API_URL_3 } from 'env';
import NotificationMainPage from 'pages/Notifications';
import NotificationDetailPage from 'pages/Notifications/detail';
import Affiliate from 'pages/Affiliate';
import AccountTeams from 'pages/Profiles/accountTeams';
import TeamDetails from 'pages/Profiles/teamDetails';
import LumirChatWidget from 'components/LumirChatWidget';
import ResetPasswordMail from 'pages/Email/ResetPasswordMail';
import OTPPage from 'pages/SignUp/Otp';
import Academy from 'pages/Academy';
import MainStorePage from 'pages/Store';
import StoreProductDetail from 'pages/Store/detail';
import StoreUserInventory from 'pages/Store/inventory';
import InventoryDetail from 'pages/Store/component/inventoryDetail';
import ToolFrame from 'pages/Store/ToolFrame';
import PdfCustomPage from 'pages/pdf';
import FreePDF from 'pages/pdf/pdfFree';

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
  const params = new URLSearchParams(new URL(window.location.href).search);
  const code1 = params.get("code");

  const handleCallback = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const state = urlParams.get('state');

    // Verify state
    // const savedState = sessionStorage.getItem('google_oauth_state');

    if (code) {
      try {
        const response = await fetch(`${API_URL}/api/v1/google/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ code, state })
        });

        const data = await response.json();
        if (data.status) {
          localStorage.setItem('token', data.data.access_token);
          // localStorage.setItem('user', JSON.stringify(data.data.info))
          // window.location.href = '/';
          const res2 = await mixGetV1(`/api/v1/be/user/${data.data.info.id}`)

          if (res2.status) {
            localStorage.setItem('user', JSON.stringify(res2.data))

            // message.success('Login successful!');
            window.location.reload()
          }
        }
      } catch (error) {
        console.error('Login error:', error);
      }
    }
  };

  useEffect(() => {
    const notLogin = ['/login', '/sign-up', '/forget-password', '/reset-password', '/verify-otp']
    if (notLogin.includes(location.pathname) === false && !token && code1) {
      handleCallback()
      return
    }
    if (notLogin.includes(location.pathname) === false && !token && !code1) {
      navigate('/sign-up')
    }
    if (notLogin.includes(location.pathname) === true && token) {
      navigate('/')
    }
    setCheckLogin(true)

  }, [navigate, location.pathname, token, code1])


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
            <Route path='/verify-otp' element={<OTPPage />} />
            <Route path='/academy' element={<Academy />} />

            <Route path='/profile' element={<Profiles />} />
            <Route path=':tradePlatform/account-live-metrix/:id' element={<AccountLiveMetriX />} />
            <Route path=':tradePlatform/account-metrix/:id' element={<AccountMetriXImport />} />
            <Route path='/accounts-overview' element={<AccountsOverview />} />
            <Route path='/accounts-overview/matrix-risk-reward' element={<MaTrixRiskReward />} />
            <Route path='/free-trial' element={<FreeTrial />} />
            <Route path='/manager' element={<AccountManager />} />
            <Route path='/profile/account' element={<AccountInfoPage />} />
            <Route path='/profile/security' element={<AccountSecurityoPage />} />
            <Route path='/profile/teams' element={<AccountTeams />} />
            <Route path='/profile/teams/:team' element={<TeamDetails />} />
            <Route path='/profile/inventory' element={<StoreUserInventory />} />
            <Route path='/profile/inventory/:id' element={<InventoryDetail />} />
            <Route path='/equity-simulator' element={<EquitySimulator />} />
            <Route path="/TBI" element={<Numerology />} />
            <Route path="/TBI/:slug/:id" element={<DetailStar />} />
            <Route path="/numerologist" element={<Numerologist />} />
            <Route path="/numerologist-products" element={<NumberlogistProduct />} />
            <Route path="/numerologist-products/:id" element={<ProductDetail />} />
            <Route path=":tradePlatform/behavioral-performance/:id" element={<BehavioralPerformance />} />
            <Route path="/api/v1/telegram/callback" element={<TelegramCallback />} />
            <Route path='/callback-login' element={<CallbackLogin />} />
            <Route path='/notifications' element={<NotificationMainPage />} />
            <Route path='/notifications/:id' element={<NotificationDetailPage />} />
            <Route path='/profile/affiliate' element={<Affiliate />} />
            <Route path='/stores' element={<MainStorePage />} />
            <Route path='/stores/:id' element={<StoreProductDetail />} />
            <Route path="/stores/view/:id" element={<ToolFrame />} />
            <Route path='/TBI_pdf' element={<FreePDF/>} />
          </Routes >
        }

        <LumirChatWidget />
      </AccountProvider>
    </>
  )
}


export default App
