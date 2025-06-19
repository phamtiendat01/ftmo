import type React from "react"
import { useState } from "react"
import { Card, Tag, Button } from "antd"
import {
  GiftOutlined,
  ThunderboltOutlined,
  PercentageOutlined,
  SoundOutlined,
  StarOutlined,
  VideoCameraOutlined,
  FacebookOutlined,
  TrophyOutlined,
  DollarOutlined,
  CrownOutlined,
  UpOutlined,
  DownOutlined,
  RightOutlined,
} from "@ant-design/icons"
import "./styles.scss"
import Layout from "Layout"

const Marketing: React.FC = () => {

  const [isCollapsed, setIsCollapsed] = useState(true)

  const notifications = [
    {
      id: 1,
      title: "📢GIAO LƯU CHUYỆN BUÔN CHUYỆN BÁN",
      content:
        "🚨Tham gia Cộng Đồng BEQ đi, do dự là lỡ mất cơ hội: 💸Tham gia minigame, nhận voucher liền tay 🔎Giao lưu cùng Người Bán Kỳ Cựu 📩Cập nhật tin tức mới nhất 👉TRỞ THÀNH THÀNH VIÊN CỘNG ĐỒNG NGAY!",
      time: "Hôm nay 00:00",
      href: "/"
    },
  ]

  const marketingTools = [
    {
      id: "1",
      title: "Khuyến Mãi của Shop",
      description: "Công cụ tăng đơn hàng bằng cách tạo chương trình giảm giá",
      tag: "Gia tăng doanh số bán hàng",
      tagColor: "blue",
      icon: <GiftOutlined />,
    },
    {
      id: "2",
      title: "Flash Sale Của Shop",
      description: "Công cụ giúp tăng doanh số bằng cách tạo khuyến mãi khung trong các khung giờ nhất định",
      tag: "Gia tăng doanh số bán hàng",
      tagColor: "geekblue",
      icon: <ThunderboltOutlined />,
    },
    {
      id: "3",
      title: "Mã Giảm Giá Của Shop",
      description: "Công cụ tăng đơn hàng bằng cách tạo mã giảm giá tặng cho người mua",
      tag: "Gia tăng doanh số bán hàng",
      tagColor: "geekblue",
      icon: <PercentageOutlined />,
    },
    {
      id: "4",
      title: "Quảng cáo BEQ",
      description: "Tăng mức độ hiển thị sản phẩm, thúc đẩy doanh số bán hàng",
      tag: "Tăng lượt truy cập",
      tagColor: "volcano",
      icon: <SoundOutlined />,
    },
    {
      id: "5",
      title: "Tăng Đơn Cùng KOL",
      description: "Tận dụng mạng lưới đối tác tiếp thị liên kết rộng lớn của BEQ để đẩy mạnh doanh thu cho Shop",
      tag: "Tăng lượt truy cập",
      tagColor: "volcano",
      icon: <StarOutlined />,
    },
    {
      id: "6",
      title: "BEQ Live",
      description:
        "Kết nối trực tuyến với người mua và trả lời các câu hỏi liên quan đến việc mua hàng một cách dễ dàng",
      tag: "Cải thiện mức tương tác",
      tagColor: "cyan",
      icon: <VideoCameraOutlined />,
    },
    {
      id: "7",
      title: "Quảng cáo Meta",
      description: "Quảng cáo sản phẩm của bạn trên các nền tảng Meta, bao gồm Facebook và Instagram.",
      tag: "Tăng lượt truy cập",
      tagColor: "volcano",
      icon: <FacebookOutlined />,
    },
    {
      id: "8",
      title: "Xu thưởng đánh giá",
      description: "Tặng Xu thưởng để khuyến khích người mua để lại đánh giá cho sản phẩm của Shop",
      tag: "Cải thiện mức tương tác",
      tagColor: "cyan",
      icon: <TrophyOutlined />,
    },
    {
      id: "9",
      title: "Xu Của Shop",
      description: "Dùng Xu của Shop làm phần thưởng thu hút Người mua tham gia các hoạt động của Shop",
      tag: "",
      tagColor: "",
      icon: <DollarOutlined />,
    },
    {
      id: "10",
      title: "Giải Thưởng Của Shop",
      description:
        "Thu hút Người mua ghé thăm và mua sắm nhiều hơn tại shop của bạn nhờ các Game vui nhộn với giải thưởng hấp dẫn",
      tag: "Cải thiện mức tương tác",
      tagColor: "cyan",
      icon: <CrownOutlined />,
    },
  ]

  const programs = [
    {
      id: 1,
      title: "Gói Content Xtra",
      description: "Vẫn còn thời gian để cử",
      image: "/images/program/program-1.png",
    },
    {
      id: 2,
      title: "Đăng ký BEQ Siêu Rẻ Tháng 6",
      description: "Thời gian đăng ký sớm nhất kết thúc trong 12 giờ 41 phút",
      image: "/images/program/program-2.jpg",
      badge: "Đăng ký sản phẩm",
    },
    {
      id: 3,
      title: "HOA CỤ DELI 2025",
      description: "Thời gian đăng ký sớm nhất kết thúc trong 20 ngày 12 giờ",
      image: "/images/program/program-3.jpg",
      badge: "Đăng ký sản phẩm",
    },
  ]

  const displayedTools = isCollapsed ? marketingTools.slice(0, 6) : marketingTools
  const hasMoreItems = marketingTools.length > 6

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed)
  }

  const highlightText = (text: string) => {
  // Split by "kết thúc" and numbers, but keep the delimiters
  const parts = text.split(/(kết thúc|\d+)/gi);
  
  return parts.map((part, index) => {
    // Check if part is "kết thúc" (case insensitive) or a number
    if (/^(kết thúc|\d+)$/i.test(part)) {
      return <span key={index} className="highlight">{part}</span>;
    }
    return part;
  });
};

  return (
    <Layout>
    <div className="marketing-page">
      {/* Notifications Section */}
      <div className="notifications-section">
        <div className="section-header">
          <h2>Thông báo</h2>
          <Button type="link" className="view-more-link" icon={<RightOutlined />} iconPosition="end">
            Xem thêm 
          </Button>
        </div>

        <div className="notifications-list">
          {notifications.map((notification) => (
            <div key={notification.id} className="notification-item">
              <div className="notification-content">
                <a className="notification-main" href={notification.href}>
                    <div className="notification-title">{notification.title}</div>
                    <p className="notification-text">{notification.content}</p>
                </a>
                <span className="notification-time">{notification.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marketing Tools Section */}
      <div className="marketing-tools-section">
        <h2 className="section-title">Công Cụ Marketing</h2>

        <div className="tools-grid">
          {displayedTools.map((tool) => (
            <Card key={tool.id} className="tool-card" hoverable>
              <div className="card-content">
                  <div className="tool-icon" style={{ backgroundColor: "#ee4d2d" }}>
                    {tool.icon}
                  </div>
                  <div className="tool-info">
                    <h3 className="tool-title">{tool.title}</h3>
                    {tool.tag && (
                      <Tag color={tool.tagColor} className="tool-tag">
                        {tool.tag}
                      </Tag>
                    )}
                    <p className="tool-description">{tool.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {hasMoreItems && (
          <div className="collapse-section">
            <div className="collapse-divider">
              <Button type="link" className="collapse-button" onClick={toggleCollapse}>
                {isCollapsed ? `Xem thêm công cụ (${marketingTools.length - 6})` : "Thu gọn"}
                {isCollapsed ? <DownOutlined /> : <UpOutlined />}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Programs Section */}
      <div className="programs-section">
        <div className="section-header">
          <h2>Chương trình BEQ</h2>
          <Button type="link" className="view-more-link" icon={<RightOutlined />} iconPosition="end">
            Xem thêm
          </Button>
        </div>

        <div className="programs-grid">
          {programs.map((program) => (
            <div key={program.id} className="program-card">
              <div className="program-image">
                <img src={program.image || "/placeholder.svg"} alt={program.title} />
                {program.badge && <div className="program-badge">{program.badge}</div>}
              </div>
              <div className="program-content">
                <h3 className="program-title">{program.title}</h3>
                <p className="program-description">{highlightText(program.description)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </Layout>
  )
}

export default Marketing
