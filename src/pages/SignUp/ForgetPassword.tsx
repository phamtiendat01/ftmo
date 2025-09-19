import { Card, Form, Typography, Input, Button } from "antd";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const { Text } = Typography;

function ForgetPassword() {
	const navigate = useNavigate();

	const [isShowNotification, setisShowNotification] = useState(false)

	const handleSubmit = () => {
		setisShowNotification(true)
	}
	return (
		<div className="Login-page">
			<div className="fixed inset-0 w-full h-full -z-20">
				<video
					autoPlay
					loop
					muted
					playsInline
					className="w-full h-full object-cover"
				>
					<source src="/video/new-bg-video.mp4" type="video/mp4" />
					{/* <source src="/video/bg-video.webm" type="video/webm" /> */}
					Your browser does not support the video tag.
				</video>
			</div>
			{/* Video Overlay */}
			<div className="fixed inset-0 bg-white/10 -z-10"></div>

			<div className='absolute top-4 left-4 cursor-pointer w-38 h-12 md:w-48 md:h-22' onClick={() => navigate('/')}>
				<img className='' src='./images/logo2.png' alt='logo'/>
			</div>
			{!isShowNotification ? (
				<Card className="card-custom card-custom-forget !bg-transparent !bg-white/5 !backdrop-blur-lg">
					<Typography.Title level={2} className="text-center !text-white mb-6">
						Forgot Password?
					</Typography.Title>
					<Text className="block text-center !text-white mb-6 w-fit mx-auto">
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
				<Card className="card-custom card-custom-forget !bg-transparent !bg-white/5 !backdrop-blur-lg">
					<Typography.Title level={2} className="text-center !text-white mb-6">
						Check Your Email
					</Typography.Title>
					<Text className="block text-center !text-white mb-6 w-fit mx-auto sub-title">
						We’ve sent instructions on how to reset your password to <strong>xxx@gmail.com</strong>
					</Text>
					<Text italic className="block text-center !text-white mb-6 w-fit mx-auto">
						Email not received?&nbsp;
						<Link className='link !text-blue-500' to='/sign-up'>Resend</Link>
					</Text>
				</Card>
			)}
		</div>
	);
}

export default ForgetPassword;
