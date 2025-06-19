import React, { useState, useEffect } from 'react';
import { Form, Select, Table, Input, Upload, Button, Image } from 'antd';
import { UploadOutlined, DeleteOutlined, PictureOutlined } from '@ant-design/icons';
import { RcFile } from 'antd/es/upload';
import type { ColumnType } from 'antd/es/table';

const { Option } = Select;

const classificationTypes = ['Màu sắc', 'Kích thước', 'Giới tính'];

const classificationOptions: ClassificationOptions = {
  'Màu sắc': ['Đỏ', 'Xanh', 'Cam', 'Vàng'],
  'Kích thước': ['S', 'M', 'L', 'XL', 'XXL'],
  'Giới tính': ['Nam', 'Nữ', 'Unisex'],
};

interface Props {
  classification1: string | null;
  setClassification1: (val: string | null) => void;
  classification2: string | null;
  setClassification2: (val: string | null) => void;
  classification1Values: string[];
  setClassification1Values: (vals: string[]) => void;
  classification2Values: string[];
  setClassification2Values: (vals: string[]) => void;
  onChange?: (variants: Variant[]) => void;
}

const VariantManager: React.FC<Props> = ({
  classification1,
  setClassification1,
  classification2,
  setClassification2,
  classification1Values,
  setClassification1Values,
  classification2Values,
  setClassification2Values,
  onChange
}) => {
  const [form] = Form.useForm();
  const [variants, setVariants] = useState<Variant[]>([]);
  const [variantCache, setVariantCache] = useState<{ [key: string]: Variant }>({});

  useEffect(() => {
    if (onChange) {
      onChange(variants);
    }
  }, [variants])

  const values1 = classification1Values;
  const values2 = classification2Values;

  // ⚠️ Reset khi classification bị xóa
  useEffect(() => {
    if (!classification1) {
      setClassification1Values([]);
    }
    if (!classification2) {
      setClassification2Values([]);
    }
  }, [classification1, classification2]);

  useEffect(() => {
    const newVariants: Variant[] = [];
    const newCache = { ...variantCache };

    if (classification1 && values1.length) {
      if (classification2 && values2.length) {
        values1.forEach((val1) => {
          values2.forEach((val2) => {
            const key = `${val1}-${val2}`;
            const existing = variantCache[key];
            const variant: Variant = existing || {
              key,
              [classification1]: val1,
              [classification2]: val2,
              price: '',
              stock: '',
              sku: '',
              image: null,
              imageUrl: null,
            };
            newVariants.push(variant);
            newCache[key] = variant;
          });
        });
      } else {
        values1.forEach((val1) => {
          const key = `${val1}`;
          const existing = variantCache[key];
          const variant: Variant = existing || {
            key,
            [classification1]: val1,
            price: '',
            stock: '',
            sku: '',
            image: null,
            imageUrl: null,
          };
          newVariants.push(variant);
          newCache[key] = variant;
        });
      }
    }

    setVariants(newVariants);
    setVariantCache(newCache);
  }, [classification1, classification2, values1.join(','), values2.join(',')]);

  const handleInputChange = (
    e: HandleInputChangeEvent,
    recordKey: string,
    field: keyof Pick<Variant, 'price' | 'stock' | 'sku'>
  ) => {
    const { value } = e.target;
    const updatedVariants = variants.map((variant) => {
      if (variant.key === recordKey) {
        return { ...variant, [field]: value };
      }
      return variant;
    });

    const updatedCache = {
      ...variantCache,
      [recordKey]: {
        ...variantCache[recordKey],
        [field]: value,
      },
    };

    setVariantCache(updatedCache);
    setVariants(updatedVariants);
  };

  const handleImageDelete = (recordKey: string) => {
    const updatedVariants = variants.map((variant: Variant) => {
      if (variant.key === recordKey) {
        return { ...variant, image: null, imageUrl: null };
      }
      return variant;
    });

    const updatedCache = {
      ...variantCache,
      [recordKey]: {
        ...variantCache[recordKey],
        image: null,
        imageUrl: null,
      },
    };

    setVariantCache(updatedCache);
    setVariants(updatedVariants);
  };

  const handleImageUpload = async (file: RcFile, key: string) => {
    if (!file.type.startsWith('image/')) return false;

    const getBase64 = (file: RcFile): Promise<string> =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
      });

    const imageUrl = await getBase64(file);

    const updatedVariants = variants.map((variant) => {
      if (variant.key === key) {
        return { ...variant, image: file, imageUrl };
      }
      return variant;
    });

    const updatedCache = {
      ...variantCache,
      [key]: {
        ...variantCache[key],
        image: file,
        imageUrl,
      },
    };

    setVariantCache(updatedCache);
    setVariants(updatedVariants);

    return false;
  };

  useEffect(() => {
    console.log('Variants updated:', variants);
  }, [variants]);

  const mergedData = () => {
    const data: Variant[] = [];
    const groupMap: { [key: string]: Variant[] } = {};

    if (classification1 && classification2) {
      variants.forEach((variant) => {
        const groupKey = variant[classification1];
        if (!groupMap[groupKey]) {
          groupMap[groupKey] = [];
        }
        groupMap[groupKey].push(variant);
      });

      Object.keys(groupMap).forEach((groupKey) => {
        const group = groupMap[groupKey];
        group.forEach((item, index) => {
          data.push({
            ...item,
            rowSpan: index === 0 ? group.length : 0,
          });
        });
      });
    } else {
      variants.forEach((variant) => {
        data.push({
          ...variant,
          rowSpan: 1,
        });
      });
    }

    return data;
  };

  const columns = [
    {
      title: classification1 || 'Phân loại 1',
      dataIndex: classification1 || 'classification1',
      key: classification1 || 'classification1',
      render: (text: any, row: Variant) => {
        if (row.rowSpan === 0) {
          return {
            children: null,
            props: { rowSpan: 0 },
          };
        }

        return {
          children: (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div>{text}</div>
              {row.imageUrl ? (
                <>
                  <Image src={row.imageUrl} alt="variant" width={60} height={60} />
                  <Button
                    danger
                    icon={<DeleteOutlined />}
                    size="small"
                    onClick={() => handleImageDelete(row.key)}
                    style={{ marginTop: 4 }}
                  ></Button>
                </>
              ) : (
                <Upload
                  showUploadList={false}
                  beforeUpload={(file) => handleImageUpload(file, row.key)}
                  className='custom-upload-56'
                >
                  <div
                    className="border border-dashed border-gray-300 rounded "
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                    }}
                  >
                    <PictureOutlined style={{ fontSize: 24, color: "#BF9B30" }} />
                  </div>
                </Upload>
              )}
            </div>
          ),
          props: {
            rowSpan: row.rowSpan ?? 1,
          },
        };
      }
    },
    classification2 && values2.length > 0
      ? {
        title: classification2,
        dataIndex: classification2,
        key: classification2,
      }
      : null,
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      render: (text: string, record: Variant) => (
        <Input value={text} onChange={(e) => handleInputChange(e, record.key, 'price')} />
      ),
    },
    {
      title: 'Kho hàng',
      dataIndex: 'stock',
      key: 'stock',
      render: (text: string, record: Variant) => (
        <Input value={text} onChange={(e) => handleInputChange(e, record.key, 'stock')} />
      ),
    },
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
      render: (text: string, record: Variant) => (
        <Input value={text} onChange={(e) => handleInputChange(e, record.key, 'sku')} />
      ),
    },
  ].filter((col) => col !== null) as ColumnType<Variant>[];

  return (
    <Form form={form} layout="vertical">
      <Form.Item label="Phân loại 1">
        <Select
          placeholder="Chọn phân loại đầu tiên"
          onChange={(value) => {
            setClassification1(value);
            setClassification1Values([]);
            if (value === classification2) {
              setClassification2(null);
              setClassification2Values([]);
            }
          }}
          value={classification1}
        >
          {classificationTypes.map((type) => (
            <Option key={type} value={type}>
              {type}
            </Option>
          ))}
        </Select>
      </Form.Item>

      {classification1 && (
        <Form.Item label={`Giá trị cho ${classification1}`}>
          <Select
            mode="multiple"
            placeholder={`Chọn giá trị cho ${classification1}`}
            onChange={setClassification1Values}
            value={classification1Values}
          >
            {(classificationOptions[classification1] || []).map((value) => (
              <Option key={value} value={value}>
                {value}
              </Option>
            ))}
          </Select>
        </Form.Item>
      )}

      <Form.Item label="Phân loại 2">
        <Select
          placeholder="Chọn phân loại thứ hai"
          onChange={(value) => {
            setClassification2(value);
            setClassification2Values([]);
          }}
          value={classification2}
        >
          {classificationTypes
            .filter((type) => type !== classification1)
            .map((type) => (
              <Option key={type} value={type}>
                {type}
              </Option>
            ))}
        </Select>
      </Form.Item>

      {classification2 && (
        <Form.Item label={`Giá trị cho ${classification2}`}>
          <Select
            mode="multiple"
            placeholder={`Chọn giá trị cho ${classification2}`}
            onChange={setClassification2Values}
            value={classification2Values}
          >
            {(classificationOptions[classification2] || []).map((value) => (
              <Option key={value} value={value}>
                {value}
              </Option>
            ))}
          </Select>
        </Form.Item>
      )}

      {variants.length > 0 && (
        <Table
          className='mb-24px'
          columns={columns}
          dataSource={mergedData()}
          pagination={false}
          bordered
        />
      )}
    </Form>
  );
};

export default VariantManager;

interface Variant {
  key: string;
  [key: string]: any;
  price: string;
  stock: string;
  sku: string;
  image: File | null;
  imageUrl: string | null;
  rowSpan?: number;
}

interface HandleInputChangeEvent {
  target: { value: string };
}

interface ClassificationOptions {
  [key: string]: string[];
}
