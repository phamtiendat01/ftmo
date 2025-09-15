import { Button, Form, Input, message } from "antd";
import {
  LockOutlined,
  MailOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { FcGoogle } from "react-icons/fc";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebookF, FaApple } from "react-icons/fa";
import "./SignUp.scss";
import { mixPostV1 } from "services/mixin";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "lucide-react";

dayjs.extend(customParseFormat);
interface FormSignUpProp {
  setActiveIndex: (x: number) => void;
  setRegisSuccess: (x: number) => void;
  regisSuccess: number;
}

function FormSignUp(props: FormSignUpProp) {

  const [form] = Form.useForm();
  const { setActiveIndex, regisSuccess, setRegisSuccess } = props;
  const [password, setPassword] = useState("");
  const [showPasswordStrength, setShowPasswordStrength] = useState(false);
  const [loading, setLoading] = useState(false);
  const [referralCode, setReferralCode] = useState<string>("");
  const [isReferralCodeReadOnly, setIsReferralCodeReadOnly] = useState<boolean>(false);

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

  const navigate = useNavigate();
  const location = useLocation();

  // Lấy referral_code từ URL
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const referralCodeFromUrl = searchParams.get("referral_code");
    if (referralCodeFromUrl) {
      setReferralCode(referralCodeFromUrl);
      setIsReferralCodeReadOnly(true);
      form.setFieldsValue({ referral_code: referralCodeFromUrl });
    }
  }, [location.search, form]);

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
      referral_code: values.referral_code || "",
      //   fullname: `${values.firstName} ${values.lastName}`,
      //   phone: values.phone,
      //   birthday: values.birthday ? formatDate(values.birthday.$d) : "",
      //   first_name: values.firstName,
      //   last_name: values.lastName,
    };

    try {
      const res = await mixPostV1("/api/v1/sign-up", params);

      if (res.status) {
        // auto login
        try {
          const loginRes = await mixPostV1("/api/v1/be/login", {
            email: values.email,
            password: values.password,
          });
          if (loginRes.status) {
            localStorage.setItem('token', loginRes.data.access_token);
            localStorage.setItem('user', JSON.stringify(loginRes.data.info));

            localStorage.setItem(
              "registrationData",
              JSON.stringify({
                email: values.email,
                registeredAt: new Date().toISOString(),
              })
            );

            message.success("Registration successful! Please complete your profile.");
            navigate('/sign-up/step');
          } else {
            message.error(loginRes.message || "Login failed!");
            setActiveIndex(0);
          }
        } catch (error) {
          message.error("Login failed!");
          setActiveIndex(0);
        }
        setRegisSuccess(regisSuccess + 1);
      } else {
        message.error(res.message || "Registration failed!");
      }
    } catch (error) {
      message.error("Registration failed!");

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
            { min: 8, message: "Password must be at least 8 characters!" },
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
        <Form.Item
          name="referral_code"
          rules={[
            { required: false },
            { pattern: /^[A-Z0-9]{8}$/, message: "Referral code must be 8 alphanumeric characters!" },
          ]}
        >
          <Input
            prefix={<Link className="text-white w-5 h-5" />}
            placeholder="Enter referral code (optional)"
            className="custom-input !rounded-full !bg-transparent !text-white"
            readOnly={isReferralCodeReadOnly}
            onChange={(e) => setReferralCode(e.target.value)}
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
        <span className="mx-2 text-white text-sm">or</span>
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
