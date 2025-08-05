import { Card, Form, Typography, Input, Button } from "antd";
import { useState } from "react";
import { Link } from "react-router-dom";

const { Text } = Typography;

function ForgetPassword() {
	const [isShowNotification, setisShowNotification] = useState(false)

	const handleSubmit = () => {
		setisShowNotification(true)
	}
	return (
		<div className="Login-page">
			{!isShowNotification ? (
				<Card className="card-custom card-custom-forget">
					<Typography.Title level={2} className="text-center text-gray-800 mb-6">
						QUÊN MẬT KHẨU
					</Typography.Title>
					<Text className="block text-center text-gray-800 mb-6 w-fit mx-auto">
						Nhập email và làm theo hướng dẫn của chúng tôi
					</Text>
					<Form
						name='forgetpass-form'
						layout="vertical"
						initialValues={{ remember: true }}
						size='large'
						>
							<Form.Item>
								<Input
									placeholder="Email"
								/>
							</Form.Item>

							<Form.Item>
								<Button  onClick={handleSubmit} type="primary" htmlType="submit" block className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700">
									Gửi
								</Button>
							</Form.Item>
						</Form>
				</Card>
			): (
				<Card className="card-custom card-custom-forget">
					<Typography.Title level={2} className="text-center text-gray-800 mb-6">
						VUI LÒNG KIỂM TRA EMAIL
					</Typography.Title>
					<Text className="block text-center text-gray-800 mb-6 w-fit mx-auto sub-title">
						Chúng tôi đã gửi hướng dẫn đặt lại mật khẩu vào email <strong>xxx@gmail.com</strong>
					</Text>
					<Text italic className="block text-center text-gray-800 mb-6 w-fit mx-auto">
						Không nhận được email?&nbsp;
						<Link className='link' to='/login'>Gửi lại</Link>
					</Text>
				</Card>
			)}
		</div>
	);
}

export default ForgetPassword;
