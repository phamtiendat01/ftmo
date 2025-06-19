import { Form, Input, InputNumber, Button, Select, DatePicker, Table, Modal, Space, Typography, Row, Col } from 'antd';
import { useState } from 'react';
import dayjs from 'dayjs';
import { CalendarOutlined, PlusOutlined } from '@ant-design/icons';
import ChuongTrinhKhuyenMai from "./ChuongTrinhKhuyenMai";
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
            <div className="p-4 bg-white rounded shadow custom-box-1280 mt-48px shop-flash-sale-create">
                <Title level={4} style={{ marginBottom: 24 }}>Tạo Chương Trình Flash Sale</Title>

                <Form
                    layout="horizontal"
                    labelCol={{ style: { width: 200, textAlign: "right" } }}
                    wrapperCol={{ style: { flex: 1 } }}
                    onFinish={handleSubmit}
                >
                    <Form.Item label="Tên chương trình khuyến mãi" name="flashTime">
                        <Input maxLength={100} placeholder="" style={{ width: 380 }} />
                        <div className="mt-1">
                            <Text type="secondary" style={{ fontSize: 12 }}>Tên chương trình khuyến mãi sẽ không hiển thị với người mua.</Text>
                        </div>
                    </Form.Item>

                    <Form.Item label="Thời gian khuyến mãi">
                        <DatePicker.RangePicker
                            showTime
                            format="HH:mm DD-MM-YYYY"
                            style={{ width: 380 }}
                            placeholder={['Từ thời gian', 'Đến thời gian']}
                        />
                        <div className="mt-1">
                            <Text type="secondary" style={{ fontSize: 12 }}>Thời gian của chương trình không được quá 180 ngày</Text>
                        </div>
                    </Form.Item>
                </Form>
            </div>
            <div className="p-4 bg-white rounded shadow custom-box-1280 mt-16px shop-flash-sale-create">
                <ChuongTrinhKhuyenMai />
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
