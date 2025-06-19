import React, { useEffect, useState } from 'react';
import { Carousel, message } from 'antd';
import 'antd/dist/reset.css';
import './styles.scss'
import LayoutNoneMenuLeft from 'LayoutNoneMenuLeft'
// Update the path below to the correct relative path where ProductForm.tsx is located
// Update the path below to the correct relative path where ProductForm.tsx is located
import ProductForm from '../../../components/Products/ProductForm';
import { useState as reactUseState } from 'react';
import { mixPostV2, mixSlug, mixPrice } from "services/mixin";
import { Link, useNavigate } from 'react-router-dom';

const imageList = [
  'https://down-vn.img.susercontent.com/file/c64ddf57f14037d07edc37f88c364641',
  'https://down-vn.img.susercontent.com/file/ca48e7b657a4a0f0507df8c3307de033',
  'https://down-vn.img.susercontent.com/file/ffe2cad7967789344a2f7073ce85c6af',
];

const ProductAdd: React.FC = () => {
  const navigate = useNavigate();
  const [imageRatio, setImageRatio] = useState("1:1");
  const [stData, setStData] = useState({
    raito: '1:1',
    listImage: [],
    obUploadlistImage: {},
    coverImage: {},
    video: null,
    name: '',
    description: '',
    price: null,
    stock: null,
    showVariantManager: false,
    variants: [],
    coverImageSize: null,
    weight: null,
    width: null,
    height: null,
    length: null,
    category: '',
    trademark: null,
    origin: null,
    supplier: null,
  } as any)
  useEffect(() => {
    console.log('stData', stData);
  }, [stData]);

  const prodCreate = async () => {
    const variants = [] as any[];
    stData.variants.map((val: any) => {
      const item = {
        site_id: 343,
        sku: val.sku,
        name_attribute: val.key,
        price: val.price,
        cost_price: null,
        quantity: val.stock,
        avatar: val.image && stData.obUploadlistImage[val.image.uid] ? stData.obUploadlistImage[val.image.uid].url : null,
        avatar_id: val.image && stData.obUploadlistImage[val.image.uid] ? stData.obUploadlistImage[val.image.uid].id : null,
      }
      if (item.avatar_id === null) {
        delete item.avatar;
        delete item.avatar_id;
      }
      variants.push(item)
      return true
    })
    const listThumbnailJson = [] as any[];
    stData.listImage.map((val: any) => {
      if (stData.obUploadlistImage[val.uid]) {
        listThumbnailJson.push({
          id: stData.obUploadlistImage[val.uid].id,
          url: stData.obUploadlistImage[val.uid].url,
        })
      }
      return true
    })
    const params = {
      site_id: 343,
      trademark_id: stData.trademark,
      origin_id: stData.origin,
      category_id: stData.category,
      name: stData.name,
      sku: stData.sku,
      slug: mixSlug(stData.name),
      is_active: 1,
      variants: JSON.stringify(variants),
      list_thumbnail_json: JSON.stringify(listThumbnailJson),
      avatar_json: JSON.stringify(stData.coverImage),
      price: stData.price,
      supplier_id: stData.supplier,
    } as any;
    const res = await mixPostV2('/products', { ...params })
    if (res.status) {
      message.success('Tạo sản phẩm thành công');
      navigate('/products');
    } else {
      message.error(res.error[Object.keys(res.error)[0]]);
    }
  }

  const uploadImges = async (files: File[]) => {

  }

  return (
    <LayoutNoneMenuLeft>
      <div data-v-096b120b="" className="product-new">
        <div className="product-edit with-preview-product-detail" data-education-current-key="category">
          <div className="product-edit__container">
            <div className="product-edit__main">
              <div data-v-5bbcc4ac="" data-v-6278f7b8="">
                <div className="product-detail-status">
                  <ProductForm stData={stData} imageRatio={imageRatio} setImageRatio={setImageRatio} onChangeData={(data, type) => {
                    if (type === 'prod') {
                      let temp = {} as any
                      temp[data.key] = data.value;
                      setStData((prev: any) => ({ ...prev, ...temp }));
                    }
                    if (type === 'prodCreate') {
                      prodCreate();
                    }
                  }} />
                </div>
              </div>
            </div>
            <div className="product-edit__side">
              <div data-v-10cfbc5e="" data-sidebar-key="optimizer" className="optimizer-card">
                <div data-v-10cfbc5e="" className="optimizer-card-suggestion-top"><p data-v-10cfbc5e="" className="optimizer-card-suggestion-title">Gợi ý điền Thông tin</p></div>
                <div data-v-10cfbc5e="" className="optimizer-card-content">
                  <div data-v-10cfbc5e="" className="optimizer-card-task-list">
                    <a
                      href="#ad-3-img"
                      className="optimizer-card-task-item"
                    >
                      {
                        stData.listImage.length >= 3 ?
                          <i data-v-10cfbc5e="" className="eds-icon icon-finished">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                              <path
                                fillRule="evenodd"
                                d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M11.1464466,5.92870864 L7.097234,9.97792125 L4.85355339,7.73424065 C4.65829124,7.5389785 4.34170876,7.5389785 4.14644661,7.73424065 C3.95118446,7.92950279 3.95118446,8.24608528 4.14644661,8.44134743 L6.7436806,11.0385814 C6.93894275,11.2338436 7.25552524,11.2338436 7.45078739,11.0385814 L11.8535534,6.63581542 C12.0488155,6.44055327 12.0488155,6.12397078 11.8535534,5.92870864 C11.6582912,5.73344649 11.3417088,5.73344649 11.1464466,5.92870864 Z"
                              ></path>
                            </svg>
                          </i>
                          :
                          <i data-v-10cfbc5e="" className="eds-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                              <path
                                fillRule="evenodd"
                                d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M11.1464466,5.92870864 L7.097234,9.97792125 L4.85355339,7.73424065 C4.65829124,7.5389785 4.34170876,7.5389785 4.14644661,7.73424065 C3.95118446,7.92950279 3.95118446,8.24608528 4.14644661,8.44134743 L6.7436806,11.0385814 C6.93894275,11.2338436 7.25552524,11.2338436 7.45078739,11.0385814 L11.8535534,6.63581542 C12.0488155,6.44055327 12.0488155,6.12397078 11.8535534,5.92870864 C11.6582912,5.73344649 11.3417088,5.73344649 11.1464466,5.92870864 Z"
                              ></path>
                            </svg>
                          </i>
                      }
                      <p data-v-10cfbc5e="" className="item-content">Thêm ít nhất 3 hình ảnh</p>
                    </a>
                    <a
                      href="#ad-video"
                      className="optimizer-card-task-item"
                    >
                      {
                        stData.video ?
                          <i data-v-10cfbc5e="" className="eds-icon icon-finished">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                              <path
                                fillRule="evenodd"
                                d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M11.1464466,5.92870864 L7.097234,9.97792125 L4.85355339,7.73424065 C4.65829124,7.5389785 4.34170876,7.5389785 4.14644661,7.73424065 C3.95118446,7.92950279 3.95118446,8.24608528 4.14644661,8.44134743 L6.7436806,11.0385814 C6.93894275,11.2338436 7.25552524,11.2338436 7.45078739,11.0385814 L11.8535534,6.63581542 C12.0488155,6.44055327 12.0488155,6.12397078 11.8535534,5.92870864 C11.6582912,5.73344649 11.3417088,5.73344649 11.1464466,5.92870864 Z"
                              ></path>
                            </svg>
                          </i>
                          :
                          <i data-v-10cfbc5e="" className="eds-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                              <path
                                fillRule="evenodd"
                                d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M11.1464466,5.92870864 L7.097234,9.97792125 L4.85355339,7.73424065 C4.65829124,7.5389785 4.34170876,7.5389785 4.14644661,7.73424065 C3.95118446,7.92950279 3.95118446,8.24608528 4.14644661,8.44134743 L6.7436806,11.0385814 C6.93894275,11.2338436 7.25552524,11.2338436 7.45078739,11.0385814 L11.8535534,6.63581542 C12.0488155,6.44055327 12.0488155,6.12397078 11.8535534,5.92870864 C11.6582912,5.73344649 11.3417088,5.73344649 11.1464466,5.92870864 Z"
                              ></path>
                            </svg>
                          </i>
                      }
                      <p data-v-10cfbc5e="" className="item-content">Thêm video sản phẩm</p>
                    </a>
                    <a
                      href="#ad-namesp"
                      className="optimizer-card-task-item"
                    >
                      {stData.name && stData.name.length >= 25 && stData.name.length <= 100 ?
                        <i data-v-10cfbc5e="" className="eds-icon icon-finished">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path
                              fillRule="evenodd"
                              d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M11.1464466,5.92870864 L7.097234,9.97792125 L4.85355339,7.73424065 C4.65829124,7.5389785 4.34170876,7.5389785 4.14644661,7.73424065 C3.95118446,7.92950279 3.95118446,8.24608528 4.14644661,8.44134743 L6.7436806,11.0385814 C6.93894275,11.2338436 7.25552524,11.2338436 7.45078739,11.0385814 L11.8535534,6.63581542 C12.0488155,6.44055327 12.0488155,6.12397078 11.8535534,5.92870864 C11.6582912,5.73344649 11.3417088,5.73344649 11.1464466,5.92870864 Z"
                            ></path>
                          </svg>
                        </i>
                        :
                        <i data-v-10cfbc5e="" className="eds-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path
                              fillRule="evenodd"
                              d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M11.1464466,5.92870864 L7.097234,9.97792125 L4.85355339,7.73424065 C4.65829124,7.5389785 4.34170876,7.5389785 4.14644661,7.73424065 C3.95118446,7.92950279 3.95118446,8.24608528 4.14644661,8.44134743 L6.7436806,11.0385814 C6.93894275,11.2338436 7.25552524,11.2338436 7.45078739,11.0385814 L11.8535534,6.63581542 C12.0488155,6.44055327 12.0488155,6.12397078 11.8535534,5.92870864 C11.6582912,5.73344649 11.3417088,5.73344649 11.1464466,5.92870864 Z"
                            ></path>
                          </svg>
                        </i>
                      }

                      <p data-v-10cfbc5e="" className="item-content">Tên sản phẩm có ít nhất 25~100 kí tự</p>
                    </a>
                    <a
                      href="#ad-description"
                      className="optimizer-card-task-item"
                    >
                      {stData.description && stData.description.length >= 100 ?
                        <i data-v-10cfbc5e="" className="eds-icon icon-finished">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path
                              fillRule="evenodd"
                              d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M11.1464466,5.92870864 L7.097234,9.97792125 L4.85355339,7.73424065 C4.65829124,7.5389785 4.34170876,7.5389785 4.14644661,7.73424065 C3.95118446,7.92950279 3.95118446,8.24608528 4.14644661,8.44134743 L6.7436806,11.0385814 C6.93894275,11.2338436 7.25552524,11.2338436 7.45078739,11.0385814 L11.8535534,6.63581542 C12.0488155,6.44055327 12.0488155,6.12397078 11.8535534,5.92870864 C11.6582912,5.73344649 11.3417088,5.73344649 11.1464466,5.92870864 Z"
                            ></path>
                          </svg>
                        </i>
                        :
                        <i data-v-10cfbc5e="" className="eds-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path
                              fillRule="evenodd"
                              d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M11.1464466,5.92870864 L7.097234,9.97792125 L4.85355339,7.73424065 C4.65829124,7.5389785 4.34170876,7.5389785 4.14644661,7.73424065 C3.95118446,7.92950279 3.95118446,8.24608528 4.14644661,8.44134743 L6.7436806,11.0385814 C6.93894275,11.2338436 7.25552524,11.2338436 7.45078739,11.0385814 L11.8535534,6.63581542 C12.0488155,6.44055327 12.0488155,6.12397078 11.8535534,5.92870864 C11.6582912,5.73344649 11.3417088,5.73344649 11.1464466,5.92870864 Z"
                            ></path>
                          </svg>
                        </i>
                      }
                      <p data-v-10cfbc5e="" className="item-content">Thêm ít nhất 100 kí tự hoặc 1 hình ảnh trong mô tả sản phẩm</p>
                    </a>
                    <a
                      href="#ad-thuonghieu"
                      className="optimizer-card-task-item"
                    >
                      {stData.trademark ?
                        <i data-v-10cfbc5e="" className="eds-icon icon-finished">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path
                              fillRule="evenodd"
                              d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M11.1464466,5.92870864 L7.097234,9.97792125 L4.85355339,7.73424065 C4.65829124,7.5389785 4.34170876,7.5389785 4.14644661,7.73424065 C3.95118446,7.92950279 3.95118446,8.24608528 4.14644661,8.44134743 L6.7436806,11.0385814 C6.93894275,11.2338436 7.25552524,11.2338436 7.45078739,11.0385814 L11.8535534,6.63581542 C12.0488155,6.44055327 12.0488155,6.12397078 11.8535534,5.92870864 C11.6582912,5.73344649 11.3417088,5.73344649 11.1464466,5.92870864 Z"
                            ></path>
                          </svg>
                        </i>
                        :
                        <i data-v-10cfbc5e="" className="eds-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path
                              fillRule="evenodd"
                              d="M8,1 C11.8659932,1 15,4.13400675 15,8 C15,11.8659932 11.8659932,15 8,15 C4.13400675,15 1,11.8659932 1,8 C1,4.13400675 4.13400675,1 8,1 Z M11.1464466,5.92870864 L7.097234,9.97792125 L4.85355339,7.73424065 C4.65829124,7.5389785 4.34170876,7.5389785 4.14644661,7.73424065 C3.95118446,7.92950279 3.95118446,8.24608528 4.14644661,8.44134743 L6.7436806,11.0385814 C6.93894275,11.2338436 7.25552524,11.2338436 7.45078739,11.0385814 L11.8535534,6.63581542 C12.0488155,6.44055327 12.0488155,6.12397078 11.8535534,5.92870864 C11.6582912,5.73344649 11.3417088,5.73344649 11.1464466,5.92870864 Z"
                            ></path>
                          </svg>
                        </i>
                      }
                      <p data-v-10cfbc5e="" className="item-content">Thêm thương hiệu</p>
                    </a>
                  </div>
                </div>
              </div>
              <div data-v-713c1a4c="" className="education-card-wrapper product-education-card">
                <div data-v-713c1a4c="" className="education-card" style={{ maxHeight: "210px" }}>
                  <div data-v-713c1a4c="" className="education-card-top">
                    <i data-v-713c1a4c="" className="eds-icon education-card-bg">
                      <svg viewBox="0 0 34 53" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#a)" fillRule="evenodd" clipRule="evenodd">
                          <path
                            d="M23.703 5.997c-6.371-3.935-14.518-1.6-18.197 5.216-3.623 6.714-1.122 14.722 5.297 18.686 1.3.803 2.366 2.152 3.255 3.865.893 1.72 1.656 3.903 2.309 6.509l.272 1.086 11.513-3.3-.273-1.086c-.652-2.606-1.011-4.904-1.042-6.872-.031-1.959.262-3.697 1.012-5.088 3.837-7.11 2.144-15.13-4.146-19.016ZM3.078 9.713C7.53 1.463 17.392-1.364 25.105 3.4c7.793 4.814 9.688 14.748 5.173 23.114-.406.752-.663 1.889-.637 3.538.025 1.639.33 3.68.947 6.145l.998 3.985-16.93 4.853-.998-3.985c-.617-2.465-1.308-4.396-2.052-5.829-.748-1.442-1.502-2.288-2.205-2.723-7.562-4.67-10.83-14.431-6.323-22.784Zm15.287 39.984 12.19-3.494.725 2.898-12.19 3.494-.725-2.898Z"
                          ></path>
                          <path d="m28.599 34.05-14.221 4.076-.726-2.898 14.221-4.076.726 2.898Z"></path>
                        </g>
                        <defs>
                          <clipPath><path d="M0 0h34v53H0z"></path></clipPath>
                        </defs>
                      </svg>
                    </i>
                    <p data-v-713c1a4c="" className="education-card-tips">Gợi ý</p>
                  </div>
                  <p data-v-713c1a4c="" className="education-card-title">Ngành hàng</p>
                  <div data-v-713c1a4c="" className="education-card-scroll">
                    <div data-v-713c1a4c="" className="education-card-scroll-content">
                      <div data-v-713c1a4c="" className="src-components-education---education-card-content--25sL8">
                        <p>- Việc đăng tải sản phẩm đúng ngành hàng giúp Người mua dễ dàng tìm thấy sản phẩm của Shop khi đang tìm kiếm trong ngành hàng đó.</p>
                        <p>
                          - Người bán có thể dễ dàng tìm thấy ngành hàng phù hợp cho sản phẩm của Shop tại <Link to="/" target="_blank"><strong>Danh sách ngành hàng</strong></Link>.
                        </p>
                        <p>
                          - Tham khảo hướng dẫn chọn danh mục ngành hàng cho sản phẩm <Link to="/" target="_blank"><strong>tại đây</strong></Link>.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="product-edit__right">
              <div className="preview-card">
                <div className="preview-card-title">Xem trước</div>
                <div className="preview-card-desc">Chi tiết sản phẩm</div>
                <div className="preview-card-body">
                  <div className="preview-content" style={{ height: "65vh" }}>
                    <div className="eds-scrollbar preview-content-scroll-bar" data-product-preview-scrollbar="">
                      <div className="ovh-y">
                        <div className="eds-scrollbar__wrapper">
                          <div className="eds-scrollbar__content" style={{ position: "relative" }}>
                            <div className="preview-content-scroll-body">
                              <div data-v-f249e38e="" className="preview-media" data-product-preview-field="media">
                                <div data-v-f249e38e="" className="product-images carousel" style={{ aspectRatio: "1 / 1" }}>
                                  <div className="slides" style={{ width: '100%', margin: '0 auto' }}>
                                    <Carousel
                                      autoplay
                                      draggable
                                      arrows
                                    >
                                      {stData.listImage.map((item: any, index: any) => (
                                        <div
                                          className={`product-image-item ${stData.raito === '1:1' ? 'active11' : stData.raito === '3:4' ? 'active34' : ''
                                            }`}
                                          key={index}
                                        >
                                          <img
                                            src={item.thumbUrl}
                                            alt={`Slide ${index + 1}`}
                                          />
                                        </div>
                                      ))}
                                    </Carousel>
                                  </div>
                                </div>
                              </div>
                              <div className="preview-variation" data-product-preview-field="variation">
                                <div>
                                  <div className="variation-title">{stData.variants.length} phân loại có sẵn</div>
                                  <div className="variation-images">
                                    {stData.listImage.map((item: any, index: any) => (
                                      <img
                                        key={index}
                                        src={item.thumbUrl}
                                        alt={`Slide ${index + 1}`}
                                      />
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <div className="preview-price">{stData.price ? mixPrice(stData.price) : '--.---'}</div>
                              <div className="preview-name" data-product-preview-field="name">
                                <div>{stData.name || '---'}</div>
                              </div>
                              {/*v-if*/}
                              <div className="preview-shop-info">
                                <div><img src="/product2.jfif" alt='product' className="avatar" /></div>
                                <div className="info"><div className="shop-name">wifichuyendung</div></div>
                                <div className="action">
                                  <button type="button" className="eds-button eds-button--primary eds-button--small eds-button--outline disabled" disabled={true}><span>Xem</span></button>
                                </div>
                              </div>
                              <div className="preview-specification" data-product-preview-field="attributes">
                                <div className="label">Thông tin chi tiết</div>
                                <div className="value">
                                  <div className="attr-display-name">Thương hiệu</div>
                                  <i className="eds-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                      <path
                                        d="M9.18933983,8 L5.21966991,11.9696699 C4.9267767,12.2625631 4.9267767,12.7374369 5.21966991,13.0303301 C5.51256313,13.3232233 5.98743687,13.3232233 6.28033009,13.0303301 L10.7803301,8.53033009 C11.0732233,8.23743687 11.0732233,7.76256313 10.7803301,7.46966991 L6.28033009,2.96966991 C5.98743687,2.6767767 5.51256313,2.6767767 5.21966991,2.96966991 C4.9267767,3.26256313 4.9267767,3.73743687 5.21966991,4.03033009 L9.18933983,8 Z"
                                      ></path>
                                    </svg>
                                  </i>
                                </div>
                                {/*v-if*/}
                              </div>
                              <div className="preview-description" data-product-preview-field="description">
                                <div className="title">Mô tả</div>
                                {stData.description && stData.description.length > 0 ?
                                  <div className="description-content" dangerouslySetInnerHTML={{ __html: stData.description }}></div>
                                  :
                                  <div className="description-skeleton">
                                    <div className="skeleton"></div>
                                    <div className="skeleton"></div>
                                    <div className="skeleton half"></div>
                                    <img src="/hidden-product.png" alt='product' className="desc-image" />
                                  </div>
                                }

                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="preview-bottom-bar">
                      <div className="bottom-bar-left">
                        <div className="bottom-bar-button chat-now">
                          <i className="eds-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
                              <path
                                d="M20.69 16.36a1.73 1.73 0 1 1 1.73-1.73 1.73 1.73 0 0 1-1.73 1.73Zm-6.91 0a1.73 1.73 0 1 1 1.73-1.73 1.73 1.73 0 0 1-1.73 1.73Zm-6.91 0a1.73 1.73 0 1 1 1.73-1.73 1.73 1.73 0 0 1-1.73 1.73Zm20.7-6.48A11.47 11.47 0 0 0 26 9.06a10.55 10.55 0 0 1 1.17 2.63 8.46 8.46 0 0 1 1.28 1.15 6.74 6.74 0 0 1 1.82 4.53 7.32 7.32 0 0 1-3.95 6.2l-.1.06v3.2L22.48 25H21c-.37 0-.74 0-1.1-.06a15.42 15.42 0 0 1-3.29 1 12.33 12.33 0 0 0 2 .55 12.84 12.84 0 0 0 2.42.23c.37 0 .76 0 1.18-.06L28 29.41v-4.83a8.82 8.82 0 0 0 4-7.22 8.94 8.94 0 0 0-4.42-7.48Zm-.39 1.8A10.55 10.55 0 0 0 26 9.06 14.3 14.3 0 0 0 13.78 2.8C6.15 2.8 0 8 0 14.48a11.09 11.09 0 0 0 5.18 9.11v5.91l7.07-3.42c.51 0 1 .08 1.56.08a16.31 16.31 0 0 0 2.87-.26 15.42 15.42 0 0 0 3.29-1c4.51-1.9 7.63-5.85 7.63-10.42a10 10 0 0 0-.42-2.8ZM16.86 24.15a14.43 14.43 0 0 1-2.9.33h-1.9L6.87 27v-4.36a9.59 9.59 0 0 1-5.18-8.16c0-5.53 5.41-10 12.09-10a13.13 13.13 0 0 1 9.43 3.75 9.88 9.88 0 0 1 1.62 2.2 8.54 8.54 0 0 1 1 4.06c.04 4.63-3.83 8.51-8.97 9.66Z"
                              ></path>
                            </svg>
                          </i>
                          {/* <div className="button-text">{{ $t('sl_text_chat_now') }}</div> */}
                        </div>
                        <div className="bottom-bar-button add-to-cart">
                          <i className="eds-icon">
                            <svg viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg">
                              <path d="M8.32 5.68h.872v1.598h1.743v.872H9.192v1.599H8.32v-1.6H6.576v-.871H8.32V5.679Z"></path>
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M2.485 2.482H.326V1.61h2.82l.735 2.616h9.816a.436.436 0 0 1 .42.556l-1.745 6.104a.436.436 0 0 1-.42.316H5.269a.436.436 0 0 1-.42-.318L2.485 2.482Zm1.641 2.616 1.472 5.232h6.026l1.495-5.232H4.126Z"
                              ></path>
                              <path d="M6.72 12.946a.727.727 0 1 1-1.452 0 .727.727 0 0 1 1.453 0ZM11.953 12.946a.727.727 0 1 1-1.453 0 .727.727 0 0 1 1.453 0Z"></path>
                              <path d="M8.32 5.68h.872v1.598h1.743v.872H9.192v1.599H8.32v-1.6H6.576v-.871H8.32V5.679Z"></path>
                              <path
                                clipRule="evenodd"
                                d="M2.485 2.482H.326V1.61h2.82l.735 2.616h9.816a.436.436 0 0 1 .42.556l-1.745 6.104a.436.436 0 0 1-.42.316H5.269a.436.436 0 0 1-.42-.318L2.485 2.482Zm1.641 2.616 1.472 5.232h6.026l1.495-5.232H4.126Z"
                              ></path>
                              <path d="M6.72 12.946a.727.727 0 1 1-1.452 0 .727.727 0 0 1 1.453 0ZM11.953 12.946a.727.727 0 1 1-1.453 0 .727.727 0 0 1 1.453 0Z"></path>
                            </svg>
                          </i>
                          {/* <div className="button-text">{{ $t('sl_text_add_to_cart') }}</div> */}
                        </div>
                      </div>
                      <div className="bottom-bar-right">
                        <div className="bottom-bar-button"><div className="button-text">Mua Ngay</div></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="preview-card-footer">Hình ảnh có tính chất tham khảo, không phải hình ảnh cuối cùng Người mua thấy.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LayoutNoneMenuLeft >
  )
}
export default ProductAdd

