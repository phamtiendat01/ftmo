import React from 'react';
import { Button, Card, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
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
    <div className="Login-page">
      <Card className="card-custom">
        <Typography.Title level={2} className="text-center text-gray-800 mb-6">
          Đăng Nhập
        </Typography.Title>
        <Form
          form={form}
          name="login_form"
          onFinish={onFinish}
          layout="vertical"
          initialValues={{ remember: true }}
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Vui lòng nhập Email!' }]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-500" />}
              placeholder="Email"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-500" />}
              placeholder="Mật khẩu"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700">
              Đăng Nhập
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;
