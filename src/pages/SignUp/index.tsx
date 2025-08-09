import { Button, Card, Form, Input, Typography, message } from 'antd';
import FormSignUp from './FormSignUp';
import './SignUp.scss'
import LoginPage from 'pages/Login';
import { useState } from 'react';
const { Text } = Typography;


function SignUp() {
	const [activeIndex, setActiveIndex]=useState(0)

	const handleClick = (index:number)=>{
		setActiveIndex(index)
	}
	return <div className="sign-up-page">
			<div className='info'>
				<h1>Noi dung sign up</h1>
			</div>
			<Card className="card-custom">
				<div className='btn-box'>
					<button
						onClick={()=>handleClick(0)}
						className={activeIndex===0 ? 'active':''}
					>
						Sign In
					</button>
					<button
						onClick={()=>handleClick(1)}
						className={activeIndex===1 ? 'active':''}
					>
						Create Account
					</button>
				</div>
				<div className='text-sub'>
					<Typography.Title level={2} className="text-center text-gray-800 mb-6">
						{activeIndex===0 && 'Welcome Back'}
						{activeIndex===1 && 'Create Account'}
					</Typography.Title>
					<Text italic className="block text-center text-gray-800 mb-6 w-fit mx-auto">
						{activeIndex===0 && 'Sign in to continue your numerology journey'}
						{activeIndex===1 && 'Create an account to start your journey to Trading success'}
					</Text>
				</div>
				{activeIndex===0 && <LoginPage/>}
				
				{activeIndex===1 && <FormSignUp setActiveIndex={setActiveIndex}/>}
			</Card>
			
	</div>;
}

export default SignUp;