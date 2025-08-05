import { Button, Card, Form, Input, Typography, message,Checkbox  } from 'antd';

const { Text } = Typography;
function NewPassword() {
	return ( 
		<div className="Login-page">
	  <Card className="card-custom">
		<Typography.Title level={2} className="text-center text-gray-800 mb-6">
			ĐẶT LẠI MẬT KHẨU
		</Typography.Title>
		<Form
		  name="login_form"
		  layout="vertical"
		  initialValues={{ remember: true }}
		  size='large'
		>
		  <Form.Item
			name="password"
			rules={[{ required: true, message: 'Vui lòng nhập mật khẩu mới!' }]}
		  >
			<Input.Password
			  // prefix={<UserOutlined className="text-gray-500" />}
			  placeholder="Nhập mật khẩu mới"
			  className="rounded-lg"
			/>
		  </Form.Item>

		  <Form.Item
			name="cofirm_password"
			rules={[{ required: true, message: 'Vui lòng xác nhận mật khẩu mới!' }]}
		  >
			<Input.Password
			  // prefix={<LockOutlined className="text-gray-500" />}
			  placeholder="Xác nhận mật khẩu mới"
			  className="rounded-lg"
			/>
		  </Form.Item>

		  <Form.Item>
			<Button type="primary" htmlType="submit" block className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700">
			   Đổi mật khẩu
			</Button>
		  </Form.Item>

		<Text italic className="block text-center text-gray-800 mb-6 w-fit mx-auto">
				Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua thông báo này.
		</Text>
		</Form>
	  </Card>
	</div>
	 );
}

export default NewPassword;