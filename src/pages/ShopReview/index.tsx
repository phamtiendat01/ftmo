import Layout from "Layout"
import './css/style.scss'
import TiptoolSVG from "./components/TiptoolSVG"
import { Link } from "react-router-dom"
import type { TimeRangePickerProps } from 'antd';
import { DatePicker, Space } from 'antd';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { useState } from "react";

const ShopReview: React.FC = () => {

  const [selectStatus, setSelectStatus] = useState<number>(0)
  const [isShowForm, setISShowForm] = useState<boolean>(false)

  const { RangePicker } = DatePicker;

  const onChange = (date: Dayjs) => {
    if (date) {
      console.log('Date: ', date);
    } else {
      console.log('Clear');
    }
  };

  const onRangeChange = (dates: null | (Dayjs | null)[], dateStrings: string[]) => {
    if (dates) {
      console.log('From: ', dates[0], ', to: ', dates[1]);
      console.log('From: ', dateStrings[0], ', to: ', dateStrings[1]);
    } else {
      console.log('Clear');
    }
  };

  const rangePresets: TimeRangePickerProps['presets'] = [
    {
      label: 'Tùy chỉnh',
      value: [null as unknown as Dayjs, null as unknown as Dayjs], // Không set sẵn value
    },
    { label: 'Hôm qua', value: [dayjs().add(-1, 'd'), dayjs()] },
    { label: '7 ngày trước', value: [dayjs().add(-7, 'd'), dayjs()] },
    { label: '30 ngày trước', value: [dayjs().add(-30, 'd'), dayjs()] },
  ];

  return (
    <Layout>
      <div className="wrap-page-shop-review">
        <div className="preview-shop">
          <div className="head-title">
            <p>Đánh Giá Shop <span>5.0</span><span>/5</span></p>
            <p>Từ 23-04-2025 đến 22-05-2025</p>
          </div>

          <div className="wrap-total-preview wrap-3">
            <div className="preview-item">
              <div className="item-title">
                <span>Tổng lượt đánh giá</span>
                <TiptoolSVG prompt="Tổng lượt đánh giá bạn nhận được trong vòng 30 ngày" />
              </div>
              <div className="item-number">0</div>
              <div className="item-combinate">
                <p>so với 30 ngày trước</p>
                <p>
                  <img src="/icondown.png" loading="lazy" alt="icondown" />
                  <span>0%</span>
                </p>
              </div>
            </div>

            <div className="preview-item">
              <div className="item-title">
                <span>Tỷ lệ đánh giá đơn hàng</span>
                <TiptoolSVG prompt="Đơn hàng hoàn thành có đánh giá/ Đơn hàng hoàn thành trong vòng 30 ngày" />
              </div>
              <div className="item-number">0%</div>
              <div className="item-combinate">
                <p>so với 30 ngày trước</p>
                <p>
                  <img src="/icondown.png" loading="lazy" alt="icondown" />
                  <span>0%</span>
                </p>
              </div>
            </div>

            <div className="preview-item">
              <div className="item-title">
                <span>Tỷ lệ đánh giá tốt</span>
                <TiptoolSVG prompt="Tổng lượt đánh giá 4 & 5 sao/ Tổng lượt đánh giá nhận được trong vòng 30 ngày" />
              </div>
              <div className="item-number">0%</div>
              <div className="item-combinate">
                <p>so với 30 ngày trước</p>
                <p>
                  <img src="/icondown.png" loading="lazy" alt="icondown" />
                  <span>0%</span>
                </p>
              </div>
            </div>
          </div>

          <div className="wrap-total-preview wrap-2">
            <div className="preview-item">
              <div className="item-title">
                <span>Đánh giá tiêu cực cần phản hồi</span>
              </div>
              <div className="item-number">
                <p>
                  <span>0</span>
                  <Link to='/'><span>Xem</span> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                  </Link>
                </p>
              </div>
              <div className="item-combinate">
                <p>Các đánh giá có 1 & 2 sao cần bạn phản hồi</p>
              </div>
            </div>

            <div className="preview-item">
              <div className="item-title">
                <span>Đánh giá gần đây</span>
                <TiptoolSVG prompt="Xem đánh giá mới hoặc vừa cập nhật từ lần truy cập trước, tối đa trong vòng 1 tháng" />
              </div>
              <div className="item-number">
                <p>
                  <span>0</span>
                  <Link to='/'><span>Xem</span> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                  </Link>
                </p>
              </div>
              <div className="item-combinate">
                <p>Đánh giá mới được cập nhật từ lần truy cập trước</p>
              </div>
            </div>
          </div>
        </div>

        <div className="preview-list">
          <div className="head-title">Danh sách đánh giá shop</div>
          <div className="wrap-status">
            <p>Trạng thái</p>
            <div className="wrap-status-items">
              <div onClick={() => setSelectStatus(0)} className={`status-item ${selectStatus === 0 ? 'selected' : ''}`}>
                <p>Tất cả <span>(2)</span></p>
              </div>
              <div onClick={() => setSelectStatus(1)} className={`status-item ${selectStatus === 1 ? 'selected' : ''}`}>
                <p>Cần phản hồi <span>(2)</span></p>
              </div>
              <div onClick={() => setSelectStatus(2)} className={`status-item ${selectStatus === 2 ? 'selected' : ''}`}>
                <p>Đã trả lời <span>(2)</span></p>
              </div>
            </div>
          </div>
          <div className="wrap-stars-item">
            <p>Số sao đánh giá</p>
            <label className="checkbox">
              <input type="checkbox" checked />
              <span className="checkmark"></span> Tất cả
            </label>
            <label className="checkbox">
              <input type="checkbox" checked />
              <span className="checkmark"></span> 5 sao (2)
            </label>
            <label className="checkbox">
              <input type="checkbox" checked />
              <span className="checkmark"></span> 4 sao (0)
            </label>
            <label className="checkbox">
              <input type="checkbox" checked />
              <span className="checkmark"></span> 3 sao (0)
            </label>
            <label className="checkbox">
              <input type="checkbox" checked />
              <span className="checkmark"></span> 2 sao (0)
            </label>
            <label className="checkbox">
              <input type="checkbox" checked />
              <span className="checkmark"></span> 1 sao (0)
            </label>
          </div>
          <div className="wrap-tool-funcs">
            <div className="search-part">
              <p>Tìm kiếm</p>
              <input type="text" placeholder="Tên Sản Phẩm, Mã Đơn Hàng, Tên đăng nhập người mua" />
            </div>
            <div className="select-date">
              <div className="select-date-bg">
                <p>Thời gian đánh giá</p>
                <p>Chọn thời gian</p>
              </div>
              <RangePicker presets={rangePresets} onChange={onRangeChange} />
            </div>
            <div className="search-btn">
              <button>Tìm kiếm</button>
            </div>
            <div className="reset-setting">
              <button>Đặt lại</button>
            </div>
          </div>
          <div className="head-table">
            <div className="info-product item">Thông tin sản phẩm</div>
            <div className="buyer-preview item">Đánh giá của người mua</div>
            <div className="actions item">Thao tác</div>
          </div>
          <div className="table-item">
            <div className="head-table-item">
              <div className="info-user">
                <img src="/avatar.jfif" loading="lazy" alt="avatar" />
                <span>alonelc84</span>
                <i className="w-4 h-4 text-[#ee4d2d]"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><g fill="none" fillRule="evenodd"><rect width="16" height="16"></rect><path fill="currentColor" d="M14.2936883,4 L15,4 C15.5522847,4 16,4.44771525 16,5 L16,12 L16,14.9324792 C16,15.2086216 15.7761424,15.4324792 15.5,15.4324792 C15.3830317,15.4324792 15.2697653,15.3914711 15.1799078,15.3165898 L13.12,13.6 L4.92013288,13.6 C4.40004424,13.6 3.96677813,13.2013376 3.92358712,12.6830455 L3.81666667,11.4 L11.8739689,11.4 C12.9190415,11.4 13.7879244,10.5953873 13.8680778,9.553393 L14.2936883,4 Z"></path><path fill="currentColor" d="M2.88,10.4 L0.8200922,12.1165898 C0.730234699,12.1914711 0.616968253,12.2324792 0.5,12.2324792 C0.223857625,12.2324792 5.05923522e-14,12.0086216 5.06261699e-14,11.7324792 L5.06261699e-14,10.4 L5.06261699e-14,1 C5.05585345e-14,0.44771525 0.44771525,4.71749093e-14 1,4.70734562e-14 L12.5201227,4.70734562e-14 C13.0724075,4.6527914e-14 13.5201227,0.44771525 13.5201227,1 C13.5201227,1.02559377 13.5191401,1.05117811 13.5171772,1.0766965 L12.8710233,9.4766965 C12.8309466,9.99769367 12.3965052,10.4 11.8739689,10.4 L2.88,10.4 Z M8.44644661,4.24644661 C8.26052525,4.43236797 8.00060605,4.58060692 7.68239341,4.69022674 C7.22152335,4.84899006 6.7624339,4.9 6.4,4.9 C6.0375661,4.9 5.57847665,4.84899006 5.11760659,4.69022674 C4.79939395,4.58060692 4.53947475,4.43236797 4.35355339,4.24644661 C4.15829124,4.05118446 3.84170876,4.05118446 3.64644661,4.24644661 C3.45118446,4.44170876 3.45118446,4.75829124 3.64644661,4.95355339 C3.95094206,5.25804885 4.34037759,5.48015445 4.79190449,5.63569919 C5.37960926,5.8381553 5.9362116,5.9 6.4,5.9 C6.8637884,5.9 7.42039074,5.8381553 8.00809551,5.63569919 C8.45962241,5.48015445 8.84905794,5.25804885 9.15355339,4.95355339 C9.34881554,4.75829124 9.34881554,4.44170876 9.15355339,4.24644661 C8.95829124,4.05118446 8.64170876,4.05118446 8.44644661,4.24644661 Z"></path></g></svg></i>
              </div>
              <p className="navbaritem" />
              <div className="wrap-order-id">
                <span>ID đơn hàng </span>
                <span style={{ textDecoration: 'underline' }}>210609SBE1JBB3 </span>
                <svg viewBox="64 64 896 896" focusable="false" data-icon="copy" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M832 64H296c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h496v688c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V96c0-17.7-14.3-32-32-32zM704 192H192c-17.7 0-32 14.3-32 32v530.7c0 8.5 3.4 16.6 9.4 22.6l173.3 173.3c2.2 2.2 4.7 4 7.4 5.5v1.9h4.2c3.5 1.3 7.2 2 11 2H704c17.7 0 32-14.3 32-32V224c0-17.7-14.3-32-32-32zM350 856.2L263.9 770H350v86.2zM664 888H414V746c0-22.1-17.9-40-40-40H232V264h432v624z"></path></svg>
              </div>
            </div>
            <div className="content-table-item">
              <div className="avatar-item">
                <img src="/product1.jfif" loading="lazy" alt="product" />
              </div>
              <div className="content-item">
                <div className="list-stars">
                  <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                  <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                  <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                  <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                  <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                </div>
                <div className="content-block">
                  <p>Access Point Aerohive AP121</p>
                  <p>Hỗ trợ 2 băng tần 2.4Ghz và 5 Ghz với tốc độ kết nối lên đến 300 Mbps (2.4Ghz) và 300Mbps (5Ghz).</p>
                  <p>Thiết lập kết nối dư phòng (mesh backup) tự động hoặc cố định.</p>
                  <img src="/product1.jfif" loading="lazy" alt="product" />
                </div>
                <div className="date-up">00:49 27/06/2021</div>
              </div>
              <div className="action-item">
                <button onClick={() => setISShowForm(true)}>Trả lời</button>
              </div>
            </div>
          </div>
          <div className="table-item">
            <div className="head-table-item">
              <div className="info-user">
                <img src="/avatar.jfif" loading="lazy" alt="avatar" />
                <span>alonelc84</span>
                <i className="w-4 h-4 text-[#ee4d2d]"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><g fill="none" fillRule="evenodd"><rect width="16" height="16"></rect><path fill="currentColor" d="M14.2936883,4 L15,4 C15.5522847,4 16,4.44771525 16,5 L16,12 L16,14.9324792 C16,15.2086216 15.7761424,15.4324792 15.5,15.4324792 C15.3830317,15.4324792 15.2697653,15.3914711 15.1799078,15.3165898 L13.12,13.6 L4.92013288,13.6 C4.40004424,13.6 3.96677813,13.2013376 3.92358712,12.6830455 L3.81666667,11.4 L11.8739689,11.4 C12.9190415,11.4 13.7879244,10.5953873 13.8680778,9.553393 L14.2936883,4 Z"></path><path fill="currentColor" d="M2.88,10.4 L0.8200922,12.1165898 C0.730234699,12.1914711 0.616968253,12.2324792 0.5,12.2324792 C0.223857625,12.2324792 5.05923522e-14,12.0086216 5.06261699e-14,11.7324792 L5.06261699e-14,10.4 L5.06261699e-14,1 C5.05585345e-14,0.44771525 0.44771525,4.71749093e-14 1,4.70734562e-14 L12.5201227,4.70734562e-14 C13.0724075,4.6527914e-14 13.5201227,0.44771525 13.5201227,1 C13.5201227,1.02559377 13.5191401,1.05117811 13.5171772,1.0766965 L12.8710233,9.4766965 C12.8309466,9.99769367 12.3965052,10.4 11.8739689,10.4 L2.88,10.4 Z M8.44644661,4.24644661 C8.26052525,4.43236797 8.00060605,4.58060692 7.68239341,4.69022674 C7.22152335,4.84899006 6.7624339,4.9 6.4,4.9 C6.0375661,4.9 5.57847665,4.84899006 5.11760659,4.69022674 C4.79939395,4.58060692 4.53947475,4.43236797 4.35355339,4.24644661 C4.15829124,4.05118446 3.84170876,4.05118446 3.64644661,4.24644661 C3.45118446,4.44170876 3.45118446,4.75829124 3.64644661,4.95355339 C3.95094206,5.25804885 4.34037759,5.48015445 4.79190449,5.63569919 C5.37960926,5.8381553 5.9362116,5.9 6.4,5.9 C6.8637884,5.9 7.42039074,5.8381553 8.00809551,5.63569919 C8.45962241,5.48015445 8.84905794,5.25804885 9.15355339,4.95355339 C9.34881554,4.75829124 9.34881554,4.44170876 9.15355339,4.24644661 C8.95829124,4.05118446 8.64170876,4.05118446 8.44644661,4.24644661 Z"></path></g></svg></i>
              </div>
              <p className="navbaritem" />
              <div className="wrap-order-id">
                <span>ID đơn hàng </span>
                <span style={{ textDecoration: 'underline' }}>210609SBE1JBB3 </span>
                <svg viewBox="64 64 896 896" focusable="false" data-icon="copy" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M832 64H296c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h496v688c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V96c0-17.7-14.3-32-32-32zM704 192H192c-17.7 0-32 14.3-32 32v530.7c0 8.5 3.4 16.6 9.4 22.6l173.3 173.3c2.2 2.2 4.7 4 7.4 5.5v1.9h4.2c3.5 1.3 7.2 2 11 2H704c17.7 0 32-14.3 32-32V224c0-17.7-14.3-32-32-32zM350 856.2L263.9 770H350v86.2zM664 888H414V746c0-22.1-17.9-40-40-40H232V264h432v624z"></path></svg>
              </div>
            </div>
            <div className="content-table-item">
              <div className="avatar-item">
                <img src="/product1.jfif" loading="lazy" alt="product" />
              </div>
              <div className="content-item">
                <div className="list-stars">
                  <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                  <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                  <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                  <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                  <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                </div>
                <div className="content-block">
                  <p>Access Point Aerohive AP121</p>
                  <p>Hỗ trợ 2 băng tần 2.4Ghz và 5 Ghz với tốc độ kết nối lên đến 300 Mbps (2.4Ghz) và 300Mbps (5Ghz).</p>
                  <p>Thiết lập kết nối dư phòng (mesh backup) tự động hoặc cố định.</p>
                  <img src="/product1.jfif" loading="lazy" alt="product" />
                </div>
                <div className="date-up">00:49 27/06/2021</div>
              </div>
              <div className="action-item">
                <button onClick={() => setISShowForm(true)}>Trả lời</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="form-reply" style={{ display: isShowForm ? 'block' : 'none' }}>
        <div className="bg-form" onClick={() => setISShowForm(false)} />

        <div className="input-form-reply">
          <div className="head-form">
            <p>Reply</p>
            <svg onClick={() => setISShowForm(false)} viewBox="0 0 1088 1024" focusable="false" data-icon="close" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M204.6 127.36L544 466.76l339.4-339.4a32 32 0 0140.82-3.71l4.48 3.71a32 32 0 010 45.25L589.18 512l339.4 339.4a32 32 0 11-45.25 45.24L544 557.24l-339.4 339.4a32 32 0 01-40.82 3.71l-4.48-3.71a32 32 0 010-45.25L498.82 512 159.36 172.6a32 32 0 1145.25-45.24z"></path></svg>
          </div>
          <div className="content-form">
            <div className="info-user">
              <img src="/avatar.jfif" loading="lazy" alt="avatar" />
              <span>alonelc84</span>
              <div className="list-stars">
                <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
                <svg viewBox="0 0 1024 1024" focusable="false" data-icon="star" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M1022.56 396.4a27.83 27.83 0 00-23.6-19.1l-323.4-34.5-138.3-292.9c-4.6-9.8-14.4-16-25.3-16s-20.6 6.3-25.3 16.1l-137 292.8-324.7 34.5a27.98 27.98 0 00-15.7 48.6l244.7 220.6-68.7 311.5a27.85 27.85 0 0010.6 28.4c8.8 6.6 20.7 7.4 30.2 2l286-158.4 285.6 158.2c9.6 5.3 21.4 4.5 30.2-2s13-17.6 10.7-28.3l-66.8-311.6 243-220.6c8.2-7.4 11.2-18.8 7.8-29.3z"></path></svg>
              </div>
            </div>

            <div className="content-reply">
              <p>Access Point Aerohive AP121</p>

              <p> Hỗ trợ 2 băng tần 2.4Ghz và 5 Ghz với tốc độ kết nối lên đến 300 Mbps (2.4...<span>Xem thêm</span></p>
            </div>

            <div className="reply-form">
              <textarea placeholder="Nhập phản hồi của bạn"></textarea>
              <p><span>0</span><span>/500</span></p>
            </div>

            <div className="action-btns">
              <button onClick={() => setISShowForm(false)} className="cancel2-btn btn-item" style={{ backgroundColor: '#fff', border: '1px solid #e5e5e5' }}>Cancel</button>
              <button className="submit-btn btn-item">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default ShopReview