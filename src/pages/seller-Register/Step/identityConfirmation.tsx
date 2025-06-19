import React from 'react';

interface IdentityConfirmationProps {
    setAllowNext?: (allow: boolean) => void;
    setAllowSave: (allow: boolean) => void;
}

const IdentityConfirmation: React.FC<IdentityConfirmationProps> = ({ setAllowNext, setAllowSave }) => {

    React.useEffect(() => {
        setAllowNext && setAllowNext(false);
        setAllowSave(false);
    }, []);
    return (
        <div style={{ width: '100%' }} className='seller-reg-shop-info'>
            <div className="info-notice">
                <span className="info-icon">ℹ</span>
                <p>
                    Vui lòng chuẩn bị Thẻ căn cước công dân (nếu bạn là công dân Việt Nam) và Hộ chiếu (nếu bạn là công dân nước ngoài) trước khi đăng ký thông tin nhận dạng người bán.
                </p>
            </div>
            <div style={{ width: '50%' }} >
                <QRCodeInstructions />
            </div>
        </div>
    );
}

const QRCodeInstructions: React.FC = () => {
    return (
        <div className="qr-container">
            <div className="qr-image">
                <img src="/images/qr.jpg" alt="BEQ QR Code" />
            </div>
            <div className="qr-instructions">
                <div className="instruction-item">
                    <span className="dot" />
                    <p>Quét mã QR để tiếp tục quy trình đăng ký trên ứng dụng BEQ</p>
                </div>
                <div className="instruction-item">
                    <span className="dot" />
                    <p>Đảm bảo rằng bạn đã cài đặt ứng dụng BEQ trên điện thoại di động và đăng nhập vào tài khoản người bán
                        </p>
                </div>
                
            </div>
        </div>
    );
};

export default IdentityConfirmation;