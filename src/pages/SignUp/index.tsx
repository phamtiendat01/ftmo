import { Button, Card, Form, Input, Typography, message } from 'antd';
import { GoogleOutlined } from '@ant-design/icons';

import './SignUp.scss'
import { Link } from 'react-router-dom';

function SignUp() {
    return <div className="Login-page">
        <Card className="card-custom">
            <Typography.Title level={2} className="text-center text-gray-800 mb-6">
                ĐĂNG KÝ
            </Typography.Title>
            <Form
                //   form={form}
                name="login_form"
                //   onFinish={onFinish}
                layout="vertical"
                size='large'
                initialValues={{ remember: true }}
            >
                <Form.Item
                    name="name"
                    rules={[{ required: true, message: 'Vui lòng nhập Tên!' }]}
                >
                    <Input
                        // prefix={<UserOutlined className="text-gray-500" />}
                        placeholder="Họ và tên"
                        className="rounded-lg"
                    />
                </Form.Item>

                <Form.Item
                    name="phone"
                    rules={[{ required: true, message: 'Vui lòng nhập Số điện thoại!' }]}
                >
                    <Input
                        // prefix={<UserOutlined className="text-gray-500" />}
                        placeholder="Số điện thoại"
                        className="rounded-lg"
                    />
                </Form.Item>

                <Form.Item
                    name="email"
                    rules={[{ required: true, message: 'Vui lòng nhập Email!' }]}
                >
                    <Input
                        // prefix={<UserOutlined className="text-gray-500" />}
                        placeholder="Email"
                        className="rounded-lg"
                    />
                </Form.Item>

                <Form.Item
                    name="dob"
                    rules={[{ required: true, message: 'Vui lòng nhập ngày sinh!' }]}
                >
                    <Input
                        // prefix={<LockOutlined className="text-gray-500" />}
                        placeholder="Ngày sinh"
                        className="rounded-lg"
                    />
                </Form.Item>

                <Form.Item>
                    <Button type="primary" htmlType="submit" block className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700">
                        Đăng ký
                    </Button>
                </Form.Item>

                <Form.Item>
                    <Button type="primary" htmlType="submit" icon={<GoogleOutlined />} block className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700">
                        Đăng nhập bằng Google
                    </Button>
                </Form.Item>

                <div className='link-box'>
                    <Link to='/login'>Đăng nhập</Link>
                </div>

            </Form>
        </Card>
    </div>;
}

export default SignUp;