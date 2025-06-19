import { DatePicker, Modal, Space, Table, Select, RadioChangeEvent, Input, Radio } from 'antd';
import type { DatePickerProps } from 'antd';
import { useEffect, useRef, useState } from 'react';
import type { UploadFile } from 'antd/es/upload'
import dayjs from 'dayjs';
import Popup from './Popup';
import ImageUploader from './ImageUploader';
import { Link } from 'react-router-dom';
import TiptoolSVG from 'pages/ShopReview/components/TiptoolSVG';
import { mixGetV2, mixPostImage, mixPostV2 } from 'services/mixin';
import { SITE_ID } from 'env';
import { toast, ToastContainer } from 'react-toastify';

interface BrandAccountProps {

}

interface ProvincesProps{
    id: number,
    name: string,
    code: string,
    prefix: string
}
interface DistrictProps{
    id: number,
    name: string,
    code: string,
    prefix: string,
    province_id: number,
    province: ProvincesProps
}
interface WardProps{
    id: number,
    name: string,
    code: string,
    prefix: string,
    district_id: number,
    district: DistrictProps
}

const style: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
};

const BrandAccount = (props: BrandAccountProps) => {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])
  const [isOpenRegis, setIsOpenRegis] = useState<boolean>(false)
  const [isOpenNumber, setIsOpenNumber] = useState<boolean>(false)
  const [isShowNamer, setIsShowNamer] = useState<boolean>(false)
  const [isOpenAgentPerson, setIsOpenAgentPerson] = useState<boolean>(false)
  const [selectLeft, setSelectLeft] = useState<number>(1)
  const [value, setValue] = useState(1);

   // Giấy tờ
      const [typeIden, setTypeIden] = useState<number>(1)
      const [numberIden, setNumberIden] = useState<string>('')
      const [fullname, setFullname] = useState<string>('')
      const [email, setEmail] = useState<string>('')
      const [phone, setPhone] = useState<string>('')
      const [regency, setRegency] = useState<string>('')
      const [numberTax, setNumberTax] = useState<string>('')
      const [trademarkImg, setTrademarkImg] = useState<UploadFile[]>([])
      const [idTrademarkImg, setIdTrademarkImg] = useState<number | null>(null)
      const [linkTrademarkImg, setLinkTrademarkImg] = useState<string | null>(null)
      const [provinceList, setProvinceList] = useState<ProvincesProps[] | null>(null)
      const [provinceSelected, setprovinceSelected] = useState<number | null>(null)
      const [isLoading, setIsLoading] = useState<boolean>(false)
      const [districtList, setDistrictList] = useState<DistrictProps[] | null>(null)
      const [districtSelected, setDistrictSelected] = useState<number | null>(null)
      const [wardList, setWardList] = useState<WardProps[] | null>(null)
      const [wardSelected, setWardSelected] = useState<number | null>(null)
      const [address, setAddress] = useState<string>('')
      const [numberBusinessRegis, setNumberBusinessRegis] = useState<string>('')
      const [businessName, setBusinessName] = useState<string>('')
      const [dateEstaslish, setDateEstalish] = useState<string>('')
      const [businessRegisImg, setBusinessRegisImg] = useState<UploadFile[]>([])
      const [linkBusinessRegisImg, setLinkBusinessRegisImg] = useState<string | null>(null)
      const [idBusinessRegisImg, setIdBusinessRegisImg] = useState<number | null>(null)
      const [isBusiness, setIsBusiness] = useState<number>(2)

      // Notice error
      const [numberIdenNotice, setNumberIdenNotice] = useState<string>('')
      const [fullnameNotice, setFullnameNotice] = useState<string>('')
      const [emailNotice, setEmailNotice] = useState<string>('')
      const [phoneNotice, setPhoneNotice] = useState<string>('')
      const [regencyNotice, setRegencyNotice] = useState<string>('')
      const [numberTaxNotice, setNumberTaxNotice] = useState<string>('')
      const [provinceSelectedNotice, setProvinceSelectedNotice] = useState<string>('')
      const [districtSelectedNotice, setDistrictSelectedNotice] = useState<string>('')
      const [wardSelectedNotice, setWardSelectedNotice] = useState<string>('')
      const [addressNotice, setAddressNotice] = useState<string>('')
      const [numberBusinessRegisNotice, setNumberBusinessRegisNotice] = useState<string>('')
      const [dateEstaslishNotice, setDateEstalishNotice] = useState<string>('')
      const [idBusinessRegisImgNotice, setIdBusinessRegisImgNotice] = useState<string>('')
      const [businessNameNotice, setBusinessNameNotice] = useState<string>('')
      const [idTrademarkImgNotice, setIdTrademarkImgNotice] = useState<string>('')
    
      useEffect(() => {
          setIsLoading(true)
          const fetchProvinces = async () => {
              const res = await mixGetV2('/api/v1/locations/provinces');
    
              if (res.status) {
                  setProvinceList(res.data.items)
                  setIsLoading(false)
              }
          };
    
          fetchProvinces();
      }, [])
    
      useEffect(() => {
          setIsLoading(true)
          const fetchDistrict = async() => {
              const res = await mixGetV2(`/api/v1/locations/districts?province_id=${provinceSelected}`)
    
              if (res.status) {
                  setDistrictList(res.data.items)
                  setIsLoading(false)
                  console.log(res.data.items)
              }
          }
    
          fetchDistrict()
      }, [provinceSelected])
    
      useEffect(() => {
          setIsLoading(true)
          const fetchWard = async() => {
              const res = await mixGetV2(`/api/v1/locations/wards?district_id=${districtSelected}`)
    
              if (res.status) {
                  setWardList(res.data.items)
                  setIsLoading(false)
              }
          }
    
          fetchWard()
      }, [districtSelected])
  
    const getProviceId = (value: number ) => {
      setprovinceSelected(value)
    };
    const getDistrictId = (value: number ) => {
      setDistrictSelected(value)
    };
    const getWardId = (value: number ) => {
      setWardSelected(value)
    };
    const isValidEmail = (email: string) => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email);
    };
  
    const sendData = async() => {
    if (!numberIden || !fullname || !isValidEmail(email) || phone.length !== 10 || !regency || !numberTax || !provinceSelected || !districtSelected || !wardSelected || !address || !numberBusinessRegis || !dateEstaslish || !idBusinessRegisImg || !businessName || !idTrademarkImg) {

      !numberIden && setNumberIdenNotice('Vui lòng điền số giấy tờ tùy thân');

      !fullname && setFullnameNotice('Vui lòng điền họ và tên');

      !isValidEmail(email) && setEmailNotice('Vui lòng điền đúng định dạng email');

      phone.length !== 10 && setPhoneNotice('Số điện thoại phải đủ 10 số');

      !regency && setRegencyNotice('Vui lòng điền chức danh');

      !numberTax && setNumberTaxNotice('Vui lòng điền mã số thuế');

      !provinceSelected && setProvinceSelectedNotice('Vui lòng chọn tỉnh thành')

      !districtSelected && setDistrictSelectedNotice('Vui lòng chọn quận/huyện')

      !wardSelected && setWardSelectedNotice('Vui lòng chọn phường/xã')

      !address && setAddressNotice('Vui lòng điền địa chỉ cụ thể')

      !numberBusinessRegis && setNumberBusinessRegisNotice('Vui lòng điền mã số đăng ký kinh doanh')

      !dateEstaslish && setDateEstalishNotice('Vui lòng chọn ngày thành lập')

      !idBusinessRegisImg && setIdBusinessRegisImgNotice('Vui lòng tải lên giấy đăng ký kinh doanh của Nhà bán')

      !businessName && setBusinessNameNotice('Vui lòng điền tên hộ kinh doanh')

      !idTrademarkImg && setIdTrademarkImgNotice('Vui lòng tải lên giấy đăng ký nhãn hiệu/Giấy uỷ quyền của Nhà bán')
    } else {
      const data = {
        site_id: SITE_ID,
        fullname: fullname,
        email: email,
        phone: phone,
        type_identification: typeIden,
        number_identification: numberIden,
        tax_code: numberTax,
        address: address,
        province_id: provinceSelected,
        district_id: districtSelected,
        ward_id: wardSelected,
        regency: regency,
        business_registration_number: numberBusinessRegis,
        business_name: businessName,
        business_registration_certificate: linkBusinessRegisImg,
        business_registration_certificate_id: idBusinessRegisImg,
        is_owner: value,
        business_establishment_date: dateEstaslish,
        trademark_registration: linkTrademarkImg,
        trademark_registration_id: idTrademarkImg,
        type: isBusiness
      }
  
      const res = await mixPostV2('/api/v1/user-type-trademark', data)
  
      if (res.status) {
        toast.success('Đã gửi thông tin thành công');
      } else {
        toast.error(res.error.message);
      }
    }
  }
  
    const sendImg = async(img: UploadFile[], 
      setLink: React.Dispatch<React.SetStateAction<string | null>>,
      setId: React.Dispatch<React.SetStateAction<number | null>>) => {
      const tokenKey = localStorage.getItem('token_image')
      const data = {
        site_id: SITE_ID,
        table_name: 'user',
        token: tokenKey,
        type_image: 1,
        file: img[0]?.originFileObj
      }
  
      const res = await mixPostImage('/upload_image_beq', data)
  
      if (res.status) {
        setLink(res.data.original_url)
        setId(res.data.id)
      }
    }
  

  const dataSource = [
    {
      key: '1',
      name: 'Điều khoản sử dụng sàn _05 07 2023',
      personAgree: 'Hệ thống tự động operationseller@tiki.vn',
      time: '08/03/2024 12:10:34 (tại N/A)',
    },
    {
      key: '2',
      name: '140-BM-MP Điều khoản sử dụng Sàn 03.02_30052024',
      personAgree: 'Hệ thống tự động operationseller@tiki.vn',
      time: '09/06/2024 00:02:46 (tại N/A)',
    },
  ];

  const columns = [
    {
      title: 'Phiên bản Chính sách và Điều khoản',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <Link to='/' style={{ textDecoration: 'none', color: '#1890FF' }}>{text}</Link>,
    },
    {
      title: 'Người đã đồng ý',
      dataIndex: 'personAgree',
      key: 'personAgree',
    },
    {
      title: 'Thời gian & địa điểm (Địa chỉ IP máy tính)',
      dataIndex: 'time',
      key: 'time',
    },
  ];

  useEffect(() => {
    const el = sectionRefs.current[selectLeft];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectLeft])

  const onChange: DatePickerProps['onChange'] = (date, dateString) => {
  if (date) {
    const day = date.date();
    const month = date.month() + 1;
    const year = date.year();

    const dateData = day + '/' + month + '/' + year
    setDateEstalish(dateData)
  } else {
    console.log("Không có ngày được chọn");
  }
};

  const handleSelect = (value: number) => {
    setTypeIden(value)
  };

  const onChangeRadio = (e: RadioChangeEvent) => {
    setValue(e.target.value);
  };

  return(
    <div className="wrap-legal-document-page">    
      <div className="left-block">
        <div className="wrap-content-left-block">
          <div onClick={() => setSelectLeft(1)} className={`left-block-item ${selectLeft === 1 && 'selected'}`}>
            Giấy đăng ký kinh doanh
          </div>
          <div onClick={() => setSelectLeft(2)} className={`left-block-item ${selectLeft === 2 && 'selected'}`}>
            Giấy đăng ký nhãn hiệu/uỷ quyền
          </div>
          <div onClick={() => setSelectLeft(3)} className={`left-block-item ${selectLeft === 3 && 'selected'}`}>
            Lịch sử chấp nhận Điều khoản sử dụng
          </div>
        </div>
      </div>

      <div className="right-block">
        <div ref={(el) => (sectionRefs.current[1] = el)} className="info-business-regis">
          <div className="head-right-block">
            <h3>Giấy đăng ký kinh doanh</h3>
            <p>Lưu trữ các giấy tờ pháp lý và hợp đồng của Nhà bán</p>
          </div>

          <div className="content-right-block">
            <div className="wrap-basic-info">
              <div className="basic-info">
                <p className="title-basic-info">Thông tin cơ bản</p>

                <div className="main-basic-info">
                  <div className="left-block">
                    <div className="type-shop">
                      <label htmlFor="">Nhà bán là:</label>
                      <div className="type-shop-btns">
                        <button className={isBusiness === 2 ? 'actived' : ''} onClick={() => setIsBusiness(2)}>Hộ kinh doanh</button>
                        <p />
                        <button className={isBusiness === 3 ? 'actived' : ''} onClick={() => setIsBusiness(3)}>Doanh nghiệp</button>
                      </div>
                    </div>

                    <div className="tax-number">
                      <label htmlFor="">Mã số người nộp thuế</label>
                      <p>Mã số đầu trên giấy <label htmlFor="">Giấy chứng nhận đăng ký thuế</label> của Hộ kinh doanh <span onClick={() => setIsOpenRegis(true)} style={{ cursor: 'pointer' }}>Xem mẫu</span></p>
                      <Input placeholder="xxxxxxxxxx" type="Number" onChange={(e) => setNumberTax(e.target.value)} onClick={() => setNumberTaxNotice('')} onWheel={(e) => (e.target as HTMLInputElement).blur()} />
                      {numberTaxNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{numberTaxNotice}</p>}
                    </div>

                    <Popup isOpen={isOpenRegis} setIsOpen={setIsOpenRegis} title="Mã số thuế và mã số đăng ký doanh nghiệp" hinhanh="/msdoanhnghiep.png" />

                    <div className="tax-number">
                      <label htmlFor="">Mã xác thực</label>
                      <p>Nhập mã để hệ thống tự động điền các thông tin đăng ký kinh doanh của Nhà bán.</p>
                      <div className="wrap-input">
                        <Input placeholder="xxxxxxxxxx" type="Number" />
                        <div className="wrap-code">
                          <img src="/checkCode.png" loading="lazy" alt="" />
                          <p><svg viewBox="64 64 896 896" focusable="false" data-icon="sync" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M168 504.2c1-43.7 10-86.1 26.9-126 17.3-41 42.1-77.7 73.7-109.4S337 212.3 378 195c42.4-17.9 87.4-27 133.9-27s91.5 9.1 133.8 27A341.5 341.5 0 01755 268.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 003 14.1l175.7 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c0-6.7-7.7-10.5-12.9-6.3l-56.4 44.1C765.8 155.1 646.2 92 511.8 92 282.7 92 96.3 275.6 92 503.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8zm756 7.8h-60c-4.4 0-7.9 3.5-8 7.8-1 43.7-10 86.1-26.9 126-17.3 41-42.1 77.8-73.7 109.4A342.45 342.45 0 01512.1 856a342.24 342.24 0 01-243.2-100.8c-9.9-9.9-19.2-20.4-27.8-31.4l60.2-47a8 8 0 00-3-14.1l-175.7-43c-5-1.2-9.9 2.6-9.9 7.7l-.7 181c0 6.7 7.7 10.5 12.9 6.3l56.4-44.1C258.2 868.9 377.8 932 512.2 932c229.2 0 415.5-183.7 419.8-411.8a8 8 0 00-8-8.2z"></path></svg></p>
                        </div>
                      </div>
                    </div>

                    <div className="tax-number">
                      <label htmlFor="">Mã số đăng ký kinh doanh</label>
                      <p>Mã số đầu tiên trên giấy Đăng ký kinh doanh là <label htmlFor="">Mã số đăng ký kinh doanh.</label> <span onClick={() => setIsOpenNumber(true)} style={{ cursor: 'pointer' }}>Xem mẫu</span></p>
                      <Input placeholder="xxxxxxxxxx" type="Number" onChange={(e) => setNumberBusinessRegis(e.target.value)} onClick={() => setNumberBusinessRegisNotice('')} onWheel={(e) => (e.target as HTMLInputElement).blur()} />
                      {numberBusinessRegisNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{numberBusinessRegisNotice}</p>}
                    </div>

                    <Popup isOpen={isOpenNumber} setIsOpen={setIsOpenNumber} title="Mã số đăng ký kinh doanh của Hộ kinh doanh" hinhanh="/msdoanhnghiep.png" />

                    <div className="tax-number">
                      <label htmlFor="">Tên hộ kinh doanh</label>
                      <p>Nhập <label htmlFor="">Tên hộ kinh doanh</label> như trên <label htmlFor="">Giấy đăng ký kinh doanh</label> của Nhà bán. <span onClick={() => setIsShowNamer(true)} style={{ cursor: 'pointer' }}>Xem mẫu</span></p>
                      <Input placeholder="xxxxxxxxxx" onChange={(e) => setBusinessName(e.target.value)} onClick={() => setBusinessNameNotice('')} />
                      {businessNameNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{businessNameNotice}</p>}
                    </div>

                    <Popup isOpen={isShowNamer} setIsOpen={setIsShowNamer} title="Tên hộ kinh doanh" hinhanh="/msdoanhnghiep1.png" />

                    <div className="date-estalis">
                      <label htmlFor="">Ngày thành lập (Không bắt buộc)</label>
                      <Space direction="vertical">
                        <DatePicker 
                          onChange={onChange}
                          onClick={() => setDateEstalishNotice('')}
                          format="DD/MM/YYYY"
                          placeholder="dd/mm/yyyy"
                        />
                      </Space>
                      {dateEstaslishNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{dateEstaslishNotice}</p>}
                    </div>
                  </div>

                  <div className="right-block">
                    <label htmlFor="">Tải lên Giấy đăng ký kinh doanh của Nhà bán</label>
                    <p>.PDF, .JPG, .PNG | Tối đa 5MB</p>

                    <div className="list-image" onClick={() => setIdBusinessRegisImgNotice('')}>
                      <ImageUploader fileList={businessRegisImg} setFileList={setBusinessRegisImg} title='Tải lên' sendImg={sendImg} linkImg={setLinkBusinessRegisImg} idImg={setIdBusinessRegisImg} />
                    </div>
                    {idBusinessRegisImgNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{idBusinessRegisImgNotice}</p>}
                  </div>
                </div>
              </div>
            </div>

            <div className="wrap-address-business">
              <div className="address-business">
                <p className="title-basic-info">Địa chỉ đăng ký kinh doanh</p>
                <div className="notice-legal">
                  <span role="img" className="anticon anticon-info-circle">
                  <svg viewBox="64 64 896 896" focusable="false" data-icon="info-circle" width="14px" height="14px" fill="currentColor" aria-hidden="true"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm32 664c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V456c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272zm-32-344a48.01 48.01 0 010-96 48.01 48.01 0 010 96z"></path></svg>
                  </span>
                  <p>Tiki sẽ sử dụng địa chỉ này để xuất hoá đơn. Để tránh việc hồ sơ đăng ký bị từ chối đáng tiếc, mong Quý Nhà Bán lưu ý nhập <span>Địa chỉ đăng ký kinh doanh mới nhất theo đúng thông tin đã đăng ký với cục Thuế.</span></p>
                </div>
              </div>

              <div className="form-address">
                <div className="address-item">
                  <label>Tỉnh/Thành phố</label>  
                  <Select
                    style={{ width: '100%', height:  '40px' }}
                    onChange={getProviceId}
                    onClick={() => setProvinceSelectedNotice('')}
                    options={[
                      ...(provinceList?.map((item) => ({
                        value: item.id,
                        label: item.name,
                      })) ?? [])
                    ]}
                  />
                  {provinceSelectedNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '3px' }}>{provinceSelectedNotice}</p>}
                </div>
                <div className="address-item">
                  <label>Quận/Huyện</label>  
                  <Select
                    style={{ width: '100%', height:  '40px' }}
                    onChange={getDistrictId}
                    onClick={() => setDistrictSelectedNotice('')}
                    options={[
                      ...(districtList?.map((item) => ({
                        value: item.id,
                        label: item.name,
                      })) ?? [])
                    ]}
                  />
                  {districtSelectedNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '3px' }}>{districtSelectedNotice}</p>}
                </div>
                <div className="address-item">
                  <label>Phường xã</label>  
                  <Select
                    style={{ width: '100%', height:  '40px' }}
                    onChange={getWardId}
                    onClick={() => setWardSelectedNotice('')}
                    options={[
                      ...(wardList?.map((item) => ({
                        value: item.id,
                        label: item.name,
                      })) ?? [])
                    ]}
                  />
                  {wardSelectedNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '3px' }}>{wardSelectedNotice}</p>}
                </div>
                <div className="address-item">
                  <label>Địa chỉ</label>  
                  <Input style={{ height: '40px' }} placeholder="Nhập địa chỉ" onChange={(e) => setAddress(e.target.value)} onClick={() => setAddressNotice('')} />
                  {addressNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '3px' }}>{addressNotice}</p>}
                </div>
              </div>
            </div>

            <div className="wrap-sign-contract-person">
              <div className="sign-contract-person">
                <p className="title-basic-info">Người ký kết hợp đồng</p>
                <div className="notice-legal">
                  <span role="img" className="anticon anticon-info-circle">
                  <svg viewBox="64 64 896 896" focusable="false" data-icon="info-circle" width="14px" height="14px" fill="currentColor" aria-hidden="true"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm32 664c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V456c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272zm-32-344a48.01 48.01 0 010-96 48.01 48.01 0 010 96z"></path></svg>
                  </span>
                  <p>Đây là thông tin dùng cho Hợp đồng điện tử. Vui lòng cung cấp <span>chính xác thông tin để có giá trị pháp lý.</span></p>
                </div>
                <div className="main-sign-contract-person">
                  <div className="left-block">
                    <div className="block-item">
                      <p>Người ký kết hợp đồng cũng là Đại diện theo pháp luật của công ty trên Giấy đăng ký kinh doanh (<span onClick={() => setIsOpenAgentPerson(true)} style={{ cursor: 'pointer' }}>Xem mẫu</span>)?</p>
                      <Popup isOpen={isOpenAgentPerson} setIsOpen={setIsOpenAgentPerson} title="Người đại diện theo pháp luật của công ty" hinhanh="/agentperson.png" />
                      <Radio.Group
                        className="custom-radio-group"
                        style={style}
                        value={value}
                        onChange={onChangeRadio}
                        options={[
                          { value: 1, label: 'Đúng, cùng một người' },
                          { value: 0, label: 'Không, hai người khác nhau' },
                        ]}
                      >
                        <Radio value={1} style={{ color: '#52c41a' }}>Đúng, cùng một người</Radio>
                        <Radio value={0} style={{ color: '#f5222d' }}>Không, hai người khác nhau</Radio>
                      </Radio.Group>
                    </div>

                    <div className="block-item">
                      <p className="p-cts">Người ký kết hợp đồng <TiptoolSVG
                        prompt={`Để tránh việc hồ sơ đăng ký bị từ chối đáng tiếc, xin Quý Nhà Bán lưu ý:\n- Không điền tên công ty, tên cửa hàng hoặc tên riêng vào ô này.\n- Điền họ & tên như trên CMND/Giấy Căn Cước.\n- Vui lòng sử dụng tiếng Việt có dấu & viết hoa ký tự đầu tiên của mỗi từ.`}
                        /></p>
                      <label htmlFor="">Điền họ và tên như trên giấy tờ tùy thân.</label>
                      <div className="wrap-input">
                        <Input style={{ height: '40px' }} placeholder="Tên người ký hợp đồng" onChange={(e) => setFullname(e.target.value)} onClick={() => setFullnameNotice('')} />
                      </div>
                      {fullnameNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{fullnameNotice}</p>}
                    </div>

                    <div className="block-item">
                      <p>Loại giấy tờ tùy thân</p>
                      <Select
                        style={{ width: '100%', height:  '40px' }}
                        value={typeIden}
                        onChange={handleSelect}
                        options={[
                          { value: 1, label: 'CMND/CCCD' },
                          { value: 2, label: 'Passport' },
                        ]}
                      />
                    </div>

                    <div className="block-item">
                      <p className="p-cts">Số giấy tờ tùy thân của người ký kết hợp đồng</p>
                      <div className="wrap-input">
                        <Input type='Number' style={{ height: '40px' }} placeholder="Điền số giấy tờ tùy thân" onChange={(e) => setNumberIden(e.target.value)} onClick={() => setNumberIdenNotice('')} onWheel={(e) => (e.target as HTMLInputElement).blur()} />
                      </div>
                      {numberIdenNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{numberIdenNotice}</p>}
                    </div>

                    <div className="block-item">
                      <p className="p-cts">Chức danh</p>
                      <div className="wrap-input">
                        <Input style={{ height: '40px' }} placeholder="Điền chức danh" onChange={(e) => setRegency(e.target.value)} onClick={() => setRegencyNotice('')} />
                      </div>
                      {regencyNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{regencyNotice}</p>}
                    </div>

                    <div className="block-item">
                      <p className="p-cts">Email</p>
                      <div className="wrap-input">
                        <Input style={{ height: '40px' }} placeholder="Điền email" onChange={(e) => setEmail(e.target.value)} onClick={() => setEmailNotice('')} />
                      </div>
                      {emailNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{emailNotice}</p>}
                    </div>

                    <div className="block-item">
                      <p className="p-cts">Số điện thoại</p>
                      <div className="wrap-input-2">
                        <Select defaultValue="+84" style={{ width: '30%', height: '40px', border: 'none' }}>
                          <Select.Option value="+84">
                            <div style={{ display: 'flex', gap: '4px' }}>
                              <span style={{ transform: 'translateY(0px)' }} role="img" aria-label="VN"><img style={{ width: '24px', height: '18px', transform: 'translateY(5px)' }} src="/vietnamflag.png" loading="lazy" alt="" /></span> 
                              <span>+84</span>
                            </div>
                          </Select.Option>
                          <Select.Option value="+1">
                            <span role="img" aria-label="US">🇺🇸</span> +1
                          </Select.Option>
                        </Select>
                        <p />
                        <Input type='Number' onChange={(e) => setPhone(e.target.value)} style={{ height: '40px', width: '70%', border: 'none', borderRadius: '0', borderLeft: '1px solid rgb(201, 201, 201)' }} placeholder="Điền số điện thoại" onClick={() => setPhoneNotice('')} onWheel={(e) => (e.target as HTMLInputElement).blur()} />
                      </div>
                      {phoneNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{phoneNotice}</p>}
                    </div>
                  </div>

                  {/* <div className="right-block">
                    <h4>Tải lên mặt trước, mặt sau giấy tờ tùy thân và ảnh chụp chân dung có cầm giấy tờ tùy thân trước mặt</h4>
                    <label htmlFor="">.PDF, .JPG, .PNG | Tối đa 5MB</label>

                    <div className="notice-block">
                      <div className="left-notice-block">
                        <svg viewBox="64 64 896 896" focusable="false" data-icon="exclamation-circle" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"></path><path d="M464 688a48 48 0 1096 0 48 48 0 10-96 0zm24-112h48c4.4 0 8-3.6 8-8V296c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8z"></path></svg>
                      </div>

                      <div className="right-notice-block">
                        <label htmlFor="">Lưu ý</label>
                        <ul>
                          <li>Giấy tờ tùy thân phải là bản gốc và còn hiệu lực</li>
                          <li>Cần chụp ảnh chân dung của Nhà Bán cùng với mặt trước của giấy tờ tùy thân. Đảm bảo khuôn mặt của bạn và giấy tờ tùy thân nằm gọn trong khung hình. <span onClick={() => setWatchDemo(true)}>Xem ảnh chụp mẫu</span></li>
                        </ul>
                      </div>
                    </div>

                    <Popup title="Quy định về ảnh chụp giấy tờ tùy thân" isOpen={watchDemo} setIsOpen={setWatchDemo} hinhanh="agentperson.png" isShow2 />

                    <div className="list-images">
                      <div className="image-item">
                        <ImageUploader fileList={idenFontImg} setFileList={setIdenFontImg} title='Tải lên mặt trước giấy tờ tùy thân' sendImg={sendImg} linkImg={setLinkLinkFontImg} idImg={setIdIdenFontImg} />

                        <Modal
                          open={previewOpen}
                          title="Xem trước"
                          footer={null}
                          onCancel={() => setPreviewOpen(false)}
                          width={180}
                        >
                          <img alt="preview" style={{ width: '100%' }} src={previewPictuce ?? undefined} />
                        </Modal>
                      </div>

                      <div className="image-item">
                        <ImageUploader sendImg={sendImg} fileList={idenBackImg} setFileList={setIdenBackImg} title='Tải lên mặt sau giấy tờ tùy thân' linkImg={setLinkLinkBackImg} idImg={setIdIdenBackImg} />

                        <Modal
                          open={previewOpen}
                          title="Xem trước"
                          footer={null}
                          onCancel={() => setPreviewOpen(false)}
                          width={180}
                        >
                          <img alt="preview" style={{ width: '100%' }} src={previewPictuce ?? undefined} />
                        </Modal>
                      </div>

                      <div className="image-item">
                        <ImageUploader sendImg={sendImg} fileList={idenFontImgFace} setFileList={setIdenFontImgFace} title='Tải ảnh chụp chân dung có cầm giấy tờ tùy thân trước mặt' linkImg={setLinkLinkFontImgFace} idImg={setIdIdenFontImgFace} />

                        <Modal
                          open={previewOpen}
                          title="Xem trước"
                          footer={null}
                          onCancel={() => setPreviewOpen(false)}
                          width={180}
                        >
                          <img alt="preview" style={{ width: '100%' }} src={previewPictuce ?? undefined} />
                        </Modal>
                      </div>
                    </div>
                  </div> */}
                </div>

                <div className="wrap-save-btn">
                  <button onClick={sendData}>Lưu</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={(el) => (sectionRefs.current[2] = el)} className="electric-contract">
          <h3>Giấy đăng ký nhãn hiệu/uỷ quyền</h3>
          <div className="notice-legal">
            <span role="img" className="anticon anticon-info-circle">
            <svg viewBox="64 64 896 896" focusable="false" data-icon="info-circle" width="14px" height="14px" fill="currentColor" aria-hidden="true"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm32 664c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V456c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272zm-32-344a48.01 48.01 0 010-96 48.01 48.01 0 010 96z"></path></svg>
            </span>
            <div className="wrap-notice-regis">
              <ul>
                <li><p>Để đăng ký <span>Cửa hàng chính hãng,</span> Quý nhà bán vui lòng cung cấp thêm <span>Giấy chứng nhận đăng ký nhãn hiệu</span> hoặc <span>Giấy ủy quyền từ chủ sở hữu nhãn hiệu</span> theo đúng quy định của</p></li>
                <li><p>Nếu cửa hàng của Quý nhà bán không thể đáp ứng được yêu cầu này, vui lòng chọn loại hình kinh doanh khác phù hợp <Link to='/'>tại đây.</Link></p></li>
              </ul>
            </div>
          </div>
          <div className="right-block">
            <label htmlFor="">Tải lên Giấy đăng ký nhãn hiệu/Giấy uỷ quyền của Nhà bán</label>
            <p>.PDF, .JPG, .PNG | Tối đa 5MB</p>

            <div className="list-image" onClick={() => setIdTrademarkImgNotice('')} >
              <ImageUploader fileList={trademarkImg} setFileList={setTrademarkImg} title='Tải lên' sendImg={sendImg} linkImg={setLinkTrademarkImg} idImg={setIdTrademarkImg} />
            </div>
            {idTrademarkImgNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0 }}>{idTrademarkImgNotice}</p>}
          </div>
        </div>

        <div ref={(el) => (sectionRefs.current[3] = el)} className="history-of-agree">
          <div className="head-history-of-agree">
            <h3>Lịch sử chấp nhận Điều khoản sử dụng</h3>
          </div>
          <p />
          <div className="content-history-of-agree">
            <Table dataSource={dataSource} columns={columns} pagination={false} bordered />
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  )
}

export default BrandAccount