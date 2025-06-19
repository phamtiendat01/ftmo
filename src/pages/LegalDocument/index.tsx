import Layout from "Layout"
import './css/style.scss'
import { Modal } from 'antd';
import { useState } from "react";
import TiptoolSVG from "pages/ShopReview/components/TiptoolSVG";
import { Link } from "react-router-dom";
import BusinessAccount from "./component/BusinessAccount";
import PrivateAccount from "./component/PrivateAccount";
import BrandAccount from "./component/BrandAccount";

const LegalDocument = () => {
  const [selectedAcc, setSelectedAcc] = useState<Number>(1)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [isCompany, setIscompany] = useState<number>(0)
  
  const prompt1 = (
    <>
      Một số ngành hàng có thể được mở bán rộng rãi với tất cả nhà bán, nhưng một số chỉ áp dụng cho loại hình Doanh nghiệp/Hộ kinh doanh.<br />
      <Link to="/" style={{ color: 'blue' }}>Tìm hiểu thêm</Link>
    </>
  );

  const showModal = (number: Number) => {
    if (isCompany === 0) {
      setIsModalOpen(true);
      setSelectedAcc(number)
    } else {
      setSelectedAcc(number)
    }
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };  

  return(
    <Layout>
      <div className="header-legal-document-page">
        <div className="wrap-title">
          <Link to='/'>Trang chủ</Link>
          <span>/</span>
          <Link to='/'>Hồ sơ nhà bán</Link>
          <span>/</span>
          <span>Giấy tờ pháp lý</span>
        </div>
        <div className="title-legal-document">
          <svg viewBox="64 64 896 896" focusable="false" data-icon="arrow-left" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M872 474H286.9l350.2-304c5.6-4.9 2.2-14-5.2-14h-88.5c-3.9 0-7.6 1.4-10.5 3.9L155 487.8a31.96 31.96 0 000 48.3L535.1 866c1.5 1.3 3.3 2 5.2 2h91.5c7.4 0 10.8-9.2 5.2-14L286.9 550H872c4.4 0 8-3.6 8-8v-60c0-4.4-3.6-8-8-8z"></path></svg>
          <h3>Giấy tờ pháp lý</h3>
        </div>
        <div className="block-content-header">
          <p className="title-block">Vui lòng chọn một loại tài khoản Nhà Bán thỏa mãn yêu cầu:</p>
          <div className="wrap-content-block">
            <div className="content-item" style={{ border: selectedAcc === 1 ? '1px solid rgb(24, 144, 255)' : '' }}>
              <div className="head-content-item">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 6.4C0 2.86538 2.86538 0 6.4 0H33.6C37.1346 0 40 2.86538 40 6.4V33.6C40 37.1346 37.1346 40 33.6 40H6.4C2.86538 40 0 37.1346 0 33.6V6.4Z" fill="url(#paintindividual_linear)"></path><path opacity="0.7" fillRule="evenodd" clip-rule="evenodd" d="M30.4997 27.525L23.2727 24.3632V18.9087H16.7273V24.3632L16.6591 24.3973L9.50196 27.525C8.67246 27.8876 8 28.9176 8 29.8228V31.4525C8 31.7547 8.24536 31.9996 8.54639 31.9996H31.4536C31.7554 31.9996 32 31.7608 32 31.4525V29.8228C32 28.9163 31.3297 27.8882 30.4997 27.525Z" fill="white"></path><path d="M20 22.1818C16.6916 22.1818 14 19.4902 14 16.1818V14C14 10.6916 16.6916 8 20 8C23.3084 8 26 10.6916 26 14V16.1818C26 19.4902 23.3084 22.1818 20 22.1818Z" fill="white"></path><defs><linearGradient id="paintindividual_linear" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#EA67C5"></stop><stop offset="1" stopColor="#BD299D"></stop></linearGradient></defs></svg>
                <div className="name-block">
                  <p>Tài khoản Cá nhân</p>
                  <p>
                    <span>Giới hạn ngành hàng</span>
                    <span><TiptoolSVG prompt={prompt1} colorFill="eb2f96" /></span>
                  </p>
                </div>
              </div>
              {selectedAcc === 1 ? <button className="actived">
                <svg viewBox="64 64 896 896" focusable="false" data-icon="check-circle" width="1em" height="1em" fill="#fff" aria-hidden="true"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm193.5 301.7l-210.6 292a31.8 31.8 0 01-51.7 0L318.5 484.9c-3.8-5.3 0-12.7 6.5-12.7h46.9c10.2 0 19.9 4.9 25.9 13.3l71.2 98.8 157.2-218c6-8.3 15.6-13.3 25.9-13.3H699c6.5 0 10.3 7.4 6.5 12.7z"></path></svg>
                <span>Đã chọn</span>
              </button> : <button onClick={() => showModal(1)} className="non-active">
                <span>Chọn</span>
              </button>}
            </div>
            <div className="content-item" style={{ border: selectedAcc === 2 ? '1px solid rgb(24, 144, 255)' : '' }}>
              <div className="head-content-item">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 6.4C0 2.86538 2.86538 0 6.4 0H33.6C37.1346 0 40 2.86538 40 6.4V33.6C40 37.1346 37.1346 40 33.6 40H6.4C2.86538 40 0 37.1346 0 33.6V6.4Z" fill="url(#paint0_linear)"></path><path opacity="0.8" d="M11.6667 20.555C12.839 20.555 13.8523 19.9788 14.4445 19.0882C15.0367 19.9788 16.0501 20.555 17.2223 20.555C18.3945 20.555 19.4078 19.9788 20.0001 19.0882C20.5923 19.9788 21.6057 20.555 22.7779 20.555C23.9501 20.555 24.9635 19.9788 25.5557 19.0882C26.1479 19.9788 27.1613 20.555 28.3335 20.555C29.9923 20.555 31.6667 19.3521 31.6667 16.666H8.3334C8.3334 19.3521 10.0078 20.555 11.6667 20.555Z" fill="white"></path><path fillRule="evenodd" clip-rule="evenodd" d="M27.1639 7.52988L31.6085 16.4188C31.6467 16.4954 31.6667 16.581 31.6667 16.6671H8.3334C8.3334 16.581 8.3534 16.4954 8.39174 16.4188L12.8362 7.52988C12.9306 7.34154 13.1228 7.22266 13.3334 7.22266H26.6667C26.8773 7.22266 27.0695 7.34154 27.1639 7.52988ZM11.6667 20.556C10.0078 20.556 8.3334 19.3532 8.3334 16.6671C8.3334 19.3532 10.0078 20.556 11.6667 20.556C12.839 20.556 13.8523 19.9798 14.4445 19.0893C15.0367 19.9798 16.0501 20.556 17.2223 20.556C18.3945 20.556 19.4078 19.9798 20.0001 19.0893C20.5923 19.9798 21.6057 20.556 22.7779 20.556C23.9501 20.556 24.9635 19.9798 25.5557 19.0893C26.1479 19.9798 27.1613 20.556 28.3335 20.556C29.4977 20.556 30.6695 19.9636 31.2649 18.6819C30.6695 19.9636 29.4977 20.556 28.3335 20.556C27.1613 20.556 26.1479 19.9799 25.5557 19.0893C24.9635 19.9799 23.9501 20.556 22.7779 20.556C21.6057 20.556 20.5923 19.9799 20.0001 19.0893C19.4078 19.9799 18.3945 20.556 17.2223 20.556C16.0501 20.556 15.0367 19.9799 14.4445 19.0893C13.8523 19.9799 12.839 20.556 11.6667 20.556Z" fill="white"></path><path opacity="0.5" fillRule="evenodd" clip-rule="evenodd" d="M14.4442 19.0879C13.852 19.9784 12.8386 20.5545 11.6664 20.5545C11.2903 20.5545 10.9133 20.4927 10.5553 20.3659V31.6656C10.5553 32.2796 11.0525 32.7769 11.6664 32.7769H17.7775V27.7769C17.7775 27.4701 18.0264 27.2212 18.3331 27.2212H21.6663C21.9731 27.2212 22.2219 27.4701 22.2219 27.7769V32.7769H28.3331C28.9469 32.7769 29.4441 32.2796 29.4441 31.6656V20.3659C29.0861 20.4927 28.7091 20.5545 28.3331 20.5545C27.1609 20.5545 26.1475 19.9784 25.5553 19.0879C24.9631 19.9784 23.9497 20.5545 22.7775 20.5545C21.6053 20.5545 20.5919 19.9784 19.9997 19.0879C19.4075 19.9784 18.3942 20.5545 17.222 20.5545C16.0497 20.5545 15.0364 19.9784 14.4442 19.0879ZM18.3331 25.5547H21.6663C21.9731 25.5547 22.2219 25.3057 22.2219 24.9991V22.7769C22.2219 22.4703 21.9731 22.2213 21.6663 22.2213H18.3331C18.0264 22.2213 17.7775 22.4703 17.7775 22.7769V24.9991C17.7775 25.3057 18.0264 25.5547 18.3331 25.5547Z" fill="white"></path><defs><linearGradient id="paint0_linear" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#1ECDF3"></stop><stop offset="1" stopColor="#309DDA"></stop></linearGradient></defs></svg>
                <div className="name-block">
                  <p>Tài khoản Doanh nghiệp</p>
                  <Link to='/'>
                    <span>Tìm hiểu thêm</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="anticon"><path d="M1.53125 12.0313L1.53125 1.96875C1.53125 1.72676 1.72676 1.53125 1.96875 1.53125L6.89062 1.53125C6.95078 1.53125 7 1.58047 7 1.64063L7 2.40625C7 2.46641 6.95078 2.51563 6.89062 2.51563L2.51562 2.51563L2.51562 11.4844L11.4844 11.4844L11.4844 7.10938C11.4844 7.04922 11.5336 7 11.5937 7L12.3594 7C12.4195 7 12.4687 7.04922 12.4687 7.10938L12.4687 12.0312C12.4687 12.2732 12.2732 12.4687 12.0312 12.4687L1.96875 12.4687C1.72676 12.4687 1.53125 12.2732 1.53125 12.0313Z" fill="#1890FF"></path><path d="M10.6945 4.11663L11.4791 4.90105C11.4951 4.91694 11.5152 4.92803 11.5371 4.93305C11.5591 4.93808 11.582 4.93685 11.6033 4.92949C11.6246 4.92213 11.6434 4.90894 11.6576 4.89143C11.6718 4.87392 11.6808 4.85278 11.6835 4.83042L11.9992 2.13457C12.0082 2.05793 11.9435 1.99181 11.8654 2.00083L9.16886 2.31639C9.06966 2.32842 9.02757 2.45013 9.09822 2.52076L9.88583 3.30818L6.03495 7.15811C5.98835 7.20469 5.98835 7.28133 6.03495 7.32792L6.67225 7.96506C6.71885 8.01165 6.7955 8.01165 6.8421 7.96506L10.6945 4.11663Z" fill="#1890FF"></path></svg>
                  </Link>
                </div>
              </div>
              {selectedAcc === 2 ? <button className="actived">
                <svg viewBox="64 64 896 896" focusable="false" data-icon="check-circle" width="1em" height="1em" fill="#fff" aria-hidden="true"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm193.5 301.7l-210.6 292a31.8 31.8 0 01-51.7 0L318.5 484.9c-3.8-5.3 0-12.7 6.5-12.7h46.9c10.2 0 19.9 4.9 25.9 13.3l71.2 98.8 157.2-218c6-8.3 15.6-13.3 25.9-13.3H699c6.5 0 10.3 7.4 6.5 12.7z"></path></svg>
                <span>Đã chọn</span>
              </button> : <button onClick={() => showModal(2)} className="non-active">
                <span>Chọn</span>
              </button>}
            </div>
            <div className="content-item" style={{ border: selectedAcc === 3 ? '1px solid rgb(24, 144, 255)' : '' }}>
              <div className="head-content-item">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 6.4C0 2.86538 2.86538 0 6.4 0H33.6C37.1346 0 40 2.86538 40 6.4V33.6C40 37.1346 37.1346 40 33.6 40H6.4C2.86538 40 0 37.1346 0 33.6V6.4Z" fill="url(#paintindividual_linear)"></path><path opacity="0.7" fillRule="evenodd" clip-rule="evenodd" d="M30.4997 27.525L23.2727 24.3632V18.9087H16.7273V24.3632L16.6591 24.3973L9.50196 27.525C8.67246 27.8876 8 28.9176 8 29.8228V31.4525C8 31.7547 8.24536 31.9996 8.54639 31.9996H31.4536C31.7554 31.9996 32 31.7608 32 31.4525V29.8228C32 28.9163 31.3297 27.8882 30.4997 27.525Z" fill="white"></path><path d="M20 22.1818C16.6916 22.1818 14 19.4902 14 16.1818V14C14 10.6916 16.6916 8 20 8C23.3084 8 26 10.6916 26 14V16.1818C26 19.4902 23.3084 22.1818 20 22.1818Z" fill="white"></path><defs><linearGradient id="paintindividual_linear" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#EA67C5"></stop><stop offset="1" stopColor="#BD299D"></stop></linearGradient></defs></svg>
                <div className="name-block">
                  <p>Tài khoản Thương hiệu</p>
                  <Link to='/'>
                    <span>Tìm hiểu thêm</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="anticon"><path d="M1.53125 12.0313L1.53125 1.96875C1.53125 1.72676 1.72676 1.53125 1.96875 1.53125L6.89062 1.53125C6.95078 1.53125 7 1.58047 7 1.64063L7 2.40625C7 2.46641 6.95078 2.51563 6.89062 2.51563L2.51562 2.51563L2.51562 11.4844L11.4844 11.4844L11.4844 7.10938C11.4844 7.04922 11.5336 7 11.5937 7L12.3594 7C12.4195 7 12.4687 7.04922 12.4687 7.10938L12.4687 12.0312C12.4687 12.2732 12.2732 12.4687 12.0312 12.4687L1.96875 12.4687C1.72676 12.4687 1.53125 12.2732 1.53125 12.0313Z" fill="#1890FF"></path><path d="M10.6945 4.11663L11.4791 4.90105C11.4951 4.91694 11.5152 4.92803 11.5371 4.93305C11.5591 4.93808 11.582 4.93685 11.6033 4.92949C11.6246 4.92213 11.6434 4.90894 11.6576 4.89143C11.6718 4.87392 11.6808 4.85278 11.6835 4.83042L11.9992 2.13457C12.0082 2.05793 11.9435 1.99181 11.8654 2.00083L9.16886 2.31639C9.06966 2.32842 9.02757 2.45013 9.09822 2.52076L9.88583 3.30818L6.03495 7.15811C5.98835 7.20469 5.98835 7.28133 6.03495 7.32792L6.67225 7.96506C6.71885 8.01165 6.7955 8.01165 6.8421 7.96506L10.6945 4.11663Z" fill="#1890FF"></path></svg>
                  </Link>
                </div>
              </div>
              {selectedAcc === 3 ? <button className="actived">
                <svg viewBox="64 64 896 896" focusable="false" data-icon="check-circle" width="1em" height="1em" fill="#fff" aria-hidden="true"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm193.5 301.7l-210.6 292a31.8 31.8 0 01-51.7 0L318.5 484.9c-3.8-5.3 0-12.7 6.5-12.7h46.9c10.2 0 19.9 4.9 25.9 13.3l71.2 98.8 157.2-218c6-8.3 15.6-13.3 25.9-13.3H699c6.5 0 10.3 7.4 6.5 12.7z"></path></svg>
                <span>Đã chọn</span>
              </button> : <button onClick={() => showModal(3)} className="non-active">
                <span>Chọn</span>
              </button>}
            </div>
          </div>

          <Modal
            title="Vui lòng chọn loại hình kinh doanh phù hợp"
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
            footer={null}
            maskClosable={false}
            keyboard={false}
            closable={false}  
          >
            <p style={{ height: '1px', width: '100%', backgroundColor: '#f0f0f0', marginTop: '16px' }} />
            <div className="wrap-select-business">
              <div onClick={() => {
                setIscompany(2);
                setIsModalOpen(false);
              }} className="block-item">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M31.7333 9.8667H8.2666" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M17.3333 23.2007H12V28.534H17.3333V23.2007Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M7.20006 22.1338V35.4671H22.1334V25.8671H28.5334V35.4671H32.8001V22.1338" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M31.7333 9.86703V4.53369H8.26667V9.86703L4 15.2004C4 17.2622 5.67147 18.9337 7.73333 18.9337C8.9248 18.9337 9.98293 18.3737 10.6667 17.5049C11.3504 18.3737 12.4085 18.9337 13.6 18.9337C14.9605 18.9337 16.1477 18.2036 16.8 17.1161C17.4523 18.2036 18.6395 18.9337 20 18.9337C21.3605 18.9337 22.5477 18.2036 23.2 17.1161C23.8523 18.2036 25.0395 18.9337 26.4 18.9337C27.5915 18.9337 28.6496 18.3737 29.3333 17.5049C30.0171 18.3737 31.0752 18.9337 32.2667 18.9337C34.3285 18.9337 36 17.2622 36 15.2004L31.7333 9.86703Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                <p>Hộ kinh doanh</p>
              </div>
              <div onClick={() => {
                setIscompany(1);
                setIsModalOpen(false);
              }} className="block-item">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28.0776 17.8458V7.07666H11.9238V21.0766" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M17.8457 36.1538H22.1534" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20 3.84619V7.07695" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M17.8461 24.3076H6V36.1537H17.8461V24.3076Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M34.0004 21.0767H22.1543V36.1535H34.0004V21.0767Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16.2305 10.8462H23.7689" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16.2305 14.0767H23.7689" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16.2305 17.3076H23.7689" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10.3086 28.6157H13.5394" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M26.4609 25.3843H29.6917" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M26.4609 28.6157H29.6917" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M26.4609 31.8462H29.6917" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10.3086 31.8462H13.5394" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                <p>Doanh nghiệp</p>
              </div>
            </div>
          </Modal>
        </div>
      </div>
      {/* <div className="provide-addreess-get-product">
        <div className="name-block">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.6719 6.37734V3.375C20.6719 2.96016 20.3367 2.625 19.9219 2.625H4.07814C3.6633 2.625 3.32814 2.96016 3.32814 3.375V6.37734C2.93673 6.40078 2.62501 6.72656 2.62501 7.125V10.2117C2.62351 10.779 2.73838 11.3406 2.96251 11.8617C3.0633 12.1008 3.18751 12.3258 3.32814 12.5391V20.625C3.32814 21.0375 3.6633 21.375 4.07814 21.375H19.9219C20.3367 21.375 20.6719 21.0398 20.6719 20.625V12.5391C20.8147 12.3252 20.9371 12.0985 21.0375 11.8617C21.2602 11.3391 21.375 10.7836 21.375 10.2117V7.125C21.375 6.72656 21.0633 6.40078 20.6719 6.37734ZM5.01564 4.3125H18.9844V6.375H5.01564V4.3125ZM13.5 19.6898H10.5V17.25H13.5V19.6898ZM18.9844 19.6898H15V16.5C15 16.0852 14.6649 15.75 14.25 15.75H9.75001C9.33517 15.75 9.00001 16.0852 9.00001 16.5V19.6898H5.01564V14.0133C5.08361 14.0461 5.15392 14.0789 5.22658 14.107C5.74923 14.3273 6.3047 14.4375 6.87658 14.4375C7.44845 14.4375 8.00158 14.3273 8.52658 14.107C8.85001 13.9711 9.1547 13.7977 9.43361 13.5891C9.4383 13.5867 9.44298 13.5867 9.44767 13.5891C9.72744 13.7985 10.0321 13.9725 10.3547 14.107C10.8774 14.3273 11.4328 14.4375 12.0047 14.4375C12.5766 14.4375 13.1297 14.3273 13.6547 14.107C13.9781 13.9711 14.2828 13.7977 14.5617 13.5891C14.5664 13.5867 14.5711 13.5867 14.5758 13.5891C14.8556 13.7985 15.1602 13.9725 15.4828 14.107C16.0055 14.3273 16.561 14.4375 17.1328 14.4375C17.7047 14.4375 18.2578 14.3273 18.7828 14.107C18.8531 14.0766 18.9235 14.0461 18.9938 14.0133V19.6898H18.9844ZM19.6875 10.2117C19.6875 11.6133 18.5391 12.75 17.1258 12.75C16.1695 12.75 15.3352 12.232 14.8945 11.4633C14.8266 11.3461 14.7047 11.2734 14.5688 11.2734H14.5547C14.4211 11.2734 14.2969 11.3461 14.2289 11.4633C14.0041 11.8554 13.6794 12.1811 13.2879 12.4071C12.8964 12.6331 12.4521 12.7514 12 12.75C11.0461 12.75 10.2141 12.2344 9.77345 11.468C9.70314 11.3484 9.57658 11.2734 9.4383 11.2734C9.30001 11.2734 9.17111 11.3484 9.10314 11.468C8.87697 11.8586 8.55188 12.1828 8.16059 12.4079C7.7693 12.6329 7.32563 12.7509 6.87423 12.75C5.46095 12.75 4.31251 11.6133 4.31251 10.2117V8.07422C4.31251 8.06719 4.3172 8.0625 4.32423 8.0625H19.6758C19.6828 8.0625 19.6875 8.06719 19.6875 8.07422V10.2117Z" fill="#FA8C16"></path></svg>
          <p>Vui lòng cung cấp địa chỉ kho lấy và trả hàng</p>
        </div>
        <button>
          <span>Cung cấp địa chỉ kho</span>
          <svg viewBox="64 64 896 896" focusable="false" data-icon="right" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M765.7 486.8L314.9 134.7A7.97 7.97 0 00302 141v77.3c0 4.9 2.3 9.6 6.1 12.6l360 281.1-360 281.1c-3.9 3-6.1 7.7-6.1 12.6V883c0 6.7 7.7 10.4 12.9 6.3l450.8-352.1a31.96 31.96 0 000-50.4z"></path></svg>
        </button>
      </div> */}
      {selectedAcc === 1 && <PrivateAccount />}
      {selectedAcc === 2 && <BusinessAccount />}
      {selectedAcc === 3 && <BrandAccount />}
    </Layout>
  )
}

export default LegalDocument