import React, { useEffect, useState } from 'react';
import './step.scss';
import TransportAddressAdd from 'pages/ShopProfile/ShopSetting/ShopSettingItem/transportSetting/addressAdd';
import { AddressList, AddressSettingProps } from 'pages/ShopProfile/ShopSetting/ShopSettingItem/transportSetting/addressDisplay';
import AddIcon from 'components/Icon/AddIcon';
import TransportAddressEdit from 'pages/ShopProfile/ShopSetting/ShopSettingItem/transportSetting/addressEdit';
import useIsSave, { nextStep } from 'store/sellerRegister';
import { mixGetV2, mixPostV2, mixPutV2 } from 'services/mixin';
interface SellerRegShopInfoProps {
    setAllowNext?: (allow: boolean) => void;
    setAllowSave?: (allow: boolean) => void;
}

const SellerRegShopInfo: React.FC<SellerRegShopInfoProps> = ({ setAllowNext , setAllowSave }) => {
    const [showEditAddress, setShowEditAddress] = useState<boolean>(false);
    const [showAddAddress, setShowAddAddress] = useState<boolean>(false);
    const [isAddressTrue, setIsAddressTrue] = useState<boolean>(false)
    const {isSave, setNextStepGlobal, nextStepGlobal, setIsSave} = useIsSave()
    const [shopName, setShopName] = useState('');
    // State variables for shop email, phone, and OTP code

    const [shopEmail, setShopEmail] = useState('');
    const [shopPhone, setShopPhone] = useState('');
    const [otpCode, setOtpCode] = useState('');

    const [otpConfirmed, setOtpConfirmed] = useState(false);
    const [noticeAddress, setNoticeAddress] = useState<string>('')
    const [noticeName, setNoticeName] = useState<string>('')
    const [noticePhone, setNoticePhone] = useState<string>('')

    useEffect(() => {
        if (!shopName || !shopEmail || !shopPhone || !AddressList[0] || !otpConfirmed) {
            setAllowNext?.(false);
        }
        else {
            setAllowNext?.(true);
        }
    }, [shopName, shopEmail, shopPhone, otpCode, setAllowNext]);

    useEffect(() => {
        setAllowSave?.(true);
    }, []);

    useEffect(() => {
        const getEmail = localStorage.getItem('email_seller_regis')
        if (getEmail) {
            setShopEmail(getEmail)
        }
    }, [])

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

    useEffect(() => {
        if (isSave) {
            if (isAddressTrue) {
                if (!shopName) {
                    setNoticeName('Vui lòng điền tên shop')
                    setIsSave(false)
                    return
                }
                if (!shopPhone) {
                    setNoticePhone('Vui lòng điền số điện thoại')
                    setIsSave(false)
                    return
                }
                const sendData = async() => {
                    const res = await mixPutV2('/api/v1/users/update', {
                        fullname: shopName,
                        manager_email: shopEmail,
                        manager_phone: shopPhone,
                    })

                    if (res.status) {
                        setNextStepGlobal(!nextStepGlobal)
                    }
                }
                sendData()
            } else {
                setNoticeAddress('Vui lòng điền địa chỉ của bạn.')
                setIsSave(false)
            }
        }
    }, [isSave])

    useEffect(() => {
        if (isAddressTrue) {
            setNoticeAddress('')
        }
    }, [isAddressTrue])
    return (
        <div style={{ width: '100%' }} className='seller-reg-shop-info'>
            <div className='info-container'>
                <div className='info-left'>
                    <span><span style={{ color: 'red' }}>*</span> Tên Shop:</span>
                </div>
                <div className='info-right'>
                    <div className='name-input'>
                        <input
                            onChange={(e) => {
                                const value = e.target.value;
                                if (value.length <= 30) {
                                    setShopName(value);
                                }
                            }}
                            value={shopName}
                            maxLength={30}
                            type="text" placeholder="Tên shop" />
                        <p>
                            {shopName.length} / 30
                        </p>
                    </div>
                    {noticeName && <p style={{ fontSize: '14px', color: 'red' }}>{noticeName}</p>}
                </div>
            </div>
            <div className='info-container' style={{ alignItems: 'start' }}>
                <div className='info-left'>
                    <span><span style={{ color: 'red' }}>*</span>  Địa chỉ:</span>
                </div>
                <div className='info-right'>
                    {
                        (AddressList[0] != null) ? (
                            <div className=''>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'start', justifyContent: 'start', textAlign: 'start' }}>
                                    <p>{AddressList[0].name} , {AddressList[0].phoneNumber}</p>


                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                                        <p>{AddressList[0].address.detail}</p>
                                        <p>{AddressList[0].address.ward}</p>
                                        <p>{AddressList[0].address.district}</p>
                                        <p>{AddressList[0].address.provide}</p>
                                    </div>
                                    <a href="#" onClick={() => handleEditAddress()}>
                                        Edit
                                    </a>
                                </div>

                            </div>
                        )
                            :
                            (
                                <>
                                    <div className='address-input'>
                                        <button style={{ display: 'flex', padding: '5px 20px', height: '30px', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '10px' , border: '1px solid #000', borderRadius: '2px' , background: '#f5f5f5' }} onClick={() => { handleAddAddress() }}>
                                            <AddIcon color='#000' size={14} />
                                            Thêm
                                        </button>
                                    </div>
                                    {noticeAddress && <p style={{ fontSize: '14px', color: 'red' }}>{noticeAddress}</p>}
                                </>
                            )
                    }

                </div>
            </div>
            <div className='info-container'>
                <div className='info-left'>
                    <span><span style={{ color: 'red' }}>*</span>  Email:</span>
                </div>
                <div className='info-right'>
                    <div className='email-input'>
                        <input
                            onChange={(e) => {
                                const value = e.target.value;
                                if (value.length <= 30) {
                                    setShopEmail(value);
                                }
                            }}
                            value={shopEmail}
                            maxLength={30}
                            readOnly
                            type="email" placeholder="Email" />
                    </div>
                </div>
            </div>
            <div className='info-container'>
                <div className='info-left'>
                    <span><span style={{ color: 'red' }}>*</span>  Số điện thoại:</span>
                </div>
                <div className='info-right'>
                    <div className={`phone-input ` + (otpConfirmed ? 'disabled' : '')}>
                        <input
                            disabled={otpConfirmed}
                            onChange={(e) => {
                                const value = e.target.value;
                                if (/^\d*$/.test(value) && value.length <= 20) {
                                    setShopPhone(value);
                                }
                            }}
                            value={shopPhone}
                            maxLength={20}
                            type="text" placeholder="Số điện thoại" />
                    </div>
                    {noticePhone && <p style={{ fontSize: '14px', color: 'red' }}>{noticePhone}</p>}
                </div>
            </div>
            {
                otpConfirmed ? (
                    <></>
                ) : (
                    <div className='info-container'>
                        <div className='info-left'>

                        </div>
                        <div className='otp-container'>
                            <div className='otp-input'>
                                <input
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (/^\d*$/.test(value) && value.length <= 6) {
                                            setOtpCode(value);
                                        }
                                    }}
                                    value={otpCode}
                                    maxLength={6}
                                    type="text" placeholder="OTP" />

                            </div>
                            <button
                                onClick={() => {

                                    if (otpCode.length === 6) {
                                        setOtpConfirmed(true);
                                        alert('OTP đã được xác nhận thành công!');
                                    } else {
                                        alert('Vui lòng nhập mã OTP hợp lệ.');
                                    }
                                }
                                }
                                className='otp-button'>Gửi OTP</button>
                        </div>
                    </div>
                )
            }

            {
                showAddAddress && (
                    <TransportAddressAdd onClose={handleCloseAddAddress} onAdd={(e) => onAddSave(e)} setIsAddressTrue={() => setIsAddressTrue(true)} />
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
export default SellerRegShopInfo;