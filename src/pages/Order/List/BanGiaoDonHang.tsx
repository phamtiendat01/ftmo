import React from 'react';
import { Tabs, Table, Button } from 'antd';
import Layout from 'Layout';

const { TabPane } = Tabs;

// Dữ liệu mẫu cho tab "Chờ lấy hàng"
const pendingData = [
  {
    key: '1',
    pickupDate: '2025-05-30',
    carrier: 'Giao Hàng Nhanh',
    expectedOrders: 10,
    successfulPickups: 8,
    pendingOrders: 2,
  },
  {
    key: '2',
    pickupDate: '2025-05-29',
    carrier: 'Viettel Post',
    expectedOrders: 5,
    successfulPickups: 5,
    pendingOrders: 0,
  },
];

// Dữ liệu mẫu cho tab "Đã lấy hàng"
const completedData = [
  {
    key: '1',
    pickupDate: '2025-05-28',
    carrier: 'Giao Hàng Tiết Kiệm',
    successfulPickups: 12,
  },
  {
    key: '2',
    pickupDate: '2025-05-27',
    carrier: 'VNPost',
    successfulPickups: 7,
  },
];

// Cấu hình cột cho bảng "Chờ lấy hàng"
const pendingColumns = [
  {
    title: 'Ngày lấy hàng',
    dataIndex: 'pickupDate',
    key: 'pickupDate',
  },
  {
    title: 'Đơn vị vận chuyển',
    dataIndex: 'carrier',
    key: 'carrier',
  },
  {
    title: 'Đơn lấy dự kiến',
    dataIndex: 'expectedOrders',
    key: 'expectedOrders',
  },
  {
    title: 'Đơn lấy thành công',
    dataIndex: 'successfulPickups',
    key: 'successfulPickups',
  },
  {
    title: 'Số đơn chờ lấy hàng',
    dataIndex: 'pendingOrders',
    key: 'pendingOrders',
  },
];

// Cấu hình cột cho bảng "Đã lấy hàng"
interface CompletedData {
  key: string;
  pickupDate: string;
  carrier: string;
  successfulPickups: number;
}

interface CompletedColumn {
  title: string;
  dataIndex?: keyof CompletedData;
  key: string;
  render?: (_: any, record: CompletedData) => React.ReactNode;
}

const completedColumns: CompletedColumn[] = [
  {
    title: 'Ngày lấy hàng',
    dataIndex: 'pickupDate',
    key: 'pickupDate',
  },
  {
    title: 'Đơn vị vận chuyển',
    dataIndex: 'carrier',
    key: 'carrier',
  },
  {
    title: 'Lấy hàng thành công',
    dataIndex: 'successfulPickups',
    key: 'successfulPickups',
  },
  {
    title: 'Thao tác',
    key: 'action',
    render: (_: any, record: CompletedData) => (
      <Button type="link" onClick={() => alert(`Xem chi tiết: ${record.pickupDate}`)}>
        Xem chi tiết
      </Button>
    ),
  },
];

const DeliveryTabs = () => {
  return (
    <Layout className='mt-16px'>
      <div style={{ padding: 24, background: '#fff', borderRadius: 8 }}>
        <Tabs className='t-ctrl-tab title-14px'  defaultActiveKey="1">
          <TabPane tab="Chờ lấy hàng" key="1">
            <Table
              dataSource={pendingData}
              columns={pendingColumns}
              pagination={false}
              rowKey="key"
            />
          </TabPane>
          <TabPane tab="Đã lấy hàng" key="2">
            <Table
              dataSource={completedData}
              columns={completedColumns}
              pagination={false}
              rowKey="key"
            />
          </TabPane>
        </Tabs>
      </div>
    </Layout>
  );
};

export default DeliveryTabs;
