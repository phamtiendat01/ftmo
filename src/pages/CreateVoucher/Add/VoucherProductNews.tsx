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
  Space,
  Tooltip
} from 'antd';
import { GiftOutlined, QuestionCircleOutlined } from '@ant-design/icons';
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
                            <span style={{ color: '#BF9B30', fontSize: 24, width: 24, display: 'inline-block' }} className="text-red-500">
                              <svg viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clip-rule="evenodd" d="M14.25 3.75A3.749 3.749 0 0110.5 7.5a3.749 3.749 0 01-3.75-3.75A3.749 3.749 0 0110.5 0a3.749 3.749 0 013.75 3.75zM3 12.107C3 9.542 7.997 8.25 10.5 8.25c2.046 0 5.759.863 7.046 2.58a5 5 0 00-6.01 6.784H4.25c-.69 0-1.25-.56-1.25-1.25v-4.257zm9.654 5.507a4 4 0 106.943-3.977 4 4 0 00-6.943 3.977zm2.43-1.322c.169.128.338.225.508.292a1.7 1.7 0 00.551.099c.07 0 .137-.006.199-.019a.574.574 0 00.16-.068.307.307 0 00.112-.105.249.249 0 00.038-.155.22.22 0 00-.069-.161.604.604 0 00-.154-.13 1.491 1.491 0 00-.199-.1 4.454 4.454 0 00-.192-.074 9.181 9.181 0 01-.446-.18 1.854 1.854 0 01-.415-.26 1.311 1.311 0 01-.298-.372 1.07 1.07 0 01-.093-.546c.004-.111.029-.225.074-.34.05-.116.12-.224.211-.323.095-.099.213-.184.354-.254.144-.074.316-.124.514-.149v-.322h.434v.316c.26.025.488.087.682.186.198.095.347.186.446.273l-.459.644a1.702 1.702 0 00-.378-.18 1.46 1.46 0 00-.452-.099c-.186-.012-.32.015-.403.081-.079.066-.12.132-.124.198 0 .062.016.116.05.162a.5.5 0 00.136.123c.058.034.124.067.198.1.075.029.149.06.223.093l.08.03c.158.067.31.14.46.218.152.078.289.171.409.279.12.103.214.225.285.365.07.14.103.304.099.49a1.133 1.133 0 01-.087.39 1.06 1.06 0 01-.23.354c-.099.107-.227.198-.384.272-.157.075-.34.12-.551.137v.421h-.434v-.427a2.007 2.007 0 01-.744-.199c-.21-.111-.4-.246-.57-.403l.458-.657z" fill="#BF9B30"></path></svg>
                            </span>
                          </span>
                        </div>
                        <div className="voucher-text">Voucher toàn Shop</div>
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
                        <Text type="secondary" style={{ fontSize: 12 }}>Tên Voucher sẽ không được hiển thị cho Người mua</Text>
                      </div>
                    </Col>
                  </Row>

                  <Row className="mb-4" align="top">
                    <Col span={6} style={{ textAlign: 'right', paddingRight: 14, paddingTop: 4 }}><Text>Mã voucher</Text></Col>
                    <Col span={18}>
                      <Input addonBefore="PHAN" maxLength={5} placeholder="INPUT" />
                      <div className="mt-1">
                        <Text type="secondary" style={{ fontSize: 12 }}>Vui lòng chỉ nhập các kí tự chữ cái (A-Z), số (0-9); tối đa 5 kí tự.</Text><br />
                        <Text type="secondary" style={{ fontSize: 12 }}>Mã giảm giá đầy đủ là: PHAN</Text>
                      </div>
                    </Col>
                  </Row>

                  <Form.Item label="Thời gian sử dụng mã">
                    <Space direction="vertical" className="w-full">
                      <RangePicker
                        showTime
                        format="HH:mm DD-MM-YYYY"
                        className="w-full"
                      />
                      <div className="t-check-customer">
                        <Checkbox>Cho phép lưu mã trước Thời gian sử dụng</Checkbox>
                      </div>
                    </Space>
                  </Form.Item>

                  <Form.Item
                    label={
                      <span>
                        Người mua mục tiêu&nbsp;
                        <Tooltip title="Chỉ định người mua đã từng mua hàng trong một khoảng thời gian gần đây.">
                          <QuestionCircleOutlined style={{ color: '#8c8c8c' }} />
                        </Tooltip>
                      </span>
                    }
                    colon={false}>
                    <div>
                      <div style={{ paddingTop: 4, paddingBottom: 4 }}>Người mua mới</div>
                      <div>Khách hàng chưa từng mua sắm tại Shop.</div>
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

                  <Form.Item label="Lượt sử dụng tối đa/Người mua">
                    <InputNumber style={{ width: '100%' }} min={1} />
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
                  <img src="https://deo.shopeemobile.com/shopee/shopee-seller-live-sg/mmf_portal_seller_root_dir/static/modules/vouchers/image/multilang_voucher_illustration_vn.91c94ef.png" alt="Voucher preview" className="w-full" />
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

