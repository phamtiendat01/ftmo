import React, { useState } from 'react';
import { Form, Input, Button, Radio, Typography, Space } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
const { Text } = Typography;

const MAX_LEVELS = 3;

const ComboDiscountForm = () => {
  const [form] = Form.useForm();
  const [comboType, setComboType] = useState('percent');
  const [levelCount, setLevelCount] = useState(1);

  // Khi đổi loại combo, clone số hàng tương ứng
  const handleComboTypeChange = (e: any) => {
    setComboType(e.target.value);
    const currentLevels = form.getFieldValue('levels') || [];
    if (currentLevels.length < levelCount) {
      form.setFieldsValue({
        levels: [
          ...currentLevels,
          ...Array(levelCount - currentLevels.length).fill({}),
        ],
      });
    }
  };

  // Thêm mức ưu đãi mới
  const handleAddLevel = (add: any, fields: any[]) => {
    if (fields.length < MAX_LEVELS) {
      add();
      setLevelCount(fields.length + 1);
    }
  };

  return (
    <Form form={form} layout="vertical">
      <Form.Item name="comboType" initialValue="percent" style={{ height: 36, marginBottom: 4 }}>
        <Radio.Group onChange={handleComboTypeChange}>
          <Radio value="percent">Giảm giá theo %</Radio>
          <Radio value="amount">Giảm giá theo số tiền</Radio>
          <Radio value="special">Giảm giá đặc biệt</Radio>
        </Radio.Group>
      </Form.Item>
      <Form.List name="levels" initialValue={[{}]}>
        {(fields, { add, remove }) => (
          <>
            <div style={{ border: '1px solid #eee', borderRadius: 4 }}>
              <div style={{ background: '#fafafa', padding: '8px 16px', fontWeight: 500, display: 'flex', justifyContent: 'space-between' }}>
                <span>Mức ưu đãi</span>
                <span>Thao tác</span>
              </div>
              {fields.map((field, idx) => (
                <div
                  key={field.key}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginTop: 16,
                    gap: 8,
                    fontSize: 15,
                    minHeight: 40,
                  }}
                >
                  <span style={{ paddingLeft: 16, textAlign: 'right', fontWeight: 500, marginRight: 60 }}>
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: 15, marginRight: 8 }}>Mua</span>
                  <Form.Item
                    {...field}
                    name={[field.name, 'quantity']}
                    rules={[{ required: true, message: 'Nhập số lượng!' }]}
                    style={{ marginBottom: 0, marginRight: 8, height: 36 }}
                  >
                    <Input
                      style={{
                        width: 70,
                        borderRadius: 6,
                        fontSize: 15,
                        height: 36,
                      }}
                    />
                  </Form.Item>
                  <span style={{ fontSize: 15, marginRight: 8 }}>sản phẩm để được giảm</span>
                  <Form.Item
                    {...field}
                    name={[
                      field.name,
                      comboType === 'percent'
                        ? 'percent'
                        : comboType === 'amount'
                          ? 'amount'
                          : 'special',
                    ]}
                    rules={[{ required: true, message: 'Nhập giá trị!' }]}
                    style={{ marginBottom: 0, marginRight: 8, height: 36 }}
                  >
                    <Input
                      style={{
                        width: 180,
                        borderRadius: 6,
                        fontSize: 15,
                        height: 36,
                      }}
                      addonAfter={
                        comboType === 'percent'
                          ? '%GIẢM'
                          : comboType === 'amount'
                            ? 'VNĐ'
                            : ''
                      }
                    />
                  </Form.Item>
                  {fields.length > 1 && (
                    <Button
                      danger
                      type="text"
                      icon={<DeleteOutlined />}
                      style={{
                        color: '#BF9B30',
                        fontWeight: 500,
                        fontSize: 18,
                        padding: 0,
                        marginLeft: 8,
                        height: 36,
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      onClick={() => {
                        remove(field.name);
                        setLevelCount(fields.length - 1);
                      }}
                    />
                  )}
                </div>
              ))}
              <div style={{ padding: '8px 0', borderTop: '1px solid #eee', marginTop: 16 }}>
                <Button
                  type="link"
                  disabled={fields.length >= MAX_LEVELS}
                  onClick={() => handleAddLevel(add, fields)}
                >
                  <span role="img" aria-label="add" className="eds-react-icon eds-react-icon-add" style={{ marginRight: 8 }}>
                    <svg viewBox="0 0 1024 1024" focusable="false" data-icon="add" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M542.85 96a32 32 0 0132 32l-.13 383.8 385.28.07a32 32 0 110 64l-385.22-.06V960a32 32 0 11-64 0V575.8l-382.78.07a32 32 0 010-64l382.78-.06V128a32 32 0 0132-32z"></path></svg>
                  </span>
                  Thêm mức ưu đãi
                </Button>
              </div>
            </div>
          </>
        )}
      </Form.List>
    </Form>
  );
};

export default ComboDiscountForm;