import { useState } from 'react';
import { Table, Button, Avatar } from 'antd';
import type { ColumnsType } from 'antd/es/table';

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

const rawData: Product[] = [
  {
    key: '1',
    name: 'Thiết bị phát sóng wifi Aruba Aruba 535 - AP535 Wi-Fi 6 Campus APs (Wifi chuẩn AX cao cấp)',
    sku: '111111',
    id: '28836739542',
    sales: 0,
    price: 3000000,
    stock: 122,
    quality: 'Cần Cải Thiện',
    improvement: 'Có 1 yếu tố cần điều chỉnh để bài đăng tốt hơn',
    variants: [],
  },
  {
    key: '2',
    name: 'Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit',
    sku: '-',
    id: '21370021737',
    sales: 0,
    price: 320000,
    stock: 'Hết hàng',
    quality: 'Cần Cải Thiện',
    improvement: 'Có 3 yếu tố cần điều chỉnh để bài đăng tốt hơn',
    variants: [
      { key: '2-1', name: 'Xanh Lá,XS', sku: '8826-GAP061-GR-SF-XS', price: 320000, stock: 0, sales: 0 },
      { key: '2-2', name: 'Xanh Lá,S', sku: '8827-GAP061-GR-SF-S', price: 320000, stock: 0, sales: 0 },
      { key: '2-3', name: 'Xanh Lá,M', sku: '8828-GAP061-GR-SF-M', price: 320000, stock: 0, sales: 0 },
      { key: '2-4', name: 'Xanh Lá,L', sku: '8829-GAP061-GR-SF-L', price: 320000, stock: 0, sales: 1 },
      { key: '2-5', name: 'Xanh Lá,XL', sku: '8830-GAP061-GR-SF-XL', price: 320000, stock: 0, sales: 0 },
    ],
  },
  {
    key: '3',
    name: 'Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit',
    sku: '-',
    id: '21370021737',
    sales: 0,
    price: 320000,
    stock: 'Hết hàng',
    quality: 'Cần Cải Thiện',
    improvement: 'Có 3 yếu tố cần điều chỉnh để bài đăng tốt hơn',
    variants: [
      { key: '2-1', name: 'Xanh Lá,XS', sku: '8826-GAP061-GR-SF-XS', price: 320000, stock: 0, sales: 0 },
      { key: '2-2', name: 'Xanh Lá,S', sku: '8827-GAP061-GR-SF-S', price: 320000, stock: 0, sales: 0 },
      { key: '2-3', name: 'Xanh Lá,M', sku: '8828-GAP061-GR-SF-M', price: 320000, stock: 0, sales: 0 },
      { key: '2-4', name: 'Xanh Lá,L', sku: '8829-GAP061-GR-SF-L', price: 320000, stock: 0, sales: 1 },
      { key: '2-5', name: 'Xanh Lá,XL', sku: '8830-GAP061-GR-SF-XL', price: 320000, stock: 0, sales: 0 },
    ],
  },
];

const ProductTable = () => {
  const [expandedRows, setExpandedRows] = useState<string[]>([]);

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
      render: (sales: number) => (sales !== undefined ? sales : ''),
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      render: (price: number) => (price ? `₫${price.toLocaleString()}` : ''),
    },
    {
      title: 'Kho hàng',
      dataIndex: 'stock',
      render: (stock) =>
        stock === 'Hết hàng' ? <span style={{ color: 'red' }}>{stock}</span> : stock,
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


  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const paginatedRawData = rawData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Tạo danh sách phẳng để render
  const flattenedData = paginatedRawData.flatMap((product) => {
    const isExpanded = expandedRows.includes(product.key);
    const variantsToShow = isExpanded
      ? product.variants
      : product.variants.slice(0, 3);

    const parentRow = {
      ...product,
      isVariant: false,
      allVariants: product.variants,
    };

    const variantRows = variantsToShow.map((variant) => ({
      key: variant.key,
      name: variant.name,
      sku: variant.sku,
      sales: variant.sales,
      price: variant.price,
      stock: variant.stock === 0 ? 'Hết hàng' : variant.stock,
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
        const totalVariants = rawData.find((p) => p.key === record.productKey)?.variants.length || 0;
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

  return (
    <Table
      rowSelection={{
        type: 'checkbox',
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
      pagination={{
        current: currentPage,
        pageSize,
        total: rawData.length, // chỉ tính sản phẩm chính
        onChange: (page) => setCurrentPage(page),
      }}
    />
  );
};

export default ProductTable;
