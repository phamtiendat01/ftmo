import React, { useEffect, useState } from 'react';
import './addressBox.scss';
import SelectAddressBox from './addressSelector';
import { AddressSettingProps } from './addressDisplay';
import XIcon from 'components/Icon/X';
import LocationIcon from 'components/Icon/Location';
import SelectPosition from './SelectPosition';
import { mixPostV2 } from 'services/mixin';
import { SITE_ID } from 'env';
import type { FormProps } from 'antd';
import { Button, Checkbox, Form, Input } from 'antd';
import TextArea from 'antd/es/input/TextArea';

type FieldType = {
  addressName: string
  name: string
  phone: string
  detailAddress: string
  address: string
  wardId: number
  getLocaltion: { lat: number; lng: number }
  checkbox: number
};

const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
  console.log('Failed:', errorInfo);
};

interface TransportAddressEditPros {
    onClose: () => void;
    onAdd: (address: AddressSettingProps) => void;
    setIsAddressTrue?: () => void
}


const TransportAddressAdd: React.FC<TransportAddressEditPros> = ({ onClose, onAdd, setIsAddressTrue }) => {
    const [selecterOpen, setSelectorOpen] = React.useState<boolean>(false);
    const [selectedAddress, setSelectedAddress] = React.useState<string>('');
    const [noticeCheckbox, setNoticeCheckbox] = useState<string>('')
    const addressBoxRef = React.useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const dataSellerRegisterString = sessionStorage.getItem('seller-register-data')
        if (dataSellerRegisterString) {
            const data = JSON.parse(dataSellerRegisterString)

            setAddressName(data.name)
            setName(data.fullname)
            setPhone(data.phone)
            // setCheckbox(data.type)
            setDetailAddress(data.address)
            setProvinceId(data.province_id)
            setDistrictId(data.district_id)
            setWardId(data.ward_id)

            const parts = data.maps.match(/-?\d+(\.\d+)?/g)
            if (parts && parts.length === 2) {
            const lat = parseFloat(parts[0])
            const lng = parseFloat(parts[1])
            setGetLocation({ lat, lng })
            }
        }
    }, [])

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
    const [addressName, setAddressName] = React.useState<string>('');
    const [name, setName] = React.useState<string>('');
    const [phone, setPhone] = React.useState<string>('');
    const [checkbox1, setCheckbox1] = React.useState<boolean>(false);
    const [checkbox2, setCheckbox2] = React.useState<boolean>(false);
    const [checkbox3, setCheckbox3] = React.useState<boolean>(false);
    const [detailAddress, setDetailAddress] = React.useState<string>('');
    const [isShowMap, setIsShowMap] = useState<boolean>(false)
    const [getLocaltion, setGetLocation] = useState<{ lat: number; lng: number } | null>(null)
    const [provinceId, setProvinceId] = useState<number>(0)
    const [districtId, setDistrictId] = useState<number>(0)
    const [wardId, setWardId] = useState<number>(0)
    const [noticeLocation, setNoticeLocation] = useState<string>('')
    const [noticeLocation2, setNoticeLocation2] = useState<string>('')

    const getPro = (id: number) => {
        setProvinceId(id)
    }
    const getDis = (id: number) => {
        setDistrictId(id)
    }
    const getWar = (id: number) => {
        setWardId(id)
    }

    
    const onFinish: FormProps<FieldType>['onFinish'] = async(values) => {
        if (!wardId) {
            setNoticeLocation('Vui lòng chọn địa điểm')
            return
        }
        if (!getLocaltion) {
            setNoticeLocation2('Vui lòng chọn định vị')
            return
        }
        console.log(checkbox2, checkbox3)
        if (checkbox2 === false && checkbox3 === false) {
            setNoticeCheckbox('Vui lòng chọn địa điểm lấy hàng hàng hoặc giao hàng')
            return
        }
        let checkType = null
        if (checkbox2) {
            checkType = 1
        } else if (checkbox3) {
            checkType = 2
        } else if (checkbox2 && checkbox3) {
            checkType = 3
        }
        const res = await mixPostV2('/api/v1/pickup-address', {
            site_id: SITE_ID,
            address: values.detailAddress,
            fullname: values.name,
            phone: values.phone,
            province_id: provinceId,
            district_id: districtId,
            ward_id: wardId,
            maps: getLocaltion?.lat + ',' + getLocaltion?.lng,
            type: checkType ? checkType : 0,
            name: values.addressName,
            is_default: checkbox1 ? 1 : 0,
        })

        if (res.status) {
            if (setIsAddressTrue) {
                setIsAddressTrue()
            }
            sessionStorage.setItem('seller-register-data', JSON.stringify({
                site_id: SITE_ID,
                address: detailAddress,
                fullname: name,
                phone: phone,
                province_id: provinceId,
                districtId: districtId,
                wardId: wardId,
                maps: getLocaltion?.lat + ',' + getLocaltion?.lng,
                // type: checkbox,
                name: addressName,
            }))
            onClose()
        }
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
                    <Form
                        name="basic"
                        className='address-form'
                        style={{ gap: '12px', display: 'flex', flexDirection: 'column' }}
                        initialValues={{ remember: true }}
                        onFinish={onFinish}
                        onFinishFailed={onFinishFailed}
                        autoComplete="off"
                    >
                        <Form.Item<FieldType>
                            label="Tên địa chỉ"
                            name="addressName"
                            className='wrap-input-item'
                            rules={[{ required: true, message: 'Vui lòng nhập tên địa chỉ' }]}
                            >
                            <Input
                                placeholder="Điền tên địa chỉ"
                                className="input-item"
                            />
                        </Form.Item>
                        <Form.Item<FieldType>
                            label="Họ & Tên"
                            name="name"
                            className='wrap-input-item'
                            rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}
                            >
                            <Input
                                placeholder="Điền họ và tên"
                                className="input-item"
                            />
                        </Form.Item>
                        <Form.Item<FieldType>
                            label="Số điện thoại"
                            name="phone"
                            className='wrap-input-item'
                            rules={[
                                { required: true, message: 'Vui lòng nhập số điện thoại' },
                                {
                                    validator: (_, value) => {
                                        if (!value) return Promise.resolve();

                                        const phoneRegex = /^\d{10}$/;

                                        if (!phoneRegex.test(value)) {
                                        return Promise.reject(new Error('Số điện thoại phải là 10 chữ số'));
                                        }

                                        return Promise.resolve();
                                    }
                                } 
                            ]}
                            >
                            <Input
                                placeholder="Điền số điện thoại"
                                className="input-item"
                                type='Number'
                            />
                        </Form.Item>
                        <div style={{ fontSize: '18px', fontWeight: '500', }}>
                            Địa chỉ
                        </div>
                        <Form.Item<FieldType>
                            label='Tỉnh/Thành phố/Quận/Huyện/Phường/Xã'
                            style={{ color: 'rgba(0,0,0,0.88)', marginBottom: noticeLocation ? '42px' : '24px' }}
                            className='wrap-input-item'
                            rules={[{ required: true, message: 'Vui lòng chọn địa điểm' }]}
                            >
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
                            {noticeLocation && <p style={{ fontSize: '14px', color: 'red' }}>{noticeLocation}</p>}
                        </Form.Item>
                        <Form.Item<FieldType>
                            label="Địa chỉ chi tiết"
                            name="detailAddress"
                            className='wrap-input-item'
                            rules={[{ required: true, message: 'Vui lòng địa chỉ chi tiết' }]}
                            >
                            <TextArea
                                rows={4}
                                placeholder="Số nhà, tên đường.v.v..."
                            />
                        </Form.Item>
                        <Form.Item<FieldType>
                            label="Định vị"
                            style={{ marginTop: '66px', marginBottom: noticeLocation2 ? '42px' : '24px' }}
                            className='wrap-input-item'
                            rules={[{ required: true, message: 'Vui lòng chọn định vị của bạn' }]}
                            >
                            <div className='address-location' onClick={() => setIsShowMap(!isShowMap)}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '30px', height: '30px', justifyContent: 'center', justifyItems: 'center', marginTop: '3px' }}>
                                    <LocationIcon />
                                </div>
                                {getLocaltion?.lat ? <div >
                                    <h3>Location</h3>
                                    <p>{getLocaltion?.lat + ', ' + getLocaltion?.lng}</p>
                                </div> : <div style={{
                                    fontSize: '14px',
                                    display: 'flex',
                                    alignItems: 'center'
                                }}>Vui lòng chọn địa điểm</div>}
                            </div>
                            {noticeLocation2 && <p style={{ fontSize: '14px', color: 'red' }}>{noticeLocation2}</p>}
                        </Form.Item>

                        <Form.Item<FieldType>
                            label="Lựa chọn"
                            style={{ marginTop: '24px' }}
                            className='wrap-input-item'
                            rules={[{ required: true, message: 'Vui lòng đặt địa chỉ' }]}
                            >
                            <div className='form-group-checkboxes'>
                                <div className='form-group-checkbox' onClick={() => setCheckbox1(!checkbox1)}>
                                    <input
                                        type="checkbox"
                                        id='checkbox1'
                                        checked={checkbox1}
                                    />
                                    <p style={{ cursor: 'pointer' }}>Đặt làm địa chỉ mặc định</p>
                                </div>
                                <div className='form-group-checkbox' onClick={() => setCheckbox2(!checkbox2)}>
                                    <input
                                        type="checkbox"
                                        id='checkbox2'
                                        checked={checkbox2}
                                    />
                                    <p style={{ cursor: 'pointer' }}>Đặt làm địa chỉ lấy hàng</p>
                                </div>
                                <div className='form-group-checkbox' onClick={() => setCheckbox3(!checkbox3)}>
                                    <input
                                        type="checkbox"
                                        id='checkbox3'
                                        checked={checkbox3}
                                    />
                                    <p style={{ cursor: 'pointer' }}>Đặt làm địa chỉ trả hàng</p>
                                </div>
                            </div>
                            {noticeCheckbox && <p style={{ fontSize: '14px', color: 'red' }}>{noticeCheckbox}</p>}
                        </Form.Item>
                        <div className="wrap-btns-form">
                            <button className='cancel-button' onClick={() => onClose()} type='reset' style={{ height: '40px', cursor: 'pointer' }}>
                                Hủy
                            </button>
                            <Button type="primary" htmlType="submit" className='save-button' style={{ height: '40px', cursor: 'pointer' }}>
                            Lưu
                            </Button>
                        </div>
                    </Form>
                </div>
                {isShowMap && <SelectPosition setGetLocation={setGetLocation} />}
            </div>

        </div>
    );
};
export default TransportAddressAdd;
