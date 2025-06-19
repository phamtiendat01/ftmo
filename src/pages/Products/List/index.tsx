import React from 'react'
import Layout from 'Layout'
import './styles.scss'
import { Button, Select } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import ProductsList from './ProductsList';
import { useNavigate } from 'react-router-dom';

const Products: React.FC = () => {
  const navigate = useNavigate();

  const handleChange = (value: string) => {
    if (value === '1') {
      navigate('/dang-hang-loat');
    }
    // Thêm điều kiện cho các lựa chọn khác nếu cần
    else if (value === '2') {
      navigate('/cap-nhat-hang-loat');
    }
    else if (value === '3') {
      navigate('/cap-nhat-thuoc-tinh');
    }
  };

  return (
    <Layout>
      <div className="products-page">
        <div className="list-page-header">
          <div className="name-page">Sản phẩm</div>
          <div className="list-page-header-entries">
            <Select
              className="t-select"
              showSearch
              placeholder="Cài đặt sản phẩm"
              style={{ width: 170 }}
              dropdownStyle={{ width: 260 }}
              filterOption={(input, option) =>
                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
              }
              options={[
                { value: '1', label: 'Quản lý thương hiệu' },
                { value: '2', label: 'Quản lý bằng quy đổi kích cỡ' },
                { value: '3', label: 'Tối ưu bởi BEQ' },
                { value: '4', label: 'Công cụ tối ưu hình ảnh sản phẩm' },
              ]}
            />
            <Select
              className="t-select"
              showSearch
              placeholder="Công cụ xử lý hàng loạt"
              style={{ width: 206 }}
              dropdownStyle={{ width: 180 }}
              onChange={handleChange}
              filterOption={(input, option) =>
                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
              }
              options={[
                { value: '1', label: 'Đăng Hàng Loạt' },
                { value: '2', label: 'Cập Nhật Hàng Loạt' },
                { value: '3', label: 'Cập Nhật Thuộc Tính' },
              ]}
            />

            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{
                backgroundColor: '#BF9B30',
                borderColor: '#BF9B30',
                height: '40px',
                borderRadius: '4px'
              }}
              onClick={() => navigate('/product/add')}
            >
              Thêm 1 sản phẩm mới
            </Button>
          </div>
        </div>
        <ProductsList />
      </div>
    </Layout>
  )
}
export default Products
