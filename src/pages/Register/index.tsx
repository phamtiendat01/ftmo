import React, { useState } from 'react';
import { Button, Input, Divider, Form, Modal } from 'antd';
import {
  ShoppingOutlined,
  GiftOutlined,
  TruckOutlined,
  FacebookOutlined,
  GoogleOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import './styles.scss'
import { mixPostV2 } from 'services/mixin';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import FooterAuthen from 'components/FooterAuthen';
import HeaderAuthen from 'components/HeaderAuthen';
import { SITE_ID } from 'env';

const RegisterPage: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [getEmail, setGetEmail] = useState<string>('')
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [verificationCode, setVerificationCode] = useState<string>('');
  const [formStep, setFormStep] = useState<number>(1); // 1: Form đăng ký, 2: Form chọn phương pháp xác minh
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false)

   const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const onFinishPhone = (values: any) => {
    console.log('Form submitted with values:', values);
    setPhoneNumber(values.phone);
    window.location.pathname = `/dang-ky/${values.phone}/xacminh`
  };

  const getDataEmail = (values: any) => {
    setGetEmail(values.email)
    showModal()
    // window.location.pathname = `/dang-ky/${values.email}/xacminh`
  }

  const sendEmailPopup = () => {
    if (getEmail) {
      registerMerchant()
    }
  }

  const otherFuncs = () => {
        // window.location.href = `/dang-ky/${getEmail}/xacminh?step=0`
        window.location.href = `/kich-hoat-tai-khoan?token=${getEmail}&step=0`
  }

  const registerMerchant = async() => {
    setIsLoading(true)

    const res = await mixPostV2('/api/v1/users/check-email', {
        site_id: SITE_ID,
        email: getEmail,
    })

    if (res.status) {
      window.location.href = `/kich-hoat-tai-khoan?token=${getEmail}&step=1`
    } else {
      setIsModalOpen(false)
      if (res.error.user_exists) {
          toast.error('Tài khoản này đã tồn tại, vui lòng chọn email khác!');
      }
    }

    setIsLoading(false)
  }

  const onFinishCode = (values: any) => {
    setVerificationCode(values.code);
    setIsModalVisible(false);
    console.log('Mã xác minh:', values.code);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Form failed:', errorInfo);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleOtherMethods = () => {
    setIsModalVisible(false); // Đóng modal
    setFormStep(2); // Chuyển sang form chọn phương pháp xác minh
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <HeaderAuthen title='Đăng ký' />

      {/* Main Content */}
      <div className="flex min-h-[calc(90vh-80px)] justify-center bg-[rgb(253,250,247)]">
        <div className="flex max-w-[1040px] w-full">
          <>
            {/* Background Illustration */}
            <div className="absolute inset-0">
              <div
                style={{
                  backgroundImage: 'url("/bgregis.png")',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center center',
                  height: '68%',
                  width: '100%',
                  marginTop: '80px',
                }}
              ></div>
            </div>
            {/* Left Side - Marketing Content */}
            <div className="flex-1 flex flex-col justify-center relative overflow-hidden">
              <div className="relative z-10 max-w-[445px]">
                <div className="mb-8">
                  <div className="text-orange-500 font-medium text-2xl">BEQ Việt Nam</div>
                  <h1 className="text-3xl font-bold text-orange-500 leading-tight">
                    Trở thành Người bán
                    <br />
                    ngay hôm nay
                  </h1>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0 mt-1">
                      <ShoppingOutlined className="text-orange-500" />
                    </div>
                    <p className="text-gray-700">Nền tảng thương mại điện tử hàng đầu Đông Nam Á và Đài Loan</p>
                  </div>

                  <div className="flex items-end space-x-4">
                    <div className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0 mt-1">
                      <GiftOutlined className="text-orange-500" />
                    </div>
                    <p className="text-gray-700">Phát triển trở thành thương hiệu toàn cầu</p>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0 mt-1">
                      <TruckOutlined className="text-orange-500" />
                    </div>
                    <p className="text-gray-700">Dẫn đầu lượng người dùng trên ứng dụng mua sắm tại Việt Nam</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Registration Form */}
            <div className="flex flex-col justify-center z-10">
              <div className="bg-white p-8 w-96 max-h-[420px] shadow-lg">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Đăng ký</h2>

                <Form
                  name="register"
                  onFinish={getDataEmail}
                  onFinishFailed={onFinishFailed}
                  layout="vertical"
                  className="register-form"
                >
                  {/* <Form.Item
                    name="phone"
                    rules={[
                      { required: true, message: 'Vui lòng nhập số điện thoại!' },
                      {
                        pattern: /^[0-9]{10,11}$/,
                        message: 'Số điện thoại phải là số và có 10-11 chữ số!',
                      },
                    ]}
                  >
                    <Input size="large" placeholder="Số điện thoại" className="" />
                  </Form.Item> */}

                  <Form.Item
                    name="email"
                    rules={[
                      { required: true, message: 'Vui lòng nhập email!' },
                      {
                        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Email không hợp lệ! (Ví dụ: example@email.com)',
                      },
                    ]}
                  >
                    <Input size="large" placeholder="Nhập email đăng ký" className="" />
                  </Form.Item>

                  <Form.Item>
                    <Button
                      type="primary"
                      size="large"
                      htmlType="submit"
                      className="w-full !bg-orange-500 !hover:bg-orange-600 !border-orange-500 rounded-md font-medium"
                    >
                      TIẾP THEO
                    </Button>
                  </Form.Item>
                </Form>

                <Modal
                  closable={{ 'aria-label': 'Custom Close Button' }}
                  open={isModalOpen}
                  onOk={handleOk}
                  onCancel={handleCancel}
                  footer={null}
                >
                  <p>Chúng tôi đã gửi mã xác nhận qua email: {getEmail}</p>
                  <div className="group-btns">
                    <button onClick={() => setIsModalOpen(false)} className='cancel'>Hủy bỏ</button>
                    <button className='other-funcs' onClick={() => otherFuncs()}>Các phương thức khác</button>
                    <Button disabled={isLoading} onClick={() => sendEmailPopup()} className='send-otp'>Gửi đến email</Button>
                  </div>
                </Modal>

                <ToastContainer />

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

                <div className="mt-6 text-xs text-gray-500 leading-relaxed text-center">
                  Bằng việc đăng ký, bạn đã đồng ý với BEQ về{' '}
                  <a href="#" className="text-orange-500 hover:underline">
                    Điều khoản dịch vụ
                  </a>{' '}
                  &{' '}
                  <a href="#" className="text-orange-500 hover:underline">
                    Chính sách bảo mật
                  </a>
                </div>

                <div className="mt-4 text-center text-sm text-gray-500">
                  Bạn đã có tài khoản?{' '}
                  <Link to="/dang-nhap" className="text-orange-500 hover:underline">
                    Đăng nhập
                  </Link>
                </div>
              </div>
            </div>
          </>
        </div>
      </div>

      {/* Bottom Section */}
      <FooterAuthen />

      {/* Modal for Verification */}
      <Modal
        title="Xác minh"
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={500}
        centered
      >
        <Form
          name="verify"
          onFinish={onFinishCode}
          onFinishFailed={onFinishFailed}
          layout="vertical"
        >
          <p className="text-gray-600 text-base text-center !mb-10 !mt-8">
            Chúng tôi sẽ gửi mã xác minh qua Zalo đến {phoneNumber || '(+84)'}
          </p>

          <div className="flex justify-between">
            <Button
              size="large"
              className="border-gray-300"
              onClick={handleCancel}
            >
              Hủy bỏ
            </Button>
            <Button
              size="large"
              className="border-gray-300"
              onClick={handleOtherMethods}
            >
              Các phương pháp khác
            </Button>
            <Button
              type="primary"
              size="large"
              className="!bg-orange-500 !hover:bg-orange-600 !border-orange-500"
            >
              Gửi đến Zalo
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default RegisterPage;