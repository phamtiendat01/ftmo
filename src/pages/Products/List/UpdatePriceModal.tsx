import React, { useState } from 'react';
import { Modal, Input, Button, Table, Typography } from 'antd';

const { Text } = Typography;

const mockData = [
  {
    key: '1',
    variant: 'Đen,31',
    sku: 'SKU:8937-GLJ15-31',
    price: 360000,
  },
  {
    key: '2',
    variant: 'Đen,32',
    sku: 'SKU:8938-GLJ15-32',
    price: 360000,
  },
  {
    key: '3',
    variant: 'Đen,33',
    sku: 'SKU:8939-GLJ15-33',
    price: 360000,
  },
  {
    key: '4',
    variant: 'Đen,34',
    sku: 'SKU:8940-GLJ15-34',
    price: 360000,
  },
  {
    key: '5',
    variant: 'Đen,35',
    sku: 'SKU:8941-GLJ15-35',
    price: 360000,
  },
];

interface UpdatePriceModalProps {
  visible: boolean;
  onCancel: () => void;
  onUpdate: (data: typeof mockData) => void;
}

const UpdatePriceModal: React.FC<UpdatePriceModalProps & { field?: any; record?: any }> = ({ visible, onCancel, onUpdate, field, record }) => {
  const [dataSource, setDataSource] = useState(mockData);
  const [bulkPrice, setBulkPrice] = useState('');

  const handleBulkApply = () => {
    const updated = dataSource.map(item => ({
      ...item,
      price: Number(bulkPrice) || 0,
    }));
    setDataSource(updated);
  };

interface DataItem {
    key: string;
    variant: string;
    sku: string;
    price: number;
}

const handlePriceChange = (value: string, key: string) => {
    const updated = dataSource.map((item: DataItem) =>
        item.key === key ? { ...item, price: Number(value) || 0 } : item
    );
    setDataSource(updated);
};

  const columns = [
    {
      title: 'Phân loại hàng',
      dataIndex: 'variant',
      render: (text: any, record: any) => (
        <div>
          <Text strong>{text}</Text>
          <br />
          <Text type="secondary" style={{ fontSize: 12 }}>{record.sku}</Text>
        </div>
      ),
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      width: '50%',
      render: (value: any, record: any) => (
        <Input
          addonBefore="₫"
          value={value}
          onChange={(e) => handlePriceChange(e.target.value, record.key)}
        />
      ),
    },
  ];

  return (
    <Modal
      title="Cập nhật giá"
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={600}
      className="custom-modal-edit"
    >
      <div className="name-sp">Quần Jeans Ryder Đen Phom Slimfit</div>

      <div className='add-all-block'>
        <div className="label">Chỉnh sửa hàng loạt</div>
        <Input
          addonBefore="₫"
          placeholder="₫ Giá"
          value={bulkPrice}
          onChange={(e) => setBulkPrice(e.target.value)}
          style={{ width: 150 }}
        />
        <Button onClick={handleBulkApply} type="default">
          Áp dụng cho tất cả phân loại
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={false}
        bordered
        size="small"
      />

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
        <Button onClick={onCancel} style={{ marginRight: 8 }}>
          Hủy
        </Button>
        <Button type="primary" onClick={() => onUpdate(dataSource)}>
          Cập nhật giá
        </Button>
      </div>
    </Modal>
  );
};

export default UpdatePriceModal;
