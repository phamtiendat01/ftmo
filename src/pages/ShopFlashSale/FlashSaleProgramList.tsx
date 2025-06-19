// FlashSaleProgramList.tsx
import React from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Tabs,
  Table,
  Switch,
  Select,
  Input,
  Tooltip,
  Typography,
  DatePicker,
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
const { RangePicker } = DatePicker;
const { TabPane } = Tabs;
const { Title } = Typography;

type FlashSaleStatus = 'coming' | 'ongoing' | 'ended';

const getStatusLabel = (status: FlashSaleStatus) => {
  switch (status) {
    case 'ongoing':
      return (
        <div
          style={{
            backgroundColor: 'rgba(52, 199, 89, 0.1)', // xanh lá mờ
            color: '#34C759',
            borderRadius: 4,
            padding: '2px 6px',
            fontSize: 13,
            fontWeight: 500,
            display: 'inline-block'
          }}
        >
          Đang diễn ra
        </div>
      );
    case 'ended':
      return (
        <div
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.05)', // xám nhạt
            color: '#999',
            borderRadius: 4,
            padding: '2px 6px',
            fontSize: 13,
            fontWeight: 500,
            display: 'inline-block'
          }}
        >
          Đã kết thúc
        </div>
      );
    case 'coming':
    default:
      return (
        <div
          style={{
            backgroundColor: 'rgba(255, 77, 79, 0.1)', // đỏ mờ
            color: '#BF9B30',
            borderRadius: 4,
            padding: '2px 6px',
            fontSize: 13,
            fontWeight: 500,
            display: 'inline-block'
          }}
        >
          Sắp diễn ra
        </div>
      );
  }
};

const columns = [
  {
    title: 'Khung giờ',
    dataIndex: 'time',
  },
  {
    title: 'Sản Phẩm',
    dataIndex: 'product',
    render: (text: string) => (
      <div>
        Bật Flash Sale <span style={{ color: '#BF9B30' }}>{text}</span> <br />
        <span style={{ color: '#999', fontSize: 12 }}>Số sản phẩm tham gia 10</span>
      </div>
    ),
  },
  {
    title: 'Lượt Người mua đặt Nhắc nhở',
    dataIndex: 'reminders',
  },
  {
    title: 'Lượt nhấp chuột/xem',
    dataIndex: 'clicks',
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    render: (status: FlashSaleStatus) => getStatusLabel(status),
  },
  {
    title: 'Bật/Tắt',
    dataIndex: 'enabled',
    render: (value: boolean) => <Switch defaultChecked={value} className="custom-switch-5c7" />,
  },
  {
    title: 'Thao tác',
    dataIndex: 'actions',
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <a>Chi tiết</a>
        <a>Sao chép</a>
        <a>Dữ liệu</a>
      </div>
    ),
  },
];

const data = [
  {
    key: '1',
    time: '09:00 04-06-2025 - 12:00',
    product: '0',
    reminders: '-',
    clicks: '-',
    status: 'ongoing',
    enabled: true,
  },
  {
    key: '2',
    time: '15:00 03-06-2025 - 17:00',
    product: '0',
    reminders: '-',
    clicks: '-',
    status: 'ended',
    enabled: false,
  },
  {
    key: '3',
    time: '12:00 03-06-2025 - 15:00',
    product: '0',
    reminders: '-',
    clicks: '-',
    status: 'coming',
    enabled: false,
  },
];

export default function FlashSaleProgramList() {
  const navigate = useNavigate();
  return (
    <Card>
      <Row justify="space-between" align="middle">
        <Col>
          <Title level={4} style={{ marginBottom: 8 }}>Danh sách chương trình</Title>
          <div style={{ fontSize: 14, color: '#999' }}>
            Chạy chương trình Flash Sale của riêng Shop để tăng doanh số!
            <a href="#"> Tìm hiểu thêm</a>
          </div>
        </Col>
        <Col>
          <Button type="primary" danger icon={<PlusOutlined />} onClick={() => navigate('/shop-flash-sale/create')}>
            Tạo
          </Button>
        </Col>
      </Row>

      <Tabs className='t-ctrl-tab' defaultActiveKey="1" style={{ marginTop: 16 }}>
        {['Tất cả', 'Đang diễn ra', 'Sắp diễn ra', 'Đã kết thúc'].map((tab, i) => (
          <TabPane tab={tab} key={i + 1}>
            <Row style={{ marginBottom: 16 }}>
              <Col>
                <span style={{ fontSize: 14, marginRight: 8 }}>Khung giờ</span>{' '}
                <RangePicker
                  showTime
                  format="HH:mm DD-MM-YYYY"
                  style={{ width: 280 }}
                  placeholder={['Từ thời gian', 'Đến thời gian']}
                />
              </Col>
            </Row>

            <Table
              columns={columns}
              dataSource={data}
              pagination={false}
              rowClassName={() => 'custom-row'}
            />
          </TabPane>
        ))}
      </Tabs>
    </Card>
  );
}
