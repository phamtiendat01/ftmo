import React from 'react';
import './step.scss';
import TransportAddressAdd from 'pages/ShopProfile/ShopSetting/ShopSettingItem/transportSetting/addressAdd';
import { AddressList, AddressSettingProps } from 'pages/ShopProfile/ShopSetting/ShopSettingItem/transportSetting/addressDisplay';
import AddIcon from 'components/Icon/AddIcon';
import TransportAddressEdit from 'pages/ShopProfile/ShopSetting/ShopSettingItem/transportSetting/addressEdit';
import DownNarrowIcon from 'components/Icon/DownNarrowIcon';
interface TaxInfoProps {
    setAllowNext?: (allow: boolean) => void;
    setAllowSave?: (allow: boolean) => void;
}

const TaxInfo: React.FC<TaxInfoProps> = ({ setAllowNext, setAllowSave }) => {
    const [showEditAddress, setShowEditAddress] = React.useState<boolean>(false);
    const [showAddAddress, setShowAddAddress] = React.useState<boolean>(false);
    const [shopType, setShopType] = React.useState('individual');
    const [taxCode, setTaxCode] = React.useState<string>('');
    // State variables for shop email, phone, and OTP code

    const [shopEmail, setShopEmail] = React.useState<string[]>(['']);

    React.useEffect(() => {

        if (!shopType || !shopEmail || !AddressList[0]) {
            setAllowNext?.(false);
        }
        else {
            setAllowNext?.(true);
        }
    }, [shopType, shopEmail, setAllowNext]);

    React.useEffect(() => {
        setAllowSave?.(true);
    }, []);

    const onAddSave = (newAddress: AddressSettingProps) => {
        AddressList.push(newAddress);
        setShowAddAddress(false);
    };
    const handleAddAddress = () => {
        setShowAddAddress(true);
    };
    const handleCloseAddAddress = () => {
        setShowAddAddress(false)
    }

    const onEditSave = (newAddress: AddressSettingProps) => {
        AddressList[0] = newAddress;
        setShowEditAddress(false);
    };
    const handleEditAddress = () => {
        setShowEditAddress(true);
    };

    const handleCloseEditAddress = () => {
        setShowEditAddress(false);
    };
    return (
        <div style={{ width: '100%' }} className='seller-reg-shop-info'>
            <div className="info-notice">
                <span className="info-icon">ℹ</span>
                <p>
                    Việc thu thập Thông Tin Thuế và Thông Tin Định Danh là bắt buộc theo quy định của Luật an ninh mạng, Thương mại điện tử và Thuế của Việt Nam. Thông Tin Thuế và Thông Tin Định Danh sẽ được bảo vệ theo chính sách bảo mật của BEQ. Người bán hoàn toàn chịu trách nhiệm về tính chính xác của thông tin.
                </p>

            </div>
            <div className='info-container'>
                <div className='info-left'>
                    <span><span style={{ color: 'red' }}>*</span>  Loại hình kinh doanh:</span>
                </div>
                <div className='info-right'>
                    <div className='radio-container'>
                        <label className='radio-label'>
                            <input
                                type="radio"
                                name="businessType"
                                value="individual"
                                checked={shopType === 'individual'}
                                onChange={() => setShopType('individual')}
                            />
                            Cá nhân
                        </label>
                        <label className='radio-label'>
                            <input
                                type="radio"
                                name="businessType"
                                value="business"
                                checked={shopType === 'business'}
                                onChange={() => setShopType('business')}
                            />
                            Doanh nghiệp
                        </label>
                        <label className='radio-label'>
                            <input
                                type="radio"
                                name="businessType"
                                value="company"
                                checked={shopType === 'company'}
                                onChange={() => setShopType('company')}
                            />
                            Công ty
                        </label>
                    </div>
                </div>
            </div>
            <div className='info-container' style={{ alignItems: 'start' }}>
                <div className='info-left' style={{ height: '40px', justifyContent: 'center' }}>
                    <span> <span style={{ color: 'red' }}>*</span> Địa chỉ:</span>
                </div>
                <div className='info-right'>
                    {
                        (AddressList[0] != null) ? (
                            <div className=''>
                                <div className='tax-address-container'>
                                    <div
                                        className='tax-address-display'
                                        onClick={() => handleEditAddress()}>
                                        <p>
                                            {AddressList[0].address.ward} - {AddressList[0].address.ward} / {AddressList[0].address.district} / {AddressList[0].address.provide}

                                        </p>
                                        <span  >
                                            <DownNarrowIcon />
                                        </span>
                                    </div>

                                    <textarea
                                        style={{ width: '100%', height: '100px', borderRadius: '5px', padding: '10px', border: '1px solid #ccc' }}
                                        value={AddressList[0].address.detail}
                                        onChange={(e) => {
                                            const value = e.target.value;
                                            if (value.length <= 100) {
                                                AddressList[0].address.detail = value;
                                            }
                                        }
                                        }
                                        maxLength={100}
                                    />
                                </div>

                            </div>
                        )
                            :
                            (
                                <div className='address-input'>
                                    <button style={{ display: 'flex', padding: '5px 20px', height: '30px', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '10px' , border: '1px solid #000', borderRadius: '2px' , background: '#f5f5f5' }}  onClick={() => { handleAddAddress() }}>
                                        <AddIcon color='#000' size={14} />
                                        Thêm
                                    </button>
                                </div>
                            )
                    }
                </div>
            </div>
            <div className='info-container' style={{ alignItems: 'start' }}>
                <div className='info-left' style={{ height: '40px', justifyContent: 'center' }}>
                    <span><span style={{ color: 'red' }}>*</span>  Email:</span>
                </div>
                <div className='info-right'>
                    {
                        shopEmail.map((email, index) => (
                            <EmailInput
                                value={email}
                                onChange={
                                    (value) => {
                                        const newEmails = [...shopEmail];
                                        newEmails[index] = value;
                                        setShopEmail(newEmails);
                                    }
                                }
                                key={index} />
                        ))
                    }
                    <button
                        onClick={() => {
                            setShopEmail([...shopEmail, '']);
                        }}
                        disabled={shopEmail.length >= 5}
                        className='add-email-button '>+ Thêm Email ({shopEmail.length} / 5)
                    </button>
                    <p style={{ color: '#969696', fontSize: '14px' }}>
                        Hóa đơn điện tử sẽ được gửi đến địa chỉ email này.
                    </p>

                </div>
            </div>
            <div className='info-container' style={{ alignItems: 'start' }}>
                <div className='info-left' style={{ height: '40px', justifyContent: 'center' }}>
                    <span>  Mã số thuế:</span>
                </div>
                <div className='info-right'>
                    <div className='name-input'>
                        <input
                            onChange={(e) => {
                                const value = e.target.value;
                                if (value.length <= 15) {
                                    setTaxCode(value);
                                }
                            }}
                            value={taxCode}
                            maxLength={15}
                            type="text" placeholder="Mã số thuế" />
                        <p>
                            {taxCode.length} / 15
                        </p>
                    </div>
                </div>

            </div>

            {
                showAddAddress && (
                    <TransportAddressAdd onClose={handleCloseAddAddress} onAdd={(e) => onAddSave(e)} />
                )
            }
            {
                showEditAddress && (
                    <TransportAddressEdit
                        onClose={handleCloseEditAddress}
                        address={
                            AddressList[0] ?
                                [
                                    AddressList[0].address.provide,
                                    AddressList[0].address.district,
                                    AddressList[0].address.ward,
                                    AddressList[0].address.detail
                                ]
                                :
                                ["", "", "", ""]
                        }
                        onSave={(e) => onEditSave(e)}
                        o_name={AddressList[0]?.name || ""}
                        o_phone={AddressList[0]?.phoneNumber || ""}
                        o_checkbox1={AddressList[0]?.default_address || false}
                        o_checkbox2={AddressList[0]?.pickup_address || false}
                        o_checkbox3={AddressList[0]?.delivery_address || false}
                    />
                )
            }
        </div>

    );
}

const EmailInput: React.FC<{
    value: string;
    onChange: (value: string) => void;
}> = ({ value, onChange }) => {
    return (
        <div className='email-input-container'>
            <input
                type="email"
                value={value}
                onChange={(e) => {
                    const value = e.target.value;
                    onChange(value);
                }}
                placeholder="Email" />
            <p>
                {value.length}/100
            </p>
        </div>
    );
}
export default TaxInfo;