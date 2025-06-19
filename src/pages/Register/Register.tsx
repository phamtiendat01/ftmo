import {
  CloseCircleOutlined,
} from '@ant-design/icons';

import { Button, Form } from 'antd';
import React, { useEffect, useState } from 'react';
import RegisterStep from './step';
import LeftNarrowIcon from 'components/Icon/LeftNarrowIcon';
import OTPBox from './optBox';
import SetPasswordRegister from './setPassword';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { mixPostV2 } from 'services/mixin';
import HeaderAuthen from 'components/HeaderAuthen';
import { SITE_ID } from 'env';

const OTPRegister = () => {
    const [searchParams] = useSearchParams();
    const location = useLocation();
    const [otp, setOtp] = useState('');
    const handleOtpChange = (newOtp: string) => {
        setOtp(newOtp);
    }
    const [step, setStep] = React.useState(Number(searchParams.get("step")));
    const [timeReset, setTimeReset] = React.useState(59);
    const [isResetTime, setIsResetTime] = useState<boolean>(false)
    const [isOutTime, setIsOutTime] = useState<boolean>(false)
    const [timeResetCounter, setTimeResetCounter] = React.useState(0);
    const [phoneNumber, setPhoneNumber] = React.useState<string>('');
    const [selectedOption, setSelectedOption] = useState<number>(0)
    const [textShow, setTextShow] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const onFinishFailed = (errorInfo: any) => {
        console.log('Form failed:', errorInfo);
    };

    useEffect(() => {
        const step2 = searchParams.get("step")

        if (step) {
            setStep(Number(step2))
        }
    },  [])

    const checkOptionSelected = () => {
        setIsLoading(true)

        if (selectedOption === 1) {
            setStep(1)
            setTextShow('Zalo số: ')
        } else if (selectedOption === 2) {
            setStep(1)
            setTextShow('số điện thoại: ')
        } else if (selectedOption === 3) {
            setTextShow('email: ')
            registerMerchant()
        } else {
            toast.error('Vui lòng chọn phương thức gửi mã OTP');
            setIsLoading(false)
        }
    }

    const sendOtpAgain = async() => {
        setIsLoading(true)
        setIsOutTime(false)
        setOtp('')
        setIsOutTime(false)

        const res = await mixPostV2('/api/v1/users/check-email', {
            site_id: SITE_ID,
            email: phoneNumber,
            is_resend_otp: 1,
        })

        if (res.status) {
            toast.success('Đã gửi lại mã OTP');
            resetTimer()
            setIsLoading(false)
            setIsResetTime(false)
        } else {
            toast.error('Đã xảy ra lỗi, vui lòng gửi lại thông tin')
            setIsLoading(false)
        }
    }

    useEffect(() => {
        checkOtp()
    }, [otp])

    const checkOtp = async() => {
      if (otp.length === 6 && timeReset > 0) {
        const res = await mixPostV2('/api/v1/users/check-otp', {
            site_id: SITE_ID,
            email: phoneNumber,
            otp: otp,
        })
        
        if (res.status) {
            setStep(2)
        } else {
            toast.error('Mã OTP đã sai, vui lòng nhập lại')
            resetTimer()
        }
      } else if (timeReset === 0) {
        setIsOutTime(true)
      }
    }

    useEffect(() => {
        if (step === 1 && !isResetTime) {
            setTimeReset(59)
            setIsResetTime(true)
            setIsOutTime(false)
        }
    }, [step, isResetTime])

    const registerMerchant = async() => {
        const res = await mixPostV2('/api/v1/users/check-email', {
            site_id: SITE_ID,
            email: phoneNumber,
        })

        if (res.status) {
            setStep(1)
        } else {
            if (res.error.user_exists) {
                toast.error('Tài khoản này đã tồn tại, vui lòng chọn email khác!');
            }
        }

        setIsLoading(false)
    }

    useEffect(() => {
        // Extract phone number from URL: /dang-ky/phonenumber/xacminh
        const searchParams = new URLSearchParams(location.search);
        const token = searchParams.get('token');
        // const pathParts = window.location.pathname.split('/');
        // const phoneIndex = pathParts.findIndex(part => part === 'dang-ky') + 1;
        // if (phoneIndex > 0 && pathParts.length > phoneIndex) {
            // setPhoneNumber(decodeURIComponent(pathParts[phoneIndex]));
            // setPhoneNumber(token)
        // }
        if (token) {
            setPhoneNumber(token)
        }
    }, []);
    const onFinishMethod = (values: any) => {
        console.log('Phương pháp xác minh được chọn:', values.method);
        setStep(0);
    };

    function handlePasswordSubmit(password: string) {
        console.log('Password submitted:', password);
        setTimeReset(5);

    }
    function resetTimer() {
        setTimeReset(59);
        setTimeResetCounter(prev => prev + 1);
    }
    React.useEffect(() => {
        const timer = setInterval(() => {
            setTimeReset(prev => {
                if (prev <= 0) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [timeResetCounter]);

    React.useEffect(() => {
        if (step === 3 && timeReset === 0) {
            window.location.href = '/seller-wellcome';
        }
    }, [step, timeReset]);
    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <HeaderAuthen title='Đăng ký' />
            {/* Main Content */}
            <div className='flex flex-col'
                style={{ height: 'calc(100vh - 80px)' }}
            >
                <RegisterStep stepI={step} />
                {
                    step === 0 && (
                        <div className="flex-1 flex items-center justify-center w-full">
                            <div className="bg-white p-8 w-[500px] shadow-lg">
                                <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Chọn phương pháp xác minh</h2>
                                <p style={{ fontSize: '14px', textAlign: 'center' }} className="text-gray-600 text-sm mb-6 text-center">
                                    Chọn một trong các phương thức bên dưới để gửi mã xác minh đến
                                </p>
                                <p style={{ textAlign: 'center' }}>{phoneNumber}</p>

                                <Form
                                    name="method"
                                    onFinish={onFinishMethod}
                                    onFinishFailed={onFinishFailed}
                                    layout="vertical"
                                    className="method-form"
                                >
                                    <Form.Item
                                        name="method"
                                        // rules={[{ required: true, message: 'Vui lòng chọn một phương pháp xác minh!' }]}
                                    >
                                        <div className="flex flex-col space-y-4 method-send">
                                            <div onClick={() => setSelectedOption(3)} className={`select-item ${selectedOption === 3 ? 'active' : ''}`}>
                                            <svg viewBox="0 0 40 40" fill="none" className="ZNWX_S"><path d="M0 20C0 8.954 8.954 0 20 0s20 8.954 20 20-8.954 20-20 20S0 31.046 0 20Z" fill="#08F"></path><path fillRule="evenodd" clip-rule="evenodd" d="M14.906 10.075c.367.123.659.377.862.646.674.895 1.647 2.315 2.242 3.567.404.85.178 1.738-.151 2.381-.338.659-.459 1.265-.206 1.738.368.685 1.078 1.689 1.84 2.594.377.449.756.861 1.098 1.188.355.34.625.541.786.621.142.07.37.052.9-.253.065-.037.144-.085.23-.137a9.6 9.6 0 0 1 .51-.294c.128-.067.285-.138.455-.182.17-.044.398-.073.645-.005.386.108.875.41 1.32.724.476.337 1.002.761 1.486 1.202.48.437.942.91 1.272 1.343.164.215.316.447.418.678.09.205.206.554.086.923-.209.642-.648 1.524-1.372 2.201-.749.7-1.815 1.184-3.171.918-1.947-.383-3.693-1.57-5.13-2.852-1.335-1.193-2.467-2.525-3.29-3.494l-.191-.225c-1.08-1.268-2.434-3.251-3.327-5.239-.446-.993-.792-2.021-.917-2.983-.124-.954-.041-1.931.482-2.73.73-1.116 1.361-1.78 1.875-2.146a1.366 1.366 0 0 1 1.248-.184Zm-.434 1.448c-.31.236-.8.734-1.434 1.703-.25.381-.35.945-.25 1.715.1.763.386 1.643.799 2.563.825 1.838 2.097 3.702 3.1 4.88l.186.22c.828.975 1.897 2.232 3.153 3.352 1.358 1.212 2.86 2.194 4.42 2.5.797.157 1.391-.107 1.856-.542.449-.419.76-.988.928-1.446a2.175 2.175 0 0 0-.228-.35c-.254-.334-.642-.738-1.088-1.144a14.55 14.55 0 0 0-1.343-1.085c-.365-.259-.63-.41-.775-.474-.024.01-.054.024-.094.045-.115.059-.216.12-.34.197-.094.057-.201.122-.337.2-.486.28-1.389.756-2.315.297-.373-.185-.776-.519-1.155-.88-.393-.375-.81-.83-1.211-1.308-.798-.949-1.579-2.04-2.013-2.85-.622-1.162-.194-2.377.193-3.131.226-.442.25-.803.131-1.052-.531-1.118-1.433-2.444-2.085-3.309a.527.527 0 0 0-.098-.101Zm12.785 15.014-.003-.011a.042.042 0 0 1 .003.011Z" fill="#fff"></path></svg>
                                            <p>Gửi qua email</p>
                                          </div>
                                          <div className={`select-item not-select ${selectedOption === 1 ? 'active' : ''}`} onClick={() => setSelectedOption(1)} >
                                            <img src="/zaloIcon.png" loading='lazy' alt="zaloicon" />
                                            <p>Zalo</p>
                                          </div>
                                          <div className={`select-item not-select ${selectedOption === 2 ? 'active' : ''}`} onClick={() => setSelectedOption(2)} >
                                            <svg viewBox="0 0 40 40" fill="none" className="ZNWX_S"><path d="M0 20C0 8.954 8.954 0 20 0s20 8.954 20 20-8.954 20-20 20S0 31.046 0 20Z" fill="#08F"></path><path fillRule="evenodd" clip-rule="evenodd" d="M20 10c-5.399 0-10 3.796-10 8.744 0 2.811 1.508 5.272 3.781 6.85.05.035.113.076.177.118l-.58 2.454c-.056.243.02.499.197.665.179.166.43.214.653.125l.652-.26a762.147 762.147 0 0 1 2.887-1.14l.48-.184.035-.014c.558.085 1.133.129 1.718.129 5.399 0 10-3.796 10-8.743C30 13.796 25.399 10 20 10Zm-6 18.328.228.628-.228-.628Zm1.314-2.774a.687.687 0 0 0-.297-.741l-.015-.01-.045-.027a22.84 22.84 0 0 1-.47-.304c-1.989-1.38-3.207-3.455-3.207-5.729 0-3.967 3.78-7.398 8.72-7.398 4.94 0 8.72 3.43 8.72 7.399 0 3.967-3.78 7.398-8.72 7.398-.573 0-1.132-.047-1.673-.137a.622.622 0 0 0-.297.023l-.062.021a51.462 51.462 0 0 0-.645.245 285.054 285.054 0 0 0-2.408.95l.399-1.69Zm.896-6.328a1.232 1.232 0 1 1-2.464 0 1.232 1.232 0 0 1 2.464 0Zm4.928 0a1.232 1.232 0 1 1-2.464 0 1.232 1.232 0 0 1 2.464 0Zm3.696 1.232a1.232 1.232 0 1 0 0-2.464 1.232 1.232 0 0 0 0 2.464Z" fill="#fff"></path></svg>
                                            <p>Tin nhắn SMS</p>
                                          </div>
                                        </div>
                                    </Form.Item>

                                    <Form.Item className="mt-6">
                                        <Button
                                            type="primary"
                                            size="large"
                                            disabled={isLoading}
                                            htmlType="submit"
                                            className="w-full !bg-orange-500 !hover:bg-orange-600 !border-orange-500 rounded-md font-medium"
                                            onClick={() => checkOptionSelected()}
                                        >
                                            TIẾP THEO
                                        </Button>
                                    </Form.Item>
                                </Form>

                                <ToastContainer />

                                <div className="mt-4 text-center text-sm text-gray-500">
                                    <Link
                                        to="#"
                                        className="text-orange-500 hover:underline"
                                        onClick={() => setStep(0)}
                                    >
                                        Quay lại
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )
                }
                {
                    step === 1 && (
                        <div className=" flex justify-center w-full my-8">
                            <div className="bg-white p-8 w-[500px] shadow-lg">
                                <div className="relative flex flex-row items-center justify-center mb-3">
                                    <div
                                        onClick={() => setStep(0)}
                                        className="absolute left-0 top-[10px] flex items-center w-10 cursor-pointer">
                                        <LeftNarrowIcon />
                                    </div>
                                    <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                                        Nhập mã xác minh
                                    </h2>
                                </div>

                                <div className="notice-fail" style={{ display: isOutTime ? 'flex' : 'none' }}>
                                  <CloseCircleOutlined style={{ color: '#ff424f', width: '16px', height: '16px' }} />
                                  <p>Mã xác nhận vừa nhập đã hết hạn. Vui lòng yêu cầu gửi lại mã mới</p>
                                </div>

                                <p className="text-gray-600 text-sm mb-2 text-center">
                                    Mã xác minh sẽ được gửi đến {textShow}
                                </p>
                                <p className="text-gray-600 text-sm mb-6 text-center">
                                    <span className="font-semibold">{phoneNumber}</span>
                                </p>
                                <div className='flex flex-col items-center gap-[10px]'>
                                    <OTPBox otp={otp} setOtp={handleOtpChange} />

                                    {timeReset <= 0 && (
                                        <p className="text-gray-600 text-sm mt-4 mb-2 text-center">
                                            <span onClick={() => sendOtpAgain()} style={{ cursor: isLoading ? 'not-allowed' : 'pointer', pointerEvents: isLoading ? 'none' : 'all', opacity: isLoading ? '0.3' : '1' }} className="text-orange-500 font-semibold">Gửi lại mã</span>
                                        </p>
                                    )}
                                    {timeReset > 0 && (
                                        <p className="text-gray-600 text-sm mt-4 mb-2 text-center">
                                            Chờ gửi lại mã sau{' '}
                                            <span className="text-orange-500 font-semibold">{timeReset} giây</span>
                                        </p>
                                    )
                                    }
                                    {
                                        otp.length === 6 ? (
                                            <button
                                                onClick={() => checkOtp()}
                                                className="w-full bg-orange-500 !text-white py-2 rounded hover:bg-orange-600 transition-colors"
                                                style={{ cursor: 'pointer' }}>
                                                KẾ TIẾP
                                            </button>
                                        ) : (
                                            <button className="w-full bg-orange-500 opacity-60 !text-white py-2 rounded hover:bg-orange-600 transition-colors"
                                            style={{ cursor: 'not-allowed' }}>
                                                KẾ TIẾP
                                            </button>
                                        )
                                    }
                                </div>
                                <ToastContainer />
                            </div>
                        </div>
                    )
                }
                {
                    step === 2 && (
                        <div className=" flex justify-center w-full my-8">
                            <div className="bg-white p-8 w-[500px] shadow-lg">
                                <div className="relative flex flex-row items-center justify-center mb-3">
                                    <div
                                        onClick={() => setStep(1)}
                                        className="absolute left-0 top-[10px] flex items-center w-10 cursor-pointer">
                                        <LeftNarrowIcon />
                                    </div>
                                    <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                                        Thiết lập mật khẩu
                                    </h2>
                                </div>

                                <p className="text-gray-600 text-sm mb-2 text-center">
                                    Bước cuối, thiết lập mật khẩu để hoàn tất việc đăng ký
                                </p>
                                <SetPasswordRegister onPasswordChange={(e) => handlePasswordSubmit(e)} otpData={otp} emailData={phoneNumber} setStep={setStep} />
                            </div>
                        </div>
                    )
                }
                {
                    step === 3 && (
                        <div className=" flex justify-center w-full my-8">
                            <div className="bg-white p-8 w-[500px] shadow-lg">
                                <div className="relative flex flex-row items-center justify-center mb-3">
                                    <div
                                        onClick={() => setStep(2)}
                                        className="absolute left-0 top-[10px] flex items-center w-10 cursor-pointer">
                                        <LeftNarrowIcon />
                                    </div>
                                    <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                                        Đăng ký thành công
                                    </h2>
                                </div>

                                <p className="text-gray-600 text-sm mb-2 text-center">
                                    Bạn đã đăng ký thành công tài khoản BEQ với {textShow}
                                </p>
                                <p className="text-gray-600 text-sm mb-6 text-center">
                                    <span className="font-semibold">{phoneNumber}</span>
                                </p>
                                <p className="text-gray-600 text-sm mb-6 text-center">
                                    Bạn sẽ được chuyển đến cài đặt Shop trong <span className="text-orange-500 font-semibold">{timeReset} giây</span> tới.
                                </p>
                                <Button
                                    type="primary"
                                    size="large"
                                    className="w-full !bg-orange-500 !hover:bg-orange-600 !border-orange-500 rounded-md font-medium mt-4"
                                    onClick={() => window.location.href = '/seller-wellcome'}
                                >
                                    Đi đến trang cài đặt shop
                                </Button>
                            </div>
                        </div>
                    )
                }

            </div>
        </div>
    );
}
export default OTPRegister;