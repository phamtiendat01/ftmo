import React, { useState } from 'react';
import { Table, Radio, Button, Upload, Image, Modal } from 'antd';
import {
  UploadOutlined,
  VideoCameraOutlined,
  PictureOutlined,
  CloseCircleOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import type { UploadFile } from 'antd/es/upload/interface';

const initialDataSource = [
  {
    key: '1',
    name: 'Áo Polo Lucas Chất Vải Cotton CVC Màu Xanh Lá Phom SlimFit',
    sku: '--',
    color: 'Xanh Lá',
    imageList: [] as UploadFile[],
    coverImage: '',
    video: '',
    colorImage: '',
    imageRatio: '1:1', // lưu tỉ lệ ảnh cho từng dòng
  },
  {
    key: '2',
    name: 'Quần Jeans Ryder Đen Phom Slimfit',
    sku: '--',
    color: 'Đen',
    imageList: [] as UploadFile[],
    coverImage: '',
    video: '',
    colorImage: '',
    imageRatio: '1:1',
  },
];

const ProductTable = () => {
  const [dataSource, setDataSource] = useState(initialDataSource);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  // Cập nhật trường dữ liệu trong dataSource
  const updateField = (key: string, field: string, value: any) => {
    const newData = dataSource.map((item) => {
      if (item.key === key) {
        return { ...item, [field]: value };
      }
      return item;
    });
    setDataSource(newData);
  };

  // Xóa ảnh khỏi imageList
  const removeImageFromList = (key: string, uid: string) => {
    const newData = dataSource.map((item) => {
      if (item.key === key) {
        const newImageList = (item.imageList || []).filter((file) => file.uid !== uid);
        return { ...item, imageList: newImageList };
      }
      return item;
    });
    setDataSource(newData);
  };

  // Xóa video
  const removeVideo = (key: string) => {
    updateField(key, 'video', '');
  };

  // Xử lý thay đổi radio tỉ lệ hình ảnh
  const handleChangeImageRatio = (key: string, e: any) => {
    updateField(key, 'imageRatio', e.target.value);
  };

  const columns = [
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      key: 'name',
      onCell: () => ({ style: { verticalAlign: 'top' } }),
      render: (text: string, record: any) => (
        <div>
          <div>{text}</div>
          <div style={{ color: '#999' }}>SKU sản phẩm: {record.sku}</div>
        </div>
      ),
    },
    {
      title: 'Thông Tin Hình Ảnh',
      key: 'imageInfo',
      render: (_: any, record: any) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Chọn tỉ lệ ảnh */}
          <div style={{ fontWeight: 500 }}>
            Hình ảnh sản phẩm
            <Radio.Group
              style={{ marginLeft: 16 }}
              value={record.imageRatio}
              onChange={(e) => handleChangeImageRatio(record.key, e)}
            >
              <Radio value="1:1">Hình ảnh tỷ lệ 1:1</Radio>
              <Radio value="3:4">Hình ảnh tỷ lệ 3:4</Radio>
            </Radio.Group>
            <a href="#" style={{ marginLeft: 16 }}>
              Ví dụ
            </a>
          </div>

          {/* Upload hình ảnh sản phẩm với class theo tỉ lệ */}
          <Image.PreviewGroup>
            <div
              className={`custom-upload-78 ${record.imageRatio === '1:1'
                ? 'active11'
                : record.imageRatio === '3:4'
                  ? 'active34'
                  : ''
                }`}
              style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
            >
              {(record.imageList || []).map((file: UploadFile) => (
                <div
                  key={file.uid}
                  style={{
                    position: 'relative',
                    border: '1px solid #d9d9d9',
                    borderRadius: 4,
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                >
                  <Image
                    src={file.thumbUrl || file.url}
                    alt=""
                    width={80}
                    preview={{ mask: <EyeOutlined style={{ fontSize: 24, color: 'white' }} /> }}
                  />
                  <CloseCircleOutlined
                    onClick={() => removeImageFromList(record.key, file.uid)}
                    style={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                      fontSize: 20,
                      color: 'red',
                      cursor: 'pointer',
                      background: 'white',
                      borderRadius: '50%',
                    }}
                  />
                </div>
              ))}

              {(record.imageList?.length || 0) < 9 && (
                <Upload
                  multiple
                  listType="picture-card"
                  showUploadList={false}
                  accept="image/*"
                  beforeUpload={(file, fileList) => {
                    const newFiles: UploadFile[] = fileList.map((f) => ({
                      uid: `${Date.now()}-${Math.random()}`,
                      name: f.name,
                      status: 'done',
                      url: URL.createObjectURL(f as Blob),
                      thumbUrl: URL.createObjectURL(f as Blob),
                    }));

                    const currentFiles = record.imageList || [];
                    const updatedFiles = [...currentFiles, ...newFiles].slice(0, 9); // Giới hạn 9 ảnh

                    updateField(record.key, 'imageList', updatedFiles);

                    return false; // Ngăn upload tự động
                  }}
                >
                  <div
                    className="border border-dashed border-gray-300 rounded"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                    }}
                  >
                    <PictureOutlined style={{ fontSize: 23, color: "#BF9B30" }} />
                    <div style={{ fontSize: 12, color: "#BF9B30" }}>Thêm ảnh ({(record.imageList?.length || 0)}/9)</div>
                  </div>
                </Upload>
              )}
            </div>
          </Image.PreviewGroup>

          {/* Ảnh bìa */}
          <div>
            <div style={{ fontWeight: 500, marginBottom: 4 }}>Ảnh bìa</div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              {record.coverImage ? (
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <Image
                    src={record.coverImage}
                    width={80}
                    height={80}
                    style={{ borderRadius: 4, objectFit: 'cover' }}
                    preview
                  />
                  <CloseCircleOutlined
                    onClick={() => updateField(record.key, 'coverImage', '')}
                    style={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                      fontSize: 20,
                      color: 'red',
                      cursor: 'pointer',
                      background: 'white',
                      borderRadius: '50%',
                    }}
                  />
                </div>
              ) : (
                <Upload
                  listType="picture-card"
                  showUploadList={false}
                  accept="image/*"
                  customRequest={({ file, onSuccess }) => {
                    const url = URL.createObjectURL(file as Blob);
                    updateField(record.key, 'coverImage', url);
                    setTimeout(() => onSuccess && onSuccess('ok'), 300);
                  }}
                  className='img-w-h-80'
                >
                  <div
                    className="border border-dashed border-gray-300 rounded"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                    }}
                  >
                    <PictureOutlined style={{ fontSize: 23, color: "#BF9B30" }} />
                    <div style={{ fontSize: 12, color: "#BF9B30" }}>Thêm ảnh</div>
                  </div>
                </Upload>
              )}

              <ul style={{ fontSize: 12, color: "#666", paddingLeft: '16px' }}>
                <li style={{ margin: 0 }}>Tải lên hình ảnh 1:1.</li>
                <li style={{ margin: 0 }}>
                  Ảnh bìa sẽ được hiển thị tại các trang Kết quả tìm kiếm, Gợi ý hôm nay,...<br />
                  Việc sử dụng ảnh bìa đẹp sẽ thu hút thêm lượt truy cập vào sản phẩm của bạn.
                </li>
              </ul>
            </div>
          </div>

          {/* Video sản phẩm */}
          <div>
            <div style={{ fontWeight: 500, marginBottom: 4 }}>Video sản phẩm</div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              {record.video ? (
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <video
                    src={record.video}
                    controls
                    width="150"
                    style={{ borderRadius: 4 }}
                  />
                  <CloseCircleOutlined
                    onClick={() => removeVideo(record.key)}
                    style={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                      fontSize: 20,
                      color: 'red',
                      cursor: 'pointer',
                      background: 'white',
                      borderRadius: '50%',
                    }}
                  />
                </div>
              ) : (
                <Upload
                  showUploadList={false}
                  accept="video/*"
                  customRequest={({ file, onSuccess }) => {
                    const videoFile = file as File;
                    if (!videoFile.type.startsWith('video/')) {
                      return;
                    }
                    const url = URL.createObjectURL(file as Blob);
                    updateField(record.key, 'video', url);
                    setTimeout(() => onSuccess && onSuccess('ok'), 300);
                  }}
                >
                  <Button icon={<VideoCameraOutlined />}>Thêm video</Button>
                </Upload>
              )}
              <ul style={{ fontSize: 12, color: "#666", paddingLeft: '16px' }}>
                <li style={{ margin: 0 }}>Kích thước tối đa 30Mb, độ phân giải không vượt quá 1280x1280px</li>
                <li style={{ margin: 0 }}>Độ dài: 10s-60s</li>
                <li style={{ margin: 0 }}>Định dạng: MP4</li>
                <li style={{ margin: 0 }}>Lưu ý: sản phẩm có thể hiển thị trong khi video đang được xử lý. Video sẽ tự động hiển thị sau khi đã xử lý thành công.</li>
              </ul>
            </div>
          </div>

          {/* Ảnh màu */}
          <div className='img-w-h-80'>
            <div style={{ fontWeight: 500, marginBottom: 4 }}>Ảnh màu</div>
            {record.colorImage ? (
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <Image
                  src={record.colorImage}
                  width={80}
                  height={80}
                  style={{ borderRadius: 4, objectFit: 'cover' }}
                  preview
                />
                <CloseCircleOutlined
                  onClick={() => updateField(record.key, 'colorImage', '')}
                  style={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    fontSize: 20,
                    color: 'red',
                    cursor: 'pointer',
                    background: 'white',
                    borderRadius: '50%',
                  }}
                />
              </div>
            ) : (
              <Upload
                listType="picture-card"
                showUploadList={false}
                accept="image/*"
                customRequest={({ file, onSuccess }) => {
                  const url = URL.createObjectURL(file as Blob);
                  updateField(record.key, 'colorImage', url);
                  setTimeout(() => onSuccess && onSuccess('ok'), 300);
                }}
              >
                <div
                  className="border border-dashed border-gray-300 rounded"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                  }}
                >
                  <PictureOutlined style={{ fontSize: 23, color: "#BF9B30" }} />
                  <div style={{ fontSize: 12, color: "#BF9B30" }}>Thêm ảnh</div>
                </div>
              </Upload>
            )}
          </div>
        </div>
      ),
    },
  ];

  const [isModalOpenHide, setIsModalOpenHide] = useState(false);

  function showModalHide(event: React.MouseEvent<HTMLElement, MouseEvent>): void {
    setIsModalOpenHide(true);
  }

  const handleOkHide = () => {
    setIsModalOpenHide(false);
  };

  const handleCancelHide = () => {
    setIsModalOpenHide(false);
  };

  return (
    <div className='bor-radi-4px'>
      <Table
        className='t-table-products'
        dataSource={dataSource}
        columns={columns}
        pagination={false}
        rowKey="key"
        scroll={{ x: 'max-content' }}
        rowSelection={{
          type: 'checkbox',
          selectedRowKeys,
          onChange: onSelectChange,
          onCell: () => ({
            style: { verticalAlign: 'top' },
          }),
        }}
      />

      {selectedRowKeys.length > 0 && (
        <div className="beq-fix-bottom-card">
          <div className="fix-container fixed-bottom">
            <div className="portal-panel">
              <div className="selected-panel">
                <div className="selected">
                  <div className="selected-box">
                    <label className="eds-checkbox indeterminate selected-panel-checkbox">
                      <input
                        type="checkbox"
                        className="eds-checkbox__input"
                        checked={selectedRowKeys.length === dataSource.length}
                        onChange={(e) => {
                          if (e.target.checked) {
                            // Chọn tất cả
                            setSelectedRowKeys(dataSource.map((item) => item.key)); // hoặc id
                          } else {
                            // Bỏ chọn tất cả
                            setSelectedRowKeys([]);
                          }
                        }}
                      />
                      <span className="eds-checkbox__indicator">
                        {/* Dấu gạch ngang khi có chọn nhưng không phải tất cả */}
                        {selectedRowKeys.length > 0 && selectedRowKeys.length < dataSource.length && (
                          <i className="eds-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                              <path fillRule="evenodd" d="M3.75,7 L12.25,7 C12.6642136,7 13,7.33578644 13,7.75 C13,8.16421356 12.6642136,8.5 12.25,8.5 L3.75,8.5 C3.33578644,8.5 3,8.16421356 3,7.75 C3,7.33578644 3.33578644,7 3.75,7 Z" />
                            </svg>
                          </i>
                        )}

                        {/* Dấu check khi chọn tất cả */}
                        {selectedRowKeys.length === dataSource.length && (
                          <i className="eds-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                              <path d="M4.03033009,7.46966991 C3.73743687,7.1767767 3.26256313,7.1767767 2.96966991,7.46966991 C2.6767767,7.76256313 2.6767767,8.23743687 2.96966991,8.53033009 L6.32804531,11.8887055 C6.62093853,12.1815987 7.09581226,12.1815987 7.38870548,11.8887055 L13.2506629,6.02674809 C13.5435561,5.73385487 13.5435561,5.25898114 13.2506629,4.96608792 C12.9577697,4.6731947 12.4828959,4.6731947 12.1900027,4.96608792 L6.8583754,10.2977152 L4.03033009,7.46966991 Z" />
                            </svg>
                          </i>
                        )}
                      </span>
                    </label>
                    Chọn Tất cả
                  </div>
                  <div className="selected-text" style={{ color: '#888', fontSize: 14 }} >đã chọn 2 sản phẩm</div>
                  <div style={{ marginLeft: 16 }}>
                    <Button onClick={showModalHide} color="default" variant="outlined">
                      Hoàn tác tất cả
                    </Button>
                  </div>
                  <div style={{ marginLeft: 16 }}>
                    <Button onClick={showModalHide} color="default" type='primary' style={{ backgroundColor: '#BF9B30', border: 'none' }}>
                      Lưu tất cả
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Modal
        title="Bạn có chắc chắn muốn ẩn 3 sản phẩm đã chọn"
        open={isModalOpenHide}
        onOk={handleOkHide}
        onCancel={handleCancelHide}
        width={400}
        className="custom-modal-edit"
        footer={null}
      >
        <div className="name-sp">Người mua sẽ không thể xem hoặc mua sản phẩm đã ẩn.</div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
          <Button onClick={handleOkHide} style={{ marginRight: 8 }}>
            Hủy
          </Button>
          <Button type="primary" onClick={handleCancelHide}>
            Xác nhận
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default ProductTable;
