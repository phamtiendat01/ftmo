import React from 'react'
import Layout from 'Layout'
import "./styles.scss"
import { Button } from 'antd'
import {
  QuestionCircleOutlined,
  RightOutlined,
} from "@ant-design/icons"

const AccountHealth: React.FC = () => {

  const Indexs = [
    {
        label: "Quản lý đơn hàng",
        value: 0,
        href: "/"
    },
    {
        label: "Vi phạm đăng bán",
        value: 0,
        href: "/"
    },
    {
        label: "Chăm sóc khách hàng",
        value: 0,
        href: "/"
    }
  ]

  return (
    <Layout>
      <div className='accounthealth-container'>
        <div className='overview-section'>
            <div className='overview-left'>
                <h3>Hiệu quả hoạt động</h3>
                <div className='overview-type'>Xuất sắc</div>
                <p className='overview-description'>Thật tuyệt, các chỉ số hoạt động của Shop đều đạt chỉ tiêu. Giữ vững hiệu quả hoạt động của Shop để thu hút thêm khách hàng nhé</p>
                <div className='overview-indexs'>
                    {
                        Indexs.map((index) => (
                            <div className='overview-index' key={index.label}>
                                <div className='index-label'>{index.label}</div>
                                <div className='index-content'>
                                    <div className='index-value'>{index.value}</div>
                                    <div className='index-des'>Chỉ số không đạt</div>
                                    <Button href='' className='view-link' type='link' icon={<RightOutlined />} iconPosition='end'>Xem</Button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
            <div className='overview-right'>
                <h3>Shop yêu Thích</h3>
                <div className='overview-detail'>
                  <img src='/images/shop-yeu-thich.png' alt='shop-yeu-thich' style={{ width: "60px"}}/>
                  <div className='overview-description'>Cải thiện hiệu suất của <span>2</span> tiêu chí để tham gia Chương trình Shop Yêu Thích</div>
                  <Button href='' type='link' className='view-link' icon={<RightOutlined/>} iconPosition='end'>Xem chi tiết</Button>
                </div>
            </div>  
        </div>
        <div className='penalty-section'>
            <div className='section-header'>
              <h3>Sao Quả Tạ <span>(07/04/2025 Đến 06/07/2025)</span></h3>
              <Button href='' className='view-link' type='link' icon={<RightOutlined/>} iconPosition='end'>Xem thêm</Button>
            </div>
            <div className='section-detail'>
              <div className='detail-content-left'>
                <h4>Điểm Sao Quả Tạ trong Qúy</h4>
                <div className="detail-table">
                  <div className='penalty-point'>
                    <div className='point-num'>0</div>
                    <div className='point-label'>Điểm phạt</div>
                    <div className='point-lastweek'>Tuần trước: 0</div>
                  </div>
                  <div className='penalty-table'>
                    <div className='table-row'>
                      <p>Vi Phạm Đơn Hàng Không Thành Công</p>
                      <div>0 Điểm phạt</div>
                    </div>
                    <div className='table-row'>
                      <p>Vi Phạm Giao Hàng Trễ</p>
                      <div>0 Điểm phạt</div>
                    </div>
                    <div className='table-row'>
                      <p>Vi phạm về đăng bán</p>
                      <div>0 Điểm phạt</div>
                    </div>
                    <div className='table-row'>
                      <p>Vi Phạm Khác</p>
                      <div>0 Điểm phạt</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='detail-content-right'>
                  <h4>Các mức phạt hiện tại</h4>
                  <div className='no-content'>
                    <img src="/images/icon-like.png" alt="like" style={{ width: "40px"}} />
                    <p>Xuất sắc! Shop bạn không có bất kỳ mức phạt nào tại thời điểm này.</p>
                  </div>
              </div>
            </div>
        </div>
        <div className='problem-section'>
          <div className='section-header'>
            <h3>Vấn đề cần cải thiện</h3>
            <div className='section-subtitle'>Đang có 1 vấn đề mà Shop có thể cải thiện ngay</div>
            <Button href='' className='view-link' type='link' icon={<RightOutlined/>} iconPosition='end'>Xem thêm</Button>
          </div>
          <div className='section-detail'>
            <div className='detail-content'>
              <h4>Sản phẩm đăng bán đang gặp vấn đề</h4>
              <div className='detail-number' style={{color: "#FF4742"}}>1</div>
              <div className='description'>Vi phạm chính sách đăng bán sản phẩm có thể bị phạt sao quả tạ</div>
            </div>
            <div className='detail-content'>
              <h4>Đơn hàng trễ</h4>
              <div className='detail-number' style={{color: "#55CC77"}}>0</div>
              <div className='description'>Đơn hàng giao trễ sẽ ảnh hưởng đến chỉ số "Tỉ lệ giao hàng trễ"</div>
            </div>
          </div>            
        </div>
      </div>
    </Layout>
  )
}
export default AccountHealth
