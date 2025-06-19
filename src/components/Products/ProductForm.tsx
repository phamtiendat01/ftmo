import React, { useEffect, useState } from "react";
import './ProductForm.scss'
import type { InputRef } from 'antd';
import { Image } from 'antd';
import {
  Form,
  Input,
  Select,
  Button,
  Upload,
  Typography,
  Radio,
  Modal,
  message,
  Divider,
  InputNumber,
  Checkbox,
  Space,
  Row,
  Col,
  Switch,
  Tooltip,
} from "antd";
import {
  VideoCameraOutlined,
  DeleteOutlined,
  PictureOutlined,
  RightOutlined,
} from "@ant-design/icons";
import { PlusOutlined } from "@ant-design/icons";
import type { UploadFile } from 'antd/es/upload/interface';
import type { RadioChangeEvent } from "antd";
import VariantManager from './VariantManager';
import ShippingSection from './ShippingSection';
import { on } from "events";
import { mixGetV2, mixUploadImage, mixUploadVideo } from "services/mixin";

const { Option } = Select;
const { Search } = Input;
const { TextArea } = Input;
const { Title } = Typography;
let index = 0;

interface ScrollToSectionFn {
  (id: string): void;
}

interface ProductFormProps {
  imageRatio: string;
  setImageRatio: (value: string) => void;
  onChangeData: (data: any, type: string) => void;
  stData: any;
}

const scrollToSection: ScrollToSectionFn = (id) => {
  const el: HTMLElement | null = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

function ProductForm({ imageRatio, setImageRatio, onChangeData, stData }: ProductFormProps) {
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState("basic-info");
  const [showVariantManager, setShowVariantManager] = useState(false);

  const [classification1, setClassification1] = useState<string | null>(null);
  const [classification2, setClassification2] = useState<string | null>(null);

  const [classification1Values, setClassification1Values] = useState<string[]>([]);
  const [classification2Values, setClassification2Values] = useState<string[]>([]);
  interface ProductFormValues {
    image_ratio: string;
    images?: any;
    video?: any;
    name: string;
    category: string;
    description?: string;
  }

  const handleConfirm = (action: string, onOk: () => void) => {
    Modal.confirm({
      title: 'Xác nhận hành động',
      content: `Bạn có chắc chắn muốn "${action}" không?`,
      okText: 'Xác nhận',
      cancelText: 'Hủy',
      centered: true,
      onOk,
      okButtonProps: {
        style: {
          backgroundColor: '#BF9B30',
          borderColor: '#BF9B30',
        },
      },
    });
  };

  const handleFormCancel = () => {
    handleConfirm('hủy thay đổi', () => {
      message.success('Đã hủy thay đổi');
      // Reset form hoặc điều hướng...
    });
  };

  const handleSaveHidden = () => {
    handleConfirm('lưu và ẩn sản phẩm', () => {
      message.success('Đã lưu và ẩn');
      // Gọi API lưu với trạng thái ẩn
    });
  };

  const handleSaveShow = () => {
    onChangeData({}, 'prodCreate');
    // form.submit();
    // handleConfirm('lưu và hiển thị sản phẩm', () => {
    //   message.success('Đã lưu và hiển thị');
    //   // Gọi API lưu với trạng thái hiển thị
    //   // hoặc submit form
    // });
  };

  const onFinish = (values: ProductFormValues) => {
    console.log("Submitted:", values);
  };

  // Bắt sự kiện scroll để cập nhật tab active theo section đang hiển thị
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["basic-info", "tt-chitiet", "sales-info", "shipping", "other-info"];
      for (let section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Kiểm tra section đang nằm trong viewport (điều kiện có thể tùy chỉnh)
          if (rect.top <= 100 && rect.bottom > 100) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Khi click tab thì set active và scroll tới section
  const onTabClick = (id: string) => {
    setActiveTab(id);
    scrollToSection(id);
  };

  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const handleChange = ({ fileList: newFileList }: { fileList: UploadFile[] }) => {
    if (newFileList.length <= 9) {
      setFileList(newFileList);
      uploadFiles(newFileList);
      onChangeData({ key: 'listImage', value: newFileList }, 'prod')
    } else {
      message.warning("Chỉ được phép thêm tối đa 9 hình ảnh");
    }
  };

  const uploadFiles = (files: UploadFile[]) => {
    const temp = stData.obUploadlistImage || {} as any;
    files.map((val: any) => {
      if (!temp[val.uid]) {
        mixUploadImage(val.originFileObj).then(data => {
          if (data) {
            temp[val.uid] = {
              id: data.id,
              url: data.original_url,
            };
            onChangeData({ key: 'obUploadlistImage', value: temp }, 'prod');
          }
        });
      }
      return true
    })
  }

  const handleRemove = (file: UploadFile) => {
    // const newFileList = fileList.filter((item) => item.uid !== file.uid);
    // onChangeData({key: 'listImage', value: newFileList }, 'prod')
    setFileList((prev) => prev.filter((item) => item.uid !== file.uid));
    const temp = stData.obUploadlistImage || {} as any;
    if (temp[file.uid]) {
      delete temp[file.uid];
      onChangeData({ key: 'obUploadlistImage', value: temp }, 'prod');
    }
    return true;
  };

  const handleRatioChange = (e: RadioChangeEvent) => {
    const value = e.target.value;
    onChangeData({ key: 'raito', value }, 'prod');
    setImageRatio(value);
  };

  interface CoverImage {
    url: string;
    file: File;
  }
  interface CoverImageSize {
    url: string;
    file: File;
  }
  const [coverImage, setCoverImage] = useState<CoverImage | null>(null);
  const [coverImageSize, setCoverImageSize] = useState<CoverImageSize | null>(null);
  const [showDelete, setShowDelete] = useState(false);
  const [showDeleteSize, setShowDeleteSize] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const fileInputRefSize = useRef<HTMLInputElement | null>(null);

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCoverImage({ url, file });
    mixUploadImage(file).then(data => {
      if (data) {
        onChangeData({
          key: 'coverImage', value: {
            id: data.id,
            url: data.original_url,
          }
        }, 'prod');
      } else {
        message.error('Tải ảnh bìa lên thất bại');
      }
    });
  };

  const handleCoverChangeSize = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCoverImageSize({ url, file });
    onChangeData({ key: 'coverImageSize', value: file }, 'prod');
  };

  interface ProductVideo {
    file: File;
    url: string;
  }
  const [productVideo, setProductVideo] = useState<ProductVideo | null>(null);
  const [showVideoDelete, setShowVideoDelete] = useState(false);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setProductVideo({ file, url });
    mixUploadVideo(file).then(data => {
      if (data) {
        onChangeData({
          key: 'video', value: {
            id: data.id,
            url: data.original_url,
          }
        }, 'prod');
      }
    });
    onChangeData({ key: 'video', value: file }, 'prod');
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  const onSearch = (value: string) => {
    console.log('Search:', value);
  };

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
    // Handle the selected categories
    onChangeData({
      key: 'category',
      value: [
        pickTree0?.id,
        pickTree1?.id,
        pickTree2?.id,
        pickTree3?.id,
        pickTree4?.id,
      ].filter(Boolean).join(','),
    }, 'prod');
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    // Reset selected categories
    setPickTree0({});
    setPickTree1({});
    setPickTree2({});
    setPickTree3({});
    setPickTree4({});
  };

  const [items, setItems] = useState(['jack', 'lucy']);
  const [name, setName] = useState('');
  const inputRef = useRef<InputRef>(null);

  const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const addItem = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    setItems([...items, name || `New item ${index++}`]);
    setName('');
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [previewTitle, setPreviewTitle] = useState('');

  const handlePreview = async (file: any) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }

    setPreviewImage(file.url || file.preview);
    setPreviewVisible(true);
    setPreviewTitle(file.name || file.url!.substring(file.url!.lastIndexOf('/') + 1));
  };

  const getBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });

  const [catTree, setCatTree] = useState<any[]>([]);
  const getTreeData = async () => {
    const res = await mixGetV2('/categories/tree?page=1&limit=1000&site_id=343')
    if (res.status) {
      setCatTree(res.data);
    }
  }

  const [trademarks, setTrademarks] = useState<any[]>([]);
  const getTrademarkData = async () => {
    const res = await mixGetV2('/trademarks?page=1&limit=1000&site_id=343')
    if (res.status) {
      setTrademarks(res.data.items);
    }
  }

  const [origins, setOrigins] = useState<any[]>([]);
  const getOriginData = async () => {
    const res = await mixGetV2('/origins?page=1&limit=1000&site_id=343')
    if (res.status) {
      setOrigins(res.data.items);
    }
  }

  const [suppliers, setSuppliers] = useState<any[]>([]);
  const getSupplierData = async () => {
    const res = await mixGetV2('/suppliers?page=1&limit=1000&site_id=343')
    if (res.status) {
      setSuppliers(res.data.items);
    }
  }
  useEffect(() => {
    getTreeData();
    getTrademarkData();
    getOriginData();
    getSupplierData();
  }, []);

  const [pickTree0, setPickTree0] = useState({} as any);
  const [pickTree1, setPickTree1] = useState({} as any);
  const [pickTree2, setPickTree2] = useState({} as any);
  const [pickTree3, setPickTree3] = useState({} as any);
  const [pickTree4, setPickTree4] = useState({} as any);

  const [aceiveTree1, setAceiveTree1] = useState({} as any);
  return (
    <div className="bg-[#f5f5f5] min-h-screen t-content-form">
      {/* Navigation Tabs */}
      <div className="bg-ffffff">
        <div className="t-scroll-tab flex bg-white sticky top-0 z-20">
          <div
            onClick={() => onTabClick("basic-info")}
            className={`item-tab ${activeTab === "basic-info" ? "active" : ""}`}
          >
            Thông tin cơ bản
          </div>
          <div
            onClick={() => onTabClick("tt-chitiet")}
            className={`item-tab ${activeTab === "tt-chitiet" ? "active" : ""}`}
          >
            Thông tin chi tiết
          </div>
          <div
            onClick={() => onTabClick("sales-info")}
            className={`item-tab ${activeTab === "sales-info" ? "active" : ""}`}
          >
            Thông tin bán hàng
          </div>
          <div
            onClick={() => onTabClick("shipping")}
            className={`item-tab ${activeTab === "shipping" ? "active" : ""}`}
          >
            Vận chuyển
          </div>
          <div
            onClick={() => onTabClick("other-info")}
            className={`item-tab ${activeTab === "other-info" ? "active" : ""}`}
          >
            Thông tin khác
          </div>
        </div>
      </div>

      {/* Section: Thông tin cơ bản */}
      <div id="basic-info"></div>
      <div className="product-detail-panel">
        <div className="max-w-[1200px] mx-auto mt-4">
          <Title level={4} style={{ color: "#BF9B30" }}>
            Thông tin cơ bản
          </Title>

          <Form layout="vertical" form={form} onFinish={onFinish}>
            <div id="ad-3-img">
              <Form.Item className="mb-8px" label="Hình ảnh sản phẩm" rules={[{ required: true, message: "Vui lòng nhập hình sản phẩm" }]} name="image_ratio" initialValue="1:1">
                <Radio.Group value={stData.raito} onChange={(e) => {
                  onChangeData({ key: 'raito', value: e.target.value }, 'prod');
                }}>
                  <Radio value="1:1">Hình ảnh tỷ lệ 1:1</Radio>
                  <Radio value="3:4">Hình ảnh tỷ lệ 3:4</Radio>
                </Radio.Group>
              </Form.Item>
            </div>

            <Form.Item rules={[{ required: true, message: "Vui lòng nhập hình sản phẩm" }]} label="" name="images">
              <Upload
                className={`custom-upload-78 ${stData.raito === '1:1' ? 'active11' : stData.raito === '3:4' ? 'active34' : ''
                  }`}
                listType="picture-card"
                fileList={fileList}
                onChange={handleChange}
                onRemove={handleRemove}
                showUploadList={{ removeIcon: <DeleteOutlined /> }}
                beforeUpload={() => false}
                multiple
                onPreview={handlePreview}
              >
                {fileList.length >= 9 ? null : (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                    }}
                  >
                    <PictureOutlined style={{ fontSize: 23, color: "#BF9B30" }} />
                    <div style={{ fontSize: 12, color: "#BF9B30" }}>Thêm hình ảnh ({fileList.length}/9)</div>
                  </div>
                )}
              </Upload>

              <Modal
                visible={previewVisible}
                title={previewTitle}
                footer={null}
                onCancel={() => setPreviewVisible(false)}
              >
                <img alt="example" style={{ width: '100%' }} src={previewImage} />
              </Modal>
            </Form.Item>

            <Form.Item label="Ảnh bìa" rules={[{ required: true, message: "Vui lòng nhập hình sản phẩm" }]} name="images">
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  className="img-anhbia"
                  onClick={() => !coverImage && fileInputRef.current?.click()}
                  onMouseEnter={() => setShowDelete(true)}
                  onMouseLeave={() => setShowDelete(false)}
                >
                  {coverImage ? (
                    <>
                      <Image
                        src={coverImage.url}
                        alt="Ảnh bìa"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          pointerEvents: "none",
                        }}
                        preview={true}
                      />
                      {/* <div
                        className="overlay"
                        onClick={(e) => {
                          e.stopPropagation(); // không mở file input
                          setCoverImage(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                          }
                        }}
                      >
                        <DeleteOutlined style={{ color: "#ffffff", fontSize: 16 }} />
                      </div> */}
                      <Tooltip title="Xóa ảnh">
                        <DeleteOutlined
                          onClick={(e) => {
                            e.stopPropagation(); // không mở file input
                            setCoverImage(null);
                            onChangeData({ key: 'coverImage', value: null }, 'prod');
                            if (fileInputRef.current) {
                              fileInputRef.current.value = "";
                            }
                          }}
                          style={{
                            position: 'absolute',
                            top: 2,
                            right: 2,
                            fontSize: 14,
                            color: '#BF9B30',
                            backgroundColor: '#fff',
                            borderRadius: '50%',
                            padding: 4,
                            cursor: 'pointer',
                            boxShadow: '0 0 4px rgba(0,0,0,0.2)',
                          }}
                        />
                      </Tooltip>
                    </>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                      }}
                    >
                      <PictureOutlined style={{ fontSize: 23, color: "#BF9B30" }} />
                      <div style={{ fontSize: 12, color: "#BF9B30", textAlign: 'center' }}>(0/1)</div>
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleCoverChange}
                  />
                </div>

                <ul style={{ fontSize: 12, color: "#666", paddingLeft: '16px' }}>
                  <li style={{ margin: 0 }}>Tải lên hình ảnh 1:1.</li>
                  <li style={{ margin: 0 }}>
                    Ảnh bìa sẽ được hiển thị tại các trang Kết quả tìm kiếm, Gợi ý hôm nay,...<br />
                    Việc sử dụng ảnh bìa đẹp sẽ thu hút thêm lượt truy cập vào sản phẩm của bạn.
                  </li>
                </ul>
              </div>
            </Form.Item>

            <div id="ad-video">
              <Form.Item label="Video sản phẩm" name="video" rules={[{ required: true, message: "Vui lòng nhập video sản phẩm" }]}>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  {!productVideo ? (
                    <>
                      <Button
                        icon={<VideoCameraOutlined />}
                        onClick={() => videoInputRef.current?.click()}
                      >
                        Thêm video
                      </Button>
                      <input
                        type="file"
                        accept="video/*"
                        ref={videoInputRef}
                        style={{ display: "none" }}
                        onChange={handleVideoChange}
                      />
                    </>
                  ) : (
                    <div
                      style={{
                        position: "relative",
                        width: 200,
                        height: 112,
                        border: "1px solid #d9d9d9",
                        borderRadius: 4,
                        overflow: "hidden",
                        backgroundColor: "#f5f5f5",
                        cursor: "pointer",
                      }}
                      onMouseEnter={() => setShowVideoDelete(true)}
                      onMouseLeave={() => setShowVideoDelete(false)}
                    >
                      <video
                        src={productVideo.url}
                        controls
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                      {showVideoDelete && (
                        <div
                          style={{
                            position: "absolute",
                            top: 4,
                            right: 4,
                            backgroundColor: "rgba(0,0,0,0.5)",
                            color: "white",
                            padding: 4,
                            borderRadius: 4,
                            cursor: "pointer",
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setProductVideo(null);
                            onChangeData({ key: 'video', value: null }, 'prod');
                            if (videoInputRef.current) {
                              videoInputRef.current.value = "";
                            }
                          }}
                        >
                          <DeleteOutlined />
                        </div>
                      )}
                    </div>
                  )}
                  <ul style={{ fontSize: 12, color: "#666", paddingLeft: '16px' }}>
                    <li>Kích thước tối đa 30Mb, độ phân giải không vượt quá 1280x1280px</li>
                    <li>Độ dài: 10s-60s</li>
                    <li>Định dạng: MP4</li>
                    <li>Lưu ý: sản phẩm có thể hiển thị trong khi video đang được xử lý. Video sẽ tự động hiển thị sau khi đã xử lý thành công.</li>
                  </ul>
                </div>
              </Form.Item>
            </div>

            <div id="ad-namesp">
              <Form.Item label="Tên sản phẩm" name="name" rules={[{ required: true, message: "Vui lòng nhập tên sản phẩm" }]}>
                <Input onChange={(e) => onChangeData({ key: 'name', value: e.target.value }, 'prod')} maxLength={120} placeholder="Tên sản phẩm + Thương hiệu + Model + Thông số kỹ thuật" />
              </Form.Item>
            </div>

            <Form.Item label="Ngành hàng" name="category">
              <Input placeholder="Chọn ngành hàng" value={[
                pickTree0?.name,
                pickTree1?.name,
                pickTree2?.name,
                pickTree3?.name,
                pickTree4?.name,
              ]
                .filter(Boolean)
                .join(' > ')} onClick={showModal} />

              <Modal
                title="Chọn Ngành Hàng"
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                footer={[
                  <Button key="cancel" onClick={handleCancel}>Hủy</Button>,
                  <Button key="confirm" type="primary" style={{ backgroundColor: '#BF9B30', border: 'none' }} onClick={handleOk}>Xác nhận</Button>,
                ]}
                width={1000}
                className='t-modal-category'
                centered
              >
                <div className="category-search-box">
                  <Search placeholder="Vui lòng nhập tối thiểu 1 ký tự." onSearch={onSearch} style={{ width: 260 }} />
                  <div className="category-columns">
                    <ul className="column">
                      {
                        catTree.map((item, index) => (
                          <li key={item.id} className={`${pickTree0.id === item.id ? 'active' : ''}`} onClick={() => {
                            setPickTree0(item);
                            setPickTree1({});
                            setPickTree2({});
                            setPickTree3({});
                            setPickTree4({});
                          }}>
                            {item.name}
                            {item.children && item.children.length > 0 &&
                              <RightOutlined style={{ fontSize: 14 }} />
                            }
                          </li>
                        ))
                      }
                    </ul>

                    {pickTree0.children && pickTree0.children.length > 0 &&
                      <ul className="column">
                        {
                          pickTree0.children.map((item: any) => (
                            <li key={item.id} className={`${pickTree1.id === item.id ? 'active' : ''}`} onClick={() => {
                              setPickTree1(item);
                              setPickTree2({});
                              setPickTree3({});
                              setPickTree4({});
                            }}>
                              {item.name}
                              {item.children && item.children.length > 0 &&
                                <RightOutlined style={{ fontSize: 14 }} />
                              }
                            </li>
                          ))
                        }
                      </ul>
                    }

                    {pickTree1.children && pickTree1.children.length > 0 &&
                      <ul className="column">
                        {
                          pickTree1.children.map((item: any) => (
                            <li key={item.id} className={`${pickTree2.id === item.id ? 'active' : ''}`} onClick={() => {
                              setPickTree2(item);
                              setPickTree3({});
                              setPickTree4({});
                            }}>
                              {item.name}
                              {item.children && item.children.length > 0 &&
                                <RightOutlined style={{ fontSize: 14 }} />
                              }
                            </li>
                          ))
                        }
                      </ul>
                    }

                    {pickTree2.children && pickTree2.children.length > 0 &&
                      <ul className="column">
                        {
                          pickTree2.children.map((item: any) => (
                            <li key={item.id} className={`${pickTree3.id === item.id ? 'active' : ''}`} onClick={() => {
                              setPickTree3(item);
                              setPickTree4({});
                            }}>
                              {item.name}
                              {item.children && item.children.length > 0 &&
                                <RightOutlined style={{ fontSize: 14 }} />
                              }
                            </li>
                          ))
                        }
                      </ul>
                    }

                    {pickTree3.children && pickTree3.children.length > 0 &&
                      <ul className="column">
                        {
                          pickTree3.children.map((item: any) => (
                            <li key={item.id} className={`${pickTree4.id === item.id ? 'active' : ''}`} onClick={() => {
                              setPickTree4(item);
                            }}>
                              {item.name}
                            </li>
                          ))
                        }
                      </ul>
                    }
                  </div>
                </div>
                <div style={{ marginTop: 20 }}>
                  Đã chọn: <span style={{ color: '#BF9B30', fontWeight: 'bold' }}>
                    {[
                      pickTree0?.name,
                      pickTree1?.name,
                      pickTree2?.name,
                      pickTree3?.name,
                      pickTree4?.name,
                    ]
                      .filter(Boolean)
                      .join(' > ')}
                  </span>
                </div>
              </Modal>
            </Form.Item>

            <div id="ad-description">
              <Form.Item label="Mô tả sản phẩm" name="description">
                <TextArea
                  placeholder="Mô tả chi tiết sản phẩm, thông số kỹ thuật, cách dùng, v.v."
                  autoSize={{ minRows: 9, maxRows: 26 }}
                  maxLength={3000}
                  onChange={(e) => onChangeData({ key: 'description', value: e.target.value }, 'prod')}
                />
              </Form.Item>
            </div>
          </Form>
        </div>
      </div>

      {/* Section: Thông tin chi tiết */}
      <div id="tt-chitiet"></div>
      <div id="ad-thuonghieu">
        <div className="product-detail-panel">
          <div className="max-w-[1200px] mx-auto mt-4">
            <Form
              form={form}
              layout="vertical"
              style={{ maxWidth: 1200, margin: "0 auto" }}
            >
              {/* Thông tin chi tiết */}
              <Title level={4} style={{ color: "#BF9B30" }}>
                Thông tin chi tiết
              </Title>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Thương hiệu"
                    name="brand"
                    rules={[{ required: true, message: 'Vui lòng chọn' }]}
                  >
                    <Select
                      showSearch
                      placeholder="Chọn thương hiệu"
                      onChange={(value) => onChangeData({ key: 'trademark', value }, 'prod')}
                      dropdownRender={(menu) => (
                        <>
                          {menu}
                          <div
                            className="eds-select_footer"
                            style={{ padding: '8px', textAlign: 'center', borderTop: '1px solid #eee' }}
                          >
                            <div style={{ fontSize: 12 }}>
                              Không có trong danh sách?{' '}
                              <span
                                className="footer-link"
                                style={{ color: '#1890ff', cursor: 'pointer' }}
                                onClick={() => {
                                  // Xử lý khi người dùng muốn thêm thương hiệu mới
                                  console.log('Thêm thương hiệu mới');
                                }}
                              >
                                Nhấn vào để thêm thương hiệu của bạn
                              </span>
                            </div>
                          </div>
                        </>
                      )}
                    >
                      {trademarks.map((item) => (
                        <Option key={item.id} value={item.id}>
                          {item.name}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Xuất xứ" name="itemType">
                    <Select showSearch placeholder="Chọn xuất xứ" onChange={(value) => onChangeData({ key: 'origin', value }, 'prod')}>
                      {
                        origins.map((item) => (
                          <Option key={item.id} value={item.id}>
                            {item.name}
                          </Option>
                        ))
                      }
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Nhà cung cấp"
                    name="antennaType"
                  >
                    <Select
                      showSearch
                      placeholder="Chọn nhà cung cấp"
                      style={{ height: '38px' }}
                      onChange={(value) => onChangeData({ key: 'supplier', value }, 'prod')}
                    >
                      {
                        suppliers.map((item) => (
                          <Option key={item.id} value={item.id}>
                            {item.name}
                          </Option>
                        ))
                      }
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Chất liệu"
                    name="antennaType"
                  >
                    <Select
                      showSearch
                      placeholder="Chọn loại chất liệu"
                      mode="multiple"
                      allowClear
                      style={{ height: '38px' }}
                    >
                      <Option value="router">Router</Option>
                      <Option value="modem">Modem</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Cropped Top"
                    name="maxSpeed"
                  >
                    <Select showSearch placeholder="Vui lòng chọn">
                      <Option value="router">Có</Option>
                      <Option value="modem">Không</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Petite"
                    name="petite"
                  >
                    <Select showSearch placeholder="Vui lòng chọn">
                      <Option value="router">Có</Option>
                      <Option value="modem">Không</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Mẫu"
                    name="mau"
                  >
                    <Select
                      showSearch
                      placeholder="Vui lòng chọn"
                      mode="multiple"
                      allowClear
                      style={{ height: '38px' }}
                    >
                      <Option value="router">Router</Option>
                      <Option value="modem">Modem</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Mùa"
                    name="mua"
                  >
                    <Select
                      showSearch
                      placeholder="Vui lòng chọn"
                      allowClear
                      style={{ height: '38px' }}
                      dropdownRender={menu => (
                        <>
                          {menu}
                          <Divider style={{ margin: '8px 0' }} />
                          <Space style={{ padding: '0 8px 4px' }}>
                            <Input
                              placeholder="Please enter item"
                              ref={inputRef}
                              value={name}
                              onChange={onNameChange}
                              onKeyDown={e => e.stopPropagation()}
                            />
                            <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                              Add item
                            </Button>
                          </Space>
                        </>
                      )}
                      options={[
                        { label: 'Mùa thu', value: 'router' },
                        { label: 'Mùa xuân', value: 'modem1' },
                        { label: 'Mùa hạ', value: 'modem2' },
                        { label: 'Mùa đông', value: 'modem3' },
                        ...items.map(item => ({ label: item, value: item })),
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Phong cách"
                    name="phongcach"
                  >
                    <Select
                      showSearch
                      placeholder="Vui lòng chọn"
                      mode="multiple"
                      allowClear
                      style={{ height: '38px' }}
                      dropdownRender={menu => (
                        <>
                          {menu}
                          <Divider style={{ margin: '8px 0' }} />
                          <Space style={{ padding: '0 8px 4px' }}>
                            <Input
                              placeholder="Please enter item"
                              ref={inputRef}
                              value={name}
                              onChange={onNameChange}
                              onKeyDown={e => e.stopPropagation()}
                            />
                            <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                              Add item
                            </Button>
                          </Space>
                        </>
                      )}
                      options={[
                        { label: 'Mùa thu', value: 'router' },
                        { label: 'Mùa xuân', value: 'modem1' },
                        { label: 'Mùa hạ', value: 'modem2' },
                        { label: 'Mùa đông', value: 'modem3' },
                        ...items.map(item => ({ label: item, value: item })),
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Chiều dài áo"
                    name="chieudaiao"
                  >
                    <Select
                      showSearch
                      placeholder="Vui lòng chọn"
                      mode="multiple"
                      allowClear
                      style={{ height: '38px' }}
                    >
                      <Option value="router">Dài</Option>
                      <Option value="modem">Ngắn</Option>
                      <Option value="modem11">Short</Option>
                      <Option value="modem22">Medium</Option>
                      <Option value="modem33">3/4 Lenght</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Rất lớn"
                    name="ratlon"
                  >
                    <Select
                      showSearch
                      placeholder="Vui lòng chọn"
                      mode="multiple"
                      allowClear
                      style={{ height: '38px' }}
                    >
                      <Option value="router">Có</Option>
                      <Option value="modem">Không</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Tên tổ chức chịu trách nhiệm sản xuất"
                    name="tochuc"
                  >
                    <Select
                      showSearch
                      placeholder="Vui lòng chọn"
                      allowClear
                      style={{ height: '38px' }}
                      dropdownRender={menu => (
                        <>
                          {menu}
                          <Divider style={{ margin: '8px 0' }} />
                          <Space style={{ padding: '0 8px 4px' }}>
                            <Input
                              placeholder="Please enter item"
                              ref={inputRef}
                              value={name}
                              onChange={onNameChange}
                              onKeyDown={e => e.stopPropagation()}
                            />
                            <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                              Add item
                            </Button>
                          </Space>
                        </>
                      )}
                      options={[
                        ...items.map(item => ({ label: item, value: item })),
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Địa chỉ tổ chức chịu trách nhiệm sản xuất"
                    name="diachitochuc"
                  >
                    <Select
                      showSearch
                      placeholder="Vui lòng chọn"
                      allowClear
                      style={{ height: '38px' }}
                      dropdownRender={menu => (
                        <>
                          {menu}
                          <Divider style={{ margin: '8px 0' }} />
                          <Space style={{ padding: '0 8px 4px' }}>
                            <Input
                              placeholder="Please enter item"
                              ref={inputRef}
                              value={name}
                              onChange={onNameChange}
                              onKeyDown={e => e.stopPropagation()}
                            />
                            <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                              Add item
                            </Button>
                          </Space>
                        </>
                      )}
                      options={[
                        ...items.map(item => ({ label: item, value: item })),
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Sản phẩm đặt theo yêu cầu"
                    name="sptheoyeucau"
                  >
                    <Select
                      showSearch
                      placeholder="Vui lòng chọn"
                      allowClear
                      style={{ height: '38px' }}
                    >
                      <Option value="router">Đúng</Option>
                      <Option value="modem">Không</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </div>
        </div>
      </div>

      {/* Section: Thông tin bán hàng */}
      <div id="sales-info"></div>
      <div className="product-detail-panel">
        <div className="max-w-[1200px] mx-auto mt-4">
          <Form
            form={form}
            layout="vertical"
            style={{ maxWidth: 1200, margin: "0 auto" }}
          >
            {/* Thông tin bán hàng */}
            <Title level={4} style={{ color: "#BF9B30" }}>
              Thông tin bán hàng
            </Title>
            <Form.Item label="" className="mb-0">
              <div className="title-input-customer">
                <div className="eds-popover eds-popover--light">
                  <div className="eds-popover__ref">
                    <div className="eds-badge-x">
                      <sup className="eds-badge-x__sup eds-badge-x__sup--pulse"><span></span></sup>
                    </div>
                  </div>
                  <div className="eds-popper eds-popover__popper eds-popover__popper--light with-arrow">
                    <div className="eds-popover__content">
                      <div><p>BEQ đã cung cấp các nhóm phân loại và giá trị phân loại đã được tiêu chuẩn hóa để giúp sản phẩm của bạn được tìm kiếm dễ dàng hơn.</p></div>
                    </div>
                  </div>
                </div>
                <label className="" title="Phân loại hàng">Phân loại hàng</label>
              </div>
            </Form.Item>
            {showVariantManager ? (
              <>
                <Button
                  className="btn-phanloai"
                  type="dashed"
                  htmlType="button"
                  onClick={() => {
                    setShowVariantManager(false)
                    onChangeData({ key: 'showVariantManager', value: false }, 'prod')
                  }}
                  icon={<DeleteOutlined style={{ fontSize: 16 }} />}
                  style={{ marginBottom: 16 }}
                >
                  Đóng phân loại
                </Button>
                <VariantManager
                  classification1={classification1}
                  classification2={classification2}
                  setClassification1={setClassification1}
                  setClassification2={setClassification2}
                  classification1Values={classification1Values}
                  classification2Values={classification2Values}
                  setClassification1Values={setClassification1Values}
                  setClassification2Values={setClassification2Values}
                  onChange={(e: any) => {
                    onChangeData({ key: 'variants', value: e }, 'prod')
                    const temp = stData.obUploadlistImage || {} as any;
                    e.map((val: any) => {
                      if (val.image) {
                        if (!temp[val.image.uid]) {
                          mixUploadImage(val.image).then(data => {
                            if (data) {
                              temp[val.image.uid] = {
                                id: data.id,
                                url: data.original_url,
                              };
                              onChangeData({ key: 'obUploadlistImage', value: temp }, 'prod');
                            }
                          });
                        }
                      }
                      return true
                    })
                  }}
                />
              </>
            ) : (
              <>
                <Button
                  className="btn-phanloai"
                  type="dashed"
                  htmlType="button"
                  onClick={() => {
                    setShowVariantManager(true)
                    onChangeData({ key: 'showVariantManager', value: true }, 'prod')
                  }}
                  icon={<PlusOutlined style={{ fontSize: 16 }} />}
                  style={{ marginBottom: 16 }}
                >
                  Thêm nhóm phân loại
                </Button>
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item label="Giá" name="price" rules={[{ required: true, message: "Vui lòng nhập" }]}>
                      <InputNumber
                        min={0}
                        style={{ width: "100%" }}
                        placeholder="Nhập giá"
                        onChange={(value) => onChangeData({ key: 'price', value }, 'prod')}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Kho hàng" name="stock" rules={[{ required: true, message: "Vui lòng nhập" }]}>
                      <InputNumber
                        min={0}
                        style={{ width: "100%" }}
                        placeholder="Nhập số lượng"
                        onChange={(value) => onChangeData({ key: 'stock', value }, 'prod')}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </>
            )}

            <Form.Item label="Bảng quy đổi kích cỡ" rules={[{ required: true, message: "Vui lòng nhập bảng quy đổi kích cỡ" }]} name="images">
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  className="img-anhbia"
                  onClick={() => !coverImageSize && fileInputRefSize.current?.click()}
                  onMouseEnter={() => setShowDeleteSize(true)}
                  onMouseLeave={() => setShowDeleteSize(false)}
                >
                  {coverImageSize ? (
                    <>
                      <Image
                        src={coverImageSize.url}
                        alt="Ảnh bìa"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          pointerEvents: "none",
                        }}
                        preview={true}
                      />
                      {/* <div
                        className="overlay"
                        onClick={(e) => {
                          e.stopPropagation(); // không mở file input
                          setCoverImage(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                          }
                        }}
                      >
                        <DeleteOutlined style={{ color: "#ffffff", fontSize: 16 }} />
                      </div> */}
                      <Tooltip title="Xóa ảnh">
                        <DeleteOutlined
                          onClick={(e) => {
                            e.stopPropagation(); // không mở file input
                            setCoverImageSize(null);
                            onChangeData({ key: 'coverImageSize', value: null }, 'prod');
                            if (fileInputRefSize.current) {
                              fileInputRefSize.current.value = "";
                            }
                          }}
                          style={{
                            position: 'absolute',
                            top: 2,
                            right: 2,
                            fontSize: 14,
                            color: '#BF9B30',
                            backgroundColor: '#fff',
                            borderRadius: '50%',
                            padding: 4,
                            cursor: 'pointer',
                            boxShadow: '0 0 4px rgba(0,0,0,0.2)',
                          }}
                        />
                      </Tooltip>
                    </>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                      }}
                    >
                      <PictureOutlined style={{ fontSize: 23, color: "#BF9B30" }} />
                      <div style={{ fontSize: 12, color: "#BF9B30", textAlign: 'center' }}>(0/1)</div>
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRefSize}
                    style={{ display: "none" }}
                    onChange={handleCoverChangeSize}
                  />
                </div>

                <ul style={{ fontSize: 12, color: "#666", paddingLeft: '16px' }}>
                  <li style={{ margin: 0 }}>Kích cỡ: tối đa 2Mb, độ phân giải không vượt quá 1280x1280px Định dạng: JPG,PNG</li>
                </ul>
              </div>
            </Form.Item>
          </Form>
        </div>
      </div>

      {/* Section: Vận chuyển */}
      <div id="shipping"></div>
      <div className="product-detail-panel">
        <div className="max-w-[1200px] mx-auto mt-4">
          <ShippingSection onChange={(e: any) => {
            onChangeData({ key: e.key, value: e.value }, 'prod');
          }} />
        </div>
      </div>

      {/* Section: Thông tin khác */}
      <div id="other-info"></div>
      <div className="product-detail-panel">
        <div className="max-w-[1200px] mx-auto mt-4">
          <Form
            form={form}
            layout="vertical"
            style={{ maxWidth: 1200, margin: "0 auto" }}
          >
            {/* Thông tin khác */}
            <Title level={4} style={{ color: "#BF9B30" }}>
              Thông tin khác
            </Title>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item label="Tình trạng" name="condition">
                  <Select placeholder="Chọn tình trạng" onChange={(value) => onChangeData({ key: 'condition', value }, 'prod')}>
                    <Option value="new">Mới</Option>
                    <Option value="used">Đã qua sử dụng</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="SKU sản phẩm" name="sku">
                  <Input placeholder="Mã SKU nếu có" onChange={(e) => onChangeData({ key: 'sku', value: e.target.value }, 'prod')} />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </div>
      </div>

      <div className="ctrl-footer-product-form">
        <Button onClick={handleFormCancel}>Hủy</Button>
        <Button type="default" onClick={handleSaveHidden}>Lưu & Ẩn</Button>
        <Button
          type="primary"
          htmlType="submit"
          style={{ backgroundColor: "#BF9B30", borderColor: "#BF9B30" }}
          onClick={handleSaveShow}
        >
          Lưu & Hiển thị
        </Button>
      </div>
    </div>
  );
};

export default ProductForm;

// Provide a proper implementation of useRef for this file
function useRef<T>(initialValue: T | null): React.MutableRefObject<T | null> {
  return reactUseRef<T | null>(initialValue);
}
function reactUseRef<T>(initialValue: T | null): React.MutableRefObject<T | null> {
  const ref = { current: initialValue };
  return ref;
}

