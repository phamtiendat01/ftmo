import React, { useState } from 'react';
import { Table, Button, Switch, Image, Typography, Space, message, Tooltip } from 'antd';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Text } = Typography;

const initialData = [
  {
    key: '1',
    name: 'Áo Polo Lucas Chất Vải Cotton Co Giãn 4 Chiều',
    image: 'https://cf.shopee.vn/file/sg-11134201-22120-ouccvwi2smlvde_tn',
    price: 320000,
    stock: 24,
    shipping: 'Hỏa Tốc,Nhanh',
    active: true,
    code: '20869987825',
  },
  {
    key: '2',
    name: 'Quần Short Thể Thao Nam Chất Đẹp',
    image: 'https://cf.shopee.vn/file/sg-11134201-22120-ouccvwi2smlvde_tn',
    price: 180000,
    stock: 15,
    shipping: 'Hỏa Tốc,Nhanh',
    active: false,
    code: '20869987826',
  },
];

interface FlashSaleProductTableProps {
    openModal: () => void;
}

const FlashSaleProductManager: React.FC<FlashSaleProductTableProps> = (ChildProps) => {
  const [data, setData] = useState(initialData);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const handleToggle = (key: string, checked: boolean) => {
    setData(prev =>
      prev.map(item => (item.key === key ? { ...item, active: checked } : item))
    );
  };

  const handleDelete = (key: string) => {
    setData(prev => prev.filter(item => item.key !== key));
    setSelectedRowKeys(prev => prev.filter(k => k !== key));
  };

  // ✅ Xử lý hàng loạt
  const handleBulkDisable = () => {
    setData(prev =>
      prev.map(item =>
        selectedRowKeys.includes(item.key) ? { ...item, active: false } : item
      )
    );
    message.success('Đã vô hiệu hóa sản phẩm');
  };

  const handleBulkEnable = () => {
    setData(prev =>
      prev.map(item =>
        selectedRowKeys.includes(item.key) ? { ...item, active: true } : item
      )
    );
    message.success('Đã kích hoạt sản phẩm');
  };

  const handleBulkDelete = () => {
    setData(prev => prev.filter(item => !selectedRowKeys.includes(item.key)));
    setSelectedRowKeys([]);
    message.success('Đã xóa sản phẩm');
  };

  const columns: ColumnsType<any> = [
    {
      title: 'Sản phẩm',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <Space align="start">
          <Image
            src={record.image}
            width={40}
            height={40}
            style={{ borderRadius: 4 }}
            preview={false}
          />
          <div>
            <div style={{ fontWeight: 500, fontSize: 14, color: '#222' }}>{text}</div>
            <div style={{ fontSize: 12, color: '#888' }}>Mã: {record.code}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      render: price => <Text>{price.toLocaleString()}₫</Text>,
    },
    {
      title: 'Kho hàng',
      dataIndex: 'stock',
      key: 'stock',
    },
    {
      title: 'Thông tin Vận chuyển',
      dataIndex: 'shipping',
      key: 'shipping',
    },
    {
      title: 'Kích hoạt/ Bỏ kích hoạt',
      dataIndex: 'active',
      key: 'active',
      render: (active, record) => (
        <div className="t-check-customer">
          <Switch checked={active} onChange={checked => handleToggle(record.key, checked)} />
        </div>
      ),
    },
    {
      title: 'Hoạt động',
      key: 'action',
      render: (_, record) => (
        <Tooltip title="Xoá">
          <Button
              icon={<DeleteOutlined />}
              size="small"
              danger
              onClick={() => handleDelete(record.key)}
              style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
              }}
          />
      </Tooltip>
      ),
    },
  ];

  function openModal(event: React.MouseEvent<HTMLElement, MouseEvent>): void {
      if (typeof ChildProps.openModal === 'function') {
          ChildProps.openModal();
      }
  }

  return (
    <div style={{ padding: 24, background: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <div className="text-base font-medium">
              <Typography.Title level={4} style={{ marginBottom: 8 }}>Sản phẩm của Combo Khuyến Mãi</Typography.Title>
              <div style={{ fontSize: 13, color: '#999', marginTop: 8, marginBottom: 8 }}>
                Các sản phẩm trong Combo Khuyến Mãi cần có cùng một kênh vận chuyển
              </div>
              <div style={{ fontSize: 13, color: '#999', marginTop: 8, marginBottom: 8 }}>Có tất cả <span style={{ fontWeight: 600, fontSize: 16, color: '#333' }}>{data.length}</span> sản phẩm </div>
          </div>
        </div>
        <Button
          color="danger"
          variant="outlined"
          style={{ height: 32 }}
          onClick={openModal}
          icon={<PlusOutlined />}
        >Chọn sản phẩm</Button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, padding: '24px', backgroundColor: '#fafafa', borderRadius: 4 }}>
        <div className="title-block">
          <div className="title">Thiết lập nhóm sản phẩm</div>
          <Text style={{ color: '#999' }}>Đã chọn <span style={{ fontWeight: 600, fontSize: 16, color: '#333' }}>{selectedRowKeys.length}</span> sản phẩm</Text>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button style={{ height: 32 }} onClick={handleBulkDisable}>Vô hiệu hóa hàng loạt</Button>
          <Button style={{ height: 32 }} onClick={handleBulkEnable}>Kích hoạt hàng loạt</Button>
          <Button style={{ height: 32 }} danger onClick={handleBulkDelete}>
            Xóa hàng loạt
          </Button>
        </div>
      </div>

      <Table
        rowSelection={{
          selectedRowKeys,
          onChange: setSelectedRowKeys,
        }}
        columns={columns}
        dataSource={data}
        pagination={false}
        rowKey="key"
        style={{ fontSize: 13 }}
      />
    </div>
  );
};

export default FlashSaleProductManager;
