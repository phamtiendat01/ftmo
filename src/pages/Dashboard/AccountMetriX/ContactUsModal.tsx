import React, { useState } from 'react';
import { Modal, Input, Select, Upload, Button, Checkbox, Form } from 'antd';
import { UploadOutlined, SendOutlined } from '@ant-design/icons';
import FloatingInput from './FloatingInput';

const { TextArea } = Input;
const { Option } = Select;

const ContactUsModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
    const [form] = Form.useForm();

    const handleSend = () => {
        form.validateFields()
            .then(values => {
                console.log('Form submitted:', values);
                // Gửi API hoặc xử lý dữ liệu ở đây
            })
            .catch(err => {
                console.log('Validation failed:', err);
            });
    };

    return (
        <Modal
            open={open}
            title="Contact us"
            footer={null}
            onCancel={onClose}
            className='contact-us-modal bg-background-secondary'
        >
            <Form form={form} layout="vertical" requiredMark={false}>
                <Form.Item
                    name="name"
                    rules={[{ required: true, message: 'Please enter your name' }]}
                >
                    <FloatingInput
                        label="Name"
                        name="name"
                        value={form.getFieldValue('name') || ''}
                        onChange={e => form.setFieldsValue({ name: e.target.value })}
                        required
                    />
                </Form.Item>

                <Form.Item name="email" rules={[{ required: true, message: 'Please enter your email' }]}>
                    <FloatingInput
                        label="Email"
                        name="email"
                        value={form.getFieldValue('email') || ''}
                        onChange={e => form.setFieldsValue({ email: e.target.value })}
                        required
                    />
                </Form.Item>

                <Form.Item name="login" rules={[{ required: true, message: 'Please enter your login' }]}>
                    <FloatingInput
                        label="Login"
                        name="login"
                        value={form.getFieldValue('login') || ''}
                        onChange={e => form.setFieldsValue({ login: e.target.value })}
                        required
                    />
                </Form.Item>

                <Form.Item name="subject" label="Subject" initialValue="Technical Issue">
                    <Select>
                        <Option value="Technical Issue">Technical Issue</Option>
                        <Option value="Billing">Billing</Option>
                        <Option value="General">General</Option>
                    </Select>
                </Form.Item>

                <Form.Item name="message" label="Message">
                    <TextArea rows={4} />
                </Form.Item>

                <Form.Item name="file" valuePropName="fileList" getValueFromEvent={e => e?.fileList}>
                    <Upload beforeUpload={() => false}>
                        <Button icon={<UploadOutlined />}>Attach file</Button>
                    </Upload>
                </Form.Item>

                <Form.Item name="remember" valuePropName="checked">
                    <Checkbox>This is a private computer, remember me</Checkbox>
                </Form.Item>

                <div style={{ textAlign: 'center', marginTop: 24 }}>
                    <Button
                        type="primary"
                        shape="circle"
                        size="large"
                        icon={<SendOutlined />}
                        onClick={handleSend}
                        style={{ backgroundColor: '#007bff' }}
                    />
                </div>
            </Form>

            <div style={{ textAlign: 'center', marginTop: 24 }}>
                <Button onClick={onClose}>Close</Button>
            </div>
        </Modal>
    );
};

export default ContactUsModal;
