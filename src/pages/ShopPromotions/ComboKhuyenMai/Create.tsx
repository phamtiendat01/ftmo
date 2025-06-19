import { Form, Input, InputNumber, Button, Select, DatePicker, Table, Modal, Space, Typography, Row, Col } from 'antd';
import { useState } from 'react';
import dayjs from 'dayjs';
import { CalendarOutlined, PlusOutlined } from '@ant-design/icons';
import ComBoKhuyenMai from "./ComBoKhuyenMai";
import ComboDiscountForm from "./ComboDiscountForm";
import LayoutNoneMenuLeft from 'LayoutNoneMenuLeft';
import { useNavigate } from 'react-router-dom';
const { Title, Text } = Typography;

export default function CreateFlashSale() {
    const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);
    const navigate = useNavigate();

    interface Product {
        id: number;
        name: string;
    }

    interface SelectedProduct extends Product {
        flashPrice: number;
        quantity: number;
    }

    interface HandleSubmitValues {
        flashTime: string;
        dateRange: [dayjs.Dayjs, dayjs.Dayjs];
    }

    const handleSubmit = (values: HandleSubmitValues) => {
        console.log('Form Values:', {
            ...values,
            products: selectedProducts,
        });
        // Call API để tạo Flash Sale
    };

    return (
        <LayoutNoneMenuLeft>
            <div
                className="p-4 bg-white rounded shadow custom-box-1280 mt-48px shop-flash-sale-create"
                style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "62px" }}
            >
                <div className="left-content">
                    <Title level={4} style={{ marginBottom: 24 }}>Thông tin cơ bản</Title>

                    <Form
                        layout="horizontal"
                        labelCol={{ style: { width: 200, textAlign: "right" } }}
                        wrapperCol={{ style: { flex: 1 } }}
                        onFinish={handleSubmit}
                    >
                        <Form.Item label="Tên Combo Khuyến Mãi" name="flashTime">
                            <Input maxLength={100} placeholder="" style={{ width: '100%' }} />
                            <div className="mt-1">
                                <Text type="secondary" style={{ fontSize: 12 }}>Tên của Combo Khuyến Mãi này sẽ không được hiển thị cho người mua</Text>
                            </div>
                        </Form.Item>

                        <Form.Item label="Thời gian chạy Combo">
                            <DatePicker.RangePicker
                                showTime
                                format="HH:mm DD-MM-YYYY"
                                style={{ width: '100%' }}
                                placeholder={['Từ thời gian', 'Đến thời gian']}
                            />
                            <div className="mt-1">
                                <Text type="secondary" style={{ fontSize: 12 }}>Thời gian của chương trình không được quá 180 ngày</Text>
                            </div>
                        </Form.Item>

                        <Form.Item label="Giới hạn đặt hàng" name="flashTime">
                            <ComboDiscountForm />
                        </Form.Item>

                        <Form.Item label="Giới hạn đặt hàng" name="flashTime">
                            <Input maxLength={100} placeholder="" style={{ width: '100%' }} />
                            <div className="mt-1">
                                <Text type="secondary" style={{ fontSize: 12 }}>Số lượng Combo Khuyến Mãi tối đa mà một người mua có thể đặt</Text>
                            </div>
                        </Form.Item>
                    </Form>
                </div>
                <div className="right-content">
                    <img src="/images/combo-km.png" alt="Combo Khuyến Mãi" style={{ width: '100%', height: 'auto' }} />
                </div>
            </div>
            <div className="p-4 bg-white rounded shadow custom-box-1280 mt-16px shop-flash-sale-create">
                <ComBoKhuyenMai />
            </div>
            <div className="rounded custom-box-1280" style={{ marginTop: 16, backgroundColor: 'transparent', padding: 0, boxShadow: 'none' }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "flex-end" }}>
                    <Button style={{ height: 32 }} onClick={() => navigate('/shop-promotions/list')}>Hủy</Button>
                    <Button style={{ height: 32 }} onClick={() => navigate('/shop-promotions/list')} type="primary" danger>Xác nhận</Button>
                </div>
            </div>
        </LayoutNoneMenuLeft>
    );
}
