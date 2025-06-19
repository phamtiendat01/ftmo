import React, { useState } from "react";
import { Tabs, Radio, Input, List, Button, Typography, Row, Col, Card, Upload, Table } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import Layout from 'Layout'
import './styles.scss'
const { Text, Title } = Typography;

const categories = [
  "Thời Trang Nữ",
  "Thời Trang Nam",
  "Sắc Đẹp",
  "Sức Khỏe",
  "Phụ Kiện Thời Trang",
  "Thiết Bị Điện Gia Dụng",
  "Giày Dép Nam",
  "Điện Thoại & Phụ Kiện",
];

export default function BulkUploadTemplate() {
  const [selectedTab, setSelectedTab] = useState("download");
  const [templateType, setTemplateType] = useState("basic");
  const [selectedCategory, setSelectedCategory] = useState<string | null>("Sắc Đẹp");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = categories.filter(cat =>
    cat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="dang-hang-loat-page inner-24px-sd mt-16px">
        <Title level={4} style={{ color: "#BF9B30" }}>
          Đăng Hàng Loạt
        </Title>
        <Tabs
          className="t-ctrl-tab title-14px"
          activeKey={selectedTab}
          onChange={setSelectedTab}
          items={[
            { label: "Tải về Bản Mẫu", key: "download" },
            { label: "Đăng lên", key: "upload" },
          ]}
        />
        {selectedTab === 'download' && (
          <Row gutter={24}>
            <Col span={16} className="left-column">
              <div style={{ marginBottom: 24 }}>
                <Radio.Group
                  value={templateType}
                  onChange={(e) => setTemplateType(e.target.value)}
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  <Radio value="basic">
                    <Text strong>Bản mẫu cơ bản</Text><br />
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Bản mẫu cơ bản chứa các trường bắt buộc để liệt kê sản phẩm của bạn. Bản mẫu này có thể được sử dụng cho bất kỳ ngành hàng nào
                    </Text>
                  </Radio>
                  <Radio value="advanced">
                    <Text strong>Bản mẫu nâng cao</Text><br />
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Bản mẫu nâng cao chứa các trường cụ thể của ngành hàng. Bản mẫu sẽ được tạo dựa trên ngành hàng đã chọn và chỉ hỗ trợ một ngành hàng tại một thời điểm.
                    </Text>
                  </Radio>
                </Radio.Group>
              </div>

              {templateType === "advanced" && (
                <>
                  <Input.Search
                    placeholder="Tên Ngành Hàng"
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ marginBottom: 12, width: 300 }}
                  />

                  <List
                    size="small"
                    bordered
                    style={{ maxHeight: 200, overflowY: "auto", marginBottom: 16 }}
                    dataSource={filteredCategories}
                    renderItem={(item) => (
                      <List.Item
                        style={{
                          cursor: "pointer",
                          backgroundColor: selectedCategory === item ? "#fef1f0" : "#fff",
                          color: selectedCategory === item ? "#d0011b" : "inherit",
                        }}
                        onClick={() => setSelectedCategory(item)}
                      >
                        {item}
                      </List.Item>
                    )}
                  />

                  <div style={{ marginTop: 8 }}>
                    <Text strong>Đã chọn: </Text>
                    <Text type="danger">{selectedCategory}</Text>
                  </div>
                </>
              )}

              <Button
                type="primary"
                style={{
                  marginTop: 16,
                  backgroundColor: "#BF9B30",
                  borderColor: "#BF9B30"
                }}
              >
                Tải về
              </Button>
            </Col>


            <Col span={8} className="right-column">
              <Card title="Mẹo" size="small" style={{ backgroundColor: "#f8f8f8" }}>
                <List
                  size="small"
                  dataSource={[
                    ["Hướng dẫn sử dụng", "Tìm hiểu cách tải lên hàng loạt.", "Xem"],
                    ["Danh sách ngành hàng", "Xem danh sách ngành hàng và mã ngành hàng.", "Xem"],
                    ["Tên thương hiệu và mã thương hiệu", "Xem tên thương hiệu và mã thương hiệu.", "Xem"],
                    ["Phân loại", "Xem danh sách liên kết Ngành hàng - Phân loại hàng.", "Xem"],
                    ["Mẫu", "Bạn có thể tải xuống mẫu ngoại tuyến; lưu ý rằng mẫu chỉ có thể được chỉnh sửa trên máy tính có hệ điều hành Windows.", ""],
                  ]}
                  renderItem={([title, desc, action]) => (
                    <List.Item>
                      <div>
                        <Text strong>{title}</Text><br />
                        <Text style={{ fontSize: 14 }}>
                          {desc}{" "}
                          {action && (
                            <a href="#" style={{ color: "#1677ff" }}>
                              {action}
                            </a>
                          )}
                        </Text>
                      </div>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          </Row>
        )}
        {selectedTab === 'upload' && (
          <div>
            <Text>
              Sau khi hoàn thành chỉnh sửa, vui lòng đăng tập tin Excel lên. Bạn có thể kiểm tra những sản phẩm mới tạo ở mục
              <strong> "Sản phẩm Chưa được đăng"</strong> trước khi chọn <strong>Lưu</strong> và <strong>Hiển Thị</strong>.
            </Text>

            <div
              style={{
                border: "1px dashed #d0011b",
                borderRadius: 4,
                marginTop: 16,
                textAlign: "center",
                backgroundColor: "#fff",
              }}
            >
              <Upload.Dragger
                name="file"
                multiple={false}
                accept=".xlsx"
                maxCount={1}
                showUploadList={false}
                customRequest={({ file, onSuccess }) => {
                  // Handle upload logic here
                  setTimeout(() => {
                    onSuccess?.("ok");
                  }, 1000);
                }}
                style={{ padding: 24 }}
              >
                <p className="ant-upload-drag-icon">
                  <UploadOutlined style={{ fontSize: 64, color: "#bbb" }} />
                </p>
                <div>Chọn hoặc kéo file excel vào đây</div>
                <p style={{ fontSize: 14, color: "#999" }}>
                  Kích cỡ tối đa: 10.0 MB - Định dạng: xlsx
                </p>
                <Button style={{ fontSize: 14, marginTop: 8, background: '#BF9B30' }} type="primary">
                  Chọn tập tin
                </Button>
              </Upload.Dragger>
            </div>

            <div style={{ marginTop: 32 }}>
              <Text strong>Đã lưu</Text>
              <p style={{ fontSize: 12, color: "#999", marginTop: 8 }}>
                BEQ sẽ chỉ lưu giữ những tập tin của bạn trong 30 ngày gần nhất.
              </p>

              <Table
                dataSource={[
                  {
                    key: "1",
                    time: "18:16 21/05/2025",
                    filename: "Shopee_mass_upload_2025-05-21_100631.xlsx",
                    product: "0/0",
                    status: "Thành công",
                    action: "-",
                  },
                ]}
                columns={[
                  { title: "Ngày", dataIndex: "time", key: "time" },
                  { title: "Tên File", dataIndex: "filename", key: "filename" },
                  { title: "Sản Phẩm", dataIndex: "product", key: "product" },
                  { title: "Trạng thái", dataIndex: "status", key: "status" },
                  { title: "Hoạt động", dataIndex: "action", key: "action" },
                ]}
                pagination={false}
                size="small"
                style={{ marginTop: 12 }}
              />
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
