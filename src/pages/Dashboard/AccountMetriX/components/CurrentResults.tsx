import { Tooltip } from "antd"

interface CurrentResultsProps {
  todayPermittedLoss: number
}

const CurrentResults = (props: CurrentResultsProps) => {

  const {todayPermittedLoss} = props

  return (
    <div className="portlet p-0 mt-3">
      <div className="portlet__body p-0">
        <table className="ftmo-table w-100 table--stretched d-none d-md-table" id="ticket">
          <thead>
            <tr>
              <th colSpan={4} className="pb-2">
                <h6 className="text-primary">
                  Current Results
                </h6>
              </th>
            </tr>

            <tr>
              <th
                className="cursor-pointer countdown__tooltip"
                data-bs-html="true"
                data-bs-placement="top"
                data-date-format="en_US"
                data-server-date="2025-06-25 05:24:00"
                data-ticker-id="1"
                data-bs-original-title="This value indicates the amount of permitted loss buffer you have on any given day, relative to the current equity of your account.&lt;br&gt;&lt;br&gt;Today's permitted loss will reset in &lt;span id='ticker-1'&gt;&lt;span&gt;"
                data-reminder="64741"
              >
                <div className="d-flex align-items-center">Today's permitted loss
                  <Tooltip
                    title={<span>This value indicates the amount of permitted loss buffer you have on any given day, relative to the current equity of your account.</span>}
                    placement="top"
                    overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                  >
                    <i className="bi bi-info-circle tooltip-icon"></i>
                  </Tooltip>
                </div>
              </th>
              <th className="cursor-pointer" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="This value indicates the amount of permitted loss buffer you have in total, relative to the current equity of your account.">
                <div className="d-flex align-items-center">Max permitted loss
                  <Tooltip
                    title={<span>This value indicates the amount of permitted loss buffer you have in total, relative to the current equity of your account.</span>}
                    placement="top"
                    overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                  >
                    <i className="bi bi-info-circle tooltip-icon"></i>
                  </Tooltip>
                </div>
              </th>
              <th className="cursor-pointer" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-original-title="This value shows your closed and floating P/L, as measured from the midnight CE(S)T.">
                <div className="d-flex align-items-center">Today's profit
                  <Tooltip
                    title={<span>This value shows your closed and floating P/L, as measured from the midnight CE(S)T.</span>}
                    placement="top"
                    overlayInnerStyle={{ whiteSpace: 'pre-line' }}
                  >
                    <i className="bi bi-info-circle tooltip-icon"></i>
                  </Tooltip>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                ${todayPermittedLoss?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td>
                $982.72
              </td>
              <td>
                -$8.12
              </td>
            </tr>
          </tbody>
        </table>

        <table className="ftmo-table w-100 table--stretched d-md-none">
          <tbody>
            <tr>
              <td colSpan={2} className="text-primary">
                Current Results
              </td>
            </tr>
            <tr>
              <td>Today's permitted loss</td>
              <td className="text-end">
                $491.88
              </td>
            </tr>
            <tr>
              <td>Max permitted loss</td>
              <td className="text-end">
                $982.72
              </td>
            </tr>

            <tr>
              <td>Today's profit</td>
              <td className="text-end">
                -$8.12
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CurrentResults