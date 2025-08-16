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
						Forgot Password?
					</Typography.Title>
					<Text className="block text-center text-gray-800 mb-6 w-fit mx-auto">
						Submit your email and follow instructions
					</Text>
					<Form
						name='forgetpass-form'
						layout="vertical"
						initialValues={{ remember: true }}
						size='large'
						>
							<Form.Item>
								<Input
									placeholder="Enter email"
								/>
							</Form.Item>

							<Form.Item>
								<Button  onClick={handleSubmit} type="primary" htmlType="submit" block className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700">
									Reset Password	
								</Button>
							</Form.Item>
						</Form>
				</Card>
			): (
				<Card className="card-custom card-custom-forget">
					<Typography.Title level={2} className="text-center text-gray-800 mb-6">
						Check Your Email
					</Typography.Title>
					<Text className="block text-center text-gray-800 mb-6 w-fit mx-auto sub-title">
						We’ve sent instructions on how to reset your password to <strong>xxx@gmail.com</strong>
					</Text>
					<Text italic className="block text-center text-gray-800 mb-6 w-fit mx-auto">
						Email not received?&nbsp;
						<Link className='link' to='/sign-up'>Resend</Link>
					</Text>
				</Card>
			)}
		</div>
	);
}

export default ForgetPassword;
