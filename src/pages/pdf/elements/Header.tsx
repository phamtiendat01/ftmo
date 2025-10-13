import React from "react";

type Props = {
  name: string;
  dob: string;
};

const Header: React.FC<Props> = ({ name, dob }) => {
  return (
    <header style={{ textAlign: "right", marginBottom: "24px", borderBottom: "2px solid #2E2F89", paddingBottom: "1px", width: "100%" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "360", margin: "0", color: "#2E2F89", fontFamily: "'Roboto', sans-serif" }}>{name}</h1>
      <p style={{ fontSize: "18px", fontWeight: "300", margin: "0", color: "#2E2F89", fontFamily: "'Roboto', sans-serif" }}>{dob}</p>
    </header>
  );
};

export default Header;