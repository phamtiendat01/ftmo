import Layout from 'Layout'
import './css/style.scss'
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react';
import TiptoolSVG from 'pages/ShopReview/components/TiptoolSVG';
import { Button, Input, Select, Table } from 'antd';
import type { TableColumnsType } from 'antd';
import { useNavigate } from 'react-router-dom';

interface DataType {
  key: React.Key;
  name: string;
  code: string;
  productApply: string;
  objectPeople: string;
  discount: string;
  maxDiscount: number;
  usedDiscount: number;
  timeDiscount: string;
  idDetail: string;
  idOrder: string;
  isEnd: number;
  nameVoucher: string;
  codeNameVoucher: string;
  imgVoucher: string;
}

const columns: TableColumnsType<DataType> = [
  {
    title: 'Tên Voucher | Mã voucher',
    width: 'max-content',
    dataIndex: 'name',
    key: 'name',
    fixed: 'left',
    render: (_, record) => <div className="wrap-name-voucher">
      <div className="image-name-voucher" style={{ backgroundImage: `url('${record.imgVoucher}')` }} />
      <div className="info-name-voucher">
        <label htmlFor="">{record.isEnd === 1 ? 'Đã kết thúc' : 'Đang diễn ra'}</label>
        <p>{record.nameVoucher}</p>
        <p>Mã voucher: <span>{record.codeNameVoucher}</span></p>
      </div>
    </div>,
  },
  {
    title: 'Loại mã',
    width: 155,
    dataIndex: 'code',
    key: 'code',
  },
  {
    title:
      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        <span>Sản phẩm áp dụng</span>
        <TiptoolSVG prompt='Voucher áp dụng cho tất cả sản phẩm, ngoại trừ một số sản phẩm bị hạn chế áp dụng khuyến mãi do quy định của Nhà nước.' />
      </div>,
    dataIndex: 'productApply',
    key: 'productApply',
  },
  {
    title: <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
      <span>Người mua mục tiêu</span>
      <TiptoolSVG prompt='Người mua mục tiêu có thể thấy và lưu Mã giảm giá.' />
    </div>, dataIndex: 'objectPeople', key: 'objectPeople'
  },
  { title: 'Giảm giá', dataIndex: 'discount', key: 'discount' },
  {
    title: <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
      <span>Tổng lượt sử dụng tối đa</span>
      <TiptoolSVG prompt='Tổng số lượng voucher' />
    </div>, dataIndex: 'maxDiscount', key: 'maxDiscount'
  },
  {
    title: <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
      <span>Đã dùng</span>
      <TiptoolSVG prompt='Số lượng mã giảm giá đã sử dụng (không gồm những đơn đã hủy và đơn Trả hàng/Hoàn tiền)' />
    </div>, dataIndex: 'usedDiscount', key: 'usedDiscount'
  },
  { title: 'Thời gian lưu Mã giảm giá', dataIndex: 'timeDiscount', key: 'timeDiscount' },
  {
    title: 'Thao tác',
    key: 'action',
    fixed: 'right',
    width: 100,
    render: (_, record) => <div className="wrap-links">
      <Link to={`${record.idDetail}`}>Chi tiết</Link>
      <Link to={`${record.idOrder}`}>Đơn hàng</Link>
      <Link to=''>Sao chép</Link>
    </div>,
  },
];

const dataSource: DataType[] = [
  { key: '1', name: 'Olivia', code: 'Mã giảm giá trên sản phẩm', productApply: 'Tổng cộng 2 sản phẩm', objectPeople: 'Tất cả Người mua	', discount: '10%GIẢM', maxDiscount: 100, usedDiscount: 0, timeDiscount: '14:02 31/08/2022 - 15:02 31/08/2022', idDetail: 'test', idOrder: 'thu', isEnd: 1, nameVoucher: 'Chương trình giảm giá 9/9', codeNameVoucher: 'PHANSHP99', imgVoucher: '/voucherimg.png' },
  { key: '2', name: 'Ethan', code: 'Mã giảm giá trên sản phẩm', productApply: 'Tổng cộng 2 sản phẩm', objectPeople: 'Tất cả Người mua	', discount: '14%GIẢM', maxDiscount: 1, usedDiscount: 0, timeDiscount: '09:35 23/07/2022 - 12:35 23/07/2022', idDetail: 'text', idOrder: 'chu', isEnd: 1, nameVoucher: 'Chương trình 2', codeNameVoucher: 'PHAN12333', imgVoucher: '/voucherimg.png' },
  { key: '3', name: 'Ethan', code: 'Mã giảm giá trên sản phẩm', productApply: 'Tổng cộng 2 sản phẩm', objectPeople: 'Tất cả Người mua	', discount: '15%GIẢM', maxDiscount: 1, usedDiscount: 0, timeDiscount: '09:33 23/07/2022 - 12:33 23/07/2022', idDetail: 'text', idOrder: 'chu', isEnd: 1, nameVoucher: 'Chương trình giảm giá hot', codeNameVoucher: 'PHANA1233', imgVoucher: '/voucherimg.png' },
  { key: '4', name: 'Ethan', code: 'Mã giảm giá trên sản phẩm', productApply: 'Tổng cộng 1 sản phẩm', objectPeople: 'Tất cả Người mua	', discount: '₫300.000	', maxDiscount: 3, usedDiscount: 0, timeDiscount: '13:18 23/06/2022 - 14:18 23/06/2022', idDetail: 'text', idOrder: 'chu', isEnd: 1, nameVoucher: 'e', codeNameVoucher: 'PHAN4333', imgVoucher: '/voucherimg2.png' },
];



const CreateVoucher = () => {
  const navigate = useNavigate();
  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [selectListVoucher, setSelectListVoucher] = useState<number>(1)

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

  return (
    <Layout>
      <div className="wrap-create-voucher">
        <div className="create-voucher">
          <h3>Tạo Voucher</h3>
          <p className="short-detail">Tạo Mã giảm giá toàn shop hoặc Mã giảm giá sản phẩm ngay bây giờ để thu hút người mua.<Link to='/'>Tìm hiểu thêm</Link></p>
          <div className="set-height-improve">
            <div className="wrap-improve-change-block">
              <div className="improve-change-block">
                <h4>Cải thiện tỷ lệ chuyển đổi</h4>
                <div className="block-items">
                  <div className="item-block">
                    <div className="wrap-headline">
                      <div className="headline">
                        <svg viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="_2b6avy3zusvJVac1DBq88h"><path fillRule="evenodd" clip-rule="evenodd" d="M14.875 5.625a2.183 2.183 0 01-2.188 2.188A2.183 2.183 0 0110.5 5.624a2.183 2.183 0 01-2.187 2.188 2.183 2.183 0 01-2.187-2.188 2.183 2.183 0 01-2.188 2.187 2.179 2.179 0 01-1.83-.99 2.174 2.174 0 01-.357-1.185v-.012l.62-2.481A2.5 2.5 0 014.796 1.25h11.408a2.5 2.5 0 012.426 1.894l.62 2.48V5.638a2.177 2.177 0 01-.357 1.186 2.18 2.18 0 01-1.83.99 2.183 2.183 0 01-2.188-2.187zM3 8.933V17.5c0 .69.56 1.25 1.25 1.25h12.5c.69 0 1.25-.56 1.25-1.25V8.933a3.44 3.44 0 01-3.125-.656 3.423 3.423 0 01-2.188.786 3.423 3.423 0 01-2.187-.786 3.424 3.424 0 01-2.188.786 3.423 3.423 0 01-2.187-.786A3.44 3.44 0 013 8.933zm8.208 6.066a.579.579 0 00-.22-.483 2.675 2.675 0 00-.768-.357 7.273 7.273 0 01-.899-.358c-.758-.371-1.137-.882-1.137-1.533a1.38 1.38 0 01.28-.856c.21-.263.488-.463.804-.579a3.121 3.121 0 011.166-.208c.388-.006.772.07 1.128.225.316.134.587.357.779.642.186.281.283.612.277.95h-1.405a.709.709 0 00-.222-.557.844.844 0 00-.589-.195.967.967 0 00-.607.168.508.508 0 00-.217.422.524.524 0 00.241.41c.262.167.548.294.847.377.346.104.68.244.996.417.632.364.949.866.949 1.506a1.43 1.43 0 01-.579 1.205c-.385.292-.914.438-1.586.438a3.186 3.186 0 01-1.289-.252 1.973 1.973 0 01-.868-.7A1.834 1.834 0 018 14.658h1.414a.91.91 0 00.241.695c.162.146.426.22.791.22a.91.91 0 00.55-.152.5.5 0 00.212-.422z" fill="#EE4D2D"></path></svg>
                        <p className='name-block'>Voucher toàn Shop</p>
                      </div>
                      <p className="content-block">Voucher áp dụng cho tất cả sản phẩm trong shop của bạn</p>
                    </div>
                    <div className="wrap-btn">
                      <button onClick={() => navigate('/create-voucher/voucher-shop')}>Tạo</button>
                    </div>
                  </div>
                  <div className="item-block">
                    <div className="wrap-headline">
                      <div className="headline">
                        <svg viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className=""><path fillRule="evenodd" clip-rule="evenodd" d="M13.625 4.375V5h-6.25v-.625a3.125 3.125 0 116.25 0zM3.621 5h2.504v-.625a4.375 4.375 0 118.75 0V5h2.503a1.25 1.25 0 011.245 1.138l1.128 12.5A1.25 1.25 0 0118.506 20H2.492a1.25 1.25 0 01-1.245-1.362l1.129-12.5A1.25 1.25 0 013.62 5zm7.911 8.75a.705.705 0 01.063.327.607.607 0 01-.26.514 1.11 1.11 0 01-.669.185c-.444 0-.766-.09-.963-.268a1.11 1.11 0 01-.294-.847H7.688c-.009.441.114.875.351 1.246.263.38.63.676 1.058.853.496.21 1.03.314 1.57.307.818 0 1.462-.178 1.932-.533a1.74 1.74 0 00.704-1.468c0-.779-.385-1.39-1.156-1.834a6.322 6.322 0 00-1.212-.508 3.812 3.812 0 01-1.032-.459.638.638 0 01-.294-.5.619.619 0 01.264-.513c.217-.15.477-.222.74-.205.26-.015.517.07.717.238a.864.864 0 01.27.677h1.712a2.034 2.034 0 00-.338-1.156 2.165 2.165 0 00-.949-.782 3.295 3.295 0 00-1.373-.273 3.801 3.801 0 00-1.42.253c-.385.14-.723.384-.978.704a1.68 1.68 0 00-.342 1.043c0 .793.461 1.415 1.384 1.867.355.17.72.316 1.095.437.333.094.649.24.935.434.089.07.16.16.206.262z" fill="#EE4D2D"></path></svg>
                        <p className='name-block'>Voucher sản phẩm</p>
                      </div>
                      <p className="content-block">Voucher chỉ áp dụng cho những sản phẩm nhất đinh mà shop chọn</p>
                    </div>
                    <div className="wrap-btn">
                      <button onClick={() => navigate('/create-voucher/voucher-product')}>Tạo</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="improve-change-block mt-24px">
                <h4>Tập trung vào nhóm Khách hàng mục tiêu</h4>
                <div className="block-items">
                  <div className="item-block">
                    <div className="wrap-headline">
                      <div className="headline">
                        <svg viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="_2b6avy3zusvJVac1DBq88h"><path fillRule="evenodd" clip-rule="evenodd" d="M14.25 3.75A3.749 3.749 0 0110.5 7.5a3.749 3.749 0 01-3.75-3.75A3.749 3.749 0 0110.5 0a3.749 3.749 0 013.75 3.75zM3 12.107C3 9.542 7.997 8.25 10.5 8.25c2.046 0 5.759.863 7.046 2.58a5 5 0 00-6.01 6.784H4.25c-.69 0-1.25-.56-1.25-1.25v-4.257zm9.654 5.507a4 4 0 106.943-3.977 4 4 0 00-6.943 3.977zm2.43-1.322c.169.128.338.225.508.292a1.7 1.7 0 00.551.099c.07 0 .137-.006.199-.019a.574.574 0 00.16-.068.307.307 0 00.112-.105.249.249 0 00.038-.155.22.22 0 00-.069-.161.604.604 0 00-.154-.13 1.491 1.491 0 00-.199-.1 4.454 4.454 0 00-.192-.074 9.181 9.181 0 01-.446-.18 1.854 1.854 0 01-.415-.26 1.311 1.311 0 01-.298-.372 1.07 1.07 0 01-.093-.546c.004-.111.029-.225.074-.34.05-.116.12-.224.211-.323.095-.099.213-.184.354-.254.144-.074.316-.124.514-.149v-.322h.434v.316c.26.025.488.087.682.186.198.095.347.186.446.273l-.459.644a1.702 1.702 0 00-.378-.18 1.46 1.46 0 00-.452-.099c-.186-.012-.32.015-.403.081-.079.066-.12.132-.124.198 0 .062.016.116.05.162a.5.5 0 00.136.123c.058.034.124.067.198.1.075.029.149.06.223.093l.08.03c.158.067.31.14.46.218.152.078.289.171.409.279.12.103.214.225.285.365.07.14.103.304.099.49a1.133 1.133 0 01-.087.39 1.06 1.06 0 01-.23.354c-.099.107-.227.198-.384.272-.157.075-.34.12-.551.137v.421h-.434v-.427a2.007 2.007 0 01-.744-.199c-.21-.111-.4-.246-.57-.403l.458-.657z" fill="#EE4D2D"></path></svg>
                        <p className='name-block'>Voucher Khách hàng mới</p>
                      </div>
                      <p className="content-block">Voucher nhằm thu hút Khách hàng mới và Khách hàng tiềm năng</p>
                    </div>
                    <div className="wrap-btn">
                      <button onClick={() => navigate('/create-voucher/voucher-product-news')}>Tạo</button>
                    </div>
                  </div>
                  <div className="item-block">
                    <div className="wrap-headline">
                      <div className="headline">
                        <svg viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="_2b6avy3zusvJVac1DBq88h"><path fillRule="evenodd" clip-rule="evenodd" d="M18.625 10a8.125 8.125 0 01-13.87 5.745l-1.326 1.326A9.969 9.969 0 0010.5 20c5.523 0 10-4.477 10-10s-4.477-10-10-10S.5 4.477.5 10a9.968 9.968 0 002.902 7.044A10 10 0 01.5 10h1.875a8.125 8.125 0 0113.87-5.745l1.326-1.326A10 10 0 0120.5 10h-1.875z" fill="#EE4D2D"></path><path d="M16.75 3.438l1.875-1.876v3.75h-3.75l1.875-1.875zM4.25 16.563l-1.875 1.875v-3.75h3.75L4.25 16.561zM7.896 11.855c.423.32.847.563 1.27.728.424.155.883.237 1.38.248.175 0 .34-.016.495-.047.155-.041.29-.098.403-.17a.764.764 0 00.279-.264.62.62 0 00.093-.387.55.55 0 00-.17-.403 1.507 1.507 0 00-.388-.325 3.693 3.693 0 00-.496-.248 11.003 11.003 0 00-.48-.186 22.816 22.816 0 01-1.116-.45 4.634 4.634 0 01-1.038-.65 3.28 3.28 0 01-.743-.93c-.186-.371-.264-.826-.232-1.363.01-.279.072-.563.186-.852.124-.29.3-.558.526-.806.238-.248.532-.46.884-.635a3.84 3.84 0 011.286-.372v-.806h1.084v.79c.651.063 1.22.218 1.705.465.495.238.867.465 1.115.682l-1.147 1.612a4.254 4.254 0 00-.945-.45 3.648 3.648 0 00-1.13-.248c-.466-.03-.801.036-1.008.202-.196.165-.3.33-.31.496 0 .154.041.289.124.402.083.114.196.217.34.31.146.083.31.165.497.248.186.072.372.15.558.233l.2.077c.393.165.776.346 1.147.542a4.82 4.82 0 011.023.697c.3.259.537.563.713.915.175.35.258.759.247 1.224-.01.32-.082.645-.217.976-.124.32-.315.614-.573.883a3.083 3.083 0 01-.96.681c-.393.186-.853.3-1.38.341v1.054h-1.084v-1.07c-.713-.061-1.333-.226-1.86-.495a6.69 6.69 0 01-1.425-1.007l1.147-1.642z" fill="#EE4D2D"></path></svg>
                        <p className='name-block'>Voucher Khách hàng mua lại</p>
                      </div>
                      <p className="content-block">Voucher nhằm thu hút khách hàng mục tiêu có đơn mua lại tại Shop</p>
                    </div>
                    <div className="wrap-btn">
                      <button onClick={() => navigate('/create-voucher/voucher-product-buy-back')}>Tạo</button>
                    </div>
                  </div>
                  <div className="item-block">
                    <div className="wrap-headline">
                      <div className="headline">
                        <svg viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="_2b6avy3zusvJVac1DBq88h"><path fillRule="evenodd" clip-rule="evenodd" d="M10.272 3.057a3.057 3.057 0 11-6.115 0 3.056 3.056 0 116.115 0zM1.1 9.871c0-2.091 4.074-3.145 6.115-3.145 2.04 0 6.114 1.054 6.114 3.145v4.49H2.12A1.02 1.02 0 011.1 13.34v-3.47z" fill="#EE4D2D"></path><mask id="listing-follow-prize_svgr__a" maskUnits="userSpaceOnUse" x="7.667" y="8" width="9" height="9" fill="#000"><path fill="#fff" d="M7.667 8h9v9h-9z"></path><path fillRule="evenodd" clip-rule="evenodd" d="M14.121 9.762c0-.42-.354-.762-.791-.762a.802.802 0 00-.641.314l-.022.031-.392.572a.333.333 0 01-.55 0l-.376-.55a.78.78 0 00-.03-.044l-.007-.009-.035-.042A.803.803 0 0010.671 9c-.437 0-.792.341-.792.762 0 .31.193.578.47.697h-1.53a.149.149 0 00-.152.145v.584c0 .08.068.145.152.145h6.363a.149.149 0 00.152-.146v-.583a.149.149 0 00-.152-.146h-1.53a.762.762 0 00.47-.696zm-3.787.03c0-.186.15-.337.337-.337l.038.002c.086.01.164.051.22.118l.016.02.352.534h-.651l-.022-.003-.035-.006a.338.338 0 01-.255-.328zm2.996-.337a.339.339 0 00-.243.1l-.022.027-.362.547h.654l.04-.006a.338.338 0 00-.067-.668zm1.7 2.211H8.97V15c0 .368.298.666.667.666h4.727A.667.667 0 0015.03 15v-3.334z"></path></mask><path fillRule="evenodd" clip-rule="evenodd" d="M14.121 9.762c0-.42-.354-.762-.791-.762a.802.802 0 00-.641.314l-.022.031-.392.572a.333.333 0 01-.55 0l-.376-.55a.78.78 0 00-.03-.044l-.007-.009-.035-.042A.803.803 0 0010.671 9c-.437 0-.792.341-.792.762 0 .31.193.578.47.697h-1.53a.149.149 0 00-.152.145v.584c0 .08.068.145.152.145h6.363a.149.149 0 00.152-.146v-.583a.149.149 0 00-.152-.146h-1.53a.762.762 0 00.47-.696zm-3.787.03c0-.186.15-.337.337-.337l.038.002c.086.01.164.051.22.118l.016.02.352.534h-.651l-.022-.003-.035-.006a.338.338 0 01-.255-.328zm2.996-.337a.339.339 0 00-.243.1l-.022.027-.362.547h.654l.04-.006a.338.338 0 00-.067-.668zm1.7 2.211H8.97V15c0 .368.298.666.667.666h4.727A.667.667 0 0015.03 15v-3.334z" fill="#EE4D2D"></path><path d="M12.689 9.314l-.598-.453-.008.01-.007.01.613.433zm-.022.031l-.613-.433-.006.01.619.423zm-.392.572l.619.424-.619-.424zm-.55 0l.619-.424-.619.424zm-.376-.55l-.635.4.008.013.008.012.619-.425zm-.03-.044l-.614.432.009.012.604-.444zm-.007-.009l.613-.432-.016-.023-.018-.021-.579.476zm-.035-.042l.58-.477-.008-.009-.008-.008-.564.494zm-.929 1.187v.75l.297-1.44-.297.69zm-1.53 0v-.75.75zm6.364 0v-.75.75zm-1.53 0l-.296-.69.296 1.44v-.75zm-2.981-1.004l.04-.75h-.04v.75zm.038.002l.082-.746-.021-.002-.02-.001-.041.749zm.22.118l.589-.465-.007-.009-.008-.009-.574.483zm.016.02l.626-.413-.018-.027-.02-.025-.588.465zm.352.534v.75h1.393l-.767-1.163-.626.413zm-.651 0l-.1.743.05.007h.05v-.75zm-.022-.003l-.14.737.02.004.02.002.1-.743zm-.035-.006l-.18.728.02.004.02.004.14-.736zm2.498-.565l-.542-.518-.017.017-.015.019.574.482zm-.022.027L12.49 9.1l-.027.033-.024.036.626.413zm-.362.547l-.626-.413-.768 1.163h1.394v-.75zm.654 0v.75h.059l.058-.01-.117-.74zm.04-.006l.118.74.016-.002.016-.003-.15-.735zM8.97 11.666v-.75h-.75v.75h.75zm6.06 0h.75v-.75h-.75v.75zm-1.7-1.916c.02 0 .033.008.04.014l.003.003a.016.016 0 01-.002-.005h1.5c0-.862-.717-1.512-1.541-1.512v1.5zm-.044.017c.005-.006.018-.017.044-.017v-1.5c-.502 0-.955.236-1.24.611l1.196.906zm-.007.01l.022-.03-1.225-.866-.022.031 1.225.866zm-.385.564l.392-.572-1.238-.848-.392.572 1.238.848zm-1.787 0c.43.628 1.357.628 1.787 0l-1.238-.848a.417.417 0 01.688 0l-1.237.848zm-.377-.55l.377.55 1.237-.848-.377-.55-1.237.849zm-.016-.024l1.27-.8a1.542 1.542 0 00-.06-.087l-1.21.887zm-.015-.02l.007.008 1.226-.864-.007-.01-1.226.865zm-.001.001l.035.043 1.158-.953-.035-.043-1.158.953zm-.027.002c.023 0 .036.01.042.015l1.129-.987a1.553 1.553 0 00-1.171-.528v1.5zm-.042.012l-.001.005.003-.003a.056.056 0 01.04-.014v-1.5c-.824 0-1.542.65-1.542 1.512h1.5zm.016.008a.04.04 0 01-.017-.013v.001l.001.004h-1.5c0 .633.393 1.158.923 1.386l.593-1.378zm-1.827 1.438h1.53v-1.5h-1.53v1.5zm.599-.604c0 .36-.295.604-.598.604v-1.5a.899.899 0 00-.902.896h1.5zm0 .584v-.584h-1.5v.584h1.5zm-.598-.605c.303 0 .598.244.598.604h-1.5c0 .522.43.896.902.896v-1.5zm6.363 0H8.82v1.5h6.363v-1.5zm-.598.604c0-.36.295-.604.598-.604v1.5c.47 0 .902-.374.902-.896h-1.5zm0-.583v.584h1.5v-.584h-1.5zm.598.604a.601.601 0 01-.598-.604h1.5a.899.899 0 00-.902-.896v1.5zm-1.53 0h1.53v-1.5h-1.53v1.5zm-.28-1.446v-.004c0-.001.001-.001 0 0a.04.04 0 01-.016.012l.593 1.378c.53-.228.922-.753.922-1.386h-1.5zM10.67 8.705c-.6 0-1.087.487-1.087 1.087h1.5a.413.413 0 01-.413.413v-1.5zm.078.003l-.037-.002-.082 1.498.038.002.081-1.498zm.754.384a1.085 1.085 0 00-.713-.38l-.163 1.49a.414.414 0 01-.271-.144l1.147-.966zm.03.038l-.015-.02-1.177.93.015.02 1.178-.93zm.39.586l-.352-.534-1.252.825.352.535 1.252-.826zm-1.277 1.163h.651v-1.5h-.651v1.5zm-.123-.01l.022.003.202-1.486-.022-.003-.202 1.487zm-.075-.013l.035.007.282-1.473-.035-.007-.282 1.473zm-.864-1.064c0 .506.347.938.825 1.056l.36-1.457a.412.412 0 01.315.401h-1.5zm4.046.281a.412.412 0 01-.3.132v-1.5c-.297 0-.583.12-.785.332l1.085 1.036zm.009-.009l.023-.027-1.149-.964-.023.027 1.149.964zm-.31.479l.361-.548-1.251-.826-.362.547 1.252.827zm.027-1.164h-.653v1.5h.654v-1.5zm-.076.003l-.041.007.235 1.48.041-.006-.235-1.481zm-.363.41c0-.196.138-.365.332-.404l.298 1.47c.504-.103.87-.547.87-1.066h-1.5zm.413.413a.413.413 0 01-.413-.413h1.5c0-.6-.487-1.087-1.087-1.087v1.5zm-4.36 2.211h6.06v-1.5H8.97v1.5zM9.72 15v-3.334h-1.5V15h1.5zm-.083-.084c.046 0 .083.038.083.084h-1.5c0 .782.634 1.416 1.417 1.416v-1.5zm4.727 0H9.637v1.5h4.727v-1.5zM14.28 15c0-.046.038-.084.084-.084v1.5c.782 0 1.416-.634 1.416-1.416h-1.5zm0-3.334V15h1.5v-3.334h-1.5z" fill="#fff" mask="url(#listing-follow-prize_svgr__a)"></path><path fill="#fff" d="M11.6 11.666h.75v4h-.75z"></path></svg>
                        <p className='name-block'>Ưu đãi Follower</p>
                        <p className="tag-new">Mới</p>
                      </div>
                      <p className="content-block">Khuyến khích người mua theo dõi Shop bằng cách tặng Voucher cho người theo dõi mới</p>
                    </div>
                    <div className="wrap-btn">
                      <button onClick={() => navigate('/create-voucher/voucher-product-follower')}>Tạo</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap-performance">
        <div className="wrap-head-block">
          <h3>Hiệu Quả</h3>
          <p>(Từ 23-05-2025 đến 30-05-2025GMT+7)</p>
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
              <p>Tỉ lệ sử dụng</p>
              <TiptoolSVG prompt='Tổng số voucher sử dụng trong các đơn hàng đã xác nhận / tổng số lượt nhận voucher trong khoảng thời gian đã chọn' />
            </div>

            <div className="number-info">
              <span>0.00</span>%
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
        <h4>Danh sách mã giảm giá</h4>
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
          <Button color="danger" variant="outlined" style={{ width: '72px', height: '32px', borderRadius: '6px' }}>
            Tìm
          </Button>
        </div>
        <div className="t-border-table-4px">
          <Table<DataType>
            pagination={false}
            columns={columns}
            dataSource={dataSource}
            scroll={{ x: 'max-content' }}
          />
        </div>
      </div>

      <div className="asks-frequently">
        <h3>Các câu hỏi thường gặp liên quan đến Mã giảm giá</h3>
        <ul>
          <li><Link to='/'>Cách tạo Voucher</Link></li>
          <li><Link to='/'>Đăng ký tham gia các Chương trình Khuyến mãi cùng BEQ ngay để có cơ hội tăng hiển thị Voucher tới Người mua</Link></li>
        </ul>
      </div>
    </Layout>
  )
}

export default CreateVoucher