import '../css/popup.scss'

interface PopupProps{
  isOpen: boolean
  setIsOpen: (value: boolean) => void
  title: string
  hinhanh: string
  isShow2?: boolean
}

const Popup = (props: PopupProps) => {

  const {isOpen, setIsOpen, title, hinhanh, isShow2} = props

  return(
    <div className="wrap-popup" style={{ display: isOpen ? 'block' : 'none' }}>
      <div className="bg-popup" onClick={() => setIsOpen(false)} />
      <div className="content-popup">
        <div className="head-popup">
          {title}
        </div>
        <p />
        {isShow2 && <div className="wrap-notice">
          <div className="notice-block">
            <div className="left-notice-block">
              <svg viewBox="64 64 896 896" focusable="false" data-icon="exclamation-circle" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"></path><path d="M464 688a48 48 0 1096 0 48 48 0 10-96 0zm24-112h48c4.4 0 8-3.6 8-8V296c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8z"></path></svg>
            </div>

            <div className="right-notice-block">
              <label htmlFor="">Lưu ý</label>
              <ul>
                <li>Giấy tờ tùy thân phải là bản gốc và còn hiệu lực</li>
                <li>Cần chụp ảnh chân dung của Nhà Bán cùng với mặt trước của giấy tờ tùy thân. Đảm bảo khuôn mặt của bạn và giấy tờ tùy thân nằm gọn trong khung hình.</li>
              </ul>
            </div>
          </div>
        </div>}
        <div className="wrap-img">
          <img src={`${hinhanh}`} loading='lazy' alt="msdoanhnghiep" />
        </div>
        <div className="wrap-btn">
          <button onClick={() => setIsOpen(false)}>OK</button>
        </div>
      </div>
    </div>
  )
}

export default Popup