
import type React from "react"
import { useState } from "react"
import Layout from "Layout"
import "./styles.scss"
import { Button, Input, Select, Space, Upload, message } from "antd"
import { ExportOutlined, UploadOutlined } from "@ant-design/icons"

const { Option } = Select

const selectBefore = (
  <Select defaultValue="84" className="country-select">
    <Option value="84">
      <Space style={{ minWidth: "48px" }}>
        <img src="https://flagcdn.com/w40/vn.png" alt="VI" style={{ width: "16px"}} />
        <span>+84</span>
      </Space>
    </Option>
    <Option value="85">
      <Space style={{ minWidth: "48px" }}>
        <img src="https://flagcdn.com/w40/vn.png" alt="VI" style={{ width: "16px"}} />
        <span>+85</span>
      </Space>
    </Option>
  </Select>
)

const StoreInfoSection = () => {
  // Validate file type and size before upload
  const beforeUpload = (file: File) => {
    const isJpg = file.type === "image/jpeg" || file.type === "image/jpg";
    if (!isJpg) {
      message.error("Vui lòng tải lên file JPEG hoặc JPG!");
      return false;
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error("File phải nhỏ hơn 2MB!");
      return false;
    }
    // Optionally validate dimensions (requires loading image)
    const img = new Image();
    img.src = URL.createObjectURL(file);
    return new Promise<boolean>((resolve) => {
      img.onload = () => {
        if (img.width === 320 && img.height === 320) {
          resolve(true);
        } else {
          message.error("Kích thước ảnh phải là 320x320px!");
          resolve(false);
        }
        URL.revokeObjectURL(img.src);
      };
      img.onerror = () => {
        message.error("Không thể đọc file ảnh!");
        resolve(false);
      };
    });
  };

  // Handle upload (placeholder for backend integration)
  const customRequest = ({ file, onSuccess, onError }: any) => {
    // Log file for now (replace with actual upload logic)
    console.log("Uploading file:", file);
    // Simulate successful upload
    setTimeout(() => {
      onSuccess("ok");
      message.success(`${file.name} uploaded successfully`);
    }, 1000);
    // Example error handling
    // onError(new Error("Upload failed"));
  };

  return (
    <div id="store-info" className="section">
      <div className="section-header">
        <h3>Thông tin gian hàng</h3>
      </div>

      <div className="field-group">
        <div className="field-layout">
          <div className="field-main">
            <label className="field-label">
              <span className="required">*</span> Tên cửa hàng
              <span className="field-subtitle">Vui lòng lưu ý đặt Tên gian hàng theo đúng quy định</span>
            </label>
            <Input defaultValue="buso" className="field-input" maxLength={50} showCount disabled />

            <div className="field-description">
              <div className="description-header">
                <span className="warning-icon">⚠️</span>
                <strong>
                  Để tránh việc hồ sơ của Qúy Nhà Bán bị từ chối đáng tiếc, hãy đặt tên cửa hàng tuân thủ theo quy định sau:
                </strong>
              </div>
              <ul>
                <li>
                  Không chứa từ khóa <strong>gây hiểu lầm về chất lượng </strong>( ví dụ: tốt nhất, rẻ nhất, v.v, )<strong>nội địa, địa phương </strong>(ví dụ: Hồ Chí Minh, Đà Nẵng, Hà Nội, v.v.), <strong>vùng miền </strong>hoặc <strong>tên quốc gia </strong>(ví dụ: Việt Nam, Hàn Quốc, Nhật Bản, v.v.).
                  <Button type="link" icon={<ExportOutlined />} iconPosition="end" className="field-action">
                    Tìm hiểu thêm
                  </Button>
                </li>
                <li>
                  Không chứa tên <strong>trùng với tên thương hiệu đã đăng ký trên Tiki.</strong> Đối với tên gian hàng <strong>có chứa thương hiệu được bảo hộ </strong>(ví dụ: Apple, Samsung, v.v.) cần cung cấp <strong>giấy ủy quyền/chứng nhận thương hiệu </strong>sau khi tạo tài khoản.
                  <Button type="link" icon={<ExportOutlined />} iconPosition="end" className="field-action">
                    Tìm hiểu thêm
                  </Button>
                </li>
              </ul>
            </div>

            <label className="field-label"><span className="required">*</span> URL gian hàng</label>
            <Input defaultValue="https://tiki.vn/cua-hang/buso" className="field-input" disabled />
          </div>

          <div className="field-side">
            <div className="phone-preview">
              <div className="preview-label">Hình mô phỏng trên trang gian hàng</div>
              <img alt="Phone preview" src="/images/screenshot/phone-profile.png" className="preview-image" />
            </div>
          </div>
        </div>
      </div>

      <div className="field-group">
        <div className="logo-section">
          <h4>Logo gian hàng</h4>
          <div className="logo-requirements">
            Kích thước: 320 x 320 px | JPEG, JPG | Tối đa 2MB
            <br />
            (Có thể cập nhật sau) khi hoàn tất hồ sơ, tại phần <strong>Trang trí gian hàng</strong>
          </div>

          <div className="logo-upload">
            <div className="logo-placeholder">
              <div className="store-icon">🏪</div>
            </div>
            <Upload
              accept="image/jpeg,image/jpg"
              beforeUpload={beforeUpload}
              customRequest={customRequest}
              showUploadList={false}
              className="upload-button"
            >
              <span>
                <UploadOutlined /> Tải lên logo mới
              </span>
            </Upload>
          </div>
        </div>
      </div>
    </div>
  )
}

const StoreManagementSection = () => (
  <div id="store-management" className="section">
    <div className="section-header">
      <h3>Quản lý gian hàng</h3>
      <div className="section-subtitle">
        Tiki sẽ liên hệ người quản lý gian hàng cho mọi vấn đề về <strong>pháp lý/hàng hoá/vận chuyển.</strong>
      </div>
    </div>

    <div className="field-group">
      <label className="field-label">
        <span className="required">*</span> Họ và tên người quản lý gian hàng
      </label>
      <Input defaultValue="" placeholder="Nhập họ và tên..." className="field-input" />
    </div>

    <div className="field-group">
      <div className="field-layout">
        <div className="field-main">
          <label className="field-label">
            <span className="required">*</span> Địa chỉ email
          </label>
          <Input defaultValue="" placeholder="Nhập địa chỉ email..." className="field-input" />
        </div>

        <div className="field-side">
          <div className="phone-field">
            <label className="field-label">
              <span className="required">*</span> Số điện thoại
            </label>
            <div className="phone-input-wrapper">
              <Input
                className="phone-input"
                addonBefore={selectBefore}
                defaultValue=""
                suffix={<div style={{
                  color: "#52c41a",
                  fontSize: "12px",
                  fontWeight: "500",
                
                }}>Đã xác thực ✓</div>}
                size="large"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const ActionButtons = () => (
  <div className="action-bar">
    <div className="action-buttons">
      <Button color="default" variant="outlined" size="middle">
        Hủy
      </Button>
      <Button color="danger" variant="solid" size="middle">
        Xác nhận
      </Button>
    </div>
  </div>
)

const StoreSetting: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("store-info")

  const navigationItems = [
    {
      key: "store-info",
      title: "Thông tin gian hàng",
    },
    {
      key: "store-management",
      title: "Quản lý gian hàng",
    },
  ]

  const scrollToSection = (sectionKey: string) => {
    const element = document.getElementById(sectionKey)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setActiveTab(sectionKey)
  }

  return (
    <Layout>
      <div className="store-setting-page">
        <div className="navigation-sidebar">
          {navigationItems.map((item) => (
            <div
              key={item.key}
              className={`nav-item ${activeTab === item.key ? "active" : ""}`}
              onClick={() => scrollToSection(item.key)}
            >
              <div className="nav-title">{item.title}</div>
            </div>
          ))}
        </div>

        <div className="main-content">
          <div className="content-sections">
            <StoreInfoSection />
            <StoreManagementSection />
          </div>
          <ActionButtons />
        </div>
      </div>
    </Layout>
  )
}

export default StoreSetting