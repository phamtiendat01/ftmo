import { Form, InputNumber, Button, Select, DatePicker, Table, Modal, Space, Typography, Row, Col } from 'antd';
import { useState } from 'react';
import dayjs from 'dayjs';
import { CalendarOutlined, PlusOutlined } from '@ant-design/icons';
import FlashSaleTimePicker from "./FlashSaleTimeModal";
import ChooseProducts from "./ChooseProducts";
import LayoutNoneMenuLeft from 'LayoutNoneMenuLeft';
import { useNavigate } from 'react-router-dom';
import './styles.scss';

const { RangePicker } = DatePicker;
const { Title } = Typography;

const flashSaleHours = ['00:00', '08:00', '12:00', '16:00', '20:00'];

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

    interface FlashSaleFormValues {
        flashTime: string;
        dateRange: [dayjs.Dayjs, dayjs.Dayjs];
    }

    const handleAddProduct = (product: Product) => {
        setSelectedProducts((prev: SelectedProduct[]) => [
            ...prev,
            { ...product, flashPrice: 0, quantity: 1 },
        ]);
    };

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

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedTimeRange, setSelectedTimeRange] = useState<{ start: string; end: string; date: string } | null>(null);

    const handleConfirm = (data: any) => {
        setModalOpen(false);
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
                    <Form.Item label="Khung thời gian" name="flashTime">
                        <div>
                            <Button onClick={() => setModalOpen(true)}>
                                <CalendarOutlined style={{ fontSize: 18 }} />
                                {selectedTimeRange ? (
                                    <div style={{ display: "flex", alignItems: "center" }}>
                                        {selectedTimeRange.start} {selectedTimeRange.date} ~ {selectedTimeRange.end}
                                    </div>
                                ) : "Chọn thời gian áp dụng"}
                            </Button>

                            <FlashSaleTimePicker
                                open={modalOpen}
                                onClose={() => setModalOpen(false)}
                                onConfirm={(val: { start: string; end: string; date: string }) => setSelectedTimeRange(val)}
                            />
                        </div>
                    </Form.Item>

                    <Form.Item label="Tiêu chí sản phẩm">
                        <div className="content-tieu-chi">
                            <Button color="danger" variant="outlined" style={{ height: 32 }} >Tất cả</Button>
                            <div className="text">Tất cả Tiêu chí sản phẩm</div>
                            <div className="list-item">
                                <Row>
                                    <Col span={12}>
                                        <div className="one-item">Số lượng khuyến mãi:1~1000</div>
                                        <div className="one-item">Đánh giá sản phẩm: Không giới hạn</div>
                                        <div className="one-item">Hàng đặt trước: Không chấp nhận hàng đặt trước</div>
                                        <div className="one-item">Thời gian chuẩn bị hàng: Không giới hạn ngày</div>
                                    </Col>
                                    <Col span={12}>
                                        <div className="one-item">Mức khuyến mãi: 5% ~ 90%</div>
                                        <div className="one-item">Lượt thích sản phẩm: Không giới hạn</div>
                                        <div className="one-item">Số lượng đơn hàng trong vòng 30 ngày qua: Không giới hạn</div>
                                        <div className="one-item">Thời gian tham gia chương trình tiếp theo: Không giới hạn ngày</div>
                                    </Col>
                                </Row>
                            </div>
                        </div>
                    </Form.Item>
                </Form>
            </div>
            <div className="p-4 bg-white rounded shadow custom-box-1280 mt-16px shop-flash-sale-create">
                <ChooseProducts />
            </div>
            <div className="rounded custom-box-1280" style={{marginTop: 16, backgroundColor: 'transparent', padding: 0, boxShadow: 'none'}}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "flex-end" }}>
                    <Button style={{ height: 32 }} onClick={() => navigate('/shop-flash-sale/list')}>Hủy</Button>
                    <Button style={{ height: 32 }} onClick={() => navigate('/shop-flash-sale/list')} type="primary" danger>Xác nhận</Button>
                </div>
            </div>
        </LayoutNoneMenuLeft>
    );
}
