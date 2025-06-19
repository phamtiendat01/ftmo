import React, { useState } from 'react';
import { Input, Switch, Radio, Row, Col, Typography, Divider } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import './ShippingSection.scss';

const { Title, Text } = Typography;

type ShippingMethodKey = 'tietKiem' | 'hoaToc' | 'nhanh' | 'tuNhanHang';

const ShippingSection = ({ onChange = null as any }) => {
  const [weight, setWeight] = useState('');
  const [dimensions, setDimensions] = useState({ r: '', d: '', c: '' });
  const [preOrder, setPreOrder] = useState('no');
  const [prepareDay, setPrepareDay] = useState(5);

  const shippingMethods: { label: string; key: ShippingMethodKey }[] = [
    { label: 'Tiết Kiệm', key: 'tietKiem' },
    { label: 'Hoả Tốc', key: 'hoaToc' },
    { label: 'Nhanh', key: 'nhanh' },
    { label: 'Tủ Nhận Hàng (Tối đa 2000g)', key: 'tuNhanHang' },
  ];

  const [enabledMethods, setEnabledMethods] = useState<Record<ShippingMethodKey, boolean>>({
    tietKiem: true,
    hoaToc: true,
    nhanh: true,
    tuNhanHang: true,
  });

  interface Dimensions {
    r: string;
    d: string;
    c: string;
  }

  interface ShippingMethod {
    label: string;
    key: ShippingMethodKey;
  }

  const handleDimensionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDimensions({ ...dimensions, [e.target.name as keyof Dimensions]: e.target.value });
  };

  return (
    <div className="shipping-section">
      <Title level={4} style={{ color: "#BF9B30" }}>Vận chuyển</Title>

      <Text strong style={{ color: 'red' }}>* Cân nặng (Sau khi đóng gói)</Text>
      <Row gutter={8} style={{ marginTop: 8 }}>
        <Col span={6}>
          <Input
            className="custom-input"
            placeholder="Nhập vào"
            suffix="gr"
            value={weight}
            onChange={(e) => {
              setWeight(e.target.value)
              onChange({ key: 'weight', value: e.target.value })
            }}
          />
        </Col>
      </Row>

      <Text style={{ marginTop: 16, display: 'block' }}>
        Kích thước đóng gói (Phí vận chuyển thực tế sẽ thay đổi nếu bạn nhập sai kích thước)
      </Text>

      <Row gutter={16} style={{ marginTop: 8 }}>
        <Col span={4}><Input className="custom-input" name="r" value={dimensions.r} onChange={(e) => {
          onChange({ key: 'width', value: e.target.value })
          handleDimensionChange(e)
        }} placeholder="R" suffix="cm" /></Col>
        <span style={{ display: 'flex', alignItems: 'center' }}><CloseOutlined style={{ fontSize: 16, color: '#d9d9d9' }} /></span>
        <Col span={4}><Input className="custom-input" name="d" value={dimensions.d} onChange={(e) => {
          onChange({ key: 'length', value: e.target.value })
          handleDimensionChange(e)
        }} placeholder="D" suffix="cm" /></Col>
        <span style={{ display: 'flex', alignItems: 'center' }}><CloseOutlined style={{ fontSize: 16, color: '#d9d9d9' }} /></span>
        <Col span={4}><Input className="custom-input" name="c" value={dimensions.c} onChange={(e) => {
          onChange({ key: 'height', value: e.target.value })
          handleDimensionChange(e)
        }} placeholder="C" suffix="cm" /></Col>
      </Row>

      <Divider />

      <Title level={5}>Phí vận chuyển</Title>
      <div className="shipping-method-wrapper">
        {shippingMethods.map((method, index) => (
          <div key={method.key} className={`shipping-method-block ${index % 2 === 1 ? 'odd' : ''}`}>
            {/* Dòng tiêu đề */}
            <div className="shipping-method-title">
              <Text strong>{method.label}</Text>
            </div>

            {/* Dòng nội dung */}
            <div className="shipping-method-content">
              <div>
                <Text>{method.label}</Text>
                <Text className="tag-shopee">BEQ VẬN CHUYỂN</Text>
              </div>
              <div className="content-right">
                <Text type="danger" style={{ marginRight: 8 }}>Nhập cân nặng</Text>
                <Switch
                  checked={enabledMethods[method.key]}
                  onChange={(checked) =>
                    setEnabledMethods((prev) => ({ ...prev, [method.key]: checked }))
                  }
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <Divider />

      <div className="hangdattruoc">
        <Title style={{ marginBottom: 16 }} level={5}>Hàng Đặt Trước</Title>
        <div>
          <Radio.Group
            value={preOrder}
            onChange={(e) => setPreOrder(e.target.value)}
            style={{ marginBottom: 12 }}
          >
            <Radio value="no">Không</Radio>
            <Radio value="yes">Đồng ý</Radio>
          </Radio.Group>

          {preOrder === 'no' ? (
            <div>
              <Text type="secondary">
                Tôi sẽ gửi hàng trong 2 ngày (không bao gồm các ngày nghỉ lễ, Tết và những ngày đơn vị vận chuyển không làm việc)
              </Text>
            </div>
          ) : (
            <div>
              <Text type="secondary">
                Tôi cần{' '}
                <Input
                  type="number"
                  min={5}
                  max={15}
                  value={prepareDay}
                  onChange={(e) => {
                    const value = parseInt(e.target.value, 10);
                    if (value >= 5 && value <= 15) {
                      setPrepareDay(value);
                    }
                  }}
                  style={{ width: 60, margin: '0 4px' }}
                />
                ngày chuẩn bị hàng. Bạn có thể chọn từ 5 đến 15 ngày. BEQ đề xuất chọn thời gian sớm nhất trong khả năng vận hành của bạn nhằm tăng tỉ lệ chuyển đổi!
              </Text>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShippingSection;
