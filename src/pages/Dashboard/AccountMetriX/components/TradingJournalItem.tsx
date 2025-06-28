import { Select, SelectProps } from "antd";
import { useEffect, useState } from "react";
import { SearchOutlined } from '@ant-design/icons';

interface TradingJournalItemProps{
  data: {
    history_id: string
    type: string
    opentime: string
    volume: number
    symbol: string
    PnL: number
    pips: number
    duration: number
  }
}

const TradingJournalItem = (props: TradingJournalItemProps) => {

  const {data} = props

  const [isShowOneTrading, setShowOneTrading] = useState(false);
  const [checkedMap, setCheckedMap] = useState({
      buy: true,
      sell: false,
      AUDJPY: false,
      AUDUSD: false,
      EURUSD: false,
      GBPUSD: false,
      USDJPY: false,
    });
  const [getDate, setGetDate] = useState<string>('')
  const [getTime, setGetTime] = useState<string>('')

  const options: SelectProps['options'] = [];

  const handleChange = (type: 'buy' | 'sell' | 'AUDJPY' | 'AUDUSD' | 'EURUSD' | 'GBPUSD' | 'USDJPY') => {
    setCheckedMap(prev => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  function formatFullDate(input: string) {
    const date = new Date(input);

    if (isNaN(date.getTime())) return "";

    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" });
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    setGetDate(`${day} ${month} ${year}`);
    setGetTime(`${hours}:${minutes}:${seconds}`)
  }

  function formatDurationWithConditionalBreak(seconds: number): JSX.Element {
    const totalSeconds = Math.floor(seconds);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const remainingSeconds = totalSeconds % 60;

    const hasDayHour = days > 0 || hours > 0;

    const line1Parts = [];
    if (days > 0) line1Parts.push(`${days}d`);
    if (hours > 0) line1Parts.push(`${hours}h`);

    const line2Parts = [];
    if (minutes > 0) line2Parts.push(`${minutes}m`);
    if (remainingSeconds > 0 || (line2Parts.length === 0 && !hasDayHour)) {
      line2Parts.push(`${remainingSeconds}s`);
    }

    if (hasDayHour) {
      return (
        <>
          {line1Parts.join(' ') || '0h'}
          <br />
          {line2Parts.join(' ') || '0s'}
        </>
      );
    } else {
      return <>{line2Parts.join(' ') || '0s'}</>;
    }
  }

  useEffect(() => {
    formatFullDate(data.opentime)
  }, [data])

  return (
    <>
      <tr>
        <td className="text-break">{data.history_id}</td>
        <td title="2025-06-24 06:42:17">
          <div className="journal__date">
            {getDate}
          </div>
          <span className="journal__time">{getTime}</span>
        </td>
        <td className={`text-bold ${data.type === 'Buy' ? 'text-success' : 'text-danger'}`}>{data.type}</td>
        <td>{data.volume}</td>
        <td>{data.symbol}</td>
        <td>1.37218</td>

        <td>
          <span title="1.37057"> 1.37… </span>
        </td>
        <td>
          <span title="1.37444"> 1.37… </span>
        </td>
        <td title="2025-06-24 16:00:55">
          <div className="journal__date">
            24 Jun 2025
          </div>
          <span className="journal__time">16:00:55</span>
        </td>
        <td>1.37053</td>
        <td>0.00</td>
        <td>-0.04</td>
        <td className="text-bold text-danger">-1.20</td>
        <td className="text-bold">-16.5</td>
        <td className="text-bold text-center">
          {formatDurationWithConditionalBreak(data.duration)}
        </td>
        <td>
          <i onClick={() => setShowOneTrading(!isShowOneTrading)} className={`fi fi--inside fi--themed open-detail ${isShowOneTrading ? 'fi--primary' : ''}`}></i>
        </td>
      </tr>
      {isShowOneTrading && (
        <tr>
          <td colSpan={16}>
            <div className="trading-journal__trade-detail my-3">
              <div className="row">
                <div className="col-sm-6 col-12 upload_wrapper">
                  <span className="trading-journal__trade-detail--label">
                    Graph on opening the trade
                    <span className="trading-journal__trade-detail--delete-image-icon delete-image" data-login="1510971109" data-ticket="260227518" data-type="open-image" style={{ display: 'none' }}>
                      <i className="bi bi-x-square"></i>
                    </span>
                  </span>
                  <div className="existing_image" id="close_img_wrapper_260227518"></div>
                  <div className="d-none"></div>
                  <form action="/journal/ajax_upload_image/" className="dropzone dz-clickable" id="dropzone260227518" encType="multipart/form-data">
                    <input type="hidden" name="login" value="1510971109" />
                    <input type="hidden" name="ticket" value="260227518" />
                    <input type="hidden" name="type" value="open-image" />
                    <div className="dz-message" data-dz-message="">
                      <span className="d-flex align-items-center">
                        <i className="fi fi--plus-in-circle fi--themed"></i>
                        &nbsp; Drag and drop file here or click
                      </span>
                    </div>
                  </form>
                  <br />
                </div>

                <div className="col-sm-6 col-12 upload_wrapper">
                  <span className="trading-journal__trade-detail--label">
                    Graph on closing the trade
                    <span className="trading-journal__trade-detail--delete-image-icon delete-image" data-login="1510971109" data-ticket="260227518" data-type="close-image" style={{ display: 'none' }}>
                      <i className="bi bi-x-square"></i>
                    </span>
                  </span>
                  <div className="existing_image" id="close_img_wrapper_b_260227518"></div>
                  <div className="d-none"></div>
                  <form action="/journal/ajax_upload_image/" className="dropzone dz-clickable" id="dropzone_b_260227518" encType="multipart/form-data">
                    <div className="dz-message" data-dz-message="">
                      <span className="d-flex align-items-center">
                        <i className="fi fi--plus-in-circle fi--themed"></i>
                        &nbsp; Drag and drop file here or click
                      </span>
                    </div>
                    <input type="hidden" name="login" value="1510971109" />
                    <input type="hidden" name="ticket" value="260227518" />
                    <input type="hidden" name="type" value="close-image" />
                  </form>
                  <br />
                </div>
              </div>

              <div className="row my-3">
                <div className="col-sm-6 col-12 upload_wrapper">
                  <label className="trading-journal__trade-detail--label d-flex align-items-center" htmlFor="entry-strategy-260227518"> Entry strategy </label>
                  <textarea onKeyUp={(e) => { /* auto_grow(e.target) */ }} data-target="comment_open" data-login="1510971109" data-ticket="260227518" className="form-control" placeholder="Write a record" rows={1} id="entry-strategy-260227518"></textarea>
                  <br />
                </div>
                <div className="col-sm-6 col-12 upload_wrapper">
                  <label className="trading-journal__trade-detail--label d-flex align-items-center" htmlFor="exit-strategy-260227518"> Exit strategy </label>
                  <textarea onKeyUp={() => { /* auto_grow(this) */ }} data-target="comment_close" data-login="1510971109" data-ticket="260227518" className="form-control" placeholder="Write a record" rows={1} id="exit-strategy-260227518"></textarea>
                  <br />
                </div>
              </div>

              <div className="row my-3">
                <div className="col-sm-6 col-12 upload_wrapper">
                  <label className="trading-journal__trade-detail--label d-flex align-items-center" htmlFor="comments-on-trade-260227518"> Comments on trade </label>
                  <textarea onKeyUp={() => { /* auto_grow(this) */ }} data-target="comment_notes" data-login="1510971109" data-ticket="260227518" className="form-control" placeholder="Write a record" rows={1} id="comments-on-trade-260227518"></textarea>
                  <br />
                </div>

                <div className="col-sm-6 col-12 upload_wrapper">
                  <span className="trading-journal__trade-detail--label d-flex align-items-center align-middle"> Tags </span>
                  <div className='t-ctrl-select-tag'>
                    <Select
                      mode="tags"
                      style={{ width: '100%' }}
                      placeholder="Insert tag here"
                      onChange={handleChange}
                      options={options}
                      suffixIcon={
                        <SearchOutlined style={{ display: 'none' }} />
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

export default TradingJournalItem