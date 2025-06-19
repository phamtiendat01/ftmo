
import type React from "react"
import { useEffect, useState } from "react"
import Layout from "../../Layout"
import "./styles.scss"
import {
  CalendarOutlined,
  CheckCircleOutlined,
  CheckCircleTwoTone,
  ClockCircleOutlined,
  CopyOutlined,
  RightOutlined,
  ShopOutlined,
} from "@ant-design/icons"
import { Button, Switch, Tag } from "antd"
import { mixGetV2 } from "services/mixin"

// Table Components
interface LoginAccountTableProp {
  email: string | null | undefined
  id: number | undefined
}
const LoginAccountTable = (props: LoginAccountTableProp) => {
  const {email, id} = props

  return (
    <div id="login" className="details-section">
    <div className="section-header">
      <h3>Tài khoản đăng nhập</h3>
      <div className="section-subtitle">Quản lý email, mật khẩu đăng nhập Tiki Seller Center</div>
    </div>
    <div className="details-table">
      <div className="table-row">
        <div className="table-label">Tài khoản</div>
        <div className="table-value">{email}</div>
      </div>
      <div className="table-row">
        <div className="table-label">ID tài khoản</div>
        <div className="table-value">{id}</div>
      </div>
    </div>
  </div>
  )
}

interface StoreInfoTable {
  managerPhone: string | null | undefined
  fullname: string | null | undefined
  managerFullname: string | null | undefined
  code: string | null | undefined
  type: number | null | undefined
}
const StoreInfoTable = (props: StoreInfoTable) => {

  const {managerPhone, fullname, managerFullname, code, type} = props

  const [typeName, setTypeName] = useState<string>('')

  useEffect(() => {
    if (type === 1) {
      setTypeName('Tài khoản Cá nhân')
    } else if (type === 2) {
      setTypeName('Tài khoản Doanh nghiệp')
    } else {
      setTypeName('Tài khoản Thương hiệu')
    }
  }, [type])
  
  return(
    <div id="store" className="details-section">
      <div className="section-header">
        <h3>Thông tin gian hàng và quản lý</h3>
        <div className="section-subtitle">Điều chỉnh loại hình kinh doanh, thông tin của gian hàng và quản lý</div>
        <Button href="/profile/setting" type="link" className="edit-link" icon={<RightOutlined />} iconPosition="end">
          Chỉnh sửa
        </Button>
      </div>
      <div className="details-table">
        <div className="table-row">
          <div className="table-label">Tên gian hàng</div>
          <div className="table-value">{fullname}</div>
        </div>
        <div className="table-row">
          <div className="table-label">Quản lý gian hàng</div>
          <div className="table-value">{managerFullname} / +84{managerPhone}</div>
        </div>
        <div className="table-row">
          <div className="table-label">Mã gian hàng</div>
          <div className="table-value">{code}</div>
        </div>
        <div className="table-row">
          <div className="table-label">Loại hình kinh doanh</div>
          <div className="table-value">{typeName}</div>
        </div>
      </div>
    </div>
)}

const WarehouseInfoTable = () => (
  <div id="warehouse" className="details-section">
    <div className="section-header">
      <h3>Thông tin kho hàng, mô hình vận hành và liên lạc</h3>
      <div className="section-subtitle">Điều chỉnh mô hình vận hành, tài khoản ngân hàng và các thông tin khác</div>
      <Button type="link" className="edit-link" icon={<RightOutlined />} iconPosition="end">
        Chỉnh sửa
      </Button>
    </div>
    <div className="details-table">
      <div className="table-row">
        <div className="table-label">Mô hình vận hành & kho hàng</div>
        <div className="table-value">
          <span>Lưu kho Tiki - 1 kho </span>
          <Tag color="orange">Cần địa chỉ kho lấy hàng & trả hàng</Tag>
        </div>
      </div>
      <div className="table-row">
        <div className="table-label">Tài khoản ngân hàng</div>
        <div className="table-value">A CHAU (ACB) - A CHAU (ACB)-307- Áp dụng cho tất cả chi nhánh</div>
      </div>
      <div className="table-row">
        <div className="table-label">Thông tin liên lạc</div>
        <div className="table-value">—</div>
      </div>
    </div>
  </div>
)

const LegalDocumentsTable = () => (
  <div id="legal" className="details-section">
    <div className="section-header">
      <h3>Giấy tờ pháp lý</h3>
      <div className="section-subtitle">Lưu trữ các giấy tờ pháp lý và hồ sơ đăng ký của Nhà bán</div>
      <Button href="/legal-document" type="link" className="edit-link" icon={<RightOutlined />} iconPosition="end">
        Chỉnh sửa
      </Button>
    </div>
    <div className="details-table">
      <div className="table-row">
        <div className="table-label">Giấy đăng ký kinh doanh</div>
        <div className="table-value">
          0313298410 CÔNG TY TNHH THƯƠNG MẠI VÀ DỊCH VỤ THẾ GIỚI WEB
          <br />
          51 Trần Văn Cẩn, Phường Tân Thới Hòa, Quận Tân Phú, Hồ Chí Minh
        </div>
      </div>
      <div className="table-row">
        <div className="table-label">Số hợp đồng</div>
        <div className="table-value">135664-MP/TIKICORP/76-2020</div>
      </div>
    </div>
  </div>
)

interface ProfileProps {
  id: number
  user_id: number
  site_id: number
  type_identification: number | null
  null_identification: string | null
  tax_code: string | null
  fullname: string | null
  email: string | null
  phone: string | null
  regency: string | null
  identification_front: string | null
  identification_back: string | null
  identification_with_face: string | null
  identification_front_id: number | null
  identification_back_id: number | null
  identification_with_face_id: number | null
  province_id: number | null
  district_id: number | null
  ward_id: number | null
  address: string | null
  created_at: string
  updated_at: string
  deleted_at: string | null
  manager_phone: string | null
  manager_fullname: string | null
  code: string | null
  type: number | null
  status: number | null
  is_stop: number | null
}
const Profile: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("login")
  const [getInfo, setGetInfo] = useState<ProfileProps>()
  const [status, setStatus] = useState<string>('')
  const [colorTag, setColorTag] = useState<string>('')

  useEffect(() => {
    const getData = async() => {
      const res = await mixGetV2('/api/v1/users/profile')

      if (res.status) {
        setGetInfo(res.data.info)
      }
    }

    getData()
  }, [])

  const sidebarItems = [
    {
      key: "login",
      title: "Tài khoản đăng nhập",
      completed: true,
    },
    {
      key: "store",
      title: "Thông tin gian hàng và quản lý",
      completed: true,
    },
    {
      key: "warehouse",
      title: "Thông tin kho hàng, mô hình vận hành và liên lạc",
      completed: false,
    },
    {
      key: "legal",
      title: "Giấy tờ pháp lý",
      completed: true,
    },
  ]

  const scrollToSection = (sectionKey: string) => {
    const element = document.getElementById(sectionKey)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setActiveSection(sectionKey)
  }

  useEffect(() => {
    if (getInfo?.status === 1) {
      setStatus('Đang đợi duyệt')
      setColorTag('#fadb14')
    } else if (getInfo?.status === 2) {
      setStatus('Đã được duyệt')
      setColorTag('green')
    } else if (getInfo?.status === 3) {
      setStatus('Không được duyệt')
      setColorTag('red')
    }
  }, [getInfo])

  return (
    <Layout>
      <div className="profile-container">
        {/* Header Section */}
        <div className="profile-top-section">
          <div className="profile-header">
            <div className="profile-title">
              <h2>Hồ sơ nhà bán</h2>
            </div>
            <div className="profile-header-actions">
              <Button type="text" icon={<ClockCircleOutlined />}>
                Lịch sử bật tắt gian hàng
              </Button>
              <Button type="text" icon={<CalendarOutlined />}>
                Lịch sử thay đổi
              </Button>
            </div>
          </div>

          {/* Profile Card */}
          <div className="profile-card">
            <div className="profile-info">
              <div className="store-icon">
                <ShopOutlined />
              </div>
              <div className="store-name">{getInfo?.fullname}</div>
              <Tag color={colorTag} icon={<CheckCircleOutlined />}>
                {status}
              </Tag>
              <div className="store-id">
                ID nhà bán:<span>{getInfo?.code}</span>
                <CopyOutlined className="copy-icon" />
              </div>
            </div>
            <div className="profile-actions">
              <div className="toggle-section">
                <Switch checkedChildren="Bật" unCheckedChildren="Tắt" size="default" checked={getInfo?.is_stop === 0} />
              </div>
              <Button href="/profile/setting" type="primary" ghost icon={<RightOutlined />} iconPosition="end">
                Thiết lập gian hàng
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="profile-content">
          {/* Sidebar */}
          <div className="profile-sidebar">
            {sidebarItems.map((item) => (
              <div
                key={item.key}
                className={`sidebar-item ${item.completed ? "completed" : "pending"} ${
                  activeSection === item.key ? "active" : ""
                }`}
                onClick={() => scrollToSection(item.key)}
              >
                <div className="item-icon">
                  <CheckCircleTwoTone twoToneColor={item.completed ? "#52c41a" : "#d9d9d9"} />
                </div>
                <div className="item-title">{item.title}</div>
              </div>
            ))}
          </div>

          {/* Details Panel */}
          <div className="profile-details">
            <div className="content-sections">
              <LoginAccountTable email={getInfo?.email} id={getInfo?.id} />
              <StoreInfoTable managerPhone={getInfo?.manager_phone} fullname={getInfo?.fullname} managerFullname={getInfo?.manager_fullname} code={getInfo?.code} type={getInfo?.type} />
              <WarehouseInfoTable />
              <LegalDocumentsTable />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Profile