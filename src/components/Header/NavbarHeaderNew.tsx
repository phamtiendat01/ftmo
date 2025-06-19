import React, { useState, useEffect } from "react";
import { Layout, Menu, Tooltip } from "antd";
import { Link, useLocation } from "react-router-dom";

const { Sider } = Layout;

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { pathname } = location;

  const items = [
    {
      key: "order",
      label: "Quản lý đơn hàng",
      children: [
        { key: "order-all", path: "/don-hang", label: "Tất cả đơn hàng" },
        // { key: "order-to-ship", path: "/don-hang-moi", label: "Chi tiết đơn hàng" },
        // { key: "order-assign", path: "/ban-giao-don-hang", label: "Bàn giao đơn hàng" },
        { key: "order-return", path: "#", label: "Đơn hàng hoàng trả và hủy ( đang phát triển )" },
        { key: "order-unpaid", path: "/shopsetting", label: "Cài Đặt Vận Chuyển" },
      ],
    },
    {
      key: "product",
      label: "Quản lý sản phẩm",
      children: [
        { key: "product-list", path: "/products", label: "Tất cả sản phẩm" },
        { key: "product-add", path: "/product/add", label: "Thêm sản phẩm" },
      ],
    },
    {
      key: "marketing",
      label: "Kênh marketing",
      children: [
        // { key: "kenh-marketing", path: "/kenh-marketing", label: "Kênh Marketing" },
        // { key: "dau-gia", path: "/da-gia", label: "Đấu Giá Rẻ Vô Địch" },
        // { key: "quang-cao", path: "/quang-cao", label: "Quảng Cáo Shopee" },
        // { key: "tang-don-kol", path: "/tang-don-kol", label: "Tăng Đơn Cùng KOL" },
        // { key: "live-video", path: "/live-video", label: "Live & Video" },
        { key: "khuyen-mai-cua-shop", path: "/shop-promotions/list", label: "Khuyến mãi của Shop" },
        { key: "product-flash-sale", path: "/shop-flash-sale/list", label: "Flash Sale của shop" },
        { key: "product-voucher", path: "/create-voucher", label: "Mã giảm giá của shop" },
        // { key: "chuong-trinh", path: "/chuong-trinh", label: "Chương trình của shop" },
      ],
    },
    {
      key: "cs",
      label: "Chăm sóc khách hàng",
      children: [
        // { key: "cs-customer", path: "/khach-hang", label: "Quản lý Chat" },
        { key: "cs-staff", path: "/shop-review", label: "Quản lý Đánh Giá" },
      ],
    },
    // {
    //   key: "finance",
    //   label: "Tài chính",
    //   children: [
    //     { key: "finance-contract", path: "/hop-dong", label: "Doanh Thu" },
    //     { key: "so-du", path: "/so-du", label: "Số dư TK Shopee" },
    //     { key: "tai-khoan-ngan-hang", path: "/tai-khoan-ngan-hang", label: "Tài Khoản Ngân Hàng" },
    //   ],
    // },
    {
      key: "data",
      label: "Báo cáo dữ liệu",
      children: [
        { key: "data-statistics", path: "/thong-ke", label: "Phân Tích Bán Hàng" },
        { key: "hieu-qua-hoat-dong", path: "#", label: "Hiệu Quả Hoạt Động" },
      ],
    },
    {
      key: "shop",
      label: "Quản Lý Shop",
      children: [
        { key: "ho-so-shop", path: "/profile", label: "Hồ Sơ Shop" },
        { key: "trang-tri-shop", path: "/profile/setting", label: "Trang Trí Shop" },
        { key: "thiet-lap-shop", path: "/shopsetting", label: "Thiết Lập Shop" },
      ],
    },
  ];

  const wrapTooltip = (text: string, content: React.ReactNode) => {
    return content; // không dùng tooltip nữa
  };

  // Tìm selectedKey dựa trên pathname
  let selectedKey = "";
  items.forEach((group) => {
    group.children.forEach((child) => {
      if (pathname === child.path || pathname.startsWith(child.path + "/")) {
        selectedKey = child.key;
      }
    });
  });

  // Tạo menuItems cho Antd Menu
  const menuItems = items.map((group) => ({
    key: group.key,
    label: wrapTooltip(group.label, <>{group.label}</>),
    children: group.children.map((child) => ({
      key: child.key,
      label: wrapTooltip(child.label, <Link to={child.path}>{child.label}</Link>),
    })),
  }));

  // Mặc định mở tất cả submenu
  const allOpenKeys = items.map((item) => item.key);

  const [openKeys, setOpenKeys] = useState<string[]>(allOpenKeys);

  // Khi click vào title cha toggle submenu đó
  const onOpenChange = (keys: string[]) => {

    setOpenKeys(keys);
  };

  return (
    <Layout>
      <Sider
        className="menu-left"
        collapsible={false}
        width={178}
        style={{ background: "#fff", borderRight: "1px solid #f0f0f0" }}
      >
        <div className="t-ovh-y-hover">
          <Menu
            mode="inline"
            selectedKeys={selectedKey ? [selectedKey] : []}
            openKeys={openKeys}
            onOpenChange={onOpenChange}
            style={{ fontSize: "13px", color: "#222" }}
            items={menuItems}
          />
        </div>
      </Sider>
    </Layout>
  );
};

export default Sidebar;
