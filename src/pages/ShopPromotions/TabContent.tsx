import './css/style.scss'
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react';
import TiptoolSVG from 'pages/ShopReview/components/TiptoolSVG';
import { Button, Input, Select, Table, Pagination, DatePicker, Tag, Space } from 'antd';
import type { TableColumnsType } from 'antd';
import dayjs from 'dayjs';

const getStatus = (start: string, end: string) => {
  const now = dayjs();
  if (now.isBefore(dayjs(start))) return 'Sắp diễn ra';
  if (now.isAfter(dayjs(end))) return 'Đã kết thúc';
  return 'Đang diễn ra';
};

const statusColors: Record<string, string> = {
  'Sắp diễn ra': 'gold',
  'Đang diễn ra': 'green',
  'Đã kết thúc': 'default',
};

const promotions: Promotion[] = [
  {
    id: '1',
    name: 'Khuyến mãi mùa hè',
    type: 'Giảm giá sản phẩm',
    products: [
      { id: 'p1', name: 'Sản phẩm A', image: 'https://cf.shopee.vn/file/sg-11134201-22120-ouccvwi2smlvde' },
      { id: 'p2', name: 'Sản phẩm B', image: 'https://cf.shopee.vn/file/sg-11134201-22120-ouccvwi2smlvde' },
    ],
    startTime: '2025-06-10T08:00:00', // > now → Sắp diễn ra
    endTime: '2025-06-20T23:59:59',
  },
  {
    id: '2',
    name: 'Ưu đãi cuối tuần',
    type: 'Mua 1 tặng 1',
    products: [
      { id: 'p3', name: 'Sản phẩm C', image: 'https://cf.shopee.vn/file/sg-11134201-22120-ouccvwi2smlvde' },
    ],
    startTime: '2025-06-01T00:00:00', // < now, end > now → Đang diễn ra
    endTime: '2025-06-08T23:59:59',
  },
  {
    id: '3',
    name: 'Xả kho cuối tháng 5',
    type: 'Giảm 50%',
    products: [
      { id: 'p4', name: 'Sản phẩm D', image: 'https://cf.shopee.vn/file/sg-11134201-22120-ouccvwi2smlvde' },
    ],
    startTime: '2025-05-01T00:00:00', // < now, end < now → Đã kết thúc
    endTime: '2025-05-31T23:59:59',
  },
];

type Promotion = {
  id: string;
  name: string;
  type: string;
  products: { id: string; name: string; image: string }[];
  startTime: string; // ISO string
  endTime: string;   // ISO string
};

const TabContent = () => {
  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [selectListVoucher, setSelectListVoucher] = useState<number>(1)
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  // Use promotions as rawData for now, or replace with your actual data
  const rawData = promotions;

  const columns = [
    {
      title: 'Trạng thái',
      key: 'status',
      render: (_: any, record: Promotion) => {
        const status = getStatus(record.startTime, record.endTime);
        return (
          <div>
            <Tag color={statusColors[status]}>{status}</Tag>
            <div style={{ color: '#8C8C8C', fontSize: 12, marginTop: 4 }}>
              {record.type}
            </div>
          </div>
        );
      },
    },
    {
      title: 'Tên chương trình',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Loại khuyến mãi',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: 'Sản phẩm áp dụng',
      dataIndex: 'products',
      key: 'products',
      render: (products: Promotion['products']) => (
        <Space>
          {products.map((product) => (
            <img
              key={product.id}
              src={product.image}
              width={40}
              height={40}
              alt={product.name}
              style={{ objectFit: 'cover', borderRadius: 4 }}
            />
          ))}
        </Space>
      ),
    },
    {
      title: 'Thời gian',
      key: 'time',
      render: (_: any, record: Promotion) => (
        <>
          <div>{dayjs(record.startTime).format('DD/MM/YYYY HH:mm')}</div>
          <div>—</div>
          <div>{dayjs(record.endTime).format('DD/MM/YYYY HH:mm')}</div>
        </>
      ),
    },
    {
      title: 'Hành động',
      key: 'actions',
      width: 200,
      render: (_: any, record: Promotion) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Link to="#">Chi tiết</Link>
          <Link to="#">Sao chép</Link>
          <Link to="#">Đơn hàng</Link>
        </div>
      ),
    }
  ];

  const handleClick = (index: number) => {
    setSelectListVoucher(index);
  };

  useEffect(() => {
    const selectedEl = itemRefs.current[selectListVoucher - 1];
    const indicatorEl = indicatorRef.current;

    if (selectedEl && indicatorEl) {
      const { offsetLeft, offsetWidth } = selectedEl;
      indicatorEl.style.transform = `translateX(${offsetLeft}px)`;
      indicatorEl.style.width = `${offsetWidth}px`;
    }
  }, [selectListVoucher]);

  const filterDataByStatus = (statusTab: number) => {
    switch (statusTab) {
      case 2:
        return rawData.filter(p => getStatus(p.startTime, p.endTime) === 'Đang diễn ra');
      case 3:
        return rawData.filter(p => getStatus(p.startTime, p.endTime) === 'Sắp diễn ra');
      case 4:
        return rawData.filter(p => getStatus(p.startTime, p.endTime) === 'Đã kết thúc');
      default:
        return rawData; // Tất cả
    }
  };

  const filteredData = filterDataByStatus(selectListVoucher);

  return (
    <>
      <div className="wrap-head-block">
        <h3>Hiệu quả Khuyến Mãi</h3>
        <p>(Từ 30-05-2025 đến 06-06-2025GMT+7)</p>
      </div>
      <div className="table-info">
        <div className="info-item">
          <div className="title-info">
            <p>Doanh Số</p>
            <TiptoolSVG prompt='Tổng giá trị của các đơn hàng có áp dụng Voucher Của Shop đã được xác nhận, bao gồm phí vận chuyển và không bao gồm các khuyến mãi khác, tính trong khoảng thời gian đã chọn.' />
          </div>

          <div className="number-info">
            ₫ <span>0</span>
          </div>

          <div className="last-7-days">
            <p>so với 7 ngày trước</p>
            <p><span>0.00</span>%</p>
          </div>
        </div>
        <div className="info-item">
          <div className="title-info">
            <p>Đơn hàng</p>
            <TiptoolSVG prompt='Tổng số lượng Voucher Của Shop đã được sử dụng tính trên toàn bộ các đơn hàng được xác nhận, tính trong khoảng thời gian đã chọn.' />
          </div>

          <div className="number-info">
            <span>0</span>
          </div>

          <div className="last-7-days">
            <p>so với 7 ngày trước</p>
            <p><span>0.00</span>%</p>
          </div>
        </div>
        <div className="info-item">
          <div className="title-info">
            <p>Số lượng đã bán</p>
            <TiptoolSVG prompt='Tổng số voucher sử dụng trong các đơn hàng đã xác nhận / tổng số lượt nhận voucher trong khoảng thời gian đã chọn' />
          </div>

          <div className="number-info">
            <span>0</span>
          </div>

          <div className="last-7-days">
            <p>so với 7 ngày trước</p>
            <p><span>0.00</span>%</p>
          </div>
        </div>
        <div className="info-item">
          <div className="title-info">
            <p>Người mua</p>
            <TiptoolSVG prompt='Tổng số lượng người mua duy nhất đã sử dụng ít nhất một Voucher Của Shop, tính trên toàn bộ các đơn hàng được xác nhận trong khoảng thời gian đã chọn.' />
          </div>

          <div className="number-info">
            <span>0</span>
          </div>

          <div className="last-7-days">
            <p>so với 7 ngày trước</p>
            <p><span>0.00</span>%</p>
          </div>
        </div>
      </div>
      <h4>Danh sách chương trình</h4>
      <div className="wrap-status">
        <div
          className={`status-item ${selectListVoucher === 1 ? 'selected' : ''}`}
          onClick={() => handleClick(1)}
          ref={(el) => (itemRefs.current[0] = el)}
        >
          Tất cả
        </div>
        <div
          className={`status-item ${selectListVoucher === 2 ? 'selected' : ''}`}
          onClick={() => handleClick(2)}
          ref={(el) => (itemRefs.current[1] = el)}
        >
          Đang diễn ra
        </div>
        <div
          className={`status-item ${selectListVoucher === 3 ? 'selected' : ''}`}
          onClick={() => handleClick(3)}
          ref={(el) => (itemRefs.current[2] = el)}
        >
          Sắp diễn ra
        </div>
        <div
          className={`status-item ${selectListVoucher === 4 ? 'selected' : ''}`}
          onClick={() => handleClick(4)}
          ref={(el) => (itemRefs.current[3] = el)}
        >
          Đã kết thúc
        </div>
        <div className="underline" ref={indicatorRef} />
      </div>
      <div className="wrap-search">
        <label htmlFor="">Tìm kiếm</label>
        <div className="getSearch">
          <Select defaultValue="+84" style={{ height: '32px', border: 'none', width: '140px' }}>
            <Select.Option value="+84">
              Tên Voucher
            </Select.Option>
            <Select.Option value="+1">
              Mã Voucher
            </Select.Option>
          </Select>
          <Input placeholder="Input" style={{ borderRadius: '0 6px 6px 0', borderLeft: 'none', width: '333px' }} />
        </div>
        <div>
          <span style={{ fontSize: 14, marginRight: 8 }}>Thời gian khuyến mãi</span>
          <DatePicker.RangePicker
            showTime
            format="HH:mm DD-MM-YYYY"
            style={{ width: 280 }}
            placeholder={['Từ thời gian', 'Đến thời gian']}
          />
        </div>
        <Button color="danger" variant="outlined" style={{ width: '72px', height: '32px', borderRadius: '6px' }}>
          Tìm
        </Button>
        <Button color="default" variant="outlined" style={{ width: '72px', height: '32px', borderRadius: '6px' }}>
          Đặt lại
        </Button>
      </div>
      <div className="t-border-table-4px">
        <Table
          columns={columns}
          dataSource={filteredData} // Sử dụng dữ liệu đã lọc
          scroll={{ x: 'max-content' }}
          pagination={{
            showSizeChanger: true,
            current: currentPage,
            pageSize: pageSize,
            total: filteredData.length, // dùng tổng số của filteredData
            onChange: (page, size) => {
              setCurrentPage(page);
              if (size !== pageSize && size !== undefined) setPageSize(size);
            },
          }}
        />
      </div>
    </>
  )
}

export default TabContent