import React from 'react';
import { Tooltip } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';

export default function FunnelRate() {
  return (
    <div className="funnel">
      <div className="shape" style={{ width: '206px' }}>
        <div className="shape-item shape-item-1">
          <div className="shape-item-content">
            <i className="inline-svg-container">
              {/* SVG icon */}
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.2405 13.7773C14.1463 13.7773 13.493 13.4219 13.8677 12.2656C14.8938 11.1992 15.7335 9.50977 15.7335 7.91016C15.7335 5.33203 13.9599 4 12 4C9.9479 4 8.26653 5.33398 8.26653 7.91016C8.26653 9.59961 9.10621 11.2871 10.1323 12.3535C10.505 13.332 9.75952 13.7754 9.57315 13.7754C7.52104 14.5762 5 15.9082 5 17.2422V17.7773C5 19.5547 8.63928 20 11.998 20C15.3567 20 19 19.5547 19 17.7773V17.2441C19 15.8223 16.481 14.4883 14.2405 13.7773Z" fill="white"></path></svg>
            </i>
            <p className="shape-item-label">Lượt truy cập</p>
          </div>
        </div>

        <div className="shape-item shape-item-2">
          <div className="shape-item-content">
            <i className="inline-svg-container">
              {/* SVG icon */}
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M9.5 3C8.94772 3 8.5 3.44772 8.5 4V5C8.5 5.55228 8.94772 6 9.5 6H14.5C15.0523 6 15.5 5.55228 15.5 5V4C15.5 3.44772 15.0523 3 14.5 3H9.5ZM6.5 5H7.5V5.5C7.5 6.32843 8.17157 7 9 7H15C15.8284 7 16.5 6.32843 16.5 5.5V5H17.5C18.3284 5 19 5.67157 19 6.5V18.5C19 19.3284 18.3284 20 17.5 20H6.5C5.67157 20 5 19.3284 5 18.5V6.5C5 5.67157 5.67157 5 6.5 5ZM8 11.5C8 11.2239 8.22386 11 8.5 11H15.5C15.7761 11 16 11.2239 16 11.5C16 11.7761 15.7761 12 15.5 12H8.5C8.22386 12 8 11.7761 8 11.5ZM8.5 14C8.22386 14 8 14.2239 8 14.5C8 14.7761 8.22386 15 8.5 15H15.5C15.7761 15 16 14.7761 16 14.5C16 14.2239 15.7761 14 15.5 14H8.5Z" fill="white"></path></svg>
            </i>
            <p className="shape-item-label">Đơn hàng đã đặt</p>
          </div>
        </div>

        <div className="shape-item shape-item-3 shape-item-last">
          <div className="shape-item-content">
            <i className="inline-svg-container">
              {/* SVG icon */}
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M14.6233 2.78661L9 5.9999H18L16.7091 3.41815C16.324 2.64793 15.3709 2.35937 14.6233 2.78661ZM5.5 6.9999C4.67157 6.9999 4 7.67148 4 8.4999V18.4999C4 19.3283 4.67157 19.9999 5.5 19.9999H19.5C20.3284 19.9999 21 19.3283 21 18.4999V15.4999H16C14.8954 15.4999 14 14.6045 14 13.4999C14 12.3953 14.8954 11.4999 16 11.4999H21V8.4999C21 7.67148 20.3284 6.9999 19.5 6.9999H5.5ZM17 13.4999C17 14.0522 16.5523 14.4999 16 14.4999C15.4477 14.4999 15 14.0522 15 13.4999C15 12.9477 15.4477 12.4999 16 12.4999C16.5523 12.4999 17 12.9477 17 13.4999Z" fill="white"></path></svg>
            </i>
            <p className="shape-item-label">Đơn đã xác nhận</p>
          </div>
        </div>
      </div>

      <div className="rate" style={{ width: '120px' }}>
        {/* Rate item 1 */}
        <div className="rate-item rate-item-1">
          <img
            className="rate-item-img"
            src="/images/visit2placed.png"
            alt=""
          />
          {/* Replace with Ant Design Text if available, otherwise use span */}
          <div className="rate-item-content">
            <span className="ballon-tooltip rate-item-label" style={{ textAlign: 'left' }}>
              <span className="title">
                <span style={{ color: '#888' }}>Tỷ lệ chuyển đổi (Từ Lượt truy cập thành Đơn được đặt)</span>
              </span>
              <div className="eds-popover eds-popover--light info-tooltip" style={{ color: '#b7b7b7', marginLeft: '3px' }}>
                <div className="eds-popover__ref">
                  <i className="eds-icon" style={{ cursor: 'pointer' }}>
                    <Tooltip title="Tỉ lệ khách đặt hàng trên tổng số khách truy cập">
                      <InfoCircleOutlined style={{ fontSize: 14, color: '#ccc' }} />
                    </Tooltip>
                  </i>
                </div>
                {/* Popover content hidden by default */}
              </div>            
            </span>
            <p style={{ textAlign: 'left' }}>
              <span className="rate-item-value">0,00</span><span>%</span>
            </p>
          </div>
        </div>
        {/* Rate items 2 & 3: làm tương tự */}
        <div className="rate-item rate-item-2">
          <img
            className="rate-item-img"
            src="/images/placed2paid.png"
            alt=""
          />
          <div className="rate-item-content">
            <span className="ballon-tooltip rate-item-label" style={{ textAlign: 'left' }}>
              <span className="title">
                <span style={{ color: '#888' }}>Tỷ lệ chuyển đổi (Từ Đơn đã đặt thành Đơn đã xác nhận)</span>
              </span>
              <div className="eds-popover eds-popover--light info-tooltip" style={{ color: '#b7b7b7', marginLeft: '3px' }}>
                <div className="eds-popover__ref">
                  <i className="eds-icon" style={{ cursor: 'pointer' }}>
                    <Tooltip title="Số khách truy cập và có đơn đã xác nhận chia số khách đã đặt hàng.">
                      <InfoCircleOutlined style={{ fontSize: 14, color: '#ccc' }} />
                    </Tooltip>
                  </i>
                </div>
                {/* Popover content hidden by default */}
              </div>            
            </span>
            <p style={{ textAlign: 'left' }}>
              <span className="rate-item-value">0,00</span><span>%</span>
            </p>
          </div>
        </div>

        <div className="rate-item rate-item-3">
          <img
            className="rate-item-img"
            src="/images/visit2paid.png"
            alt=""
          />
          <div className="rate-item-content">
            <span className="ballon-tooltip rate-item-label" style={{ textAlign: 'left' }}>
              <span className="title">
                <span style={{ color: '#888' }}>Tỷ lệ chuyển đổi</span>
              </span>
              <div className="eds-popover eds-popover--light info-tooltip" style={{ color: '#b7b7b7', marginLeft: '3px' }}>
                <div className="eds-popover__ref">
                  <i className="eds-icon" style={{ cursor: 'pointer' }}>
                    <Tooltip title="Số đơn hàng chia cho tổng số lượt nhấp vào sản phẩm trong khoảng thời gian đã chọn.">
                      <InfoCircleOutlined style={{ fontSize: 14, color: '#ccc' }} />
                    </Tooltip>
                  </i>
                </div>
                {/* Popover content hidden by default */}
              </div>            
            </span>
            <p style={{ textAlign: 'left' }}>
              <span className="rate-item-value">0,00</span><span>%</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
