import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, Form, Input, Typography, message,Checkbox  } from 'antd';
import { UserOutlined, LockOutlined, GoogleOutlined,MailOutlined } from '@ant-design/icons';
import './styles.scss'
import { mixPostV1 } from 'services/mixin'

const LoginPage = () => {
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    const res = await mixPostV1('/api/v1/be/login', {
      email: values.email,  
      password: values.password,
    });

    if(res.status) {
      localStorage.setItem('token', res.data.access_token);
      localStorage.setItem('user', JSON.stringify(res.data.info));
      message.success('Login successful!');
      window.location.href = '/accounts-overview'; // Redirect to accounts overview page
      return;
    } else {
      message.error('Login failed, please try again!');
      return;
    }
  };

  return (
      <div className="form-signup">
        {/* <Typography.Title level={2} className="text-center text-gray-800 mb-6">
          ĐĂNG NHẬP
        </Typography.Title> */}
        <Form
          form={form}
          name="login_form"
          onFinish={onFinish}
          layout="vertical"
          initialValues={{ remember: true }}
          size='large'
        >
          <Form.Item
            name="email"
            label='Email'
            rules={[{ required: true, message: 'Email is required!' }]}
          >
            <Input
              prefix={<MailOutlined className="text-gray-500" />}
              placeholder="Enter your email address"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label='Password'
            rules={[{ required: true, message: 'Password is required!' }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-500" />}
              placeholder="Enter your password"
              className="rounded-lg"
            />
          </Form.Item>

           <div className='remember-forgot'>
              <Checkbox>Remember me</Checkbox>
              <Link to='/forget-password' className='text-blue-600'>Forgot password?</Link>
          </div>
          
          <Form.Item>
            <Button type="primary" htmlType="submit" block className="btn-submit">
              Sign In
            </Button>
          </Form.Item>

          {/* <div className='link-box'>
              <Link to='/sign-up'>Đăng ký</Link>
          </div> */}

          {/* <Form.Item>
              <Button type="primary" htmlType="submit" icon={<GoogleOutlined />} block className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700">
                  Đăng nhập bằng Google
              </Button>
          </Form.Item> */}

         

          
        </Form>
      </div>
    // <div className="Login-page">
    // </div>
  );
};

export default LoginPage;
