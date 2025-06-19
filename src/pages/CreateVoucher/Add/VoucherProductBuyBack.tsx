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
                            <span style={{ color: '#ee4d2d', fontSize: 24, width: 24, display: 'inline-block' }} className="text-red-500">
                              <svg viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clip-rule="evenodd" d="M18.625 10a8.125 8.125 0 01-13.87 5.745l-1.326 1.326A9.969 9.969 0 0010.5 20c5.523 0 10-4.477 10-10s-4.477-10-10-10S.5 4.477.5 10a9.968 9.968 0 002.902 7.044A10 10 0 01.5 10h1.875a8.125 8.125 0 0113.87-5.745l1.326-1.326A10 10 0 0120.5 10h-1.875z" fill="#EE4D2D"></path><path d="M16.75 3.438l1.875-1.876v3.75h-3.75l1.875-1.875zM4.25 16.563l-1.875 1.875v-3.75h3.75L4.25 16.561zM7.896 11.855c.423.32.847.563 1.27.728.424.155.883.237 1.38.248.175 0 .34-.016.495-.047.155-.041.29-.098.403-.17a.764.764 0 00.279-.264.62.62 0 00.093-.387.55.55 0 00-.17-.403 1.507 1.507 0 00-.388-.325 3.693 3.693 0 00-.496-.248 11.003 11.003 0 00-.48-.186 22.816 22.816 0 01-1.116-.45 4.634 4.634 0 01-1.038-.65 3.28 3.28 0 01-.743-.93c-.186-.371-.264-.826-.232-1.363.01-.279.072-.563.186-.852.124-.29.3-.558.526-.806.238-.248.532-.46.884-.635a3.84 3.84 0 011.286-.372v-.806h1.084v.79c.651.063 1.22.218 1.705.465.495.238.867.465 1.115.682l-1.147 1.612a4.254 4.254 0 00-.945-.45 3.648 3.648 0 00-1.13-.248c-.466-.03-.801.036-1.008.202-.196.165-.3.33-.31.496 0 .154.041.289.124.402.083.114.196.217.34.31.146.083.31.165.497.248.186.072.372.15.558.233l.2.077c.393.165.776.346 1.147.542a4.82 4.82 0 011.023.697c.3.259.537.563.713.915.175.35.258.759.247 1.224-.01.32-.082.645-.217.976-.124.32-.315.614-.573.883a3.083 3.083 0 01-.96.681c-.393.186-.853.3-1.38.341v1.054h-1.084v-1.07c-.713-.061-1.333-.226-1.86-.495a6.69 6.69 0 01-1.425-1.007l1.147-1.642z" fill="#EE4D2D"></path></svg>
                            </span>
                          </span>
                        </div>
                        <div className="voucher-text">Voucher Khách hàng mua lại</div>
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
                      <div style={{ paddingTop: 4, paddingBottom: 4 }}>Người mua có đơn mua lại</div>
                      <Row align="middle" gutter={8}>
                        <Col>
                          <Text>Đã mua hàng</Text>
                        </Col>
                        <Col>
                          <Select defaultValue={1} style={{ width: 60 }}>
                            {[1, 2, 3, 4, 5].map((val) => (
                              <Select.Option key={val} value={val}>{val}</Select.Option>
                            ))}
                          </Select>
                        </Col>
                        <Col>
                          <Text>lần tại Shop trong</Text>
                        </Col>
                        <Col>
                          <Select defaultValue={30} style={{ width: 80 }}>
                            {[7, 15, 30, 60, 90].map((day) => (
                              <Select.Option key={day} value={day}>{day}</Select.Option>
                            ))}
                          </Select>
                        </Col>
                        <Col>
                          <Text>ngày gần nhất.</Text>
                        </Col>
                      </Row>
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

