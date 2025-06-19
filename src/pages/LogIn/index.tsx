import React from 'react';
import { Button, Card, Form, Input, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import './styles.scss'
import { mixPostV2 } from 'services/mixin'

const LoginPage = () => {
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    localStorage.setItem('token', 'adminDemo')
    window.location.href = '/'
  };

  const onRegister = () => {
    window.location.href = '/dang-ky';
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
          // onFinish={onFinish}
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
            <Button
              type="default"
              block
              className="h-10 rounded-lg !text-blue-600 hover:!border-blue-700 !mt-2"
              // onClick={onRegister}
              // style={{ marginTop: 8 }}
            >
              Đăng ký
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;
