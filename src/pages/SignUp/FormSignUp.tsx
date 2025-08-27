import { Button, Form, Input, DatePicker,Tooltip } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined, CalendarOutlined,InfoCircleOutlined, } from '@ant-design/icons';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

import './SignUp.scss'
import InfoPopup from './DobPopup';
import { mixPostV1 } from 'services/mixin';
import { useState } from 'react';


dayjs.extend(customParseFormat);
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

		const params = {
			email: values.email,
			password: values.password,
			password_confirmation: values.password_confirmation,
			fullname: `${values.firstName} ${values.lastName}`,
			phone: values.phone,
			birthday: values.birthday? formatDate(values.birthday.$d) : '',
			first_name: values.firstName,
			last_name: values.lastName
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
					name="email"
					rules={[
						{ required: true, message: 'Email is required!' },
						{ type: 'email', message: 'Email invalid! (ex: abc@xyz.com)' }
					]}
				>
					<Input
						prefix={<MailOutlined className="text-white" />}
						placeholder="Enter your Email"
						className="custom-input !rounded-full !bg-transparent !text-white"
					/>
				</Form.Item>
				<Form.Item
					name="password"
					rules={[
						{ required: true, message: "Password is required!" },
						{ min: 6, message: "Password must be at least 6 characters!" }
					]}
				>
					<Input.Password
						// prefix={<UserOutlined className="text-white" />}
						prefix={<LockOutlined className="text-white" />}
						placeholder="Enter your password"
						className="custom-input !rounded-full !bg-transparent !text-white"
					/>
				</Form.Item>

				<Form.Item
					name="password_confirmation"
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
						// prefix={<UserOutlined className="text-white" />}
						prefix={<LockOutlined className="text-white" />}
						placeholder="Enter your confirm password"
						className="custom-input !rounded-full !bg-transparent !text-white"
					/>
				</Form.Item>
				<Form.Item>
					<Button type="primary" htmlType="submit" block className="btn-submit !bg-white hover:!bg-white/80 !text-black !text-[18px] !rounded-full !h-10">
						Register
					</Button>
				</Form.Item>
			</Form>
			<InfoPopup isOpen={showPopup} onClose={() => setShowPopup(false)}/>
		</div>
	);
}

export default FormSignUp;