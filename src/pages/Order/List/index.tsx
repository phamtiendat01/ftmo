import React, { useState } from "react";
import { Tabs, Input, Select, Button, Table, Image, Avatar, Space, Typography, Row, Col } from 'antd';
import { EyeOutlined, FileTextOutlined, PrinterOutlined, CopyOutlined, DownOutlined, SortAscendingOutlined } from '@ant-design/icons';
import Layout from "Layout";
import { useNavigate, Link } from 'react-router-dom';

const { TabPane } = Tabs;
const { Option } = Select;
const { Text } = Typography;

interface Product {
  image: string;
  name: string;
  variation: string;
}
interface OrderRecord {
  key: string;
  shopAvatar: string;
  shopName: string;
  orderCode: string;
  products: Product[];
  productImage: string;
  productName: string;
  variation: string;
  price: string;
  paymentMethod: string;
  status: string;
  subStatus: string;
  shippingUnit: string;
  shippingCode: string;
}

interface ColumnType {
  title: string;
  dataIndex: string;
  render: (value: unknown, record: OrderRecord) => React.ReactNode;
}

const OrderManagement: React.FC = () => {
  const navigate = useNavigate();

  const columns: ColumnType[] = [
    {
      title: 'Sản phẩm',
      dataIndex: 'product',
      render: (_: unknown, record: OrderRecord) => (
        <div style={{ display: 'flex', gap: 16 }}>
          <Image src={record.productImage} width={60} />
          <div>
            <div>{record.productName}</div>
            <div style={{ color: '#888' }}>Variation: {record.variation}</div>
          </div>
        </div>
      )
    },
    {
      title: 'Tổng đơn hàng',
      dataIndex: 'total',
      render: (_: unknown, record: OrderRecord) => (
        <div>
          <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 14, color: '#323232' }}>{record.price}</div>
          <div style={{ color: '#666', fontSize: 12 }}>{record.paymentMethod}</div>
        </div>
      )
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      render: (_: unknown, record: OrderRecord) => (
        <div>
          <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 14, color: '#323232' }}>{record.status}</div>
          <div style={{ color: '#666', fontSize: 12 }}>{record.subStatus}</div>
        </div>
      )
    },
    {
      title: 'Đơn vị vận chuyển',
      dataIndex: 'shipping',
      render: (_: unknown, record: OrderRecord) => (
        <div>
          <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 14, color: '#323232' }}>{record.shippingUnit}</div>
          <div style={{ color: '#666', fontSize: 12 }}>{record.shippingCode}</div>
        </div>
      )
    },
    {
      title: 'Thao tác',
      dataIndex: 'actions',
      render: () => (
        <Space direction="vertical">
          <Button onClick={() => navigate('/don-hang-moi')} style={{ height: 18, padding: 0 }} icon={<EyeOutlined />} type="link">Xem Chi tiết</Button>
          <Button style={{ height: 18, padding: 0 }} icon={<FileTextOutlined />} type="link">Thông tin vận chuyển</Button>
          <Button style={{ height: 18, padding: 0 }} icon={<PrinterOutlined />} type="link">In phiếu giao</Button>
        </Space>
      )
    }
  ];

  const dataSource: OrderRecord[] = [
    {
      key: '1',
      shopAvatar: '/product2.jfif',
      shopName: 'minhtrung30102001',
      orderCode: '2505283BKBRW4J',
      productImage: '/product3.jfif',
      productName: 'Bộ Dụng Cụ Vệ Sinh Đa Năng 7 in 1 - Làm Sạch Laptop, Bàn Phím, AirPods Gọn Nhẹ, Dễ Mang Theo',
      products: [
        { image: "/product2.jfif", name: "wifi xuyên tường cho nhà nhiều tầng, quán cafe, nhà hàng, khách sạn và game AEROHIVE AP 121", variation: "Red" },
        { image: "/product2.jfif", name: "wifi xuyên tường cho nhà nhiều tầng, quán cafe, nhà hàng, khách sạn và game AEROHIVE AP 121", variation: "Blue" },
        { image: "/product2.jfif", name: "wifi xuyên tường cho nhà nhiều tầng, quán cafe, nhà hàng, khách sạn và game AEROHIVE AP 121 3", variation: "Green" },
        { image: "/product2.jfif", name: "wifi xuyên tường cho nhà nhiều tầng, quán cafe, nhà hàng, khách sạn và game AEROHIVE AP 121 4", variation: "Yellow" },
      ],
      variation: '7 in 1',
      price: '₫35.750',
      paymentMethod: 'ShopeePay',
      status: 'Chờ lấy hàng',
      subStatus: 'Chờ đơn vị vận chuyển xác nhận',
      shippingUnit: 'SPX Express',
      shippingCode: 'SPXVN050541245535'
    },
    {
      key: '2',
      shopAvatar: '/product2.jfif',
      shopName: 'minhtrung30102001',
      orderCode: '2505283BKBRW4J',
      productImage: '/product3.jfif',
      productName: 'Bộ Dụng Cụ Vệ Sinh Đa Năng 7 in 1 - Làm Sạch Laptop, Bàn Phím, AirPods Gọn Nhẹ, Dễ Mang Theo',
      products: [
        { image: "/product2.jfif", name: "wifi xuyên tường cho nhà nhiều tầng, quán cafe, nhà hàng, khách sạn và game AEROHIVE AP 121", variation: "Red" },
        { image: "/product2.jfif", name: "wifi xuyên tường cho nhà nhiều tầng, quán cafe, nhà hàng, khách sạn và game AEROHIVE AP 121", variation: "Blue" },
        { image: "/product2.jfif", name: "wifi xuyên tường cho nhà nhiều tầng, quán cafe, nhà hàng, khách sạn và game AEROHIVE AP 121 3", variation: "Green" },
        { image: "/product2.jfif", name: "wifi xuyên tường cho nhà nhiều tầng, quán cafe, nhà hàng, khách sạn và game AEROHIVE AP 121 4", variation: "Yellow" },
      ],
      variation: '7 in 1',
      price: '₫35.750',
      paymentMethod: 'ShopeePay',
      status: 'Chờ lấy hàng',
      subStatus: 'Chờ đơn vị vận chuyển xác nhận',
      shippingUnit: 'SPX Express',
      shippingCode: 'SPXVN050541245535'
    },
    {
      key: '3',
      shopAvatar: '/product2.jfif',
      shopName: 'minhtrung30102001',
      orderCode: '2505283BKBRW4J',
      productImage: '/product3.jfif',
      productName: 'Bộ Dụng Cụ Vệ Sinh Đa Năng 7 in 1 - Làm Sạch Laptop, Bàn Phím, AirPods Gọn Nhẹ, Dễ Mang Theo',
      products: [
        { image: "/product2.jfif", name: "SP 1", variation: "Red" },
        { image: "/product2.jfif", name: "SP 2", variation: "Blue" },
        { image: "/product2.jfif", name: "SP 3", variation: "Green" },
        { image: "/product2.jfif", name: "SP 4", variation: "Yellow" },
      ],
      variation: '7 in 1',
      price: '₫35.750',
      paymentMethod: 'ShopeePay',
      status: 'Chờ lấy hàng',
      subStatus: 'Chờ đơn vị vận chuyển xác nhận',
      shippingUnit: 'SPX Express',
      shippingCode: 'SPXVN050541245535'
    }
  ];

  const [expandedKeys, setExpandedKeys] = useState<string[]>([]);

  const toggleExpand = (key: string) => {
    setExpandedKeys((prev: string[]): string[] =>
      prev.includes(key) ? prev.filter((k: string) => k !== key) : [...prev, key]
    );
  };

  return (
    <Layout>
      <div className="inner-24px-sd-ovh mt-16px">
        {/* Tabs trạng thái đơn hàng */}
        <Typography.Title level={4} style={{ color: "#BF9B30" }}>
          Tất cả
        </Typography.Title>
        <Tabs className='t-ctrl-tab title-14px' defaultActiveKey="1" style={{ marginBottom: 16 }}>
          <TabPane tab="Tất cả" key="1" />
          <TabPane tab="Chờ xác nhận" key="2" />
          <TabPane tab="Chờ lấy hàng" key="3" />
          <TabPane tab="Đang giao" key="4" />
          <TabPane tab="Đã giao" key="5" />
          <TabPane tab="Trả hàng/Hoàn tiền/Hủy" key="6" />
        </Tabs>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, alignItems: 'center' }}>
          <div>Trạng thái đơn hàng</div>
          <div className='list-status' style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Button
              color='danger'
              variant="outlined"
              style={{ height: 32, padding: '0 16px', fontSize: 14 }}
            >
              Tất Cả
            </Button>
            <Button
              color='default'
              variant="outlined"
              style={{ height: 32, padding: '0 16px', fontSize: 14 }}
            >
              Chờ xử lý
            </Button>
            <Button
              color='default'
              variant="outlined"
              style={{ height: 32, padding: '0 16px', fontSize: 14 }}
            >
              Đã xử lý
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Row gutter={16} align="middle" style={{ marginBottom: 16 }}>
          {/* Mã đơn hàng */}
          <Col flex="1">
            <div
              style={{
                display: 'flex',
                border: '1px solid #d9d9d9',
                borderRadius: 4,
                overflow: 'hidden',
                height: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: '#fafafa',
                  padding: '0 12px',
                  lineHeight: '32px',
                  borderRight: '1px solid #d9d9d9',
                  whiteSpace: 'nowrap',
                }}
              >
                Mã đơn hàng
              </div>
              <Input
                placeholder="Nhập Mã đơn hàng"
                bordered={false}
                style={{ flex: 1 }}
              />
            </div>
          </Col>

          {/* Đơn vị vận chuyển */}
          <Col flex="1">
            <div
              style={{
                display: 'flex',
                border: '1px solid #d9d9d9',
                borderRadius: 4,
                overflow: 'hidden',
                height: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: '#fafafa',
                  padding: '0 12px',
                  lineHeight: '32px',
                  borderRight: '1px solid #d9d9d9',
                  whiteSpace: 'nowrap',
                }}
              >
                Đơn vị vận chuyển
              </div>
              <Select
                defaultValue="Tất cả ĐVVC"
                bordered={false}
                suffixIcon={<DownOutlined />}
                style={{ flex: 1 }}
              >
                <Option value="Tất cả ĐVVC">Tất cả ĐVVC</Option>
                <Option value="SPX Express">SPX Express</Option>
              </Select>
            </div>
          </Col>

          {/* Nút bấm */}
          <Col>
            <Space>
              <Button
                type="default"
                ghost
                style={{
                  borderColor: '#BF9B30',
                  color: '#BF9B30',
                  height: 32,
                  padding: '0 16px'
                }}
              >
                Áp dụng
              </Button>
              <Button
                style={{
                  height: 32,
                  padding: '0 16px'
                }}
              >Đặt lại</Button>
            </Space>
          </Col>
        </Row>

        <Row justify="space-between" align="middle" style={{ marginBottom: 24, marginTop: 24 }}>
          {/* Bên trái: Số kiện hàng */}
          <Col>
            <Text style={{ fontSize: 16 }} strong>3 Kiện hàng</Text>
          </Col>

          {/* Bên phải: Sắp xếp theo */}
          <Col>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                border: '1px solid #d9d9d9',
                borderRadius: 4,
                padding: '0 8px',
                height: 32,
              }}
            >
              <SortAscendingOutlined style={{ marginRight: 4 }} />
              <Select
                defaultValue="Hạn gửi hàng (Xa - Gần nhất)"
                bordered={false}
                style={{ minWidth: 240 }}
              >
                <Option value="Hạn gửi hàng (Xa - Gần nhất)">
                  Hạn gửi hàng (Xa - Gần nhất)
                </Option>
                <Option value="Hạn gửi hàng (Gần - Xa nhất)">
                  Hạn gửi hàng (Gần - Xa nhất)
                </Option>
                <Option value="Thời gian tạo đơn (Mới - Cũ)">
                  Thời gian tạo đơn (Mới - Cũ)
                </Option>
              </Select>
            </div>
          </Col>
        </Row>

        {/* Header custom giống hình */}
        <div
          style={{
            display: 'flex',
            padding: '12px 16px',
            background: '#f6f6f6',
            fontSize: '14px',
            color: '#757575',
            border: '1px solid #e8e8e8',
            borderRadius: '4px',
          }}>
          <div style={{ flex: 3, padding: '0 8px' }}>Sản phẩm</div>
          <div style={{ flex: 1, padding: '0 8px' }}>Tổng Đơn hàng</div>
          <div style={{ flex: 1, padding: '0 8px' }}>Trạng thái</div>
          <div style={{ flex: 1, padding: '0 8px' }}>Đơn vị vận chuyển</div>
          <div style={{ flex: 1, padding: '0 8px' }}>Thao tác</div>
        </div>

        {/* Đơn hàng */}
        <>
          {dataSource.map((item) => {
            const isExpanded = expandedKeys.includes(item.key);
            const productsToShow = isExpanded ? item.products : item.products.slice(0, 3);

            return (
              <div
                key={item.key}
                style={{ border: "1px solid #f0f0f0", marginTop: 8, fontSize: 14 }}
              >
                {/* Header đơn hàng */}
                <Link to="/don-hang-moi"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px 16px",
                    background: "#fafafa",
                    borderBottom: "1px solid #f0f0f0",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Avatar src={item.shopAvatar} size={24} />
                    <Text>{item.shopName}</Text>
                    <CopyOutlined style={{ color: "#1890ff" }} />
                  </div>
                  <Text type="secondary">Mã đơn hàng {item.orderCode}</Text>
                </Link>

                {/* Nội dung các cột */}
                <div style={{ display: "flex" }}>
                  {/* Cột sản phẩm */}
                  <div style={{ flex: 3, padding: '8px' }}>
                    {productsToShow.map((product, idx) => (
                      <div
                        key={idx}
                        style={{ display: "flex", gap: 16, marginBottom: 8, alignItems: "center" }}
                      >
                        <div style={{ display: 'flex', flex: '0 0 60px' }}>
                          <Image src={product.image} width={60} />
                        </div>
                        <Link to="/don-hang-moi" style={{ display: 'block' }}>
                          <div className="line-clamp-2">{product.name}</div>
                          <div style={{ color: "#888", marginTop: 4 }}>Variation: {product.variation}</div>
                        </Link>
                      </div>
                    ))}
                    {item.products.length > 3 && (
                      <Button type="link" onClick={() => toggleExpand(item.key)}>
                        {isExpanded ? "Thu gọn" : "Xem thêm"}
                      </Button>
                    )}
                  </div>

                  {/* Các cột còn lại */}
                  <Link to="/don-hang-moi" style={{ flex: 1, padding: '8px', display: 'block' }}>{columns[1].render(null, item)}</Link>
                  <Link to="/don-hang-moi" style={{ flex: 1, padding: '8px', display: 'block' }}>{columns[2].render(null, item)}</Link>
                  <Link to="/don-hang-moi" style={{ flex: 1, padding: '8px', display: 'block' }}>{columns[3].render(null, item)}</Link>
                  <div style={{ flex: 1, padding: '8px' }}>{columns[4].render(null, item)}</div>
                </div>
              </div>
            );
          })}
        </>
      </div>
    </Layout>
  );
};

export default OrderManagement;

