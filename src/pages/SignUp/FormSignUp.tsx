import { Button, Form, Input, DatePicker,Tooltip } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined, CalendarOutlined,InfoCircleOutlined, } from '@ant-design/icons';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

import './SignUp.scss'
import InfoPopup from './DobPopup';
import { mixPostV1 } from 'services/mixin';
import { useState } from 'react';


dayjs.extend(customParseFormat);
const dateFormatList = ['DD/MM/YYYY', 'DD/MM/YY', 'DD-MM-YYYY', 'DD-MM-YY'];

interface FormSignUpProp {
	setActiveIndex: (x: number) => void
	setRegisSuccess: (x: number) => void
	regisSuccess: number
}

function FormSignUp(props: FormSignUpProp) {

	const [showPopup, setShowPopup] = useState(false);

	const [form] = Form.useForm();

	const {setActiveIndex, regisSuccess, setRegisSuccess} = props

	const onFinish = async (values: any) => {

		function formatDate(dateString: string) {
			const date = new Date(dateString);
			const year = date.getFullYear();
			const month = String(date.getMonth() + 1).padStart(2, '0'); // Tháng bắt đầu từ 0
			const day = String(date.getDate()).padStart(2, '0');
			return `${year}-${month}-${day}`;
		}

		function getLastName(fullName: string) {
			if (!fullName || typeof fullName !== 'string') return '';
			const parts = fullName.trim().split(/\s+/);
			return parts[0] || '';
		}

		function getFirstName(fullName: string) {
			if (!fullName || typeof fullName !== 'string') return '';
			const parts = fullName.trim().split(/\s+/);
			if (parts.length === 1) return parts[0]; // nếu chỉ 1 từ
			return parts.slice(1).join(' ') || '';
		}

		const params = {
			email: values.email,
			password: values.password,
			password_confirmation: values.password_confirmation,
			fullname: values.name,
			phone: values.phone,
			birthday: values.birthday? formatDate(values.birthday.$d) : '',
			first_name: getFirstName(values.name),
			last_name: getLastName(values.name)
		}
		
		const res = await mixPostV1('/api/v1/sign-up', params)

		if (res.status) {
			setActiveIndex(0)
			setRegisSuccess(regisSuccess + 1)
		}
	};

	return (
		<div className="form-signup">
			<Form
				form={form}
				name="login_form"
				onFinish={onFinish}
				layout="vertical"
				size='large'
				initialValues={{ remember: true }}
			>
				<Form.Item
					name="name"
					label="Full Name"
					rules={[{ required: true, message: 'Full Name is required!!' }]}
				>
					<Input
						prefix={<UserOutlined className="text-gray-500" />}
						placeholder="Enter your full name"
						className="rounded-lg"
					/>
				</Form.Item>

				<Form.Item
					name="email"
					label="Email"
					rules={[
						{ required: true, message: 'Email is required!' },
						{ type: 'email', message: 'Email invalid! (ex: abc@xyz.com)' }
					]}
				>
					<Input
						prefix={<MailOutlined className="text-gray-500" />}
						placeholder="Enter your Email"
						className="rounded-lg"
					/>
				</Form.Item>

				<Form.Item
					name="phone"
					label='Phone'
					rules={[{ required: true, message: 'Phone is required!' }]}
				>
					<Input
						prefix={<PhoneOutlined className="text-gray-500 phone-icon" />}
						placeholder="Enter your phone"
						className="rounded-lg"
					/>
				</Form.Item>

				<Form.Item
					name="password"
					label='Password'
					rules={[
						{ required: true, message: "Password is required!" },
						{ min: 6, message: "Password must be at least 6 characters!" }
					]}
				>
					<Input.Password
						// prefix={<UserOutlined className="text-gray-500" />}
						prefix={<LockOutlined className="text-gray-500" />}
						placeholder="Enter your password"
						className="rounded-lg"
					/>
				</Form.Item>

				<Form.Item
					name="password_confirmation"
					label='Confirm Password'
					rules={[
						{ required: true, message: "Confirm Password is required!" },
						{ min: 6, message: "Password must be at least 6 characters!" },
						({ getFieldValue }) => ({
							validator(_, value) {
								if (!value || getFieldValue('password') === value) {
									return Promise.resolve();
								}
								return Promise.reject(
									new Error("Passwords do not match!")
								);
							},
						}),
					]}
				>
					<Input.Password
						// prefix={<UserOutlined className="text-gray-500" />}
						prefix={<LockOutlined className="text-gray-500" />}
						placeholder="Enter your confirm password"
						className="rounded-lg"
					/>
				</Form.Item>

				<Form.Item
					name="birthday"
					// label={
					// 	<div style={{ display: "flex", alignItems: "center", gap: 4 }}>
					// 	<span>Ngày sinh</span>
					// 	<Tooltip>
					// 		<InfoCircleOutlined
					// 		style={{ color: "#1890ff", cursor: "pointer" }}
					// 		onClick={() => setShowPopup(true)}
					// 		/>
					// 	</Tooltip>
					// 	</div>
					// }
					className='item-date'
					label="Date of Birth"
					extra={
						<Tooltip>
						<InfoCircleOutlined
							style={{ color: "#1890ff", cursor: "pointer" }}
							onClick={() => setShowPopup(true)}
						/>
						</Tooltip>
					}
				>
					{/* <button
						type="button"
						onClick={() => setShowPopup(true)}
						className="text-blue-500 hover:text-blue-700 transition-colors"
						title="Why do we need your birth date?"
					>
						<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path>
						</svg>
					</button> */}
					<DatePicker
						style={{ width: '100%' }}
						prefix={<CalendarOutlined className="text-gray-500" />}
						onChange={(date) => {
							console.log('Ngày chọn:', date ? date.format('YYYY-MM-DD') : null);
						}}
						// defaultValue={dayjs(dayjs(), dateFormatList[0])} format={dateFormatList}
					// defaultValue={dayjs()}
					/>
					{/* <Input
						// prefix={<LockOutlined className="text-gray-500" />}
						placeholder="Enter ngày sinh"
						className="rounded-lg"
					/> */}
				</Form.Item>

				<Form.Item>
					<Button type="primary" htmlType="submit" block className="btn-submit">
						Register
					</Button>
				</Form.Item>

				{/* <Form.Item>
					<Button type="primary" htmlType="submit" icon={<GoogleOutlined />} block className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700">
						Đăng nhập bằng Google
					</Button>
				</Form.Item> */}

				{/* <div className='link-box'>
					<Link to='/login'>Đăng nhập</Link>
				</div> */}

			</Form>
			<InfoPopup isOpen={showPopup} onClose={() => setShowPopup(false)}/>
		</div>
	);
}

export default FormSignUp;