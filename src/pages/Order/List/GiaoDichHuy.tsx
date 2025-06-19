// src/pages/OrderCanceledPage.tsx
import { Card, Row, Col, Typography, Divider, Descriptions, Table, Input, Button, Timeline, Space, Avatar, Image, Tooltip } from 'antd';
import { ExclamationCircleOutlined, FileTextOutlined, EnvironmentOutlined, CarOutlined, MessageOutlined, MoneyCollectOutlined, InfoCircleOutlined, UpOutlined, DownOutlined } from '@ant-design/icons';
import Layout from 'Layout';
import type { ColumnsType } from 'antd/es/table';
import React, { useState } from 'react';
import './styles.scss';

const { Title, Text } = Typography;
const { TextArea } = Input;

type Product = {
  key: string;
  image: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  total: number;
};

const productColumns: ColumnsType<Product> = [
  {
    title: 'STT',
    dataIndex: 'index',
    key: 'index',
    width: 50,
    render: (_: any, __: any, index: number) => index + 1,
  },
  {
    title: 'Sản phẩm',
    dataIndex: 'name',
    key: 'name',
    render: (_: any, record: Product) => (
      <Row gutter={8}>
        <Col>
          <Image width={48} src={record.image} preview={false} />
        </Col>
        <Col>
          <div>{record.name}</div>
          <Text type="secondary">SKU phân loại: {record.sku}</Text>
        </Col>
      </Row>
    ),
  },
  {
    title: 'Đơn Giá',
    dataIndex: 'price',
    key: 'price',
    align: 'right' as const,
    render: (value: number) => `₫${value.toLocaleString()}`,
  },
  {
    title: 'Số lượng',
    dataIndex: 'quantity',
    key: 'quantity',
    align: 'center' as const,
  },
  {
    title: 'Thành tiền',
    dataIndex: 'total',
    key: 'total',
    align: 'right' as const,
    render: (value: number) => `₫${value.toLocaleString()}`,
  },
];

const InfoRow = ({ icon, label, content, extra }: any) => (
  <Row gutter={16} style={{ marginBottom: 16 }}>
    <Col flex="32px">
      <div style={{ color: '#f5222d', fontSize: 16, marginTop: 4 }}>{icon}</div>
    </Col>
    <Col flex="auto">
      <Text strong style={{ fontSize: 16 }}>{label}</Text>
      <div style={{ marginTop: 4 }}>{content}</div>
      {extra && <div style={{ marginTop: 8 }}>{extra}</div>}
    </Col>
  </Row>
);

const OrderCanceledPage: React.FC = () => {
  const [showRevenueDetail, setShowRevenueDetail] = useState(true);

  const toggleRevenueDetail = () => {
    setShowRevenueDetail(!showRevenueDetail);
  };

  const data = [
    {
      key: '1',
      product: 'Aruba AP225 thiết bị wifi cao cấp chuẩn AC',
      price: '₫1.250.000',
      quantity: 1,
      total: '₫1.250.000',
    },
  ];

  const columns: ColumnsType<{ key: string; product: string; price: string; quantity: number; total: string; }> = [
    {
      title: 'Sản phẩm',
      dataIndex: 'product',
      key: 'product',
    },
    {
      title: 'Đơn Giá',
      dataIndex: 'price',
      key: 'price',
      align: 'right' as const,
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      key: 'quantity',
      align: 'center' as const,
      width: 150
    },
    {
      title: 'Thành tiền',
      dataIndex: 'total',
      key: 'total',
      align: 'right' as const,
      width: 150
    },
  ];

  return (
    <Layout className='mt-16px'>
      <Row gutter={24}>
        {/* LEFT CONTENT */}
        <Col span={17}>
          {/* ĐÃ HUỶ */}
          <Card style={{ marginBottom: 16 }}>
            <Title level={5} style={{ color: '#BF9B30' }}>
              <ExclamationCircleOutlined /> Đã huỷ
            </Title>
            <Text>Lý do huỷ: Muốn thay đổi sản phẩm trong đơn hàng (size, màu sắc, số lượng...)</Text>
          </Card>

          {/* MÃ ĐƠN, ĐỊA CHỈ, VẬN CHUYỂN */}
          <div style={{ padding: 24, background: '#fff', borderRadius: 8, marginBottom: 16 }}>
            <InfoRow
              icon={<FileTextOutlined />}
              label="Mã đơn hàng"
              content="2006172FUBQ598"
            />

            <InfoRow
              icon={<EnvironmentOutlined />}
              label="Địa chỉ nhận hàng"
              content={
                <>
                  N******Ê, ********81 <br />
                  ********nh
                </>
              }
            />

            <InfoRow
              icon={<CarOutlined />}
              label="Thông tin vận chuyển"
              content={
                <>
                  <Text strong>Kiện hàng 1:</Text> Ninja Van
                </>
              }
              extra={
                <Space>
                  <Avatar
                    shape="square"
                    size={48}
                    src="/product2.jfif"
                  />
                  <Text> Total 1 products </Text>
                </Space>
              }
            />

            <InfoRow
              icon={<MessageOutlined />}
              label="Lý do từ Người mua"
              content="Tôi muốn thay đổi sản phẩm (kích thước, màu sắc, số lượng...)"
            />
          </div>

          {/* BẢNG SẢN PHẨM */}
          <div style={{ padding: 24, background: '#fff', borderRadius: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <InfoRow
                icon={<MoneyCollectOutlined />}
                label="Thông tin thanh toán"
              />
              <Typography.Link>Xem lịch sử giao dịch</Typography.Link>
            </div>

            <Table
              columns={columns}
              dataSource={data}
              pagination={false}
            />
            <div className='t-ctrl-tong-tien'>
              <div style={{ width: 525, marginTop: 16, textAlign: 'right', paddingRight: 16 }}>
                <Button
                  type="link"
                  onClick={toggleRevenueDetail}
                  style={{ padding: 0, marginRight: 'auto' }}
                  icon={showRevenueDetail ? <UpOutlined /> : <DownOutlined />}
                >
                  {showRevenueDetail ? 'Ẩn chi tiết doanh thu' : 'Hiện chi tiết doanh thu'}
                </Button>

                {showRevenueDetail && (
                  <>
                    <Row justify="space-between" style={{ marginTop: 12 }}>
                      <Col>
                        <Text strong>Tổng tiền sản phẩm</Text>
                      </Col>
                      <Col>₫1.250.000</Col>
                    </Row>

                    <Row justify="space-between">
                      <Col>
                        <Text type="secondary">Giá sản phẩm</Text>
                      </Col>
                      <Col>₫1.250.000</Col>
                    </Row>

                    <Row justify="space-between">
                      <Col>
                        <Text type="secondary">Số tiền đã hủy</Text>
                      </Col>
                      <Col>₫1.250.000</Col>
                    </Row>

                    <Divider style={{ margin: '12px 0' }} />

                    <Row justify="space-between">
                      <Col>
                        <Text strong>Tổng phí vận chuyển ước tính</Text>
                      </Col>
                      <Col>₫0</Col>
                    </Row>

                    <Row justify="space-between">
                      <Col>
                        <Text type="secondary">Phí vận chuyển Người mua trả</Text>
                      </Col>
                      <Col>₫0</Col>
                    </Row>

                    <Row justify="space-between">
                      <Col>
                        <Text type="secondary">Phí vận chuyển ước tính</Text>
                      </Col>
                      <Col>₫0</Col>
                    </Row>

                    <Divider style={{ margin: '12px 0' }} />

                    <Row justify="space-between">
                      <Col>
                        <Text type="secondary">Buyer Value Added Service Subtotal</Text>
                      </Col>
                      <Col>₫0</Col>
                    </Row>

                    <Divider style={{ margin: '12px 0' }} />

                    <Row justify="space-between" align="middle">
                      <Col>
                        <Text strong>
                          Doanh thu đơn hàng ước tính{' '}
                          <Tooltip title="Thông tin doanh thu từ đơn hàng">
                            <InfoCircleOutlined style={{ color: '#ccc' }} />
                          </Tooltip>
                        </Text>
                      </Col>
                      <Col>
                        <Text strong style={{ color: '#BF9B30', fontSize: 20, fontWeight: 700 }} className='padding-right-0'>₫0</Text>
                      </Col>
                    </Row>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* TỔNG TIỀN CUỐI CÙNG */}
          <Card style={{ marginBottom: 16, marginTop: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Row gutter={16}>
                <Col flex="32px">
                  <div style={{ color: '#f5222d', fontSize: 16, marginTop: 4 }}><MoneyCollectOutlined /></div>
                </Col>
                <Col flex="auto" style={{ marginTop: 4, fontSize: 16, }}>
                  <Text strong>
                    <strong style={{ fontSize: 16 }}>
                      Số liệu cuối cùng
                    </strong>
                  </Text>
                </Col>
              </Row>
              <Typography.Link style={{ color: '#BF9B30', fontSize: 20, fontWeight: 700 }}>₫1.239.014</Typography.Link>
            </div>
          </Card>

          {/* THANH TOÁN */}
          <Card>
            <Row gutter={16}>
              <Col flex="32px">
                <div style={{ color: '#f5222d', fontSize: 16, marginTop: 4 }}><MoneyCollectOutlined /></div>
              </Col>
              <Col flex="auto" style={{ marginTop: 4 }}>
                <Text>
                  <strong style={{ fontSize: 16 }}>Thanh toán của Người Mua</strong>
                </Text>
              </Col>
            </Row>
            <div className='t-ctrl-tong-tien'>
              <div style={{ width: 525, marginTop: 16, textAlign: 'right', paddingRight: 16 }}>
                <div>
                  <Row justify="space-between" style={{ marginTop: 12 }}>
                    <Col>
                      <Text strong>Tổng tiền sản phẩm</Text>
                    </Col>
                    <Col>₫1.250.000</Col>
                  </Row>
                  <Row justify="space-between" style={{ marginTop: 12 }}>
                    <Col>
                      <Text strong>Phí vận chuyển</Text>
                    </Col>
                    <Col>₫15.000</Col>
                  </Row>
                  <Row justify="space-between" style={{ marginTop: 12 }}>
                    <Col>
                      <Text strong>BEQ voucher</Text>
                    </Col>
                    <Col>₫0</Col>
                  </Row>
                  <Row justify="space-between" style={{ marginTop: 12 }}>
                    <Col>
                      <Text strong>Mã giảm giá của shop</Text>
                    </Col>
                    <Col>₫0</Col>
                  </Row>
                  <Row justify="space-between" style={{ marginTop: 12 }}>
                    <Col>
                      <Text strong>Tổng tiền thanh toán</Text>
                    </Col>
                    <Col style={{ color: '#BF9B30', fontSize: 20, fontWeight: 700 }}>₫1.250.000</Col>
                  </Row>
                </div>
              </div>
            </div>
          </Card>
        </Col>

        {/* RIGHT SIDEBAR */}
        <Col span={7}>
          {/* GHI CHÚ */}
          <Card title="Thêm 1 ghi chú" style={{ marginBottom: 16 }}>
            <TextArea rows={4} placeholder="Ghi chú không hiển thị cho người mua" maxLength={200} />
            <div style={{ marginTop: 8, textAlign: 'right' }}>
              <Button danger style={{ marginRight: 8 }}>Huỷ</Button>
              <Button type="primary">Lưu</Button>
            </div>
          </Card>

          {/* LỊCH SỬ ĐƠN */}
          <Card title="Lịch sử đơn hàng">
            <Timeline>
              <Timeline.Item color="green">Đơn hàng đã huỷ <Text type="secondary">16:36 17/06/2020</Text></Timeline.Item>
              <Timeline.Item>Đơn hàng mới <Text type="secondary">16:35 17/06/2020</Text></Timeline.Item>
            </Timeline>
          </Card>
        </Col>
      </Row>
    </Layout>
  );
};

export default OrderCanceledPage;

