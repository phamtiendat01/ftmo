import React, { useState } from 'react';
import { Table, Button, Avatar, Pagination, Modal } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined } from '@ant-design/icons';
import UpdatePriceModal from './UpdatePriceModal';
import UpdateStockModal from './UpdateStockModal';
import './TableProducts.scss'

interface Variant {
  key: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  sales: number;
}

interface Product {
  key: string;
  name: string;
  sku: string;
  id: string;
  sales: number;
  price: number;
  stock: number | string;
  quality: string;
  improvement: string;
  variants: Variant[];
}

// const rawData: Product[] = [
//   {
//     key: '1',
//     name: 'Thiết bị phát sóng wifi Aruba Aruba 535 - AP535 Wi-Fi 6 Campus APs (Wifi chuẩn AX cao cấp)',
//     sku: '111111',
//     id: '28836739542',
//     sales: 0,
//     price: 3000000,
//     stock: 122,
//     quality: 'Cần Cải Thiện',
//     improvement: 'Có 1 yếu tố cần điều chỉnh để bài đăng tốt hơn',
//     variants: [],
//   },
//   {
//     key: '2',
//     name: 'Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit',
//     sku: '-',
//     id: '21370021737',
//     sales: 0,
//     price: 320000,
//     stock: 0,
//     quality: 'Cần Cải Thiện',
//     improvement: 'Có 3 yếu tố cần điều chỉnh để bài đăng tốt hơn',
//     variants: [
//       { key: '2-1', name: 'Xanh Lá,XS', sku: '8826-GAP061-GR-SF-XS', price: 320000, stock: 0, sales: 0 },
//       { key: '2-2', name: 'Xanh Lá,S', sku: '8827-GAP061-GR-SF-S', price: 320000, stock: 0, sales: 0 },
//       { key: '2-3', name: 'Xanh Lá,M', sku: '8828-GAP061-GR-SF-M', price: 320000, stock: 0, sales: 0 },
//       { key: '2-4', name: 'Xanh Lá,L', sku: '8829-GAP061-GR-SF-L', price: 320000, stock: 0, sales: 1 },
//       { key: '2-5', name: 'Xanh Lá,XL', sku: '8830-GAP061-GR-SF-XL', price: 320000, stock: 0, sales: 0 },
//     ],
//   },
//   {
//     key: '3',
//     name: 'Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit',
//     sku: '-',
//     id: '21370021737',
//     sales: 0,
//     price: 320000,
//     stock: 0,
//     quality: 'Cần Cải Thiện',
//     improvement: 'Có 3 yếu tố cần điều chỉnh để bài đăng tốt hơn',
//     variants: [
//       { key: '2-1', name: 'Xanh Lá,XS', sku: '8826-GAP061-GR-SF-XS', price: 320000, stock: 0, sales: 0 },
//       { key: '2-2', name: 'Xanh Lá,S', sku: '8827-GAP061-GR-SF-S', price: 320000, stock: 0, sales: 0 },
//       { key: '2-3', name: 'Xanh Lá,M', sku: '8828-GAP061-GR-SF-M', price: 320000, stock: 0, sales: 0 },
//       { key: '2-4', name: 'Xanh Lá,L', sku: '8829-GAP061-GR-SF-L', price: 320000, stock: 0, sales: 1 },
//       { key: '2-5', name: 'Xanh Lá,XL', sku: '8830-GAP061-GR-SF-XL', price: 320000, stock: 0, sales: 0 },
//     ],
//   },
// ];

interface EditData {
  type: string;
  record: Product | Variant | null;
}

interface Props {
  list: any;
}

const TableProducts: React.FC<Props> = ({ list }) => {
  const [open, setOpen] = useState(false);
  const [editingType, setEditingType] = useState<EditType | null>(null); // 'price' hoặc 'stock'
  const [editingRecord, setEditingRecord] = useState<Product | Variant | null>(null);

  const [rawData, setRawData] = useState([] as any);
  React.useEffect(() => {
    if (list && list.length > 0) {
      const formattedData = list.map((item: any, index: number) => ({
        ...item,
        key: item.id,
        name: item.name,
        image: item.avatar,
        sku: item.sku,
        id: item.id,
        sales: 0,
        price: item.price,
        stock: 0,
        quality: 'Cần Cải Thiện',
        improvement: 'Có 3 yếu tố cần điều chỉnh để bài đăng tốt hơn',
        variants: item.warehouse ? item.warehouse.map((variant: any, vIndex: number) => ({
          ...variant,
          key: `${variant.name_attribute}-${variant.product_id}-${vIndex}`,
          name: variant.name_attribute,
          image: item.avatar,
          sku: variant.sku,
          price: variant.price || 0,
          stock: variant.quantity || 0,
          sales: 0,
        })) : [],
      }));
      setRawData(formattedData);
    }
  }, [list]);
  type HandleEditRecord = (Product | Variant) & {
    isVariant?: boolean;
    [key: string]: any;
  };

  type EditType = 'price' | 'stock';

  const handleEdit = (type: EditType, record: HandleEditRecord) => {
    setEditingType(type);       // 'price' hoặc 'stock'
    setEditingRecord(record);   // record đang sửa
    setOpen(true);              // mở modal
  };

  const [expandedRows, setExpandedRows] = useState<string[]>([]);
  const [hoveredCell, setHoveredCell] = useState<{ key: string; field: 'price' | 'stock' } | null>(null);

  const columns: ColumnsType<any> = [
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      render: (text, record: any) =>
        record.isVariant ? (
          <span style={{ marginLeft: 16 }}>{text}</span>
        ) : (
          <div>
            <strong>{text}</strong>
            <div style={{ fontSize: 12, color: '#999' }}>
              SKU: {record.sku} | ID: {record.id}
            </div>
          </div>
        ),
    },
    {
      title: 'Doanh số',
      dataIndex: 'sales',
      width: 150,
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      width: 150,
      render: (price, record) => (
        <div
          onMouseEnter={() => setHoveredCell({ key: record.key, field: 'price' })}
          onMouseLeave={() => setHoveredCell(null)}
        >
          {price ? `₫${price.toLocaleString()}` : '₫0'}
          {hoveredCell?.key === record.key && hoveredCell?.field === 'price' && (
            <EditOutlined
              style={{ marginLeft: 8, cursor: 'pointer', color: '#1890ff' }}
              onClick={() => handleEdit('price', record)}
            />
          )}
        </div>
      ),
    },
    {
      title: 'Kho hàng',
      dataIndex: 'stock',
      width: 150,
      render: (stock, record) => (
        <div
          onMouseEnter={() => setHoveredCell({ key: record.key, field: 'stock' })}
          onMouseLeave={() => setHoveredCell(null)}
        >
          {Number(stock) === 0 ? (
            <span style={{ color: '#ff0000' }}>Hết hàng</span>
          ) : (
            stock
          )}

          {hoveredCell?.key === record.key && hoveredCell?.field === 'stock' && (
            <EditOutlined
              style={{ marginLeft: 8, cursor: 'pointer', color: '#1890ff' }}
              onClick={() => handleEdit('stock', record)}
            />
          )}
        </div>
      ),
    },
    {
      title: 'Chất Lượng Nội Dung',
      render: (_, record: any) =>
        !record.isVariant && (
          <div>
            <div style={{ color: '#333333' }}>{record.quality}</div>
            <div style={{ fontSize: 12, color: '#fa8c16' }}>{record.improvement}</div>
          </div>
        ),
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
            <Button style={{ padding: 0 }} type="link">Quảng cáo</Button>
            <Button style={{ padding: 0 }} type="link">Xem thêm</Button>
          </div>
        ),
    },
  ];

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const paginatedRawData = rawData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Tạo danh sách phẳng để render
  const flattenedData = paginatedRawData.flatMap((product: any) => {
    const isExpanded = expandedRows.includes(product.key);
    const variantsToShow = isExpanded
      ? product.variants
      : product.variants.slice(0, 3);

    const parentRow = {
      ...product,
      isVariant: false,
      allVariants: product.variants,
    };

    const variantRows = variantsToShow.map((variant: any) => ({
      key: variant.key,
      name: variant.name,
      sku: variant.sku,
      sales: variant.sales,
      price: variant.price,
      stock: variant.stock === 0 ? (
        <span style={{ color: '#ff0000' }}>Hết hàng</span>
      ) : (
        variant.stock
      ),
      isVariant: true,
      disableCheckbox: true,
    }));

    const toggleRow =
      product.variants.length > 3
        ? [
            {
              key: `${product.key}-toggle`,
              isToggle: true,
              productKey: product.key,
              colSpan: columns.length,
              isExpanded,
              isVariant: true,
            },
          ]
        : [];

    return [parentRow, ...variantRows, ...toggleRow];
  }); 

  const mergedColumns = columns.map((col) => ({
    ...col,
    onCell: (record: any) => ({
      colSpan: record.isToggle ? 0 : 1,
    }),
  }));

  mergedColumns[0] = {
    ...mergedColumns[0],
    render: (text, record: any) => {
      if (record.isToggle) {
        const totalVariants = rawData.find((p: any) => p.key === record.productKey)?.variants.length || 0;
        return {
          children: (
            <div style={{ textAlign: 'center', width: '100%' }}>
              <Button
                type="link"
                onClick={() => {
                  setExpandedRows((prev) =>
                    record.isExpanded
                      ? prev.filter((key) => key !== record.productKey)
                      : [...prev, record.productKey]
                  );
                }}
              >
                {record.isExpanded
                  ? 'Thu gọn'
                  : `Xem thêm (còn ${totalVariants - 3} phân loại)`}
              </Button>
            </div>
          ),
          props: {
            colSpan: columns.length,
          },
        };
      }

      // Hiển thị avatar + tên + SKU
      const avatarSize = 56;
      const avatarUrl = record.image || '/product5.jfif'; // dùng hình mặc định nếu không có
      return (
        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <Avatar size={avatarSize} src={avatarUrl} style={{ marginRight: 12, borderRadius: 4 }} />
          <div style={{ lineHeight: 1.4 }}>
            <div><strong>{text}</strong></div>
            <div style={{ fontSize: 12, color: '#999' }}>SKU: {record.sku}</div>
          </div>
        </div>
      );
    },
  };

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

  return (
    <>
      <div className="bor-radi-4px">
        <Table
          rowSelection={{
            type: 'checkbox',
            selectedRowKeys,
            onChange: (selectedKeys) => setSelectedRowKeys(selectedKeys),
            getCheckboxProps: (record) => ({
              disabled: record.isVariant, // Không cho chọn biến thể
            }),
            renderCell: (_, record, __, originNode) => {
              return record.isVariant ? null : originNode;
            },
          }}
          dataSource={flattenedData}
          columns={mergedColumns}
          rowKey="key"
          className='t-table-products'
          rowClassName={(record) => (record.isVariant ? 'variant-row' : '')}
          onRow={(record) => {
            if (record.isVariant) {
              return {
                style: {
                  backgroundColor: '#fafafa',
                },
              };
            }
            return {};
          }}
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

        {/* khi không có sản phẩm thì show component này */}
        {/* <EmptyProduct /> */}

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
                              setSelectedRowKeys(rawData.map((item: any) => item.key)); // hoặc id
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
                    <div style={{ marginLeft: 16 }}>
                      <Button onClick={showModalHide} color="default" variant="outlined">
                        Ẩn
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {editingType === 'price' && (
        <UpdatePriceModal
          visible={open}
          record={editingRecord}
          onCancel={() => {
            setOpen(false);
            setEditingType(null);
          }}
          onUpdate={(data) => {
            console.log('Cập nhật giá:', data);
            setOpen(false);
            setEditingType(null);
          }}
        />
      )}
      {editingType === 'stock' && (
        <UpdateStockModal
          visible={open}
          record={editingRecord}
          onCancel={() => {
            setOpen(false);
            setEditingType(null);
          }}
          onUpdate={(data) => {
            console.log('Cập nhật kho:', data);
            setOpen(false);
            setEditingType(null);
          }}
        />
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
    </>
  );
};

export default TableProducts;
