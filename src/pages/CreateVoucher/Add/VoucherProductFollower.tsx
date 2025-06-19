import {
  Card,
  Input,
  DatePicker,
  Select,
  Button,
  Checkbox,
  Radio,
  InputNumber,
  Form,
  Typography,
  Row,
  Col,
  Space
} from 'antd';
import { GiftOutlined, TeamOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import LayoutNoneMenuLeft from 'LayoutNoneMenuLeft';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

dayjs.extend(customParseFormat);

const { RangePicker } = DatePicker;
const { Text } = Typography;

const VoucherForm = () => {
  const [form] = Form.useForm();
  const [valueType, setValueType] = useState('sotien');
  const navigate = useNavigate();

  const options = [
    {
      value: 'sotien',
      label: 'Theo Số tiền',
    },
    {
      value: 'phantram',
      label: 'Theo phần trăm',
    },
  ];


  return (
    <LayoutNoneMenuLeft>
      <div className="custom-box-1280" style={{ backgroundColor: 'transparent', padding: '16px 0', boxShadow: 'none' }}>
        <Row gutter={24}>
          <Col span={18}>
            <Form
              form={form}
              layout="horizontal"
              labelCol={{ span: 6 }}
              wrapperCol={{ span: 18 }}
              colon={false}
              labelAlign="right"
            >
              <div className="mb-4">
                <Card title={<span className="text-base font-semibold">Thông tin cơ bản</span>}>
                  <Row
                    align="top"
                    className="flex items-center mb-12"
                  >
                    <Col span={6} style={{ textAlign: 'right', paddingRight: 14, paddingTop: 22 }}><Text>Loại mã</Text></Col>
                    <Col span={18}>
                      <div className="voucher-label">
                        <div className="voucher-icon">
                          {/* Thay bằng <img src="..." /> nếu có logo riêng */}
                          <span className="voucher-s-logo">
                            <TeamOutlined style={{ color: '#BF9B30', fontSize: 24 }} className="text-red-500" />
                          </span>
                        </div>
                        <div className="voucher-text">Voucher Ưu Đãi Follower</div>
                        <div className="voucher-corner">
                          <svg style={{ color: "#fff", fontSize: 14, marginTop: -10, marginRight: -10 }} viewBox="0 0 1024 1024" focusable="false" data-icon="checkbox-checked" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M257.92 478.08a48 48 0 00-67.84 67.84L404.99 760.9a48 48 0 0067.84 0l375.23-375.17a48 48 0 00-67.9-67.84L438.91 659 257.92 478.08z"></path></svg>
                        </div>
                      </div>
                    </Col>
                  </Row>

                  <Row className="mb-4" align="top">
                    <Col span={6} style={{ textAlign: 'right', paddingRight: 14, paddingTop: 4 }}><Text>Tên chương trình giảm giá</Text></Col>
                    <Col span={18}>
                      <Input maxLength={100} />
                      <div className="mt-1">
                        <Text type="secondary" style={{ fontSize: 12 }}>Tên chương trình Ưu Đãi Follower sẽ không được hiển thị cho Người mua.</Text>
                      </div>
                    </Col>
                  </Row>

                  <Row className="mb-4" align="top">
                    <Col span={6} style={{ textAlign: 'right', paddingRight: 14, paddingTop: 4 }}><Text>Mã voucher</Text></Col>
                    <Col span={18}>
                      <div style={{ paddingTop: 4, paddingBottom: 4 }}>Mã giảm giá sẽ được tự động gửi đi</div>
                    </Col>
                  </Row>

                  <Form.Item label="Thời hạn nhận Voucher">
                    <Space direction="vertical" className="w-full">
                      <RangePicker
                        showTime
                        format="HH:mm DD-MM-YYYY"
                        className="w-full"
                      />
                    </Space>
                  </Form.Item>
                  <Form.Item
                    label='Ngày hết hạn'
                    colon={false}>
                    <div>
                      <div style={{ paddingTop: 4, paddingBottom: 4 }}>7 ngày kể từ lúc Voucher được lưu vào kho Voucher</div>
                    </div>
                  </Form.Item>
                </Card>
              </div>

              <div className="mb-4">
                <Card title={<span className="text-base font-semibold">Thiết lập mã giảm giá</span>}>
                  <Form.Item label="Loại giảm giá / Mức giảm">
                    <Space.Compact style={{ width: '100%' }}>
                      <Select
                        style={{ width: 200 }}
                        value={valueType}
                        options={options}
                        onChange={(value) => setValueType(value)}
                      />
                      {valueType === 'sotien' ? (
                        <InputNumber addonAfter="₫" style={{ width: '100%' }} placeholder="Theo số tiền" />
                      ) : (
                        <InputNumber addonAfter="%" style={{ width: '100%' }} placeholder="Theo phần trăm" />
                      )}
                    </Space.Compact>
                    <div className="mt-1">
                      <Text type="secondary" style={{ fontSize: 12 }}>Những mã Voucher hấp dẫn sẽ thu hút thêm nhiều khách và tăng lượng theo dõi cho Shop bạn.</Text>
                    </div>
                  </Form.Item>

                  <Form.Item label="Giá trị đơn hàng tối thiểu">
                    <InputNumber className="w-full" addonAfter="₫" />
                  </Form.Item>

                  <Form.Item label="Tổng lượt sử dụng tối đa">
                    <InputNumber style={{ width: '100%' }} />
                    <div className="mt-1">
                      <Text type="secondary" style={{ fontSize: 12 }}>Tổng số Mã giảm giá có thể sử dụng</Text>
                    </div>
                  </Form.Item>
                </Card>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button onClick={() => navigate('/create-voucher')}>Hủy</Button>
                <Button danger type="primary" onClick={() => navigate('/create-voucher')}>Xác nhận</Button>
              </div>
            </Form>
          </Col>

          <Col span={6}>
            <div style={{ position: 'sticky', top: 0, right: 0 }}>
              <div style={{ backgroundColor: '#fff', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
                <div style={{ padding: '24px 24px 16px 24px', color: '#333', fontSize: 16 }}>Xem trước</div>
                <div style={{ height: 304, overflow: 'hidden', position: 'relative' }}>
                  <img src="https://deo.shopeemobile.com/shopee/shopee-seller-live-sg/mmf_portal_seller_root_dir/static/modules/follow-prize/image/2.e71953b.png" alt="Voucher preview" className="w-full" />
                </div>
                <div style={{ padding: '16px 24px 24px 24px', color: '#666', fontSize: 12 }}>
                  Người mua có thể sử dụng voucher này cho tất cả sản phẩm của Shop
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </LayoutNoneMenuLeft>
  );
};

export default VoucherForm;

