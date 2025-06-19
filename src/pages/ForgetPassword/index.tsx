import { Button, Form, Input, Modal } from 'antd'
import './css/style.scss'
import HeaderAuthen from "components/HeaderAuthen"
import { useState } from 'react'
import {
  CloseCircleOutlined,
} from '@ant-design/icons';
import { mixPostV2 } from 'services/mixin';
import FooterAuthen from 'components/FooterAuthen';
import { SITE_ID } from 'env';
import { useNavigate } from 'react-router-dom';

const ForgetPassword = () => {
  const navigate = useNavigate()

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [getEmail, setGetEmail] = useState<string>('')
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [noticeLabel, setNoticeLabel] = useState<string>('')

  const getDataEmail = async(values: any) => {
    const res = await mixPostV2('/api/v1/users/send-reset-token', {
      site_id: SITE_ID,
      email: values.email,
      is_send_mail: 0,
    })

    if (res.status) {
      showModal()
      setGetEmail(values.email)
    } else {
      if (res.error.user_not_found) {
        setNoticeLabel('Xin vui lòng thử lại với số điện thoại hoặc email khác')
      }
    }
    // window.location.pathname = `/quen-mat-khau/${values.email}/xacminh`
  }

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Form failed:', errorInfo);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const otherFuncs = () => {
    window.location.href = `/nhap-lai-mat-khau?token=${getEmail}&step=0`
  }

  const sendEmailPopup = async() => {
    if (getEmail) {
        const res = await mixPostV2('/api/v1/users/send-reset-token', {
        site_id: SITE_ID,
        email: getEmail,
        is_send_mail: 1,
      })

      if (res.status) {
        window.location.href = `/nhap-lai-mat-khau?token=${getEmail}&step=1`
      }
    }
  }

  const backPage = () => {
    navigate(-1)
  }

  return(
    <div className="min-h-screen bg-white">
      <HeaderAuthen title="Đặt lại mật khẩu" />
      <div className="wrap-form-forget">
        <div className="form-forget">
          <div className="head-form">
            <button onClick={backPage} style={{ cursor: 'pointer' }}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
              </svg>
            </button>
            <h1>Đặt lại mật khẩu</h1>
          </div>

          <div className="main-form">
            <div className="notice-fail" style={{ display: noticeLabel ? 'flex' : 'none' }}>
              <CloseCircleOutlined style={{ color: '#ff424f', width: '16px', height: '16px' }} />
              <p>{noticeLabel}</p>
            </div>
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
                <Input size="large" onClick={() => setNoticeLabel('')} placeholder="Nhập email đã đăng ký" style={{ borderRadius: '2px' }} className="" />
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
          </div>

          <Modal
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
            footer={null}
          >
            <p>Chúng tôi sẽ gửi mã xác nhận qua email: {getEmail}</p>
            <div className="group-btns">
              <button onClick={() => setIsModalOpen(false)} className='cancel'>Hủy bỏ</button>
              <button className='other-funcs' onClick={() => otherFuncs()}>Các phương thức khác</button>
              <Button disabled={isLoading} onClick={() => sendEmailPopup()} className='send-otp'>Gửi đến email</Button>
            </div>
          </Modal>
        </div>
      </div>
      <FooterAuthen />
    </div>
  )
}

export default ForgetPassword