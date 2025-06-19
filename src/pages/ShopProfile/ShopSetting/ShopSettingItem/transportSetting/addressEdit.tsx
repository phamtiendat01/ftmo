import React, { useState } from 'react';
import './addressBox.scss';
import SelectAddressBox from './addressSelector';
import { AddressSettingProps } from './addressDisplay';
import LocationIcon from 'components/Icon/Location';
import XIcon from 'components/Icon/X';

interface TransportAddressEditPros {
    onClose: () => void;
    onSave: (address: AddressSettingProps) => void;
    o_name: string;
    o_phone: string;
    o_checkbox1: boolean;
    o_checkbox2: boolean;
    o_checkbox3: boolean;
    address: string[];
}

const TransportAddressEdit: React.FC<TransportAddressEditPros> = ({ onClose, onSave, address, o_name, o_phone, o_checkbox1, o_checkbox2, o_checkbox3 }) => {
    const [selecterOpen, setSelectorOpen] = React.useState<boolean>(false);
    const [selectedAddress, setSelectedAddress] = React.useState<string>(address.slice(0, 3).join(', '));
    const addressBoxRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (addressBoxRef.current && !addressBoxRef.current.contains(event.target as Node)) {
                onClose()
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);


    // form value
    const [addressName, setAddressName] = React.useState<string>('Default Address');
    const [name, setName] = React.useState<string>(o_name || '');
    const [phone, setPhone] = React.useState<string>(o_phone || '');
    const [checkbox1, setCheckbox1] = React.useState<boolean>(o_checkbox1 || false);
    const [checkbox2, setCheckbox2] = React.useState<boolean>(o_checkbox2 || false);
    const [checkbox3, setCheckbox3] = React.useState<boolean>(o_checkbox3 || false);
    const [detailAddress, setDetailAddress] = React.useState<string>(address[3] || '');
    const [provinceId, setProvinceId] = useState<number>(0)
    const [districtId, setDistrictId] = useState<number>(0)
    const [wardId, setWardId] = useState<number>(0)

    const getPro = (id: number) => {
        setProvinceId(id)
    }
    const getDis = (id: number) => {
        setDistrictId(id)
    }
    const getWar = (id: number) => {
        setWardId(id)
    }

    // Handle form submission
    const handleSave = () => {
        const newAddress: AddressSettingProps = {
            name: name,
            phoneNumber: phone,
            address: {
                provide: selectedAddress.split(', ')[0] || '',
                district: selectedAddress.split(', ')[1] || '',
                ward: selectedAddress.split(', ')[2] || '',
                detail: detailAddress
            },
            default_address: checkbox1,
            pickup_address: checkbox2,
            delivery_address: checkbox3,
            addressName: addressName || 'Default Address',
        };
        onSave(newAddress);
    };
    return (
        <div className='address-box' >
            <div className='address-box-content' ref={addressBoxRef}>
                <div className='address-box-header'>
                    <div>
                        <h1>Thêm Địa Chỉ Mới</h1>
                    </div>
                    <div onClick={() => onClose()} style={{ cursor: 'pointer', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <XIcon />
                    </div>
                </div>
                <div className='address-box-form'>
                    <form className='address-form'>
                        <div className='form-group'>
                            <label htmlFor='name'>Tên địa chỉ</label>
                            <input
                                type='text'
                                id='addressName'
                                placeholder='Nhập vào'
                                value={addressName}
                                required
                                onChange={e => setAddressName(e.target.value)}
                            />
                        </div>
                        <div className='form-group'>
                            <label htmlFor='name'>Họ & Tên</label>
                            <input
                                type='text'
                                id='name'
                                placeholder='Nhập vào'
                                value={name}
                                onChange={e => setName(e.target.value)}
                            />
                        </div>
                        <div className='form-group'>
                            <label htmlFor='phone'>Số điện thoại</label>
                            <input
                                type='tel'
                                id='phone'
                                placeholder='Nhập vào'
                                value={phone}
                                onChange={e => setPhone(e.target.value)}
                            />
                        </div>
                        <div style={{ fontSize: '18px', fontWeight: '500', }}>
                            Địa chỉ
                        </div>
                        <div className='form-group'>
                            <label htmlFor='address'>Tỉnh/Thành phố/Quận/Huyện/Phường/Xã </label>
                            <div
                                onClick={() => setSelectorOpen(!selecterOpen)}
                                style={{
                                    zIndex: 2000,
                                    width: '100%',
                                    cursor: 'pointer',
                                    border: '1px solid',
                                    borderRadius: '4px',
                                    borderColor: 'rgba(0, 0, 0, 0.14)',
                                    height: 'fit-content',
                                    padding: '5px 20px',
                                    color: 'rgb(51, 51, 51)',
                                }}
                            >
                                {selectedAddress ? (
                                    <span>{selectedAddress}</span>
                                ) : (
                                    <span style={{ color: 'rgb(117, 117, 117)' }}>Chọn</span>
                                )}
                            </div>
                            {selecterOpen ? (
                                <SelectAddressBox
                                    onClose={() => setSelectorOpen(false)}
                                    onSelect={(address: string) => {
                                        setSelectedAddress(address);
                                        setSelectorOpen(false);
                                    }}
                                    address={selectedAddress.split(', ')}
                                    setProvinceId={(e: number) => getPro(e)}
                                    setDistrictId={(e: number) => getDis(e)}
                                    setWardId={(e: number) => getWar(e)}
                                    provinceId={provinceId}
                                    districtId={districtId}
                                    wardId={wardId}
                                />
                            ) : null}
                        </div>
                        <div className='form-group'>
                            <label htmlFor='address'>Địa chỉ chi tiết</label>
                            <textarea
                                id='address'
                                placeholder='Số nhà, tên đường.v.v...'
                                value={detailAddress}
                                onChange={e => setDetailAddress(e.target.value)}
                            ></textarea>
                        </div>
                        <div className='address-location'>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '30px', height: '30px', justifyContent: 'center', justifyItems: 'center', marginTop: '3px' }}>
                                <LocationIcon />
                            </div>
                            <div >
                                <h3>Location</h3>
                                <p>10.0303239 , 39.3203133</p>
                            </div>
                        </div>

                        <div className='form-group-checkboxes'>
                            <div className='form-group-checkbox'>
                                <input
                                    type="checkbox"
                                    id='checkbox1'
                                    checked={checkbox1}
                                    onChange={e => setCheckbox1(e.target.checked)}
                                />
                                <p>Đặt làm địa chỉ mặc định</p>
                            </div>
                            <div className='form-group-checkbox'>
                                <input
                                    type="checkbox"
                                    id='checkbox2'
                                    checked={checkbox2}
                                    onChange={e => setCheckbox2(e.target.checked)}
                                />
                                <p>Đặt làm địa chỉ lấy hàng</p>
                            </div>
                            <div className='form-group-checkbox'>
                                <input
                                    type="checkbox"
                                    id='checkbox3'
                                    checked={checkbox3}
                                    onChange={e => setCheckbox3(e.target.checked)}
                                />
                                <p>Đặt làm địa chỉ trả hàng</p>
                            </div>

                        </div>

                    </form>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'end', gap: '20px' , padding: '24px'}}>
                    <button className='cancel-button' onClick={() => onClose()} type='reset' style={{ height: '40px' }}>
                        Hủy
                    </button>
                    <button
                        onClick={() => handleSave()}
                        className='save-button' type='submit' style={{ height: '40px' }}>Lưu</button>
                </div>
            </div>
        </div>
    );
};
export default TransportAddressEdit;
