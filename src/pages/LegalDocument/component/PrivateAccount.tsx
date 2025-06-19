import { Modal, Table, Select, Button, Checkbox, Form, Input } from 'antd';
import type { FormProps } from 'antd';
import { useEffect, useRef, useState } from 'react';
import type { UploadFile } from 'antd/es/upload'
import Popup from './Popup';
import ImageUploader from './ImageUploader';
import { Link } from 'react-router-dom';
import TiptoolSVG from 'pages/ShopReview/components/TiptoolSVG';
import { mixGetV2, mixPostImage, mixPostV2 } from 'services/mixin';
import { SITE_ID } from 'env';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface PrivateAccountProps {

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

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
};

const PrivateAccount = (props: PrivateAccountProps) => {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])
  const [watchDemo, setWatchDemo] = useState<boolean>(false)
  const [selectLeft, setSelectLeft] = useState<number>(1)
  const [previewPictuce, setPreviewPicture] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  // Giấy tờ
  const [typeIden, setTypeIden] = useState<number>(1)
  const [numberIden, setNumberIden] = useState<string>('')
  const [fullname, setFullname] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [regency, setRegency] = useState<string>('')
  const [numberTax, setNumberTax] = useState<string>('')
  const [idenFontImg, setIdenFontImg] = useState<UploadFile[]>([])
  const [idenBackImg, setIdenBackImg] = useState<UploadFile[]>([])
  const [idenFontImgFace, setIdenFontImgFace] = useState<UploadFile[]>([])
  const [idIdenFontImg, setIdIdenFontImg] = useState<number | null>(null)
  const [idIdenBackImg, setIdIdenBackImg] = useState<number | null>(null)
  const [idIdenFontImgFace, setIdIdenFontImgFace] = useState<number | null>(null)
  const [linkLinkFontImg, setLinkLinkFontImg] = useState<string | null>(null);
  const [linkLinkBackImg, setLinkLinkBackImg] = useState<string | null>(null);
  const [linkLinkFontImgFace, setLinkLinkFontImgFace] = useState<string | null>(null);
  const [provinceList, setProvinceList] = useState<ProvincesProps[] | null>(null)
  const [provinceSelected, setprovinceSelected] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [districtList, setDistrictList] = useState<DistrictProps[] | null>(null)
  const [districtSelected, setDistrictSelected] = useState<number | null>(null)
  const [wardList, setWardList] = useState<WardProps[] | null>(null)
  const [wardSelected, setWardSelected] = useState<number | null>(null)
  const [address, setAddress] = useState<string>('')

  // Notice error
  const [numberIdenNotice, setNumberIdenNotice] = useState<string>('')
  const [fullnameNotice, setFullnameNotice] = useState<string>('')
  const [emailNotice, setEmailNotice] = useState<string>('')
  const [phoneNotice, setPhoneNotice] = useState<string>('')
  const [regencyNotice, setRegencyNotice] = useState<string>('')
  const [numberTaxNotice, setNumberTaxNotice] = useState<string>('')
  const [idIdenFontImgNotice, setIdIdenFontImgNotice] = useState<string>('')
  const [idIdenBackImgNotice, setIdIdenBackImgNotice] = useState<string>('')
  const [idIdenFontImgFaceNotice, setIdIdenFontImgFaceNotice] = useState<string>('')
  const [provinceSelectedNotice, setProvinceSelectedNotice] = useState<string>('')
  const [districtSelectedNotice, setDistrictSelectedNotice] = useState<string>('')
  const [wardSelectedNotice, setWardSelectedNotice] = useState<string>('')
  const [addressNotice, setAddressNotice] = useState<string>('')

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

  const prompt1 = (
    <>
      Nhà Bán tham khảo hướng dẫn tra cứu MST thu nhập cá nhân <Link to='/'>tại đây</Link> hoặc hướng dẫn cách đăng ký MST thu nhập cá nhân <Link to='/'>tại đây</Link>
    </>
  );

  const prompt2 = (
    <>
      Để tránh việc hồ sơ đăng ký bị từ chối đáng tiếc, xin Quý Nhà Bán lưu ý:<br/>
      - Không điền tên công ty, tên cửa hàng hoặc tên riêng vào ô này.<br/>
      - Điền họ & tên như trên CMND/Giấy Căn Cước.<br/>
      - Vui lòng sử dụng tiếng Việt có dấu & viết hoa ký tự đầu tiên của mỗi từ.<br/>
    </>
  );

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

  const handleSelect = (value: number ) => {
    setTypeIden(value)
  };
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

    if (!numberIden || !fullname || !isValidEmail(email) || phone.length !== 10 || !regency || !numberTax || !idIdenFontImg || !idIdenBackImg || !idIdenFontImgFace || !provinceSelected || !districtSelected || !wardSelected || !address) {

      !numberIden && setNumberIdenNotice('Vui lòng điền số giấy tờ tùy thân');

      !fullname && setFullnameNotice('Vui lòng điền họ và tên');

      !isValidEmail(email) && setEmailNotice('Vui lòng điền đúng định dạng email');

      phone.length !== 10 && setPhoneNotice('Số điện thoại phải đủ 10 số');

      !regency && setRegencyNotice('Vui lòng điền chức danh');

      !numberTax && setNumberTaxNotice('Vui lòng điền mã số thuế');

      !idIdenFontImg && setIdIdenFontImgNotice('Vui lòng tải lên hình ảnh giấy tờ tùy thân mặt trước')

      !idIdenBackImg && setIdIdenBackImgNotice('Vui lòng tải lên hình ảnh giấy tờ tùy thân mặt trước')

      !idIdenFontImgFace && setIdIdenFontImgFaceNotice('Vui lòng tải ảnh chụp chân dung có cầm giấy tờ tùy thân trước mặt')

      !provinceSelected && setProvinceSelectedNotice('Vui lòng chọn tỉnh thành')

      !districtSelected && setDistrictSelectedNotice('Vui lòng chọn quận/huyện')

      !wardSelected && setWardSelectedNotice('Vui lòng chọn phường/xã')

      !address && setAddressNotice('Vui lòng điền địa chỉ cụ thể')
    } else {
      const data = {
        site_id: SITE_ID,
        fullname: fullname,
        email: email,
        phone: phone,
        type_identification: typeIden,
        number_identification: numberIden,
        tax_code: numberTax,
        identification_front: linkLinkFontImg,
        identification_front_id: idIdenFontImg,
        identification_back: linkLinkBackImg,
        identification_back_id: idIdenBackImg,
        identification_with_face: linkLinkFontImgFace,
        identification_with_face_id: idIdenFontImgFace,
        address: address,
        province_id: provinceSelected,
        district_id: districtSelected,
        ward_id: wardSelected,
        regency: regency,
      }

      const res = await mixPostV2('/api/v1/user-type-personal', data)

      if (res.status) {
        toast.success('Đã gửi thông tin thành công');
      } else {
        toast.error(res.error.message);
      }
    }
  }

  const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
    console.log('Success:', values);
  };
  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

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

  return(
    <div className="wrap-legal-document-page">    
      <div className="left-block">
        <div className="wrap-content-left-block">
          <div onClick={() => setSelectLeft(1)} className={`left-block-item ${selectLeft === 1 && 'selected'}`}>
            Giấy tờ tùy thân
          </div>
          {/* <div onClick={() => setSelectLeft(2)} className={`left-block-item ${selectLeft === 2 && 'selected'}`}>
            Hợp đồng điện tử
          </div> */}
          <div onClick={() => setSelectLeft(2)} className={`left-block-item ${selectLeft === 2 && 'selected'}`}>
            Lịch sử chấp nhận Điều khoản sử dụng
          </div>
        </div>
      </div>

      <div className="right-block">
        <div ref={(el) => (sectionRefs.current[1] = el)} className="info-business-regis">
          <div className="head-right-block">
            <h3>Giấy tờ tùy thân</h3>
            <p>Cung cấp Giấy tờ tùy thân (Chứng minh nhân dân, Căn cước công dân hoặc Hộ chiếu) để xác thực thông tin cá nhân.</p>
          </div>

          <div className="content-right-block">
            <div className="wrap-sign-contract-person">
              <div className="sign-contract-person">
                <div className="main-sign-contract-person">
                  <div className="left-block">
                    <p className="title-basic-info">Người ký kết hợp đồng</p>

                    <div className="block-item">
                      <p>Loại giấy tờ tùy thân</p>
                      <Select
                        value={typeIden}
                        style={{ width: '100%', height:  '40px' }}
                        onChange={handleSelect}
                        options={[
                          { value: 1, label: 'CMND/CCCD' },
                          { value: 2, label: 'Passport' },
                        ]}
                      />
                    </div>

                    <div className="block-item">
                      <p className="p-cts">Số giấy tờ tùy thân</p>
                      <div className="wrap-input">
                        <Input type='Number' style={{ height: '40px' }} placeholder="xxxxxxxxxx" onChange={(e) => setNumberIden(e.target.value)} onClick={() => setNumberIdenNotice('')} onWheel={(e) => (e.target as HTMLInputElement).blur()} />
                      </div>
                      {numberIdenNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '3px' }}>{numberIdenNotice}</p>}
                    </div>

                    <div className="block-item">
                      <p className="p-cts"><span style={{ color: '#000000D9' }}>Mã số thuế thu nhập cá nhân</span><TiptoolSVG prompt={prompt1} /></p>
                      <label htmlFor="">Điền mã số thuế thu nhập cá nhân</label>
                      <div className="wrap-input">
                        <Input type='Number' style={{ height: '40px' }} placeholder="Điền số giấy tờ tùy thân" onChange={(e) => setNumberTax(e.target.value)} onClick={() => setNumberTaxNotice('')} onWheel={(e) => (e.target as HTMLInputElement).blur()} />
                      </div>
                      {numberTaxNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '3px' }}>{numberTaxNotice}</p>}
                    </div>

                    <div className="block-item">
                      <p className="p-cts"><span style={{ color: '#000000D9' }}>Họ và tên </span><TiptoolSVG prompt={prompt2} /></p>
                      <label htmlFor="">Điền họ và tên như trên giấy tờ tùy thân.</label>
                      <div className="wrap-input">
                        <Input style={{ height: '40px' }} placeholder="Điền họ và tên như trên giấy tờ tùy thân." onChange={(e) => setFullname(e.target.value)} onClick={() => setFullnameNotice('')} />
                      </div>
                      {fullnameNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '3px' }}>{fullnameNotice}</p>}
                    </div>

                    <div className="block-item">
                      <p className="p-cts">Email</p>
                      <div className="wrap-input">
                        <Input style={{ height: '40px' }} placeholder="Điền email" onChange={(e) => setEmail(e.target.value)} onClick={() => setEmailNotice('')} />
                      </div>
                      {emailNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '3px' }}>{emailNotice}</p>}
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
                        <Input type='Number' style={{ height: '40px', width: '70%', border: 'none', borderRadius: '0', borderLeft: '1px solid rgb(201, 201, 201)' }} placeholder="Điền số điện thoại" onChange={(e) => setPhone(e.target.value)} onClick={() => setPhoneNotice('')} onWheel={(e) => (e.target as HTMLInputElement).blur()} />
                      </div>
                      {phoneNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '3px' }}>{phoneNotice}</p>}
                    </div>

                    <div className="block-item">
                      <p className="p-cts">Chức danh</p>
                      <div className="wrap-input">
                        <Input style={{ height: '40px' }} placeholder="Điền chức danh" onChange={(e) => setRegency(e.target.value)} onClick={() => setRegencyNotice('')} />
                      </div>
                      {regencyNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '3px' }}>{regencyNotice}</p>}
                    </div>
                  </div>

                  <div className="right-block">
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
                      <div className="image-item" onClick={() => setIdIdenFontImgNotice('')}>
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

                      <div className="image-item" onClick={() => setIdIdenBackImgNotice('')}>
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

                      <div className="image-item" onClick={() => setIdIdenFontImgFaceNotice('')}>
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

                    {idIdenFontImgNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '12px' }}>{idIdenFontImgNotice}</p>}
                    {idIdenBackImgNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '12px' }}>{idIdenBackImgNotice}</p>}
                    {idIdenFontImgFaceNotice && <p style={{ fontSize: '14px', color: 'red', fontWeight: '400', marginBottom: 0, marginTop: '12px' }}>{idIdenFontImgFaceNotice}</p>}

                  </div>
                </div>

                <p className='divine' />

                <div className="head-right-block">
                  <h3>Địa chỉ kinh doanh</h3>
                  <p>Tiki sẽ xuất hoá đơn theo địa chỉ này.</p>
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

                <div className="wrap-save-btn">
                  <button onClick={sendData}>Lưu</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={(el) => (sectionRefs.current[2] = el)} className="history-of-agree">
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

export default PrivateAccount