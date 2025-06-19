import NavbarHeader from "components/Header/NavbarHeader";
import React, { useState } from "react";
import "./index.scss";
import StepSeller from "./step";
import SellerRegShopInfo from "./Step/shopInfo";
import ShippingConfig from "./Step/transportConfig";
import TaxInfo from "./Step/taxInfo";
import IdentityConfirmation from "./Step/identityConfirmation";
import { nextStep } from "store/sellerRegister";

const SellerRegisterStep = () => {
  const [checkStep, setCheckStep] = React.useState(0);
  const [allowNext, setAllowNext] = React.useState(false);
  function handleStepChange(step: number) {
    setCheckStep(step);
  }
  // const [allowSave, setAllowSave] = React.useState(false);
  const {allowSave, setAllowSave} = nextStep()

  const Stepdata = [
    {
      step: 0,
      title: "Thông tin cửa hàng",
      child: (
        <SellerRegShopInfo
          setAllowNext={(e) => setAllowNext(e)}
          setAllowSave={(e) => setAllowSave(e)}
        />
      ),
    },
    {
      step: 1,
      title: "Cài đặt vận chuyển",
      child: (
        <ShippingConfig
          setAllowNext={(e) => setAllowNext(e)}
          setAllowSave={(e) => setAllowSave(e)}
        />
      ),
    },
    // {
    //   step: 2,
    //   title: "Thông tin thuế",
    //   child: (
    //     <TaxInfo
    //       setAllowNext={(e) => setAllowNext(e)}
    //       setAllowSave={(e) => setAllowSave(e)}
    //     />
    //   ),
    // },
    {
      step: 2,
      title: "Thông tin định danh",
      child: (
        <IdentityConfirmation
          setAllowNext={(e) => setAllowNext(e)}
          setAllowSave={(e) => setAllowSave(e)}
        />
      ),
    },
    {
      step: 3,
      title: "Hoàn tất",
      child: (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <h2>Chúc mừng bạn đã hoàn tất đăng ký người bán</h2>
          <p>Bạn có thể bắt đầu bán hàng ngay bây giờ!</p>
          <button
            className="btn btn-primary"
            onClick={() => setAllowNext(true)}
          >
            Bắt đầu bán hàng
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className={`app menu-collapsed `}>
      <NavbarHeader></NavbarHeader>
          <div className="seller-reg-container">
            <div className="seller-reg-box">
              <div>
                <StepSeller
                  data={Stepdata}
                  allowNext={allowNext}
                  onNext={() => setAllowNext(false)}
                  allowSave={allowSave}
                />
              </div>
            </div>
          </div>
      </div>
    </>
  );
};
export default SellerRegisterStep;
