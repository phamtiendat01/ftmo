import React from "react";
import "./step.scss";
import DownNarrowIcon from "components/Icon/DownNarrowIcon";

interface optionsProps {
  name: string;
  description: string;
  optionName: string;
  optionDescription?: string;
  optionNote?: {
    title: string;
    description: string;
  };
  optionList: {
    title: string;
    active: boolean;
  }[];
}
interface ShippingConfigProps {
  setAllowNext?: (allow: boolean) => void;
  setAllowSave: (allow: boolean) => void;
}
const ShippingConfig: React.FC<ShippingConfigProps> = ({
  setAllowNext,
  setAllowSave,
}) => {
  const [options, setOptions] = React.useState<optionsProps[]>([
    {
      name: "Hỏa Tốc",
      description:
        "Enable this option to provide delivery to your buyers within 2 hours from order pick-up time.",
      optionName: "Hỏa Tốc",
      optionDescription: "[COD đã tắt]",
      optionList: [
        { title: "Kích hoạt đơn vị vận chuyển này", active: false },
        { title: "Kích hoạt COD", active: false },
      ],
    },
    {
      name: "Nhanh",
      description:
        "Phương thức vận chuyển chuyên nghiệp, nhanh chóng và đáng tin cậy",
      optionName: "Nhanh",
      optionList: [
        { title: "Kích hoạt đơn vị vận chuyển này", active: false },
        { title: "Kích hoạt COD", active: false },
      ],
    },
    {
      name: "Tiết Kiệm",
      description: "Phương thức vận chuyển với mức phí cạnh tranh nhất",
      optionName: "Tiết Kiệm",
      optionList: [
        { title: "Kích hoạt đơn vị vận chuyển này", active: false },
        { title: "Kích hoạt COD", active: false },
      ],
    },
    {
      name: "Tủ Nhận Hàng",
      description:
        "Cho phép Người mua tự nhận đơn hàng tại địa điểm và thời gian thuận tiện",
      optionName: "Tủ Nhận Hàng",
      optionNote: {
        title: "Giới hạn vận chuyển",
        description: "Khối lượng tối đa: 2000g",
      },
      optionList: [{ title: "Kích hoạt đơn vị vận chuyển này", active: false }],
    },
    {
      name: "Hàng Cồng Kềnh",
      description: "",
      optionName: "Hàng Cồng Kềnh",
      optionList: [{ title: "Kích hoạt đơn vị vận chuyển này", active: false }],
    },
    {
      name: "Giao Hàng Siêu Tốc",
      description:
        "Phương thức vận chuyển nhanh chóng, giao hàng trong vòng 1 giờ.",
      optionName: "Giao Hàng Siêu Tốc",
      optionList: [{ title: "Kích hoạt đơn vị vận chuyển này", active: false }],
    },
    {
      name: "Thêm đơn vị vận chuyển",
      description:
        "Lưu ý: BEQ không hỗ trợ theo dõi quá trình cho các phương thức vận chuyển không có tích hợp và cũng sẽ không chịu trách nhiệm về bất kỳ sản phẩm nào bị thiếu hoặc hư hỏng.",
      optionName: "Thêm đơn vị vận chuyển",
      optionList: [{ title: "Kích hoạt đơn vị vận chuyển này", active: false }],
    },
  ]);

  React.useEffect(() => {
    setAllowSave(false);
  }, []);
  return (
    <div className="shipping-config-container">
      {options.map((option, index) => (
        <ShippingItemConfig
          key={index}
          itemName={option.name}
          itemDescription={option.description}
          optionName={option.optionName}
          optionDescription={option.optionDescription}
          optionNote={option.optionNote}
          optionList={option.optionList}
          onClick={(e) => {
            const updatedOptions = [...options];

            if (updatedOptions[index] && updatedOptions[index].optionList) {
              if (
                e === 0 &&
                updatedOptions[index].optionList[1] &&
                updatedOptions[index].optionList[1].active
              ) {
                updatedOptions[index].optionList[1].active =
                  !updatedOptions[index].optionList[1].active;
              }
              if (
                e === 1 &&
                updatedOptions[index].optionList[0] &&
                !updatedOptions[index].optionList[0].active
              ) {
                updatedOptions[index].optionList[0].active =
                  !updatedOptions[index].optionList[0].active;
              }
            }

            updatedOptions[index].optionList[e].active =
              !updatedOptions[index].optionList[e].active;

            setOptions(updatedOptions);
            if (setAllowNext) {
              setAllowNext(
                updatedOptions.some((opt) => opt.optionList[0].active)
              );
            }
          }}
        />
      ))}
    </div>
  );
};
interface ShippingItemConfigProps {
  itemName: string;
  itemDescription: string;
  optionName?: string;
  optionDescription?: string;
  optionNote?: {
    title: string;
    description: string;
  };
  optionList: {
    title: string;
    active: boolean;
  }[];
  onClick?: (index: number) => void;
}
const ShippingItemConfig: React.FC<ShippingItemConfigProps> = ({
  itemName,
  optionName,
  itemDescription,
  optionDescription,
  optionNote,
  optionList,
  onClick,
}) => {
  const [showDetails, setShowDetails] = React.useState(false);
  const [showOption, setShowOption] = React.useState(false);
  const [waringModal, setWaringModal] = React.useState(false);
  const [selectedOption, setSelectedOption] = React.useState<number>(0);
  function handleWaringCofirm(e: number) {
    setWaringModal(false);
    if (onClick) onClick(e);
  }
  const [waringCOD, setWaringCOD] = React.useState(false);
  function handleWaringCODConfirm(e: number) {
    setWaringCOD(false);
    if (onClick) onClick(e);
  }

  return (
    <div className={`shipping-item-config-container `}>
      {waringCOD && (
        <ShippingWarningModal
          onCancel={() => {
            setWaringCOD(false);
          }}
          index={selectedOption}
          onConfirm={() => {
            handleWaringCODConfirm(selectedOption);
          }}
          content={
            <p>
              Tắt COD sẽ không cho phép người mua thanh toán khi nhận hàng. Bạn
              có chắc chắn muốn tắt COD không?
            </p>
          }
        />
      )}
      {waringModal && (
        <ShippingWarningModal
          onCancel={() => {
            setWaringModal(false);
          }}
          index={selectedOption}
          onConfirm={() => {
            handleWaringCofirm(selectedOption);
          }}
          content={
            <p>
              Kênh vận chuyển này sẽ được tắt trên tất cả các sản phẩm hiện có
              của shop. Người mua sẽ không hoàn tất được đơn hàng hoặc sản phẩm
              không hiển thị với người mua nếu không có bất kỳ phương thức vận
              chuyển khả dụng nào.
            </p>
          }
        />
      )}
      <div className="shipping-item-config-title">
        <div style={{ flex: 1, cursor: "pointer", width: "80%" }}>
          <h2>{itemName}</h2>
          <p style={{ color: "#818181" }}>{itemDescription}</p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation(); // Prevent click from bubbling up to the container
            setShowDetails(!showDetails);
          }}
          className={`shipping-item-config-btn ${showDetails ? "active" : ""}`}
        >
          {showDetails ? (
            <span className="shipping-item-config-btn-text">
              Thu gọn
              <span style={{ rotate: "180deg" }}>
                <DownNarrowIcon />
              </span>
            </span>
          ) : (
            <span className="shipping-item-config-btn-text">
              Mở rộng
              <span>
                <DownNarrowIcon />
              </span>
            </span>
          )}
        </button>
      </div>

      {showDetails && (
        <div className="configBox-container">
          <div className="shipping-item-config-configBox">
            <div className="configBox-config-title">
              <h2>
                {optionName}{" "}
                <p>
                  {" "}
                  {optionList[1]
                    ? optionList[1].active
                      ? "[COD đã bật]"
                      : "[COD đã tắt]"
                    : ""}{" "}
                </p>
              </h2>
            </div>
            <div className="configBox-config-switch">
              {!showOption && (
                <label className="switch">
                  <input
                    type="checkbox"
                    value={String(optionList[0].active)}
                    checked={optionList[0].active}
                    onChange={(e) => {
                      e.stopPropagation(); // Prevent click from bubbling up
                      setSelectedOption(0);
                      if (optionList[0].active) {
                        setWaringModal(true);
                      } else {
                        if (onClick) onClick(0);
                      }
                    }}
                  />
                  <span className="slider round"></span>
                </label>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent click from bubbling up to the container
                  setShowOption(!showOption);
                }}
                className={``}
              >
                {showOption ? (
                  <span style={{ rotate: "180deg" }}>
                    <DownNarrowIcon />
                  </span>
                ) : (
                  <span className="">
                    <DownNarrowIcon />
                  </span>
                )}
              </button>
            </div>
          </div>

          {showOption && (
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "row",
                borderTop: "1px solid #ccc",
              }}
            >
              {optionNote && (
                <div
                  className="configBox-config-note"
                  style={{
                    width: "50%",
                    borderRight: "1px solid #ccc",
                    padding: "10px 30px",
                  }}
                >
                  <h3 style={{ fontSize: "12px", color: "rgb(155 155 155)" }}>
                    {optionNote.title}
                  </h3>
                  <p style={{ fontSize: "14px" }}>{optionNote.description}</p>
                </div>
              )}
              <div
                className="configBox-config-list"
                style={{
                  width: "50%",
                  flexGrow: 1,
                  padding: "10px 30px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {optionList.map((option, index) => (
                  <div key={index} className="option-detail">
                    <p>{option.title}</p>
                    <label className="switch">
                      <input
                        type="checkbox"
                        value={String(optionList[index].active)}
                        checked={optionList[index].active}
                        onChange={(e) => {
                          e.stopPropagation();
                          setSelectedOption(index);
                          if (index === 1) {
                            if (optionList[index].active) {
                              setWaringCOD(true);
                            } else {
                              if (onClick) onClick(index);
                            }
                          } else if (index === 0) {
                            if (optionList[0].active) {
                              setWaringModal(true);
                            } else {
                              if (onClick) onClick(0);
                            }
                          } else {
                            if (onClick) onClick(index);
                          }
                        }}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface ShippingWarningProps {
  onCancel: () => void;
  index: number;
  onConfirm: () => void;
  content?: React.ReactNode; // Nội dung tuỳ chọn
}

const ShippingWarningModal: React.FC<ShippingWarningProps> = ({
  onCancel,
  onConfirm,
  content,
  index,
}) => {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <h3>Lưu ý</h3>
          <button className="close-button" onClick={onCancel}>
            ×
          </button>
        </div>
        <div className="modal-body">
          {content ? (
            content
          ) : (
            <p>
              Kênh vận chuyển này sẽ được tắt trên tất cả các sản phẩm hiện có
              của shop. Người mua sẽ không hoàn tất được đơn hàng hoặc sản phẩm
              không hiển thị với người mua nếu không có bất kỳ phương thức vận
              chuyển khả dụng nào.
            </p>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onCancel}>
            Hủy
          </button>
          <button className="btn-confirm" onClick={onConfirm}>
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShippingConfig;
