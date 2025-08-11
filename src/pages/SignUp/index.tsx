import { Button, Card, Form, Input, Typography, message } from 'antd';
import { Link } from 'react-router-dom';
import FormSignUp from './FormSignUp';
import './SignUp.scss'
import LoginPage from 'pages/Login';
import { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const { Text } = Typography;


function SignUp() {
	const [activeIndex, setActiveIndex]=useState(0)
	const [regisSuccess, setRegisSuccess] = useState<number>(0)

	const handleClick = (index:number)=>{
		setActiveIndex(index)
	}

	useEffect(() => {
		if (regisSuccess > 0) {
			toast.success("Đăng ký thành công!", {
				position: "top-right",
				autoClose: 3000,
				hideProgressBar: false,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				theme: "colored",
			})
		}
	}, [regisSuccess])

	return <div className="sign-up-page">
			{/* <div className='logo-box'>
				<img className='logo' src='./images/logo-lumir-trang_dark.svg' alt='logo'/>
			</div> */}
			<div className='signUp-container'>
				<div className='intro'>
					<button className='bg-blue-100 flex py-2 px-6 mb-4 btn-destiny'>
						<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path>
						</svg>
						<span>Discover your destiny</span>
					</button>
					<h2 className='mb-4 title-main'>
						Start your journey to
						<span className='bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block'>Trading Success</span>
					</h2>
					<p className='text-lg text-gray-600 leading-relaxed'>
						Numerology is the science that studies the relationship between numbers and financial success. Register to discover the secrets of your trading personality, lucky timing, and investment strategies that suit you.
					</p>
					<div className='grid grid-cols-2 gap-4 intro-info'>
						<div className='bg-white rounded-xl p-6 shadow-sm border border-gray-100'>
							<div className='w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3'>
								<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
									<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
								</svg>
							</div>	
							<h3 className='text-title mb-2'>Trading Personality Analysis</h3>
							<p className='text-gray-600 text-sm'>Discover the trading style that suits you</p>
						</div>
						<div className='bg-white rounded-xl p-6 shadow-sm border border-gray-100'>
							<div className='w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3'>
								<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
									<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path>
								</svg>
							</div>
							<h3 className='text-title mb-2'>Lucky Timing</h3>
							<p className='text-gray-600 text-sm'>Identify favorable financial cycles for trading</p>
						</div>
					</div>
				</div>
				<Card className="card-custom">
					<div className='btn-box mb-6'>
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
						<Typography.Title level={2} className="text-center text-title mb-6">
							{activeIndex===0 && 'Welcome Lumir'}
							{activeIndex===1 && 'Create Account'}
						</Typography.Title>
						<Text className="block text-center text-sub-title mb-6 w-fit mx-auto">
							{activeIndex===0 && 'Sign in to continue your numerology journey'}
							{activeIndex===1 && 'Create an account to start your journey to Trading success'}
						</Text>
					</div>
					<div className='form'>
						{activeIndex===0 && <LoginPage/>}
						
						{activeIndex===1 && <FormSignUp setActiveIndex={setActiveIndex} setRegisSuccess={setRegisSuccess} regisSuccess={regisSuccess}/>}
					</div>
					{activeIndex===0 && (
						<div className='link-box'>
								<p>Don't have an account?</p>
								<p className='text-blue-600' onClick={()=>setActiveIndex(1)}>Create account</p>
						</div>
					)}
					{activeIndex===1 && (
						<div className='link-box'>
								<p>Already have an account?</p>
								<p className='text-blue-600' onClick={()=>setActiveIndex(0)}>Sign in now</p>
						</div>
					)}
				</Card>
				<ToastContainer />
			</div>
			
	</div>;
}

export default SignUp;