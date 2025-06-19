import React, { useEffect, useState } from 'react';
import { Input, Space, Col, Row, Modal, Button, Flex } from 'antd';
import { EditOutlined, RightOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import TableProducts from './TableProducts';
import { mixGetV2, mixPostV2 } from 'services/mixin';
import { useProducts } from 'hooks/useProducts';

const { Search } = Input;

const TabContentProducts: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onSearch = (value: string) => {
    console.log('Search:', value);
  };

  const showModal = () => {
    setIsModalOpen(true);
    console.log(isModalOpen);

  };

  const handleOk = () => {
    setIsModalOpen(false);
    console.log(isModalOpen);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    console.log(isModalOpen);
  };

  const { list, total, query, setQuery } = useProducts();
  console.log('Products List:', list);

  return (
    <>
      <Row gutter={16}>
        <Col span={12}>
          <Space.Compact block style={{ width: '100%' }}>
            <Input style={{ width: '145px' }} defaultValue="Tìm kiếm Sản phẩm" />
            <Input style={{ width: 'calc( 100% - 145px )' }} placeholder='Tìm Tên sản phẩm, SKU sản phẩm, SKU phân loại, Mã sản phẩm' />
          </Space.Compact>
        </Col>
        <Col span={12}>
          <Space.Compact className='ctrl-icon-edit' block style={{ width: '100%' }}>
            <Input style={{ width: '170px' }} defaultValue="Ngành hàng sản phẩm" />
            <Input onClick={showModal} className='input-value' style={{ width: 'calc( 100% - 170px )' }} placeholder='Tìm kiếm theo ngành hành' />
            <EditOutlined />
          </Space.Compact>
        </Col>
        <Col span={12} className='mt-16px'>
          <Flex gap="small" wrap>
            <Button style={{ height: 32 }} color="danger" variant="outlined">
              Áp dụng
            </Button>
            <Button style={{ height: 32 }} color="default" variant="outlined">
              Đặt lại
            </Button>
          </Flex>
        </Col>
      </Row>

      <div className="list-header">
        <div className="list-header-left">
          <div className="list-header-title">{total} sản phẩm</div>
          <div className="published-limit">
            <div className="eds-popover eds-popover--light">
              <div className="eds-popover__ref">
                <div className="publish-limit-content-wrapper">
                  <div className="publish-limit-content">
                    <div className="publish-limit-number">Hạn mức đăng bán: 3000</div>
                    <i className="eds-icon publish-limit-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                        <path
                          fillRule="evenodd"
                          d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M8,2 C4.6862915,2 2,4.6862915 2,8 C2,11.3137085 4.6862915,14 8,14 C11.3137085,14 14,11.3137085 14,8 C14,4.6862915 11.3137085,2 8,2 Z M7.98750749,10.2375075 C8.40172105,10.2375075 8.73750749,10.5732939 8.73750749,10.9875075 C8.73750749,11.401721 8.40172105,11.7375075 7.98750749,11.7375075 C7.57329392,11.7375075 7.23750749,11.401721 7.23750749,10.9875075 C7.23750749,10.5732939 7.57329392,10.2375075 7.98750749,10.2375075 Z M8.11700238,4.60513307 C9.97011776,4.60513307 10.7745841,6.50497267 9.94298079,7.72186504 C9.76926425,7.97606597 9.56587088,8.14546785 9.27050506,8.31454843 L9.11486938,8.39945305 L8.95824852,8.47993747 C8.56296349,8.68261431 8.49390831,8.75808648 8.49390831,9.0209925 C8.49390831,9.29713488 8.27005069,9.5209925 7.99390831,9.5209925 C7.71776594,9.5209925 7.49390831,9.29713488 7.49390831,9.0209925 C7.49390831,8.34166619 7.7650409,7.99681515 8.35913594,7.6662627 L8.76655168,7.45066498 C8.9424056,7.3502536 9.04307851,7.26633638 9.11735517,7.1576467 C9.52116165,6.56675314 9.11397414,5.60513307 8.11700238,5.60513307 C7.41791504,5.60513307 6.82814953,6.01272878 6.75715965,6.55275918 L6.75,6.66244953 L6.74194433,6.75232516 C6.69960837,6.98557437 6.49545989,7.16244953 6.25,7.16244953 C5.97385763,7.16244953 5.75,6.9385919 5.75,6.66244953 C5.75,5.44256682 6.87194406,4.60513307 8.11700238,4.60513307 Z"
                        ></path>
                      </svg>
                    </i>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="eds-popper eds-popover__popper eds-popover__popper--light with-arrow limit-detail"
              style={{
                position: 'absolute',
                zIndex: 10009,
                willChange: 'top, left',
                transformOrigin: 'center top',
                top: '100%',
                left: '50%',
                width: 320,
                backgroundColor: '#fff',
                borderRadius: '4px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                transform: 'translateX(-50%)'
              }}
              x-placement="bottom"
            >
              <div className="eds-popover__content">
                <div style={{ padding: '12px 8px' }}>
                  <div className="detail-header">Hạn mức sản phẩm đăng bán</div>
                  <div className="detail-item"><span className="detail-item-label">Đã đăng tải</span>16</div>
                  <div className="detail-item"><span className="detail-item-label">Có thể đăng bán thêm</span> 2984</div>
                  <div className="detail-item"><span className="detail-item-label">Có thể đăng bán tối đa</span> 3000</div>
                  <Link to="/" className="eds-button eds-button--link eds-button--normal detail-link">
                    <span>Xem chi tiết Hạn mức đăng bán</span>
                    <i className="eds-icon">
                      <RightOutlined style={{ fontSize: 12 }} />
                    </i>
                  </Link>
                  <div className="detail-desc">Sản phẩm đã đăng tải = Tất cả sản phẩm - Sản phẩm bị ẩn - Sản phẩm bị xóa bởi BEQ</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <div className="list-header-right">
          <div className="view-modes">
            <div className="view-model-item view-radio active">
              <i className="list-view">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
                  <g data-name="Layer 1">
                    <path d="M864 256H352a32 32 0 0 1 0-64h512a32 32 0 0 1 0 64zM864 544H352a32 32 0 0 1 0-64h512a32 32 0 0 1 0 64zM864 832H352a32 32 0 0 1 0-64h512a32 32 0 0 1 0 64z"></path>
                    <circle cx="176" cy="224" r="48"></circle>
                    <circle cx="176" cy="800" r="48"></circle>
                    <circle cx="176" cy="512" r="48"></circle>
                  </g>
                </svg>
              </i>
            </div>
            <div className="view-model-item view-radio">
              <i className="grid-view">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" enableBackground="new 0 0 32 32" xmlSpace="preserve">
                  <path
                    d="M27 15h-8c-1.1 0-2-1.2-2-2.3V5c0-1.1.9-2 2-2h8.1c1 0 1.9.9 1.9 1.9V13c0 1.1-.9 2-2 2zm0-9c0-.6-.4-1-1-1h-6c-.6 0-1 .4-1 1v6c0 .6.4 1 1 1h6.1c.6 0 .9-.4.9-1V6zm-14 9H5c-1.1 0-2-1.2-2-2.3V5c0-1.1.9-2 2-2h8.1c1 0 1.9.9 1.9 1.9V13c0 1.1-.9 2-2 2zm0-9c0-.6-.4-1-1-1H6c-.6 0-1 .4-1 1v6c0 .6.4 1 1 1h6.1c.6 0 .9-.4.9-1V6zm14 23h-8c-1.1 0-2-1.2-2-2.3V19c0-1.1.9-2 2-2h8.1c1.1 0 1.9.9 1.9 1.9V27c0 1.1-.9 2-2 2zm0-9c0-.6-.4-1-1-1h-6c-.6 0-1 .4-1 1v6c0 .6.4 1 1 1h6.1c.6 0 .9-.4.9-1v-6zm-14 9H5c-1.1 0-2-1.2-2-2.3V19c0-1.1.9-2 2-2h8.1c1.1 0 1.9.9 1.9 1.9V27c0 1.1-.9 2-2 2zm0-9c0-.6-.4-1-1-1H6c-.6 0-1 .4-1 1v6c0 .6.4 1 1 1h6.1c.6 0 .9-.4.9-1v-6z"
                  ></path>
                </svg>
              </i>
            </div>
          </div>
        </div> */}
      </div>

      <Modal
        title="Chọn Ngành Hàng"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={[
          <Button key="cancel" onClick={handleCancel}>Hủy</Button>,
          <Button key="confirm" type="primary" style={{ backgroundColor: '#BF9B30', border: 'none' }} onClick={handleOk}>Xác nhận</Button>,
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

      <TableProducts list={list} />
    </>
  )
}
export default TabContentProducts
