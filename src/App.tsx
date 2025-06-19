import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import 'antd/dist/reset.css'
import 'App.scss'
import Dashboard from 'pages/Dashboard'
// import Products from 'pages/Products'
import ShopReview from 'pages/ShopReview'
import Products from 'pages/Products/List'
import ProductsAdd from 'pages/Products/Add/index'
import LegalDocument from 'pages/LegalDocument'
import DangHangLoat from 'pages/Products/CongCuXuLyHangLoat/DangHangLoat'
import CapNhatThuocTinh from 'pages/Products/CongCuXuLyHangLoat/CapNhatThuocTinh'
import DanhSachDonHang from 'pages/Order/List/index'
import GiaoDichHuy from 'pages/Order/List/GiaoDichHuy'
import GiaoDichMoi from 'pages/Order/List/GiaoDichMoi'
import BanGiaoDonHang from 'pages/Order/List/BanGiaoDonHang'
import RegisterPage from 'pages/Register'
import OTPRegister from 'pages/Register/Register'
import ShopSetting from 'pages/ShopProfile/ShopSetting'
import Seller from 'pages/seller-Register'
import SellerRegisterStep from 'pages/seller-Register/Seller-registerStep'
import Profile from 'pages/Profile'
import StoreSetting from 'pages/Profile/Setting/index'
import CreateVoucher from 'pages/CreateVoucher'
import ShopFlashSaleCreate from 'pages/ShopFlashSale/Create'
import ShopFlashSaleList from 'pages/ShopFlashSale/List'
import ForgetPassword from 'pages/ForgetPassword'
import ForgetPass from 'pages/ForgetPassword/ForgetPass'
import VoucherShop from 'pages/CreateVoucher/Add/VoucherShop'
import VoucherProduct from 'pages/CreateVoucher/Add/VoucherProduct'
import VoucherProductNews from 'pages/CreateVoucher/Add/VoucherProductNews'
import VoucherProductBuyBack from 'pages/CreateVoucher/Add/VoucherProductBuyBack'
import VoucherProductFollower from 'pages/CreateVoucher/Add/VoucherProductFollower'
import Login2 from 'pages/Login2'
import LoginByQR from 'pages/Login2/LoginByQR'
import ShopPromotions from 'pages/ShopPromotions/'
import ChuongTrinhKhuyenMai from 'pages/ShopPromotions/ThemChuongTrinhKM/Create'
import AccountHealth from 'pages/AccountHealth'
import ComboKhuyenMai from 'pages/ShopPromotions/ComboKhuyenMai/Create'

import StatisticIndex from 'pages/Statistic'
import Marketing from 'pages/Marketing'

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
    const notLogin = ['/dang-nhap', '/dang-ky', '/quen-mat-khau', '/kich-hoat-tai-khoan', '/nhap-lai-mat-khau', '/dang-nhap/qr']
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
          <Route path='/dang-ky' element={<RegisterPage />} />
          <Route path='/kich-hoat-tai-khoan' element={<OTPRegister />} />
          {/* <Route path='/dang-nhap' element={<Login />} /> */}
          <Route path='/dang-nhap' element={<Login2 />} />
          <Route path='/dang-nhap/qr' element={<LoginByQR />} />
          <Route path='/quen-mat-khau' element={<ForgetPassword />} />
          <Route path='/nhap-lai-mat-khau' element={<ForgetPass />} />
          <Route path='/seller-wellcome' element={<Seller />} />
          <Route path='/seller-register' element={<SellerRegisterStep />} />
          <Route path='/' element={<Dashboard />} />
          <Route path='/products' element={<Products />} />
          <Route path='/shop-review' element={<ShopReview />} />
          <Route path='/product/add' element={<ProductsAdd />} />
          <Route path='/legal-document' element={<LegalDocument />} />
          <Route path='/dang-hang-loat' element={<DangHangLoat />} />
          <Route path='/cap-nhat-thuoc-tinh' element={<CapNhatThuocTinh />} />
          <Route path='/don-hang' element={<DanhSachDonHang />} />
          <Route path='/don-hang-huy' element={<GiaoDichHuy />} />
          <Route path='/don-hang-moi' element={<GiaoDichMoi />} />
          <Route path='/ban-giao-don-hang' element={<BanGiaoDonHang />} />
          <Route path='/shopsetting' element={<ShopSetting />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/profile/setting' element={<StoreSetting />} />
          <Route path='/create-voucher' element={<CreateVoucher />} />
          <Route path='/shop-flash-sale/create' element={<ShopFlashSaleCreate />} />
          <Route path='/shop-flash-sale/list' element={<ShopFlashSaleList />} />
          <Route path='/create-voucher/voucher-shop' element={<VoucherShop />} />
          <Route path='/create-voucher/voucher-product' element={<VoucherProduct />} />
          <Route path='/create-voucher/voucher-product-news' element={<VoucherProductNews />} />
          <Route path='/create-voucher/voucher-product-buy-back' element={<VoucherProductBuyBack />} />
          <Route path='/create-voucher/voucher-product-follower' element={<VoucherProductFollower />} />
          <Route path='/shop-promotions/list' element={<ShopPromotions />} />
          <Route path='/shop-promotions/add-chuong-trinh-km' element={<ChuongTrinhKhuyenMai />} />
          <Route path='/accounthealth' element={<AccountHealth />} />
          <Route path='/shop-promotions/add-combo-km' element={<ComboKhuyenMai />} />
          <Route path='/thong-ke' element={<StatisticIndex />} />
          <Route path='/marketing' element={<Marketing />} />
        </Routes >
      }
    </>
  )
}


export default App
