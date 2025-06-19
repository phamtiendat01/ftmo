import React, { useState } from "react";
import {
    Modal,
    Tabs,
    Select,
    Input,
    Button,
    Table,
    Checkbox,
    Row,
    Col,
    Upload,
    message,
    Typography
} from "antd";
import { UploadOutlined, PlusOutlined, DownloadOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import type { UploadChangeParam } from "antd/es/upload";
import type { UploadFile } from "antd/es/upload/interface";
import FlashSaleProductTable from "./FlashSaleProductTable";


const { Title } = Typography;
const { TabPane } = Tabs;
const { Option } = Select;

const mockData = [
    {
        key: "1",
        name: "Áo Polo Lucas Chất Vải Cotton CVC Màu Cam",
        code: "20869987825",
        sales: 0,
        price: "₫320000 - ₫330000",
        stock: 24,
    },
    {
        key: "2",
        name: "Áo Polo Lucas Chất Vải Cotton CVC Màu Cam",
        code: "20869987825",
        sales: 0,
        price: "₫320000 - ₫330000",
        stock: 24,
    },
];

interface Product {
    key: string;
    name: string;
    code: string;
    sales: number;
    price: string;
    stock: number;
}


const columns: ColumnsType<Product> = [
    {
        title: "Sản Phẩm",
        dataIndex: "name",
        key: "name",
        render: (text: string, record: Product) => (
            <div style={{ display: "flex", alignItems: "center" }}>
                <img
                    src="https://down-bs-vn.img.susercontent.com/sg-11134201-22120-ouccvwi2smlvde_tn.webp"
                    alt="product"
                    style={{ width: 40, height: 40, marginRight: 8 }}
                />
                <div>
                    <div>{text}</div>
                    <div style={{ color: "#999" }}>Mã: {record.code}</div>
                </div>
            </div>
        ),
    },
    {
        title: "Doanh số",
        dataIndex: "sales",
        key: "sales",
    },
    {
        title: "Giá",
        dataIndex: "price",
        key: "price",
    },
    {
        title: "Kho hàng",
        dataIndex: "stock",
        key: "stock",
    },
];

export default function ProductSelectModal() {
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedCategory, setSelectedCategory] = useState();
    const [productNameFilter, setProductNameFilter] = useState();
    const [searchValue, setSearchValue] = useState<string>("");
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [isConfirmed, setIsConfirmed] = useState(false);

    const onConfirm = (selectedKeys: React.Key[]) => {
        setIsConfirmed(true); // <== Chỉ mở FlashSaleProductTable sau khi xác nhận
        setIsProductModalOpen(false);
    };

    interface RowSelectionConfig {
        selectedRowKeys: React.Key[];
        onChange: (newSelectedRowKeys: React.Key[]) => void;
    }

    const rowSelection: RowSelectionConfig = {
        selectedRowKeys,
        onChange: (newSelectedRowKeys: React.Key[]) => {
            setSelectedRowKeys(newSelectedRowKeys);
        },
    };

    const handleReset = () => {
        setSelectedCategory(undefined);
        setProductNameFilter(undefined);
        setSearchValue("");
    };

    interface UploadInfo {
        file: UploadFile;
        fileList: UploadFile[];
        event?: { percent: number };
    }

    const handleUpload = (info: UploadChangeParam<UploadFile>) => {
        if (info.file.status === 'done') {
            message.success(`${info.file.name} tải lên thành công.`);
        } else if (info.file.status === 'error') {
            message.error(`${info.file.name} tải lên thất bại.`);
        }
    };

    // Function to close the modal
    const onClose = () => {
        setIsProductModalOpen(false);
    };

    return (
        <>
            {!isConfirmed && (
                <>
                    <Title level={4} style={{ marginBottom: 8 }}>Sản phẩm tham gia Flash Sale của Shop</Title>
                    <span style={{ marginBottom: 8, color: '#999', fontSize: 14, display: 'block' }}>Vui lòng kiểm tra tiêu chí sản phẩm trước khi thêm sản phẩm vào chương trình khuyến mãi của bạn.</span>
                    <Button
                        color="danger"
                        variant="outlined"
                        style={{ height: 32 }}
                        onClick={() => {
                            setIsConfirmed(false); // reset
                            setIsProductModalOpen(true);
                        }}
                        icon={<PlusOutlined />}
                    >Chọn sản phẩm</Button>
                </>
            )}

            <Modal
                open={isProductModalOpen}
                onCancel={onClose}
                onOk={() => onConfirm(selectedRowKeys)}
                width={900}
                className="modal-choose-products"
                footer={[
                    <Button key="cancel" onClick={onClose}>Hủy</Button>,
                    <Button key="confirm" type="primary" danger onClick={() => onConfirm(selectedRowKeys)}>
                        Xác nhận
                    </Button>
                ]}
            >
                <Title level={4} style={{ marginBottom: 0 }}>Chọn Sản Phẩm</Title>
                <Tabs className="t-ctrl-tab" defaultActiveKey="1">
                    <TabPane tab="Chọn" key="1">
                        <Row gutter={16} align="middle" style={{ marginBottom: 16 }}>
                            <Col span={8}>
                                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                    <div style={{ textAlign: 'right', flex: '0 0 85px' }}>Ngành hàng</div>
                                    <Select
                                        value={selectedCategory}
                                        onChange={setSelectedCategory}
                                        style={{ width: "100%" }}
                                        placeholder="Tất cả ngành hàng"
                                    >
                                        <Option value="all">Tất cả ngành hàng</Option>
                                        <Option value="ao">Áo</Option>
                                        <Option value="quan">Quần</Option>
                                    </Select>
                                </div>
                            </Col>
                            <Col span={16}>
                                <div className="t-custom-select-fillter" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                    <div style={{ width: 100, textAlign: 'right' }}>Tìm</div>
                                    <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
                                        <Select
                                            value={productNameFilter}
                                            onChange={setProductNameFilter}
                                            style={{
                                                width: 160,
                                            }}
                                            placeholder="Tên sản phẩm"
                                            bordered
                                        >
                                            <Option value="all">Tất</Option>
                                            <Option value="ao polo">Áo Polo</Option>
                                            <Option value="quan jean">Quần Jean</Option>
                                        </Select>

                                        <Input
                                            placeholder="Nhập vào"
                                            value={searchValue}
                                            onChange={(e) => setSearchValue(e.target.value)}
                                            style={{
                                                flex: 1,
                                                borderTopLeftRadius: 0,
                                                borderBottomLeftRadius: 0,
                                            }}
                                        />
                                    </div>
                                </div>
                            </Col>
                        </Row>
                        <div
                            style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <Button style={{ height: 32 }} type="primary" danger>Tìm</Button>
                                <Button style={{ height: 32 }} onClick={handleReset}>Nhập Lại</Button>
                            </div>
                            <div className="t-check-customer">
                                <Checkbox defaultChecked>Xem sản phẩm có sẵn</Checkbox>
                            </div>
                        </div>

                        <Table
                            className="t-table-products"
                            rowSelection={rowSelection}
                            columns={columns}
                            dataSource={mockData}
                            pagination={false}
                            bordered
                        />
                    </TabPane>

                    <TabPane tab="Đăng Danh Sách Sản Phẩm" key="2">
                        <div className="tai-ve-ban-mau" style={{ marginBottom: 20, display: "flex", justifyContent: "space-between" }}>
                            <div className="left-content">
                                <div style={{ marginBottom: 12, fontSize: 16 }}>Đăng tải danh sách sản phẩm của bạn bằng cách sử dụng bảng Excel mẫu.</div>
                                <div className="text" style={{ fontSize: 14, color: '#666' }}>Tìm hiểu cách thêm/chọn sản phẩm hàng hoạt cho các chương trình Marketing
                                    <a style={{ marginLeft: 4 }} href="#">Tìm hiểu thêm</a>
                                </div>
                                <div style={{ fontSize: 14, color: '#666' }} className="text">Tìm Mã sản phẩm từ danh sách dưới đây
                                    <a style={{ marginLeft: 4 }} href="#">Tải về</a>
                                </div>
                            </div>
                            <div className="right-content">
                                <Button
                                    type="primary"
                                    danger
                                    icon={<DownloadOutlined />}
                                    onClick={() => {
                                        const link = document.createElement('a');
                                        link.href = 'https://down-bs-vn.img.susercontent.com/sg-11134201-22120-ouccvwi2smlvde_tn.webp';
                                        link.setAttribute('download', 'bang-mau.webp');
                                        document.body.appendChild(link);
                                        link.click();
                                        document.body.removeChild(link);
                                    }}
                                >
                                    Tải về bảng mẫu
                                </Button>
                            </div>
                        </div>
                        <Upload
                            className="t-modal-upload-excel"
                            name="file"
                            showUploadList={false}
                            customRequest={({ file, onSuccess }) => {
                                setTimeout(() => {
                                    if (onSuccess) {
                                        onSuccess("ok");
                                    }
                                }, 1000);
                            }}
                            onChange={handleUpload}
                        >
                            <Button
                                style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
                            >
                                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
                                    <UploadOutlined style={{ fontSize: 64, color: '#999' }} />
                                    <div style={{ marginTop: 8, color: '#333', fontSize: 16 }}>Chọn hoặc thả tập tin Excel tại đây</div>
                                    <div style={{ marginTop: 8, color: '#999' }}>Số lượng phân loại tối đa cho mỗi lượt tải lên là 1000</div>
                                    <div className="btn-fk">Chọn tập tin</div>
                                </div>
                            </Button>
                        </Upload>
                    </TabPane>
                </Tabs>
            </Modal>

            {/* Hiển thị FlashSaleProductTable chỉ khi đã xác nhận */}
            {isConfirmed && (
                <FlashSaleProductTable
                    openModal={() => setIsProductModalOpen(true)}
                />
            )}
        </>
    );
}
