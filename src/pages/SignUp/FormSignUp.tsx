import { Button, Card, Form, Input, Typography, message,DatePicker } from 'antd';
import { GoogleOutlined,UserOutlined,LockOutlined,MailOutlined,PhoneOutlined, CalendarOutlined} from '@ant-design/icons';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { Link } from 'react-router-dom';

import './SignUp.scss'


dayjs.extend(customParseFormat);
const dateFormatList = ['DD/MM/YYYY', 'DD/MM/YY', 'DD-MM-YYYY', 'DD-MM-YY'];

function FormSignUp() {

	return ( 
		<div className="form-signup">
			<Form
				//   form={form}
				name="login_form"
				//   onFinish={onFinish}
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
					rules={[{ required: true, message: 'Vui lòng nhập Email!' }]}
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
					rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
				>
					<Input
						// prefix={<UserOutlined className="text-gray-500" />}
						prefix={<LockOutlined className="text-gray-500" />}
						placeholder="Vui lòng nhập mật khẩu"
						className="rounded-lg"
					/>
				</Form.Item>

				

				<Form.Item
					name="dob"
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