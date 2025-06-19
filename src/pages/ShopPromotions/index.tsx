import Layout from 'Layout'
import './css/style.scss'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import TabContent from './TabContent';
import { Tabs } from 'antd';
const { TabPane } = Tabs;



const CreateVoucher = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="wrap-create-voucher">
        <div className="create-voucher">
          <h3>Tạo Khuyến Mãi</h3>
          <p className="short-detail">Thiết lập các chương trình khuyến mãi riêng của Shop để tăng Doanh số và cải thiện tỉ lệ chuyển đổi.<Link to='/'>Tìm hiểu thêm</Link></p>
          <div className="set-height-improve">
            <div className="wrap-improve-change-block">
              <div className="improve-change-block">
                <div className="block-items">
                  <div className="item-block">
                    <div className="wrap-headline">
                      <div className="headline">
                        <svg width="1em" height="1em" viewBox="0 0 16 16" fill="#BF9B30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path fill="#fff" d="M0 0h16v16H0z"></path><path d="M10.186.84l2 3.03a.62.62 0 01.08.503L9.393 15.078a1.246 1.246 0 01-1.526.88l-5.643-1.51a1.244 1.244 0 01-.881-1.524L4.216 2.22a.622.622 0 01.323-.396L7.787.199a1.871 1.871 0 012.4.642zm2.909 4.404l1.515 7.781a1.244 1.244 0 01-.985 1.458l-3.175.616 2.645-9.855zm-4.873 1.17h-.48l-2.565 4.698h.49l2.555-4.697zm.022 2.321c-.325 0-.602.114-.832.343-.23.228-.345.505-.345.832 0 .324.115.6.345.83.23.23.507.344.832.344.325 0 .602-.115.832-.344.23-.23.344-.506.344-.83 0-.325-.115-.601-.344-.83a1.134 1.134 0 00-.832-.345zm0 .673c.14 0 .258.049.356.147a.483.483 0 01.148.355.484.484 0 01-.148.355.485.485 0 01-.355.147.485.485 0 01-.356-.147.484.484 0 01-.147-.355c0-.14.049-.258.147-.355a.485.485 0 01.356-.147zM5.17 6.437c-.325 0-.602.115-.832.344a1.13 1.13 0 00-.344.83c0 .325.115.601.344.83.23.23.507.345.832.345.327 0 .605-.115.833-.344.23-.23.344-.506.344-.83 0-.325-.115-.601-.345-.83a1.134 1.134 0 00-.832-.345zm0 .672c.138 0 .257.05.355.147a.483.483 0 01.147.355.483.483 0 01-.147.356.485.485 0 01-.356.146.485.485 0 01-.356-.146.483.483 0 01-.147-.356c0-.139.05-.257.147-.355a.485.485 0 01.356-.147zM7.232 2.2a1.246 1.246 0 002.407.644A1.246 1.246 0 007.233 2.2z" fill="#BF9B30"></path></svg>
                        <p className='name-block'>Chương Trình Của Shop</p>
                      </div>
                      <p className="content-block">Tạo Chương trình của Shop để thiết lập các chương trình giảm giá sản phẩm</p>
                    </div>
                    <div className="wrap-btn">
                      <button onClick={() => navigate('/shop-promotions/add-chuong-trinh-km')}>Tạo</button>
                    </div>
                  </div>
                  <div className="item-block">
                    <div className="wrap-headline">
                      <div className="headline">
                        <svg width="1em" height="1em" viewBox="0 0 16 16" fill="#BF9B30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path fill="#fff" d="M0 0h16v16H0z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M6.163 0a2.667 2.667 0 00-2.667 2.667H2.163C1.427 2.667.83 3.264.83 4v10.667c0 .736.597 1.333 1.333 1.333h8c.737 0 1.334-.597 1.334-1.333v-4H.83v-1h14.333V5.332a.667.667 0 00-.667-.666h-1.333a.667.667 0 00-.667.666v4.333h-1V4c0-.736-.597-1.333-1.334-1.333H8.83A2.667 2.667 0 006.163 0zm6.334 15.333v-4.666h2.667v4.666a.667.667 0 01-.667.667h-1.333a.667.667 0 01-.667-.667zm-8-12.666H7.83a1.667 1.667 0 00-3.334 0z" fill="#BF9B30"></path></svg>
                        <p className='name-block'>Combo Khuyến Mãi</p>
                      </div>
                      <p className="content-block">Tạo Combo Khuyến Mãi để tăng giá trị đơn hàng trên mỗi Người mua</p>
                    </div>
                    <div className="wrap-btn">
                      <button onClick={() => navigate('/shop-promotions/add-combo-km')}>Tạo</button>
                    </div>
                  </div>
                  <div className="item-block">
                    <div className="wrap-headline">
                      <div className="headline">
                        <svg width="1em" height="1em" viewBox="0 0 16 16" fill="#BF9B30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path fill="#fff" d="M0 0h16v16H0z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M12.715 9.47A3.275 3.275 0 0116 12.734 3.275 3.275 0 0112.715 16a3.275 3.275 0 01-3.284-3.265 3.275 3.275 0 013.284-3.266zM7.131 0A2.62 2.62 0 019.76 2.612h1.713c.636 0 1.18.453 1.293 1.075l.89 4.906a4.31 4.31 0 00-.94-.103c-2.358 0-4.27 1.9-4.27 4.245 0 .579.117 1.13.328 1.633l-7.47-.063a1.31 1.31 0 01-1.288-1.502l1.39-9.081c.097-.638.65-1.11 1.299-1.11h1.8A2.62 2.62 0 017.13 0zm5.617 11.102a.492.492 0 00-.488.423l-.005.067v.653h-.722a.491.491 0 00-.493.49c0 .248.185.453.426.485l.067.004h.722v.653c0 .271.22.49.493.49.25 0 .456-.184.488-.423l.005-.067v-.653h.591a.491.491 0 00.067-.975l-.067-.004h-.592v-.653c0-.27-.22-.49-.492-.49zM7.131.98c-.907 0-1.642.73-1.642 1.632h3.284c0-.901-.735-1.632-1.642-1.632z" fill="#BF9B30"></path></svg>
                        <p className='name-block'>Mua Kèm Deal Sốc</p>
                      </div>
                      <p className="content-block">Tạo Mua Kèm Deal Sốc để tăng đơn hàng</p>
                    </div>
                    <div className="wrap-btn">
                      <button onClick={() => navigate('#')}>Tạo</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap-performance">
        <Tabs className="t-ctrl-tab" defaultActiveKey="1">
          <TabPane tab="Tất cả" key="1">
            <TabContent />
          </TabPane>
          <TabPane tab="Chương Trình Của Shop" key="2">
            <TabContent />
          </TabPane>
          <TabPane tab="Combo Khuyến Mãi" key="3">
            <TabContent />
          </TabPane>
          <TabPane tab="Mua Kèm Deal Sốc" key="4">
            <TabContent />
          </TabPane>
        </Tabs>
      </div>
    </Layout>
  )
}

export default CreateVoucher