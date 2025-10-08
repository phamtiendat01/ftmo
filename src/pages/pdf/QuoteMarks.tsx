import React from "react";

type QuoteMarksProps = {
  color?: string;
  background?: string;
  width?: number;
  height?: number;
  double?: boolean; // nếu true thì hiển thị 2 dấu giống nhau
  reverse?: boolean; // đảo hướng (trái-phải)
  className?: string;
};

const QuoteMarks: React.FC<QuoteMarksProps> = ({
  color = "#33348B",
  background = "#FDFDFE",
  double = true,
  reverse = false,
  className = "",
}) => {
  const SingleQuote = (
    <svg
      viewBox="0 0 35 64"
      width={30}
      height={50}
      className={className}
      style={reverse ? { transform: "scaleX(-1)" } : {}}
    >
      <path
        d="M19 1C23.1233 2.7409 25.6984 5.1639 28 9 28.7365 13.0346 28.4217 16.0963 26.6875 19.8125 26.1306 20.5344 25.5738 21.2563 25 22 24.5875 22.5775 24.175 23.155 23.75 23.75 21 26 18 25 15 26 13 27 18.5993 32.5507 22.625 35.3125 23.6279 36.0099 24.6308 36.7073 25.6641 37.4258 26.4349 37.9453 27.2058 38.4648 28 39 31 40 31 43 27 44 19.5044 44 14.43 39.8657 9 35 3.5098 28.4313.4917 22.0418.6836 13.4336 1.3029 8.6703 4.0562 6.0247 7.1875 2.625 11.1598.3299 14.5151.3301 19 1Z"
        fill={color}
        transform="translate(6,14)"
      />
    </svg>

  );

  return (
    <div
      className={className}
      style={{
        display: "flex",
        alignItems: "center",
        flexDirection: reverse ? "row-reverse" : "row",
      }}
    >
      {SingleQuote}
      {double && SingleQuote}
    </div>
  );
};

export default QuoteMarks;
