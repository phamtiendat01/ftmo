import { Button, Form, Input, DatePicker, Tooltip, message } from "antd";
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  CalendarOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { FcGoogle } from "react-icons/fc";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebookF, FaApple } from "react-icons/fa";

import "./SignUp.scss";
import InfoPopup from "./DobPopup";
import { mixPostV1 } from "services/mixin";
import { useState } from "react";
import PasswordStrength from "./PasswordStrength";

dayjs.extend(customParseFormat);
interface FormSignUpProp {
  setActiveIndex: (x: number) => void;
  setRegisSuccess: (x: number) => void;
  regisSuccess: number;
}

function FormSignUp(props: FormSignUpProp) {
  //   const [showPopup, setShowPopup] = useState(false);

  const [form] = Form.useForm();
  const { setActiveIndex, regisSuccess, setRegisSuccess } = props;
  const [password, setPassword] = useState("");
  const [showPasswordStrength, setShowPasswordStrength] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLoginGoogle = async () => {
    // logic login here
    return;
  };
  const handleLoginFacebook = async () => {
    // logic login here
    return;
  };
  const handleLoginTwitter = async () => {
    // logic login here
    return;
  };
  const handleLoginApple = async () => {
    // logic login here
    return;
  };

  const onFinish = async (values: any) => {
    setLoading(true);
    function formatDate(dateString: string) {
      const date = new Date(dateString);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0"); // Tháng bắt đầu từ 0
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    }

    const params = {
      email: values.email,
      password: values.password,
      password_confirmation: values.password_confirmation,
      //   fullname: `${values.firstName} ${values.lastName}`,
      //   phone: values.phone,
      //   birthday: values.birthday ? formatDate(values.birthday.$d) : "",
      //   first_name: values.firstName,
      //   last_name: values.lastName,
    };

    try {
      const res = await mixPostV1("/api/v1/sign-up", params);

      if (res.status) {
        // setActiveIndex(0);
        setRegisSuccess(regisSuccess + 1);
        // Store registration data for later use, simulate redirect for profile setup
        localStorage.setItem(
          "registrationData",
          JSON.stringify({
            email: values.email,
            registeredAt: new Date().toISOString(),
          })
        );
      } else {
        message.error(res.message || "Đăng ký thất bại!");
      }
    } catch (error) {
      message.error("Đăng ký thất bại!");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    setShowPasswordStrength(value.length > 0);
  };

  //   function setShowPopup(arg0: boolean): void {
  //     throw new Error("Function not implemented.");
  //   }

  return (
    <div className="form-signup">
      <Form
        form={form}
        name="login_form"
        onFinish={onFinish}
        layout="vertical"
        size="large"
        initialValues={{ remember: true }}
      >
        <Form.Item
          name="email"
          rules={[
            { required: true, message: "Email is required!" },
            { type: "email", message: "Email invalid! (ex: abc@xyz.com)" },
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
            { min: 8, message: "Password must be at least 8 characters!" },
          ]}
          className="password-field-container"
        >
          <Input.Password
            // prefix={<UserOutlined className="text-white" />}
            prefix={<LockOutlined className="text-white" />}
            placeholder="Enter your password"
            className="custom-input !rounded-full !bg-transparent !text-white"
            onChange={handlePasswordChange}
            onFocus={() => setShowPasswordStrength(password.length > 0)}
            onBlur={() => setTimeout(() => setShowPasswordStrength(false), 200)}
          />
        </Form.Item>

        <Form.Item
          name="password_confirmation"
          rules={[
            { required: true, message: "Confirm Password is required!" },
            { min: 6, message: "Password must be at least 6 characters!" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("Passwords do not match!"));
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
          <Button
            type="primary"
            htmlType="submit"
            block
            className="btn-submit !bg-white hover:!bg-white/80 !text-black !text-[18px] !rounded-full !h-10"
          >
            {loading ? "Registering..." : "Register"}
          </Button>
        </Form.Item>
      </Form>
      {/* <InfoPopup isOpen={showPopup} onClose={() => setShowPopup(false)} /> */}
      <div className="flex items-center mb-4">
        <div className="flex-grow border-t border-gray-300"></div>
        <span className="mx-2 text-black text-sm">or</span>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>
      <div className="flex flex-col md:flex-row gap-2 mb-2">
        <button
          type="button"
          onClick={handleLoginGoogle}
          className="w-full min-w-[240px] bg-[#e5e5e5] !text-[#000000] !text-[15px] py-2 px-4 !rounded-sm hover:!bg-white/60 transition duration-300 flex items-center justify-center gap-2"
        >
          <FcGoogle className="w-5 h-5" />
          Continue with Google
        </button>
        <button
          type="button"
          onClick={handleLoginTwitter}
          className="w-full min-w-[240px] bg-[#e5e5e5] !text-[#000000] !text-[15px] py-2 px-4 !rounded-sm hover:!bg-white/60 transition duration-300 flex items-center justify-center gap-2"
        >
          <BsTwitterX className="w-5 h-5" />
          Continue with X
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <button
          type="button"
          onClick={handleLoginFacebook}
          className="w-full min-w-[240px] bg-[#e5e5e5] !text-[#000000] !text-[15px] py-2 px-4 !rounded-sm hover:!bg-white/60 transition duration-300 flex items-center justify-center gap-2"
        >
          <FaFacebookF className="w-4 h-4 text-blue-600" />
          Continue with Meta
        </button>
        <button
          type="button"
          onClick={handleLoginApple}
          className="w-full min-w-[240px] bg-[#e5e5e5] !text-[#000000] !text-[15px] py-2 px-4 !rounded-sm hover:!bg-white/60 transition duration-300 flex items-center justify-center gap-2"
        >
          <FaApple className="w-5 h-5" />
          Continue with Apple
        </button>
      </div>
    </div>
  );
}

export default FormSignUp;
