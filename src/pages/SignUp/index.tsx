import { Button, Card, Form, Input, Typography, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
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
	const navigate = useNavigate();

	useEffect(() => {
		if (regisSuccess > 0) {
			toast.success("Registration successful!", {
				position: "top-right",
				autoClose: 3000,
				hideProgressBar: false,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				theme: "colored",
			})
			// simulate redirecting to setup profile
			setTimeout(() => {
				navigate('/sign-up/step/personal-information');
			}, 3000);
		}
	}, [regisSuccess, navigate])

	return (
		<div className="sign-up-page relative min-h-screen overflow-hidden flex items-center justify-center px-4 py-8">
			{activeIndex===1 && 
				<div>
					
				</div>}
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

			
			{/* <div className='logo-box'>
				<img className='logo' src='./images/logo-lumir-trang_dark.svg' alt='logo'/>
			</div> */}
			<div className='signUp-container'>
				{activeIndex === 0 ? ( 
					<Card className="card-custom !p-4 !bg-transparent !bg-white/5 !backdrop-blur-lg !border !border-white/30 !shadow-2xl">
						<Typography.Title level={2} className="text-center !text-3xl text-white !mb-8">
                            Login
                        </Typography.Title>
                        
                        <div className='form'>
                            <LoginPage />
                        </div>
                        
                        <div className='flex gap-2 items-center justify-center text-white/90 mt-6'>
                            <p>Don't have an account?</p>
                            <p className='text-white font-bold cursor-pointer hover:text-white/80 transition-colors duration-200' onClick={() => setActiveIndex(1)}>Register</p>
                        </div>

					</Card>
					) : (
						<div className="flex justify-between lg:max-w-4xl mx-auto">
						<Card className="card-custom !p-4 !bg-transparent !bg-white/5 !backdrop-blur-lg !border !border-white/30 !shadow-2xl !flex-1">
							<Typography.Title level={2} className="text-center !text-3xl text-white !mb-8">
								Register
							</Typography.Title>
							<div className='form'>
								<FormSignUp setActiveIndex={setActiveIndex} setRegisSuccess={setRegisSuccess} regisSuccess={regisSuccess} />
							</div>
							<div className='flex gap-2 items-center justify-center text-white/90 mt-6'>
								<p>Already have an account?</p>
								<p className='text-white font-bold cursor-pointer hover:text-white/80 transition-colors duration-200' onClick={() => setActiveIndex(0)}>Login</p>
							</div>
						</Card>
						</div>
					)
					}
				<ToastContainer />
			</div>

		</div>
	);
}

export default SignUp;