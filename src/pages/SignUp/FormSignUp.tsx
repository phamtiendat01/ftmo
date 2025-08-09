import { Button, Card, Form, Input, Typography, message, DatePicker } from 'antd';
import { GoogleOutlined, UserOutlined, LockOutlined, MailOutlined, PhoneOutlined, CalendarOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

import './SignUp.scss'
import { mixPostV1 } from 'services/mixin';


dayjs.extend(customParseFormat);
const dateFormatList = ['DD/MM/YYYY', 'DD/MM/YY', 'DD-MM-YYYY', 'DD-MM-YY'];

interface FormSignUpProp {
	setActiveIndex: (x: number) => void
}

function FormSignUp(props: FormSignUpProp) {

	const [form] = Form.useForm();

	const {setActiveIndex} = props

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
			birthday: formatDate(values.birthday.$d),
			first_name: getFirstName(values.name),
			last_name: getLastName(values.name)
		}

		const res = await mixPostV1('/api/v1/sign-up', params)

		if (res.status) {
			setActiveIndex(0)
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
					label="Họ tên"
					rules={[{ required: true, message: 'Vui lòng nhập Tên!' }]}
				>
					<Input
						prefix={<UserOutlined className="text-gray-500" />}
						placeholder="Vui lòng nhập Họ và tên"
						className="rounded-lg"
					/>
				</Form.Item>

				<Form.Item
					name="email"
					label="Email"
					rules={[
						{ required: true, message: 'Vui lòng nhập Email!' },
						{ type: 'email', message: 'Email không hợp lệ! (vd: abc@xyz.com)' }
					]}
				>
					<Input
						prefix={<MailOutlined className="text-gray-500" />}
						placeholder="Vui lòng nhập Email"
						className="rounded-lg"
					/>
				</Form.Item>

				<Form.Item
					name="phone"
					label='Số điện thoại'
					rules={[{ required: true, message: 'Vui lòng nhập Số điện thoại!' }]}
				>
					<Input
						prefix={<PhoneOutlined className="text-gray-500" />}
						placeholder="Vui lòng nhập số điện thoại"
						className="rounded-lg"
					/>
				</Form.Item>

				<Form.Item
					name="password"
					label='Mật khẩu'
					rules={[
						{ required: true, message: "Vui lòng nhập mật khẩu!" },
						{ min: 6, message: "Mật khẩu phải có ít nhất 6 ký tự!" }
					]}
				>
					<Input
						// prefix={<UserOutlined className="text-gray-500" />}
						prefix={<LockOutlined className="text-gray-500" />}
						placeholder="Vui lòng nhập mật khẩu"
						className="rounded-lg"
					/>
				</Form.Item>

				<Form.Item
					name="password_confirmation"
					label='Nhập lại mật khẩu'
					rules={[
						{ required: true, message: "Vui lòng nhập lại mật khẩu!" },
						{ min: 6, message: "Mật khẩu phải có ít nhất 6 ký tự!" },
						({ getFieldValue }) => ({
							validator(_, value) {
								if (!value || getFieldValue('password') === value) {
									return Promise.resolve();
								}
								return Promise.reject(
									new Error("Mật khẩu nhập lại không khớp!")
								);
							},
						}),
					]}
				>
					<Input
						// prefix={<UserOutlined className="text-gray-500" />}
						prefix={<LockOutlined className="text-gray-500" />}
						placeholder="Vui lòng nhập mật khẩu"
						className="rounded-lg"
					/>
				</Form.Item>

				<Form.Item
					name="birthday"
					label='Ngày sinh'
					rules={[{ required: true, message: 'Vui lòng nhập ngày sinh!' }]}
				>
					<DatePicker
						style={{ width: '100%' }}
						prefix={<CalendarOutlined className="text-gray-500" />}
						defaultValue={dayjs(dayjs(), dateFormatList[0])} format={dateFormatList}
					// defaultValue={dayjs()}
					/>
					{/* <Input
						// prefix={<LockOutlined className="text-gray-500" />}
						placeholder="Vui lòng nhập ngày sinh"
						className="rounded-lg"
					/> */}
				</Form.Item>

				<Form.Item>
					<Button type="primary" htmlType="submit" block className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700">
						Đăng ký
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
		</div>
	);
}

export default FormSignUp;