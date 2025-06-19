import React from 'react';
import bankList from './../banks.json';
import { BankCardInfoPros } from './index';

interface EditBankModalProps {
    onClose: () => void;
    onSave: (
        bankName: string,
        accountNumber: string,
        ownerName: string,
        userName: string,
        cmndNumber: string,
        bankbrand: string,
        setDefault: boolean,
    ) => void;
    data: BankCardInfoPros;
    index: number;
}

const EditBankModal: React.FC<EditBankModalProps> = ({ onClose, onSave, data, index }) => {
    const ModalBoxRef = React.useRef<HTMLDivElement | null>(null);
    const [setDefault, setCheckbox1] = React.useState<boolean>(false);
    const [userName, setUserName] = React.useState<string>('');
    const [bankName, setBankName] = React.useState<string>('');
    const [cmndNumber, setCmndNumber] = React.useState<string>('');
    const [bankbrand, setBankbrand] = React.useState<string>('');
    const [accountNumber, setAccountNumber] = React.useState<string>('');
    const [ownerName, setOwnerName] = React.useState<string>('');
    const [error, setError] = React.useState<string | null>(null);

    // Pre-fill inputs with data
    React.useEffect(() => {
        setBankName(data.bankCode || '');
        setAccountNumber(data.accountNumber || ''); // Use accountNumber if available
        setOwnerName(data.cardHolderName || '');
        setUserName(data.username || ''); // Use username if available
        setCmndNumber(data.cmndNumber || ''); // Use cmndNumber if available
        setBankbrand(data.bankBrand || '');
        setCheckbox1(data.defaultCard || false);
    }, [data]);

    const handleSave = () => {
        if (!bankName || !accountNumber || !ownerName || !cmndNumber || !bankbrand) {
            setError('Vui lòng điền đầy đủ các trường bắt buộc');
            return;
        }

        if (onSave) {
            onSave(
                bankName,
                accountNumber,
                ownerName,
                userName,
                cmndNumber,
                bankbrand,
                setDefault,
            );
        }
        onClose();
    };

    const handleClose = () => {
        onClose();
    };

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

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ModalBoxRef.current && !ModalBoxRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose]);

    return (
        <div className="modal-overlay">
            <div className="modal-box" ref={ModalBoxRef}>
                <div className="modal-header">
                    <h1>Chỉnh sửa tài khoản ngân hàng</h1>
                    <div className="modal-close-button" onClick={handleClose}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </div>
                </div>
                <div className="modal-content">
                    {error && <p className="error">{error}</p>}
                    <div className="form-group">
                        <label htmlFor="bankNameInput">Họ và Tên</label>
                        <div className='input-box'>
                            <input
                                type="text"
                                id="bankNameInput"
                                placeholder="Nhập vào"
                                value={userName}
                                onChange={e => {
                                    const value = e.target.value;
                                    if (value.length <= 64) {
                                        setUserName(value);
                                    }
                                }}
                            />
                            <p>{userName.length} / 64</p>
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="cmndNumber">CMND</label>
                        <div className='input-box'>
                            <input
                                type="text"
                                id="cmndNumber"
                                placeholder="Nhập vào"
                                value={cmndNumber}
                                onChange={e => setCmndNumber(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="bankNameSelect">Tên Ngân hàng</label>
                        <select
                            id="bankNameSelect"
                            className='input-box'
                            value={bankName}
                            onChange={e => setBankName(e.target.value)}
                        >
                            {bankList.map((bank, index) => (
                                <option key={index + bank.code} value={bank.code}>
                                    {bank.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="bankbrand">Tên chi nhánh ngân hàng <br /> (Theo thông tin trên sao kê)</label>
                        <div className='input-box'>
                            <input
                                type="text"
                                id="bankbrand"
                                placeholder=""
                                value={bankbrand}
                                onChange={e => setBankbrand(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="accountNumber">Số tài khoản</label>
                        <div className='input-box'>
                            <input
                                type="text"
                                id="accountNumber"
                                placeholder="Nhập vào"
                                value={accountNumber}
                                onChange={e => setAccountNumber(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="ownerName">Tên chủ tài khoản (Viết in hoa, không dấu - NGUYEN VAN A)</label>
                        <div className='input-box'>
                            <input
                                type="text"
                                id="ownerName"
                                placeholder="Nhập vào"
                                value={ownerName}
                                onChange={e => setOwnerName(e.target.value)}
                            />
                            <p>{ownerName.length} / 64</p>
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="checkbox1" className='form-group-checkbox-label'></label>
                        <div className='form-group-checkbox'>
                            <input
                                type="checkbox"
                                id='checkbox1'
                                checked={setDefault}
                                onChange={e => setCheckbox1(e.target.checked)}
                            />
                            <p>Đặt làm mặc định</p>
                        </div>
                    </div>
                </div>
                <div className="modal-footer" style={{ justifyContent: 'flex-end' }}>
                    <button className="btn cancel" onClick={handleClose}>Hủy</button>
                    <button className="btn save" onClick={handleSave}>Lưu</button>
                </div>
            </div>
        </div>
    );
};

export default EditBankModal;