import HeaderAuthen from "components/HeaderAuthen"
import './css/style.scss'
import { Link, useNavigate } from "react-router-dom"
import { mixPostV2 } from "services/mixin";
import { DOMAIN_API } from "env";
import { toast, ToastContainer } from "react-toastify";
import './css/loginbyqr.scss'
import { useState } from "react";

const LoginByQR = () => {

  const [isShowHow, setIsShowHow] = useState<boolean>(false)

  return (
    <div className="min-h-screen bg-white">
      <HeaderAuthen title="Kênh người bán" />
      <div className="wrap-login-page">
        <div className="part-1">
          <h1>Bán hàng chuyên nghiệp</h1>
          <p>Quản lý shop của bạn một cách hiệu quả hơn trên BEQ với BEQ - Kênh Người bán</p>
          <img src="/loginpageimg.png" loading="lazy" alt="" />
        </div>

        <div className="part-2">
          <div className="flex flex-col justify-center z-10">
            <div className="bg-white p-[30px] w-[400px] shadow-lg">
              <div className="wrap-title-login mb-6" style={{ gap: '16px' }}>
                <h2 className="font-semibold text-gray-800 mb-6">Đăng nhập với mã QR</h2>
                <div className="wrap-qr-code">
                  <div className="bubble" style={{ width: '120px' }}>Đăng nhập với mật khẩu</div>
                  <Link to='/dang-nhap'>
                    <svg width="40" height="40" fill="none" className="iYMG9v"><g clip-path="url(#clip0)"><rect x="1.5" y="1.5" width="37" height="28" rx="2.5" stroke="#BF9B30" stroke-width="3"></rect><path stroke="#BF9B30" stroke-width="3" d="M22 38.5h11"></path><path stroke="#BF9B30" stroke-width="10" d="M21 29v9"></path><path fill="#fff" d="M-12.28 0l43.933 43.933-22.72 22.72L-35 22.72z"></path><path d="M10.997 16.545l-2.76-.782.519-1.591 2.733 1.098-.176-3.067h1.723l-.176 3.129 2.663-1.081.519 1.608-2.813.783 1.846 2.338-1.397.993-1.6-2.567-1.582 2.479-1.397-.95 1.898-2.39zm8.156 0l-2.76-.782.52-1.591 2.732 1.098-.175-3.067h1.722l-.175 3.129 2.663-1.081.518 1.608-2.812.783 1.845 2.338-1.397.993-1.6-2.567-1.582 2.479-1.397-.95 1.898-2.39zm8.157 0l-2.76-.782.518-1.591 2.734 1.098-.176-3.067h1.723l-.176 3.129 2.663-1.081.519 1.608-2.813.783 1.846 2.338-1.398.993-1.6-2.567-1.581 2.479-1.398-.95 1.899-2.39z" fill="#BF9B30"></path></g><defs><clipPath id="clip0"><path fill="#fff" d="M0 0h40v40H0z"></path></clipPath></defs></svg>
                  </Link>
                </div>
              </div>

              <div className="wrap-qr-code-img">
                <img src="/qrtest.png" alt="" />
              </div>

              <div className="wrap-h3-h4">
                <h3>Quét mã QR bằng ứng dụng Shopee</h3>
                <h4 onClick={() => setIsShowHow(true)}>Làm thế nào để quét mã?</h4>
              </div>

              <div className="wrap-trans-login">
                <p>Bạn mới biết đến BEQ? <Link to='/dang-ky'>Đăng ký</Link></p>
              </div>
            </div>
          </div>

          {/* <Link className="second-login" to='/'>
            <span>Đăng nhập với tài khoản Chính/Phụ</span>
            <svg width="12" height="12" viewBox="0 0 11 11" role="img" className="F1X7oO"><path stroke="none" d="m2.5 11c .1 0 .2 0 .3-.1l6-5c .1-.1.2-.3.2-.4s-.1-.3-.2-.4l-6-5c-.2-.2-.5-.1-.7.1s-.1.5.1.7l5.5 4.6-5.5 4.6c-.2.2-.2.5-.1.7.1.1.3.2.4.2z"></path></svg>
          </Link> */}

          <div className={`how-to-scan ${isShowHow ? 'show' : ''}`}>
            <div className="wrap-title">
              <p>Làm thế nào để quét mã?</p>
              <svg onClick={() => setIsShowHow(false)} fill="none" viewBox="0 0 11 11" className="BXu7vf"><path fill="#757575" stroke="#757575" stroke-width=".5" d="M6.677 6l4.183-4.182a.48.48 0 00-.677-.678L6 5.323 1.817 1.14a.479.479 0 10-.677.678L5.323 6 1.15 10.172a.479.479 0 00.677.677L6 6.677l4.172 4.172a.479.479 0 10.677-.677L6.677 6z"></path></svg>
            </div>
            <img src="/howtoscanimg.png" loading="lazy" alt="" />
            <p className="intro">Nhấn vào biểu tượng quét mã trên ứng dụng Shopee để mở trình quét mã QR</p>
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  )
}

export default LoginByQR