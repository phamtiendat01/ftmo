import React, { useState } from 'react';
import { Table, Select, Tag, Button, Row, Col, Pagination, Modal } from 'antd';
import type { ColumnsType } from 'antd/es/table';

const { Option } = Select;

const violationTypes = [
  'Tất cả',
  'Nội dung đăng bán không hợp lệ',
  'Đăng bán hàng giả/nhái',
  'Spam',
  'Hình ảnh không phù hợp',
  'Sản phẩm cần bổ sung thông tin',
  'Vi phạm dành cho BEQ Mall',
  'Vi phạm cần cải thiện khác',
  'High PQR (Poor Quality Rate)'
];

const rawData = [
  {
    key: '1',
    image: '/product6.jfif',
    name: 'Quần Jeans Ryder Xanh Phom Slimfit',
    status: 'Đã tạm khóa',
    updateTime: '17:06 29/12/2022',
    violationType: 'Spam',
    violation: '-',
    fixDeadline: '-',
    suggestion: '-'
  }
  // Thêm dữ liệu khác nếu cần
];

const ProductViolationTable = () => {
  const [filter, setFilter] = useState('Tất cả');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  interface ProductViolation {
    key: string;
    image: string;
    name: string;
    status: string;
    updateTime: string;
    violationType: string;
    violation: string;
    fixDeadline: string;
    suggestion: string;
  }

  interface ProductViolationTableRecord extends ProductViolation {}

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const filteredData = filter === 'Tất cả' ? rawData : rawData.filter(item => item.violationType === filter);

  interface RowSelectionConfig {
    selectedRowKeys: React.Key[];
    onChange: (selectedKeys: React.Key[]) => void;
  }

  const rowSelection: RowSelectionConfig = {
    selectedRowKeys,
    onChange: (selectedKeys: React.Key[]) => {
      setSelectedRowKeys(selectedKeys);
    }
  };

  const columns: ColumnsType<ProductViolationTableRecord> = [
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      key: 'name',
      render: (_: unknown, record: ProductViolationTableRecord) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="img-box">
            <img src={record.image} alt="product" width={56} />
            <div className="product-banned-overlay">
              <i className="eds-icon banned-svg">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                  <path
                    fillRule="evenodd"
                    d="M14.728152,11.4289074 C15.0275661,11.9771496 15.0179958,12.6251965 14.6994411,13.1625012 C14.3863551,13.6970715 13.8121364,14.0238293 13.1928004,14.0211287 L2.75158951,14.0211287 C2.13225357,14.0238293 1.55940201,13.6970715 1.24631607,13.1625012 C0.927761382,12.6251965 0.918191069,11.9771496 1.21760513,11.4289074 L6.43889419,1.90781365 C6.59338638,1.62343865 6.82444107,1.3882824 7.10608169,1.22695428 C7.64475357,0.923438655 8.30237076,0.924805842 8.84104263,1.22832147 C9.12268326,1.3882824 9.35373794,1.62480584 9.50823013,1.90918084 L14.728152,11.4289074 Z M7.97287857,12.2710949 C8.45549576,12.2710949 8.84787857,11.8787121 8.84787857,11.3960949 C8.84787857,10.9134777 8.45549576,10.5210949 7.97287857,10.5210949 C7.49026138,10.5210949 7.09787857,10.9134777 7.09787857,11.3960949 C7.09787857,11.8787121 7.49026138,12.2710949 7.97287857,12.2710949 Z M8.84787857,5.25742303 C8.84787857,5.25468865 8.84787857,5.25058709 8.84787857,5.24785272 C8.84787857,4.76523553 8.45549576,4.37285272 7.97287857,4.37285272 C7.49026138,4.37285272 7.09787857,4.76523553 7.09787857,5.24785272 L7.09787857,5.2820324 C7.09787857,5.33261834 7.10334732,5.38320428 7.11291763,5.43379022 L7.53811294,9.25781365 C7.56135513,9.46152459 7.72268326,9.62148553 7.92502701,9.64336053 C8.16428482,9.66933709 8.38166763,9.49707147 8.40764419,9.25644647 L8.83283951,5.43242303 C8.84240982,5.38183709 8.84787857,5.33125115 8.84787857,5.28066522 L8.84787857,5.25742303 Z"
                  ></path>
                </svg>
              </i>
            </div>
          </div>
          <div style={{ marginLeft: 10 }}>
            <Tag color="red">Đã tạm khóa</Tag>
            <div><b>{record.name}</b></div>
            <div style={{ fontSize: 12 }}>ID Sản phẩm: 22214873887</div>
          </div>
        </div>
      )
    },
    {
      title: 'Thời gian cập nhật',
      dataIndex: 'updateTime',
      key: 'updateTime'
    },
    {
      title: 'Loại vi phạm',
      dataIndex: 'violationType',
      key: 'violationType',
      width: 220,
    },
    {
      title: 'Lý do vi phạm',
      dataIndex: 'violation',
      key: 'violation',
      width: 220,
    },
    {
      title: 'Hạn sửa lỗi',
      dataIndex: 'fixDeadline',
      key: 'fixDeadline',
      width: 220,
    },
    {
      title: 'Gợi ý',
      dataIndex: 'suggestion',
      key: 'suggestion',
      width: 220,
    },
    {
      title: 'Thao tác',
      width: 140,
      render: (_, record: any) =>
        !record.isVariant && (
          <div 
            style={{ display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'flex-start', flexDirection: 'column' }}
          >
            <Button style={{ padding: 0 }} type="link">Cập nhật</Button>
            <Button onClick={showModalDelete} style={{ padding: 0 }} type="link">Xóa</Button>
          </div>
        ),
    },
  ];

  const [isModalOpenDelete, setIsModalOpenDelete] = useState(false);
  
  const showModalDelete = () => {
    setIsModalOpenDelete(true);
  };

  const handleOkDelete = () => {
    setIsModalOpenDelete(false);
  };

  const handleCancelDelete = () => {
    setIsModalOpenDelete(false);
  };

  return (
    <div>
      {/* Bộ lọc nằm phía trên bảng */}
      <Row style={{ marginBottom: 16 }} justify="start">
        <Col>
          <span style={{ marginRight: 8 }}>Loại vi phạm:</span>
          <Select
            value={filter}
            style={{ width: 280 }}
            onChange={(value) => setFilter(value)}
          >
            {violationTypes.map(type => (
              <Option key={type} value={type}>{type}</Option>
            ))}
          </Select>
        </Col>
      </Row>

      {/* Bảng dữ liệu */}
      <div className="bor-radi-4px">
        <Table
          rowSelection={rowSelection}
          className='t-table-products table-vipham'
          columns={columns}
          dataSource={filteredData}
          pagination={false}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16, marginBottom: 16, paddingLeft: 24, paddingRight: 24, }}>
          <Pagination
            showSizeChanger
            current={currentPage}
            pageSize={pageSize}
            total={rawData.length}
            onChange={(page) => setCurrentPage(page)}
          />
        </div>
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
                          checked={selectedRowKeys.length === rawData.length}
                          onChange={(e) => {
                            if (e.target.checked) {
                              // Chọn tất cả
                              setSelectedRowKeys(rawData.map((item) => item.key)); // hoặc id
                            } else {
                              // Bỏ chọn tất cả
                              setSelectedRowKeys([]);
                            }
                          }}
                        />
                        <span className="eds-checkbox__indicator">
                          {/* Dấu gạch ngang khi có chọn nhưng không phải tất cả */}
                          {selectedRowKeys.length > 0 && selectedRowKeys.length < rawData.length && (
                            <i className="eds-icon">
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path fillRule="evenodd" d="M3.75,7 L12.25,7 C12.6642136,7 13,7.33578644 13,7.75 C13,8.16421356 12.6642136,8.5 12.25,8.5 L3.75,8.5 C3.33578644,8.5 3,8.16421356 3,7.75 C3,7.33578644 3.33578644,7 3.75,7 Z" />
                              </svg>
                            </i>
                          )}

                          {/* Dấu check khi chọn tất cả */}
                          {selectedRowKeys.length === rawData.length && (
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
                    <div className="selected-text">1 sản phẩm đã được chọn</div>
                    <div style={{ marginLeft: 16 }}>
                      <Button onClick={showModalDelete} color="default" variant="outlined">
                        Xóa
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <Modal
          title="Xóa sản phẩm"
          open={isModalOpenDelete}
          onOk={handleOkDelete}
          onCancel={handleCancelDelete}
          width={500}
          className="custom-modal-edit"
          footer={null}
        >
          <div className="name-sp">Bạn có chắc muốn xóa 12 sản phẩm? Lưu ý: Sau khi xóa, bạn không thể hoàn tác hay khôi phục sản phẩm.</div>
  
          <div className="list-item">
            <div className="src-containers-modalsV2---item--eJsvf">
              <img className="src-containers-modalsV2---image--359dL" src='/product4.jfif' loading='lazy' alt="Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit" />
              <div className="src-containers-modalsV2---box--UeOOI">
                <div className="src-containers-modalsV2---inner-box---PCHl">
                  <div className="src-containers-modalsV2---name--rNpLY">Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit</div>
                </div>
              </div>
            </div>
            <div className="src-containers-modalsV2---item--eJsvf">
              <img className="src-containers-modalsV2---image--359dL" src='/product4.jfif' loading='lazy' alt="Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit" />
              <div className="src-containers-modalsV2---box--UeOOI">
                <div className="src-containers-modalsV2---inner-box---PCHl">
                  <div className="src-containers-modalsV2---name--rNpLY">Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit</div>
                </div>
              </div>
            </div>
            <div className="src-containers-modalsV2---item--eJsvf">
              <img className="src-containers-modalsV2---image--359dL" src='/product4.jfif' loading='lazy' alt="Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit" />
              <div className="src-containers-modalsV2---box--UeOOI">
                <div className="src-containers-modalsV2---inner-box---PCHl">
                  <div className="src-containers-modalsV2---name--rNpLY">Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit</div>
                </div>
              </div>
            </div>
            <div className="src-containers-modalsV2---item--eJsvf">
              <img className="src-containers-modalsV2---image--359dL" src='/product4.jfif' loading='lazy' alt="Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit" />
              <div className="src-containers-modalsV2---box--UeOOI">
                <div className="src-containers-modalsV2---inner-box---PCHl">
                  <div className="src-containers-modalsV2---name--rNpLY">Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit</div>
                </div>
              </div>
            </div>
            <div className="src-containers-modalsV2---item--eJsvf">
              <img className="src-containers-modalsV2---image--359dL" src='/product4.jfif' loading='lazy' alt="Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit" />
              <div className="src-containers-modalsV2---box--UeOOI">
                <div className="src-containers-modalsV2---inner-box---PCHl">
                  <div className="src-containers-modalsV2---name--rNpLY">Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit</div>
                </div>
              </div>
            </div>
          </div>
  
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24, paddingTop: 16, boxShadow: '0 -4px 4px 0 rgba(0, 0, 0, .04)' }}>
            <Button onClick={handleOkDelete} style={{ marginRight: 8 }}>
              Hủy
            </Button>
            <Button type="primary" onClick={handleCancelDelete}>
              Xóa
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default ProductViolationTable;
