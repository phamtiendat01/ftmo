import React from 'react';
import { BankCardInfoPros } from '.';

interface InfoBankModalProps {
    index: number;
    data: BankCardInfoPros;
    defaultCard?: boolean;
    onDelete: (index: number) => void;
    onClose: () => void;
    onSave: (index: number, setAsDefault: boolean) => void;
    onEdit: (index: number) => void;
}

const InfoBankModal: React.FC<InfoBankModalProps> = ({ onDelete, onClose, onEdit, onSave, index, data, defaultCard }) => {

    const ModalBoxRef = React.useRef<HTMLDivElement | null>(null);
    const [checkbox1, setCheckbox1] = React.useState<boolean>(false);
    const [userName, setUserName] = React.useState<string>('');
    const [bankName, setBankName] = React.useState<string>('');
    const [cmndNumber, setCmndNumber] = React.useState<string>('');
    const [bankbrand, setBankbrand] = React.useState<string>('');
    const [accountNumber, setAccountNumber] = React.useState<string>('');
    const [ownerName, setOwnerName] = React.useState<string>('');
    const handleSave = () => {

        if (onSave) {
            if (checkbox1) {
                onSave(index, checkbox1);
            }

        }
        if (onClose) {
            onClose();
        }
    };
    const handleDelete = (e: number) => {
        if (onDelete) {
            onDelete(e);
        }
        if (onClose) {
            onClose();
        }
    };
    const handleClose = () => {
        if (onClose) {
            onClose();
        }
    };

    const handleEdit = () => {
        onEdit(index);
        onClose();
    }

    React.useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                handleClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);
    // Close modal when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ModalBoxRef.current && !ModalBoxRef.current.contains(event.target as Node)) {
                onClose()
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    return (
        <div className="modal-overlay">
            <div className="modal-box" ref={ModalBoxRef}>
                <div className="modal-header">
                    <h1>Tài khoản ngân hàng</h1>
                    <div className="modal-close-button" onClick={handleClose}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </div>
                </div>
                <div className="modal-content">
                    <div style={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
                        <div className="left-column">
                            <div className="title">
                                <h2>Tên chủ tài khoản (Viết in hoa, không dấu - NGUYEN VAN A)</h2>
                            </div>
                            <p>
                                {data.cardHolderName}
                            </p>
                        </div>
                        <div className="right-column">
                            <div className="title">
                                <h2>Tên Ngân hàng</h2>
                            </div>
                            <p>
                                {data.bankName}
                            </p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
                        <div className="left-column">
                            <div className="title">
                                <h2>Số tài khoản</h2>
                            </div>
                            <p>
                                **** {data.lastCardNumber}
                            </p>
                        </div>
                        <div className="right-column">
                            <div className="title">
                                <h2>Tên chi nhánh ngân hàng (Theo thông tin trên sao kê)</h2>
                            </div>
                            <p>
                                {data.bankBrand || 'Chưa cập nhật'}
                            </p>
                        </div>
                    </div>
                    {
                        defaultCard && (
                            <div style={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
                                <div className="left-column">
                                </div>
                                <div className='right-column'>
                                    <div className='form-group-checkbox'>
                                        <input
                                            type="checkbox"
                                            id='checkbox1'
                                            checked={checkbox1}
                                            onChange={e => setCheckbox1(e.target.checked)}
                                        />
                                        <p>Đặt làm mặc định</p>
                                    </div>
                                </div>
                            </div>
                        )
                    }
                </div>
                {
                    defaultCard ?
                        (
                            <div className="modal-footer " style={{ flex: 1, }}>
                                <button className="btn delete" onClick={() => handleDelete(index)}>Xoá</button>
                                <div className="btn-group" >
                                    <button className="btn cancel" onClick={handleClose}>Đóng</button>
                                    <button className="btn cancel" onClick={handleEdit}>Chỉnh sửa</button>
                                    <button className="btn save" onClick={handleSave}>Lưu</button>
                                </div>
                            </div>
                        )
                        :
                        (
                            <div className="modal-footer " style={{ justifyContent: 'flex-end' }}>
                                <div className="btn-group" >
                                    <button className="btn cancel" onClick={handleClose}>Đóng</button>
                                    <button className="btn cancel" onClick={handleEdit}>Chỉnh sửa</button>
                                    <button className="btn save" onClick={handleSave}>Lưu</button>
                                </div>
                            </div>
                        )
                }
            </div>
        </div>
    );
}
export default InfoBankModal;