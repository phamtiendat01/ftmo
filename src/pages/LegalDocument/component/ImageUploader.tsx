import React, { useState } from 'react';
import type { UploadFile, UploadProps } from 'antd';
import { Upload, Modal, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const getBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

interface ImgUploadProps {
  fileList: UploadFile[]; 
  setFileList: (x: UploadFile[]) => void; 
  title: string;
  sendImg?: (
    e: UploadFile[],
    setLink: React.Dispatch<React.SetStateAction<string | null>>,
    setId: React.Dispatch<React.SetStateAction<number | null>>
  ) => Promise<void>;
  linkImg?: React.Dispatch<React.SetStateAction<string | null>>;
  idImg?: React.Dispatch<React.SetStateAction<number | null>>;
}

const ImageUploader: React.FC<ImgUploadProps> = (props) => {
  const {fileList, setFileList, title, sendImg, linkImg, idImg} = props
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [previewTitle, setPreviewTitle] = useState('');
  const [checkCall, setCheckCall] = useState<number>(0)

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as File);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
    setPreviewTitle(file.name || file.url!.substring(file.url!.lastIndexOf('/') + 1));
  };

  // const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
  //   setFileList(newFileList);
  //   if (sendImg) {
  //     sendImg(newFileList)
  //   }
  // };

  const handleChange: UploadProps['onChange'] = ({ file, fileList: newFileList }) => {
    setFileList(newFileList);

    // Chỉ gọi khi file thực sự được thêm và là ảnh
    if (sendImg && checkCall === 1 && linkImg && idImg) {
      sendImg(newFileList, linkImg, idImg);
    }

    setCheckCall(checkCall + 1)

    if (checkCall === 2) {
      setCheckCall(0)
    }
  };

  const handleCancel = () => setPreviewOpen(false);

  const uploadButton = (
    <div style={{ width: '180px' }}>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>{title}</div>
    </div>
  );

  return (
  <>
    <Upload
      listType="picture-card"
      fileList={fileList}
      onPreview={handlePreview}
      onChange={handleChange}
      maxCount={1}
      showUploadList={{ showPreviewIcon: false, showRemoveIcon: true }}
      beforeUpload={(file) => {
        const isImage = file.type.startsWith('image/');
        if (!isImage) {
          message.error('Chỉ được upload ảnh!');
        }
        return isImage || Upload.LIST_IGNORE;
      }}
    >
      {fileList.length >= 1 ? null : uploadButton}
    </Upload>

    <Modal
      open={previewOpen}
      title={previewTitle}
      footer={null}
      onCancel={handleCancel}
    >
      <img alt="preview" style={{ width: '100%' }} src={previewImage} />
    </Modal>
  </>
);

};

export default ImageUploader;
