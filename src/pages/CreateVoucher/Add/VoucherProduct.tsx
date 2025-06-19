import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
import { DownloadOutlined, ShoppingCartOutlined, PlusOutlined, UploadOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { UploadFile, UploadChangeParam } from 'antd/es/upload/interface';
import { Table, Modal, Tabs, Upload, message, Select as AntdSelect, Tooltip } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import LayoutNoneMenuLeft from 'LayoutNoneMenuLeft';
const { TabPane } = Tabs;

dayjs.extend(customParseFormat);

const { RangePicker } = DatePicker;
const { Text } = Typography;

const mockData = [
  {
    key: "1",
    name: "Áo Polo Lucas Chất Vải Cotton CVC Màu Cam",
    code: "20869987825",
    sales: 0,
    price: "₫320000 - ₫330000",
    stock: 24,
  },
  {
    key: "2",
    name: "Áo Polo Lucas Chất Vải Cotton CVC Màu Cam",
    code: "20869987825",
    sales: 0,
    price: "₫320000 - ₫330000",
    stock: 24,
  },
];

interface Product {
  key: string;
  name: string;
  code: string;
  sales: number;
  price: string;
  stock: number;
}

interface ProductTableRecord {
  key: string;
  name: string;
  image: string;
  price: string;
  stock: number;
}


const columns2: ColumnsType<ProductTableRecord> = [
  {
    title: 'Sản phẩm',
    dataIndex: 'product',
    key: 'product',
    render: (_: unknown, record: ProductTableRecord) => (
      <div className="flex items-center gap-3">
        <img src={record.image} alt="product" className="w-10 h-10 object-cover rounded" />
        <span className="text-[#222] text-sm">{record.name}</span>
      </div>
    ),
  },
  {
    title: 'Original Price',
    dataIndex: 'price',
    key: 'price',
    render: (text: string) => (
      <span className="text-[#222] text-sm">₫{text}</span>
    ),
  },
  {
    title: 'Số Lượng Hàng',
    dataIndex: 'stock',
    key: 'stock',
    render: (text: number) => (
      <span className="text-[#222] text-sm">{text}</span>
    ),
  },
  {
    title: 'Hoạt động',
    key: 'action',
    render: () => (
      <Tooltip title="Xóa">
        <Button
          type="text"
          icon={<DeleteOutlined />}
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            backgroundColor: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid #d9d9d9',
          }}
        />
      </Tooltip>
    ),
  },
];

const data2 = [
  {
    key: '1',
    name: 'Áo Polo Lucas Chất Vải Cotton CVC',
    image: 'https://down-bs-vn.img.susercontent.com/sg-11134201-22120-ouccvwi2smlvde_tn.webp', // Bạn thay bằng ảnh sản phẩm thật
    price: '320.000 - 330.000',
    stock: 24,
  },
];


const columns: ColumnsType<Product> = [
  {
    title: "Sản Phẩm",
    dataIndex: "name",
    key: "name",
    render: (text: string, record: Product) => (
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src="https://down-bs-vn.img.susercontent.com/sg-11134201-22120-ouccvwi2smlvde_tn.webp"
          alt="product"
          style={{ width: 40, height: 40, marginRight: 8 }}
        />
        <div>
          <div>{text}</div>
          <div style={{ color: "#999" }}>Mã: {record.code}</div>
        </div>
      </div>
    ),
  },
  {
    title: "Doanh số",
    dataIndex: "sales",
    key: "sales",
  },
  {
    title: "Giá",
    dataIndex: "price",
    key: "price",
  },
  {
    title: "Kho hàng",
    dataIndex: "stock",
    key: "stock",
  },
];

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

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [selectedCategory, setSelectedCategory] = useState();
  const [productNameFilter, setProductNameFilter] = useState();
  const [searchValue, setSearchValue] = useState<string>("");
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const onConfirm = (selectedKeys: React.Key[]) => {
    setIsConfirmed(true); // <== Chỉ mở FlashSaleProductTable sau khi xác nhận
    setIsProductModalOpen(false);
  };

  interface RowSelectionConfig {
    selectedRowKeys: React.Key[];
    onChange: (newSelectedRowKeys: React.Key[]) => void;
  }

  const rowSelection: RowSelectionConfig = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

  const handleReset = () => {
    setSelectedCategory(undefined);
    setProductNameFilter(undefined);
    setSearchValue("");
  };

  interface UploadInfo {
    file: UploadFile;
    fileList: UploadFile[];
    event?: { percent: number };
  }

  const handleUpload = (info: UploadChangeParam<UploadFile>) => {
    if (info.file.status === 'done') {
      message.success(`${info.file.name} tải lên thành công.`);
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} tải lên thất bại.`);
    }
  };

  // Function to close the modal
  const onClose = () => {
    setIsProductModalOpen(false);
  };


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
                            <ShoppingCartOutlined style={{ color: '#BF9B30', fontSize: 24 }} className="text-red-500" />
                          </span>
                        </div>
                        <div className="voucher-text">Voucher sản phẩm</div>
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

              <div className="mb-4">
                <Card title={<span className="text-base font-semibold">Áp dụng cho các sản phẩm</span>}>
                  <Form.Item label="Sản phẩm được áp dụng">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      {isConfirmed && (
                        <div>1 sản phẩm được chọn</div>
                      )}
                      <Button
                        color="danger"
                        variant="outlined"
                        style={{ height: 32 }}
                        onClick={() => {
                          setIsProductModalOpen(true);
                        }}
                        icon={<PlusOutlined />}
                      >Thêm sản phẩm</Button>
                    </div>
                    {isConfirmed && (
                      <div className="t-border-table-4px">
                        <Table
                          columns={columns2}
                          dataSource={data2}
                          pagination={false}
                          bordered={false}
                          className='t-table-products-p8x'
                        />
                      </div>
                    )}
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

        <Modal
          open={isProductModalOpen}
          onCancel={onClose}
          onOk={() => onConfirm(selectedRowKeys)}
          width={900}
          className="modal-choose-products"
          footer={[
            <Button key="cancel" onClick={onClose}>Hủy</Button>,
            <Button key="confirm" type="primary" danger onClick={() => onConfirm(selectedRowKeys)}>
              Xác nhận
            </Button>
          ]}
        >
          <Typography.Title level={4} style={{ marginBottom: 0 }}>Chọn Sản Phẩm</Typography.Title>
          <Tabs className="t-ctrl-tab" defaultActiveKey="1">
            <TabPane tab="Chọn" key="1">
              <Row gutter={16} align="middle" style={{ marginBottom: 16 }}>
                <Col span={8}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ textAlign: 'right', flex: '0 0 85px' }}>Ngành hàng</div>
                    <Select
                      value={selectedCategory}
                      onChange={setSelectedCategory}
                      style={{ width: "100%" }}
                      placeholder="Tất cả ngành hàng"
                    >
                      <Select.Option value="all">Tất cả ngành hàng</Select.Option>
                      <Select.Option value="ao">Áo</Select.Option>
                      <Select.Option value="quan">Quần</Select.Option>
                    </Select>
                  </div>
                </Col>
                <Col span={16}>
                  <div className="t-custom-select-fillter" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 100, textAlign: 'right' }}>Tìm</div>
                    <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
                      <Select
                        value={productNameFilter}
                        onChange={setProductNameFilter}
                        style={{
                          width: 160,
                        }}
                        placeholder="Tên sản phẩm"
                        bordered
                      >
                        <Select.Option value="all">Tất</Select.Option>
                        <Select.Option value="ao polo">Áo Polo</Select.Option>
                        <Select.Option value="quan jean">Quần Jean</Select.Option>
                      </Select>

                      <Input
                        placeholder="Nhập vào"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        style={{
                          flex: 1,
                          borderTopLeftRadius: 0,
                          borderBottomLeftRadius: 0,
                        }}
                      />
                    </div>
                  </div>
                </Col>
              </Row>
              <div
                style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Button style={{ height: 32 }} type="primary" danger>Tìm</Button>
                  <Button style={{ height: 32 }} onClick={handleReset}>Nhập Lại</Button>
                </div>
                <div className="t-check-customer">
                  <Checkbox defaultChecked>Xem sản phẩm có sẵn</Checkbox>
                </div>
              </div>

              <Table
                className="t-table-products"
                rowSelection={rowSelection}
                columns={columns}
                dataSource={mockData}
                pagination={false}
                bordered
              />
            </TabPane>

            <TabPane tab="Đăng Danh Sách Sản Phẩm" key="2">
              <div className="tai-ve-ban-mau" style={{ marginBottom: 20, display: "flex", justifyContent: "space-between" }}>
                <div className="left-content">
                  <div style={{ marginBottom: 12, fontSize: 16 }}>Đăng tải danh sách sản phẩm của bạn bằng cách sử dụng bảng Excel mẫu.</div>
                  <div className="text" style={{ fontSize: 14, color: '#666' }}>Tìm hiểu cách thêm/chọn sản phẩm hàng hoạt cho các chương trình Marketing
                    <a style={{ marginLeft: 4 }} href="#">Tìm hiểu thêm</a>
                  </div>
                  <div style={{ fontSize: 14, color: '#666' }} className="text">Tìm Mã sản phẩm từ danh sách dưới đây
                    <a style={{ marginLeft: 4 }} href="#">Tải về</a>
                  </div>
                </div>
                <div className="right-content">
                  <Button
                    type="primary"
                    danger
                    icon={<DownloadOutlined />}
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = 'https://down-bs-vn.img.susercontent.com/sg-11134201-22120-ouccvwi2smlvde_tn.webp';
                      link.setAttribute('download', 'bang-mau.webp');
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                  >
                    Tải về bảng mẫu
                  </Button>
                </div>
              </div>
              <Upload
                className="t-modal-upload-excel"
                name="file"
                showUploadList={false}
                customRequest={({ file, onSuccess }) => {
                  setTimeout(() => {
                    if (onSuccess) {
                      onSuccess("ok");
                    }
                  }, 1000);
                }}
                onChange={handleUpload}
              >
                <Button
                  style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
                >
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
                    <UploadOutlined style={{ fontSize: 64, color: '#999' }} />
                    <div style={{ marginTop: 8, color: '#333', fontSize: 16 }}>Chọn hoặc thả tập tin Excel tại đây</div>
                    <div style={{ marginTop: 8, color: '#999' }}>Số lượng phân loại tối đa cho mỗi lượt tải lên là 1000</div>
                    <div className="btn-fk">Chọn tập tin</div>
                  </div>
                </Button>
              </Upload>
            </TabPane>
          </Tabs>
        </Modal>
      </div>
    </LayoutNoneMenuLeft>
  );
};

export default VoucherForm;

