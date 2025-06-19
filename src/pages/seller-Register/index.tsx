import React from 'react';
import './index.scss';
import NavbarHeader from "components/Header/NavbarHeader";
const Seller = () => {
    return (
        <>
            <div className={`app menu-collapsed `}>
                <div>
                    <NavbarHeader></NavbarHeader>
                    <div className="seller-reg-container">
                        <div className="seller-reg-box">
                            <div className='seller-reg-icon'>
                                <img src="/logoweb.webp" loading='lazy' alt="Seller Icon" />
                            </div>
                            <div className='title'>
                                <h1>Chào mừng đến với BEQ</h1>
                                <p>Vui lòng cung cấp thông tin để thành lập tài khoảng người bán trên BEQ.</p>
                            </div>
                            <div>
                                <button
                                    onClick={() => {
                                        window.location.href = '/seller-register';
                                    }
                                    }
                                    className='btn-seller-reg'>Đăng ký ngay</button>
                            </div>
                        </div>

                    </div>
                </div >
            </div>
        </>
    );
}
export default Seller;