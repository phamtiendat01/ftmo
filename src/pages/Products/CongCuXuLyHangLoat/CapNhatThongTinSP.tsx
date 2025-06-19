import React, { useState } from 'react';
import type { ColumnsType } from 'antd/es/table';
import { Table, Select, Input, Button, Radio, Form, Modal, Divider, Space } from 'antd';
import { EditOutlined, RightOutlined, PlusOutlined } from '@ant-design/icons';
import type { InputRef } from 'antd';

const { Search } = Input;
const { Option } = Select;

const ProductAttributeManager = () => {
  const [hoveredRowKey, setHoveredRowKey] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<ProductRecord | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [form] = Form.useForm();
  const [preOrder, setPreOrder] = useState('no');
  const [prepareDay, setPrepareDay] = useState(5);

  const onSearch = (value: string) => {
    // Implement search logic here if needed
    console.log('Searched:', value);
  };

  interface ProductRecord {
    key: string;
    name: string;
    image: string;
    category: string;
    attributes?: any;
  }

  const [items, setItems] = useState(['khác']);
  const [name, setName] = useState('');
  const inputRef = useRef<InputRef>(null);
  const [index, setIndex] = useState(0);

  const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const addItem = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    if (name) {
      setItems([...items, name]);
    } else {
      setItems([...items, `New item ${index}`]);
      setIndex(index + 1);
    }
    setName('');
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const columns: ColumnsType<ProductRecord> = [
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      key: 'name',
      width: '33%',
      render: (text: string, record: ProductRecord) => (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <img src={record.image} alt="product" width={40} height={40} />
          <div>
            <div>{text}</div>
            <div style={{ color: '#888', fontSize: 12 }}>SKU sản phẩm: #68686868</div>
          </div>
        </div>
      ),
      onCell: () => ({ style: { verticalAlign: 'top' } }),
    },
    {
      title: 'Ngành hàng',
      dataIndex: 'category',
      key: 'category',
      onCell: () => ({ style: { verticalAlign: 'top' } }),
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span>{text}</span>
          {hoveredRowKey === record.key && (
            <EditOutlined
              style={{ cursor: 'pointer', color: '#1890ff', marginLeft: 8 }}
              onClick={() => {
                setSelectedRecord(record);
                setIsModalVisible(true);
              }}
            />
          )}
        </div>
      ),
    },
    {
      title: 'Thuộc tính / Thời gian gửi hàng',
      dataIndex: 'attributes',
      key: 'attributes',
      width: '34%',
      render: (_: any, record: ProductRecord) => (
        <Form
          className='t-table-input-thuoc-tinh'
          layout="horizontal"
          labelCol={{ style: { width: 100, marginRight: 16 } }}
          wrapperCol={{ style: { flex: 1 } }}
        >
          <Form.Item
            label="Thương hiệu"
            name="brand"
            rules={[{ required: true, message: 'Vui lòng chọn' }]}
          >
            <Select
              showSearch
              placeholder="Vui lòng chọn"
              dropdownRender={(menu) => (
                <>
                  {menu}
                  <div
                    className="eds-select_footer"
                    style={{ padding: '8px', textAlign: 'center', borderTop: '1px solid #eee' }}
                  >
                    <div style={{ fontSize: 12 }}>
                      Không có trong danh sách?{' '}
                      <span
                        className="footer-link"
                        style={{ color: '#1890ff', cursor: 'pointer' }}
                        onClick={() => {
                          // Xử lý khi người dùng muốn thêm thương hiệu mới
                          console.log('Thêm thương hiệu mới');
                        }}
                      >
                        Nhấn vào để thêm thương hiệu của bạn
                      </span>
                    </div>
                  </div>
                </>
              )}
            >
              <Option value="no_brand">No Brand</Option>
              <Option value="huawei">Huawei</Option>
            </Select>
          </Form.Item>
          <Form.Item label="SKU sản phẩm">
            <Input placeholder='Nhập SKU' />
          </Form.Item>

          <Form.Item
            label="Xuất xứ"
            name="xuatxu"
          >
            <Select
              showSearch
              placeholder="Vui lòng chọn"
              allowClear
              style={{ height: '38px' }}
              dropdownRender={menu => (
                <>
                  {menu}
                  <Divider style={{ margin: '8px 0' }} />
                  <Space style={{ padding: '0 8px 4px' }}>
                    <Input
                      placeholder="Please enter item"
                      ref={inputRef}
                      value={name}
                      onChange={onNameChange}
                      onKeyDown={e => e.stopPropagation()}
                    />
                    <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                      Add item
                    </Button>
                  </Space>
                </>
              )}
              options={[
                { label: 'Trung Quốc', value: 'router' },
                { label: 'Việt Nam', value: 'modem1' },
                { label: 'USA', value: 'modem2' },
                ...items.map(item => ({ label: item, value: item })),
              ]}
            />
          </Form.Item>

          <Form.Item label="Chất liệu">
            <Select
              showSearch
              placeholder="Vui lòng chọn"
              allowClear
              style={{ height: '38px' }}
              mode="multiple"
              dropdownRender={menu => (
                <>
                  {menu}
                  <Divider style={{ margin: '8px 0' }} />
                  <Space style={{ padding: '0 8px 4px' }}>
                    <Input
                      placeholder="Please enter item"
                      ref={inputRef}
                      value={name}
                      onChange={onNameChange}
                      onKeyDown={e => e.stopPropagation()}
                    />
                    <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                      Add item
                    </Button>
                  </Space>
                </>
              )}
              options={[
                { label: 'Cotton', value: 'router' },
                { label: 'Lông cừu', value: 'modem1' },
                { label: 'Da cá sấu', value: 'modem3' },
                ...items.map(item => ({ label: item, value: item })),
              ]}
            />
          </Form.Item>
          <Form.Item
            label="Chủ đề trang phục"
            name="chudetrangphuc"
          >
            <Select
              showSearch
              placeholder="Vui lòng chọn"
              allowClear
              style={{ height: '38px' }}
              dropdownRender={menu => (
                <>
                  {menu}
                  <Divider style={{ margin: '8px 0' }} />
                  <Space style={{ padding: '0 8px 4px' }}>
                    <Input
                      placeholder="Please enter item"
                      ref={inputRef}
                      value={name}
                      onChange={onNameChange}
                      onKeyDown={e => e.stopPropagation()}
                    />
                    <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                      Add item
                    </Button>
                  </Space>
                </>
              )}
              options={[
                { label: 'Động vật/ con trùng', value: 'router' },
                { label: 'Nghề nghiệp', value: 'modem1' },
                { label: 'Trang phục Halloween', value: 'modem2' },
                { label: 'Cổ tích', value: 'modem3' },
                ...items.map(item => ({ label: item, value: item })),
              ]}
            />
          </Form.Item>
          <Form.Item label="Mẫu">
            <Select
              showSearch
              placeholder="Vui lòng chọn"
              allowClear
              mode="multiple"
              style={{ height: '38px' }}
              dropdownRender={menu => (
                <>
                  {menu}
                  <Divider style={{ margin: '8px 0' }} />
                  <Space style={{ padding: '0 8px 4px' }}>
                    <Input
                      placeholder="Please enter item"
                      ref={inputRef}
                      value={name}
                      onChange={onNameChange}
                      onKeyDown={e => e.stopPropagation()}
                    />
                    <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                      Add item
                    </Button>
                  </Space>
                </>
              )}
              options={[
                { label: 'Họa tiết', value: 'router' },
                { label: 'Sọc caro', value: 'modem1' },
                { label: 'Trơn', value: 'modem2' },
                ...items.map(item => ({ label: item, value: item })),
              ]}
            />
          </Form.Item>
          <Form.Item
            label="Mùa"
            name="mua"
          >
            <Select
              showSearch
              placeholder="Vui lòng chọn"
              allowClear
              style={{ height: '38px' }}
              dropdownRender={menu => (
                <>
                  {menu}
                  <Divider style={{ margin: '8px 0' }} />
                  <Space style={{ padding: '0 8px 4px' }}>
                    <Input
                      placeholder="Please enter item"
                      ref={inputRef}
                      value={name}
                      onChange={onNameChange}
                      onKeyDown={e => e.stopPropagation()}
                    />
                    <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                      Add item
                    </Button>
                  </Space>
                </>
              )}
              options={[
                { label: 'Mùa thu', value: 'router' },
                { label: 'Mùa xuân', value: 'modem1' },
                { label: 'Mùa hạ', value: 'modem2' },
                { label: 'Mùa đông', value: 'modem3' },
                ...items.map(item => ({ label: item, value: item })),
              ]}
            />
          </Form.Item>
          <Form.Item label="Chiều dài tay áo">
            <Select
              showSearch
              placeholder="Vui lòng chọn"
              allowClear
              style={{ height: '38px' }}
              dropdownRender={menu => (
                <>
                  {menu}
                  <Divider style={{ margin: '8px 0' }} />
                  <Space style={{ padding: '0 8px 4px' }}>
                    <Input
                      placeholder="Please enter item"
                      ref={inputRef}
                      value={name}
                      onChange={onNameChange}
                      onKeyDown={e => e.stopPropagation()}
                    />
                    <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                      Add item
                    </Button>
                  </Space>
                </>
              )}
              options={[
                { label: 'Tay dài', value: 'router' },
                { label: 'Tay ngắn', value: 'modem1' },
                ...items.map(item => ({ label: item, value: item })),
              ]}
            />
          </Form.Item>
          <Form.Item label="Rất lớn">
            <Select
              showSearch
              placeholder="Vui lòng chọn"
            >
              <Option value="co">Có</Option>
              <Option value="khong">Không</Option>
            </Select>
          </Form.Item>
          <Form.Item label="Tên tổ chức chịu trách nhiệm sản xuất">
            <Select
              showSearch
              placeholder="Vui lòng chọn"
              allowClear
              style={{ height: '38px' }}
              dropdownRender={menu => (
                <>
                  {menu}
                  <Divider style={{ margin: '8px 0' }} />
                  <Space style={{ padding: '0 8px 4px' }}>
                    <Input
                      placeholder="Please enter item"
                      ref={inputRef}
                      value={name}
                      onChange={onNameChange}
                      onKeyDown={e => e.stopPropagation()}
                    />
                    <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                      Add item
                    </Button>
                  </Space>
                </>
              )}
              options={[
                { label: 'cty abc', value: 'router' },
                { label: 'cty xyz', value: 'modem1' },
                ...items.map(item => ({ label: item, value: item })),
              ]}
            />
          </Form.Item>
          <Form.Item label="Địa chỉ tổ chức chịu trách nhiệm sản xuất">
            <Select
              showSearch
              placeholder="Vui lòng chọn"
              allowClear
              style={{ height: '38px' }}
              dropdownRender={menu => (
                <>
                  {menu}
                  <Divider style={{ margin: '8px 0' }} />
                  <Space style={{ padding: '0 8px 4px' }}>
                    <Input
                      placeholder="Please enter item"
                      ref={inputRef}
                      value={name}
                      onChange={onNameChange}
                      onKeyDown={e => e.stopPropagation()}
                    />
                    <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                      Add item
                    </Button>
                  </Space>
                </>
              )}
              options={[
                { label: 'cty abc', value: 'router' },
                { label: 'cty xyz', value: 'modem1' },
                ...items.map(item => ({ label: item, value: item })),
              ]}
            />
          </Form.Item>
          <Form.Item label="Sản phẩm cần theo yêu cầu">
            <Select
              showSearch
              placeholder="Vui lòng chọn"
            >
              <Option value="co">Đúng</Option>
              <Option value="khong">Không</Option>
            </Select>
          </Form.Item>
          <Form.Item
            className='input-dattruoc'
            label="Hàng đặt trước"
            name="preOrder"
          // rules={[{ required: true, message: 'Vui lòng chọn một tùy chọn' }]}
          >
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
                <Input
                  style={{ width: 80 }}
                  type="number"
                  min={5}
                  max={15}
                  value={prepareDay}
                  disabled={preOrder === 'no'}
                />
                <span style={{ color: '#888', fontSize: 14, marginLeft: 8 }}>
                  Ngày để chuẩn bị hàng
                </span>
              </div>
            ) : (
              <>
                <div>
                  <Input
                    style={{ width: 80 }}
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
                  />
                  <span style={{ color: '#888', fontSize: 14, marginLeft: 8 }}>
                    Ngày để chuẩn bị hàng
                  </span>
                </div>
                <div style={{ color: '#888', fontSize: 14, marginTop: 8 }}>
                  Vui lòng nhập giá trị trong khoảng từ 5 đến 15
                </div>
              </>
            )}
          </Form.Item>
        </Form>
      ),
    },
  ];

  const data = [
    {
      key: '1',
      name: 'Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit',
      image: '/product4.jfif',
      category: 'Thời Trang Nam / Đồ hóa trang',
    },
    {
      key: '2',
      name: 'Quần Jeans Ryder Đen Phom Slimfit',
      image: '/product5.jfif',
      category: 'Thời Trang Nam / Quần jean',
    },
  ];

  const [isModalOpenHide, setIsModalOpenHide] = useState(false);

  const showModalHide = () => {
    setIsModalOpenHide(true);
  };

  const handleOkHide = () => {
    setIsModalOpenHide(false);
  };

  const handleCancelHide = () => {
    setIsModalOpenHide(false);
  };

  interface OnSelectChangeProps {
    (selectedKeys: React.Key[]): void;
  }

  const onSelectChange: OnSelectChangeProps = (selectedKeys) => {
    console.log('Selected Row Keys:', selectedKeys);
    setSelectedRowKeys(selectedKeys as string[]);
  };

  return (
    <div className='bor-radi-4px'>
      <Table
        className='t-table-products'
        rowSelection={{
          type: 'checkbox',
          selectedRowKeys,
          onChange: onSelectChange,
          onCell: () => ({
            style: { verticalAlign: 'top' },
          }),
        }}
        columns={columns}
        dataSource={data}
        pagination={false}
        onRow={(record) => ({
          onMouseEnter: () => setHoveredRowKey(record.key),
          onMouseLeave: () => setHoveredRowKey(null),
        })}
      />

      {selectedRowKeys.length > 0 && (
        <div className="beq-fix-bottom-card">
          <div className="fix-container fixed-bottom">
            <div className="portal-panel">
              <div className="selected-panel">
                <div className="selected">
                  <div className="selected-box">
                    <label className="eds-checkbox indeterminate selected-panel-checkbox">
                      <input
                        type="checkbox"
                        className="eds-checkbox__input"
                        checked={selectedRowKeys.length === data.length}
                        onChange={(e) => {
                          if (e.target.checked) {
                            // Chọn tất cả
                            setSelectedRowKeys(data.map((item) => item.key)); // hoặc id
                          } else {
                            // Bỏ chọn tất cả
                            setSelectedRowKeys([]);
                          }
                        }}
                      />
                      <span className="eds-checkbox__indicator">
                        {/* Dấu gạch ngang khi có chọn nhưng không phải tất cả */}
                        {selectedRowKeys.length > 0 && selectedRowKeys.length < data.length && (
                          <i className="eds-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                              <path fillRule="evenodd" d="M3.75,7 L12.25,7 C12.6642136,7 13,7.33578644 13,7.75 C13,8.16421356 12.6642136,8.5 12.25,8.5 L3.75,8.5 C3.33578644,8.5 3,8.16421356 3,7.75 C3,7.33578644 3.33578644,7 3.75,7 Z" />
                            </svg>
                          </i>
                        )}

                        {/* Dấu check khi chọn tất cả */}
                        {selectedRowKeys.length === data.length && (
                          <i className="eds-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                              <path d="M4.03033009,7.46966991 C3.73743687,7.1767767 3.26256313,7.1767767 2.96966991,7.46966991 C2.6767767,7.76256313 2.6767767,8.23743687 2.96966991,8.53033009 L6.32804531,11.8887055 C6.62093853,12.1815987 7.09581226,12.1815987 7.38870548,11.8887055 L13.2506629,6.02674809 C13.5435561,5.73385487 13.5435561,5.25898114 13.2506629,4.96608792 C12.9577697,4.6731947 12.4828959,4.6731947 12.1900027,4.96608792 L6.8583754,10.2977152 L4.03033009,7.46966991 Z" />
                            </svg>
                          </i>
                        )}
                      </span>
                    </label>
                    Chọn Tất cả
                  </div>
                  <div className="selected-text" style={{ color: '#888', fontSize: 14 }} >đã chọn 2 sản phẩm</div>
                  <div style={{ marginLeft: 16 }}>
                    <Button onClick={showModalHide} color="default" variant="outlined">
                      Hoàn tác tất cả
                    </Button>
                  </div>
                  <div style={{ marginLeft: 16 }}>
                    <Button onClick={showModalHide} color="default" type='primary' style={{ backgroundColor: '#BF9B30', border: 'none' }}>
                      Lưu tất cả
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Modal
        title="Chỉnh sửa Ngành hàng"
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsModalVisible(false)}>Hủy</Button>,
          <Button key="confirm" type="primary" style={{ backgroundColor: '#BF9B30', border: 'none' }} onClick={() => setIsModalVisible(false)}>Xác nhận</Button>,
        ]}
        width={1000}
        className='t-modal-category'
        centered
      >
        <div className="category-search-box">
          <Search placeholder="Vui lòng nhập tối thiểu 1 ký tự." onSearch={onSearch} style={{ width: 260 }} />
          <div className="category-columns">
            <ul className="column">
              <li className="active">
                Thời Trang Nam
                <RightOutlined style={{ fontSize: 14 }} />
              </li>
              <li>
                Máy tính & Laptop
                <RightOutlined style={{ fontSize: 14 }} />
              </li>
            </ul>

            <ul className="column">
              <li>Quần jean</li>
              <li className="active">
                Áo
                <RightOutlined style={{ fontSize: 14 }} />
              </li>
              <li>Đồ hóa trang</li>
            </ul>

            <ul className="column">
              <li className="active">
                Áo polo
                <RightOutlined style={{ fontSize: 14 }} />
              </li>
              <li>Thiết Bị Mạng</li>
            </ul>

            <ul className="column">
              <li className="active">Áo polo</li>
            </ul>
          </div>
        </div>
        <div style={{ marginTop: 20 }}>
          Đã chọn: <span style={{ color: '#BF9B30', fontWeight: 'bold' }}>Thời Trang Nam {'>'} Áo</span>
        </div>
      </Modal>

      <Modal
        title="Bạn có chắc chắn muốn ẩn 3 sản phẩm đã chọn"
        open={isModalOpenHide}
        onOk={handleOkHide}
        onCancel={handleCancelHide}
        width={400}
        className="custom-modal-edit"
        footer={null}
      >
        <div className="name-sp">Người mua sẽ không thể xem hoặc mua sản phẩm đã ẩn.</div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
          <Button onClick={handleOkHide} style={{ marginRight: 8 }}>
            Hủy
          </Button>
          <Button type="primary" onClick={handleCancelHide}>
            Xác nhận
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default ProductAttributeManager;

function useRef<T>(initialValue: T | null): React.MutableRefObject<T | null> {
  return reactUseRef<T | null>(initialValue);
}
function reactUseRef<T>(initialValue: T | null): React.MutableRefObject<T | null> {
  const ref = { current: initialValue };
  return ref;
}

function getFieldValue(arg0: string) {
  throw new Error('Function not implemented.');
}
