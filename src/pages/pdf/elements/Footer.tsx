import React from "react";

interface FooterProps {
  pageNumber: number;
}

const Footer: React.FC<FooterProps> = ({ pageNumber }) => {
  const footerStyle: React.CSSProperties = {
    position: "absolute",
    bottom: "0",
    left: "50%",
    transform: "translateX(-50%)",
    width: "100vw",
    height: "60px",
    margin: "0",
    padding: "0",
  };

  const bottomSectionStyle: React.CSSProperties = {
    position: "absolute",
    bottom: "0",
    left: "0",
    right: "0",
    width: "100%",
    height: "60px",
    backgroundColor: "#2e2f89",
    margin: "0",
    padding: "0",
    zIndex: 1,
  };

  const whiteBorderStyle: React.CSSProperties = {
    position: "absolute",
    bottom: "30px",
    left: "0",
    width: "70%",
    height: "40px",
    background: "white",
    clipPath: "polygon(0 0, 100% 0%, 96% 100%, 0% 100%)",
    margin: "0",
    padding: "0",
    zIndex: 3,
  };

  const innerBorderStyle: React.CSSProperties = {
    position: "absolute",
    bottom: "30px",
    left: "-8px",
    width: "70%",
    height: "40px",
    background: "linear-gradient(135deg, #e3ae69 0%, #f9d88c 25%, #dda967 50%, #feeeb8 100%)",
    clipPath: "polygon(0 0, 100% 0%, 96% 100%, 0% 100%)",
    margin: "4px",
    padding: "",
    zIndex: 4,
  };

  const pageNumberStyle: React.CSSProperties = {
    position: "absolute",
    right: "40px",
    bottom: "6px",
    color: "white",
    fontSize: "16px",
    fontWeight: "normal",
    zIndex: 4,
  };

  const shadowStyle: React.CSSProperties = {
    position: "absolute",
    top: "0",
    left: "0",
    right: "0",
    bottom: "20px",
    width: "100%",
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
    margin: "0",
    padding: "0",
    zIndex: 0,
  };

  return (
    <div style={footerStyle}>
      <div style={shadowStyle} />
      
      <div style={bottomSectionStyle} />
      <div style={whiteBorderStyle} />
      <div style={innerBorderStyle} />
      
      <div style={pageNumberStyle}>
        {pageNumber}
      </div>
    </div>
  );
};

export default Footer;
