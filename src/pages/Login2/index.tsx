import HeaderAuthen from "components/HeaderAuthen"
import './css/style.scss'
import { Button, Divider, Form, Input } from "antd"
import { Link, useNavigate } from "react-router-dom"
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
} from '@ant-design/icons';
import { mixPostV2 } from "services/mixin";
import { toast, ToastContainer } from "react-toastify";
import { SITE_ID } from "env";

const Login2 = () => {
  const navigate = useNavigate()

  const getDataEmail = async (values: any) => {
    const res = await mixPostV2('/api/v1/users/login', {
      site_id: SITE_ID,
      email: values.email,
      password: values.password
    })

    if (res.status) {
      localStorage.setItem('token', res.data.access_token)
      localStorage.setItem('token_image', res.data.access_token_image)
      navigate('/')
    } else {
      if (res.error.user) {
        toast.error(res.error.user)
      } else if (res.error.password) {
        toast.error(res.error.password)
      } else {
        toast.error('Vui lòng thử lại')
      }
    }
  }

  const onFinishFailed = (errorInfo: any) => {
    console.log('Form failed:', errorInfo);
  };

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
              <div className="wrap-title-login mb-6">
                <h2 className="font-semibold text-gray-800 mb-6">Đăng nhập</h2>
                <div className="wrap-qr-code">
                  <div className="bubble">Đăng nhập với mã QR</div>
                  <Link to='/dang-nhap/qr'>
                    <svg width="40" height="40" fill="none" className="iYMG9v"><g clip-path="url(#clip0)"><path fill-rule="evenodd" clip-rule="evenodd" d="M18 0H0v18h18V0zM3 15V3h12v12H3zM18 22H0v18h18V22zm-3 15H3V25h12v12zM40 0H22v18h18V0zm-3 15H25V3h12v12z" fill="#BF9B30"></path><path d="M37 37H22.5v3H40V22.5h-3V37z" fill="#BF9B30"></path><path d="M27.5 32v-8h-3v8h3zM33.5 32v-8h-3v8h3zM6 6h6v6H6zM6 28h6v6H6zM28 6h6v6h-6z" fill="#BF9B30"></path><path fill="#fff" d="M-4.3 4l44 43.9-22.8 22.7-43.9-44z"></path></g><defs><clipPath id="clip0"><path fill="#fff" d="M0 0h40v40H0z"></path></clipPath></defs></svg>
                  </Link>
                </div>
              </div>

              <Form
                name="register"
                onFinish={getDataEmail}
                onFinishFailed={onFinishFailed}
                layout="vertical"
                className="register-form"
              >

                <Form.Item
                  style={{ marginBottom: '24px' }}
                  name="email"
                  rules={[
                    { required: true, message: 'Vui lòng nhập email!' },
                    {
                      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Email không hợp lệ! (Ví dụ: example@email.com)',
                    },
                  ]}
                >
                  <Input size="large"
                    style={{ borderRadius: '2px' }}
                    placeholder="Email"
                    className="" />
                </Form.Item>

                <Form.Item
                  name="password"
                  rules={[
                    { required: true, message: 'Vui lòng nhập Password!' },
                    {
                      pattern: /^.{8,16}$/,
                      message: 'Mật khẩu phải từ 8 đến 16 ký tự!',
                    },
                  ]}
                >
                  <Input.Password
                    placeholder="Mật khẩu"
                    size="large"
                    style={{ borderRadius: '2px' }}
                    iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  />
                </Form.Item>

                <Form.Item style={{ marginBottom: '5px' }}>
                  <Button
                    type="primary"
                    size="large"
                    htmlType="submit"
                    className="w-full !bg-orange-500 !hover:bg-orange-600 !border-orange-500 rounded-md font-medium"
                  >
                    Đăng nhập
                  </Button>
                </Form.Item>
              </Form>

              <Link className="forget-pass-class" to='/quen-mat-khau'>Quên mật khẩu</Link>

              <Divider className="my-6">
                <span className="text-gray-400 text-sm">HOẶC</span>
              </Divider>

              <div className="space-y-3 flex gap-3">
                <Button
                  size="large"
                  className="w-full flex items-center justify-center space-x-2 border-gray-300 rounded-md"
                  icon={<img src="/fblogo.webp" loading="lazy" alt="fbicon" width={22} height={22} />}
                >
                  <span style={{ transform: 'translateY(-2px)' }}>Facebook</span>
                </Button>

                <Button
                  size="large"
                  className="w-full flex items-center justify-center space-x-2 border-gray-300 rounded-md"
                  icon={<img src="/ggicon.png" loading="lazy" alt="fbicon" width={22} height={22} />}
                >
                  <span style={{ transform: 'translateY(-2px)' }}>Google</span>
                </Button>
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
        </div>
      </div>

      <ToastContainer />
    </div>
  )
}

export default Login2