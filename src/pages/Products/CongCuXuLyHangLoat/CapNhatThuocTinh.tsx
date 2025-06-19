import React, { useState } from 'react';
import { Tabs, Input, Button, Row, Col, Typography, Modal, Space, Flex } from 'antd';
import { EditOutlined, RightOutlined } from '@ant-design/icons';
import Layout from 'Layout';
import CapNhatThongTinSP from './CapNhatThongTinSP';
import CapNhatHinhAnh from './CapNhatHinhAnh';
const { TabPane } = Tabs;
const { Title } = Typography;

const ProductAttributeManager = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('displayed');
  const [activeTabSub, setActiveTabSub] = useState('thongTinSP');

  const onSearch = (value: string) => {
    console.log('Searched:', value);
  };

  return (
    <Layout>
      <div className="dang-hang-loat-page inner-24px-sd-ovh">
        <Title level={4} style={{ color: "#BF9B30" }}>
          Cập Nhật Thuộc Tính
        </Title>
        <Tabs className='t-ctrl-tab title-14px' activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab="Sản phẩm được hiển thị" key="displayed" />
          <TabPane tab="Sản phẩm Chưa được đăng" key="undisplayed" />
        </Tabs>

        <Row gutter={16}>
          <Col span={12}>
            <Space.Compact block style={{ width: '100%' }}>
              <Input style={{ width: '145px' }} defaultValue="Tìm kiếm Sản phẩm" />
              <Input style={{ width: 'calc( 100% - 145px )' }} placeholder='Tìm Tên sản phẩm, SKU sản phẩm, SKU phân loại, Mã sản phẩm' />
            </Space.Compact>
          </Col>
          <Col className='t-tab-all' span={12}>
            <Space.Compact className='ctrl-icon-edit' block style={{ width: '100%' }}>
              <Input style={{ width: '170px' }} defaultValue="Ngành hàng sản phẩm" />
              <Input onClick={() => setIsModalVisible(true)} className='input-value' style={{ width: 'calc( 100% - 170px )' }} placeholder='Tìm kiếm theo ngành hành' />
              <EditOutlined />
            </Space.Compact>
          </Col>
          <Col span={12} className='mt-16px'>
            <Flex gap="small" wrap>
              <Button color="danger" variant="outlined">
                Áp dụng
              </Button>
              <Button color="default" variant="outlined">
                Đặt lại
              </Button>
            </Flex>
          </Col>
        </Row>

        <div style={{ margin: '24px 0 16px 0' }}>
          <Button
            style={{ marginRight: '8px' }}
            color={activeTabSub === 'thongTinSP' ? 'danger' : 'default'}
            onClick={() => setActiveTabSub('thongTinSP')}
            variant="outlined"
          >
            Tất Cả Thông Tin Sản Phẩm
          </Button>
          <Button
            color={activeTabSub === 'hinhAnh' ? 'danger' : 'default'}
            onClick={() => setActiveTabSub('hinhAnh')}
            variant="outlined"
          >
            Thông Tin Hình Ảnh
          </Button>
        </div>

        {activeTabSub === 'thongTinSP' && <CapNhatThongTinSP />}
        {activeTabSub === 'hinhAnh' && <CapNhatHinhAnh />}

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
            <Input.Search placeholder="Vui lòng nhập tối thiểu 1 ký tự." onSearch={onSearch} style={{ width: 260 }} />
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
      </div>
    </Layout>
  );
};

export default ProductAttributeManager;
