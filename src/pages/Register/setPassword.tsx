import EyeClose from 'components/Icon/EyeClose';
import EyeOpen from 'components/Icon/EyeOpen';
import React, { useState } from 'react';
import { mixPostV2 } from 'services/mixin';
import {
  CloseCircleOutlined,
} from '@ant-design/icons';
import { SITE_ID } from 'env';
import { useNavigate } from 'react-router-dom';

interface SetPasswordRegisterProps {
    onPasswordChange: (password: string) => void;
    otpData: string
    emailData: string
    setStep: (step: number) => void
}
const SetPasswordRegister: React.FC<SetPasswordRegisterProps> = ({ onPasswordChange, otpData, emailData, setStep }) => {
    const navigate = useNavigate()
    const [password, setPassword] = React.useState('');
    const [show, setShow] = React.useState(false);
    const [checkLowerCase, setCheckLowerCase] = React.useState(false);
    const [checkUpperCase, setCheckUpperCase] = React.useState(false);
    const [checkSpecialChar, setCheckSpecialChar] = React.useState(false);
    const [checkLength, setCheckLength] = React.useState(false);
    const [isOutTime, setIsOutTime] = useState<boolean>(false)

    const createPwFunc = async() => {
        const res = await mixPostV2('/api/v1/users/update-password-by-otp', {
            site_id: SITE_ID,
            token_active: otpData,
            password: password,
            email: emailData
        })

        if (res.status) {
            const res2 = await mixPostV2('/api/v1/users/login', {
                site_id: SITE_ID,
                email: emailData,
                password: password
            })

            if (res2.status) {
                localStorage.setItem('token', res2.data.access_token)
                localStorage.setItem('token_image', res2.data.access_token_image)
                localStorage.setItem('email_seller_regis', emailData)
                setStep(3)
            }
        } else {
            if (res.error.invalid_token){
                setIsOutTime(true)
            }
        }
    }

    return (
        <div>
            <div className="notice-fail" style={{ display: isOutTime ? 'flex' : 'none' }}>
                <CloseCircleOutlined style={{ color: '#ff424f', width: '16px', height: '16px' }} />
                <p>Sai mật khẩu hoặc mã OTP</p>
            </div>
            <div style={{ width: '100%' }} className="flex flex-row items-center border border-gray-300 px-2 rounded justify-center">
                <input
                    type={show ? 'text' : 'password'}
                    onChange={(e) => {
                        const password = e.target.value;
                        setPassword(password);
                        setCheckLowerCase(/[a-z]/.test(password));
                        setCheckUpperCase(/[A-Z]/.test(password));
                        setCheckSpecialChar(/[!@#$%^&*(),.?":{}|<>]/.test(password));
                        setCheckLength(password.length >= 8 && password.length <= 16);
                    }}
                    value={password}
                    placeholder="Nhập mật khẩu mới"
                    className="w-11/12 p-3 border-none rounded mb-4 focus:outline-none focus:ring-0 "
                />
                <div onClick={() => setShow(!show)} className="cursor-pointer flex items-center justify-center w-1/12">
                    {show ? <EyeOpen /> : <EyeClose />}
                </div>
            </div>
            <div style={{ width: '100%' }} className="flex flex-col items-start justify-start mt-2">
                <p className={`text-sm text-gray-500 mb-2 ${checkLowerCase ? 'text-green-500' : 'text-red-500'}`}>
                    {checkLowerCase ? '✓' : '✗'} Ít nhất một ký tự viết thường
                </p>
                <p className={`text-sm text-gray-500 mb-2 ${checkUpperCase ? 'text-green-500' : 'text-red-500'}`}>
                    {checkUpperCase ? '✓' : '✗'} Ít nhất một ký tự viết hoa
                </p>
                <p className={`text-sm text-gray-500 mb-2 ${checkSpecialChar ? 'text-green-500' : 'text-red-500'}`}>
                    {checkSpecialChar ? '✓' : '✗'} Ít nhất một ký tự đặc biệt
                </p>
                <p className={`text-sm text-gray-500 mb-2 ${checkLength ? 'text-green-500' : 'text-red-500'}`}>
                    {checkLength ? '✓' : '✗'} 8-16 ký tự
                </p>
            </div>
            <div>
                <button
                    onClick={() => {
                        onPasswordChange(password);
                        createPwFunc()
                    }}
                    disabled={!checkLowerCase || !checkUpperCase || !checkSpecialChar || !checkLength} className={`!text-white bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-[2px] transition-colors w-full` + (!checkLowerCase || !checkUpperCase || !checkSpecialChar || !checkLength ? ' opacity-50 cursor-not-allowed' : '')}
                    style={{ cursor: 'pointer' }}>
                    Đăng ký
                </button>
            </div>
        </div>
    );
}
export default SetPasswordRegister;