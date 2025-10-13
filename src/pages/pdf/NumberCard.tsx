import React from "react";

interface NumberCardProps {
    number: number | string;
    title: string;
    description: string;
}

const NumberCard: React.FC<NumberCardProps> = ({ number, title, description }) => {
    const containerStyle: React.CSSProperties = {
        position: "relative",
        backgroundColor: "#fff",
        border: "1px solid gold",
        zIndex: 10,
        width: "200px",
        height: "200px",
        padding: "24px",
        textAlign: "center",
        color: "#33348B",
        fontFamily: "'Roboto', sans-serif",
    };

    const cornerTopLeft: React.CSSProperties = {
        position: "absolute",
        top: 10,
        left: 10,
        width: "18px",
        height: "18px",
        borderTop: "2px solid #D2B887",
        borderLeft: "2px solid #D2B887",
        borderTopLeftRadius: "2px",
    };

    const cornerBottomRight: React.CSSProperties = {
        position: "absolute",
        bottom: 10,
        right: 10,
        width: "18px",
        height: "18px",
        borderBottom: "2px solid #D2B887",
        borderRight: "2px solid #D2B887",
        borderBottomRightRadius: "2px",
    };

    const numberStyle: React.CSSProperties = {
        marginTop: "12px",
        fontSize: "32px",
        fontWeight: "bold",
        marginBottom: "8px",
        color: "#33348B",
    };

    const titleStyle: React.CSSProperties = {
        fontSize: "16px",
        fontWeight: 800,
        marginBottom: "8px",
        textTransform: "uppercase",
        color: "#33348B",
    };

    const descStyle: React.CSSProperties = {
        fontSize: "12px",
        lineHeight: "1.1",
        color: "#33348B",
        textAlign: "justify",
        lineClamp: 6,
    };

    return (
        <div
            style={{
                height: "200px",
                width: "200px",
                zIndex: 10,
                position: "relative",
                display: "block",
                background: "linear-gradient(to right, #8b5e3c, #d6a85b, #f5e2a8, #d6a85b, #8b5e3c)"
            }}
        >
            <div
                style={{
                    position: "absolute",
                    backgroundColor: "#fff",
                    border: "1px solid gold",
                    width: "195px",
                    height: "195px",
                    top: -5,
                    left: -5,
                    zIndex: 0,
                    padding: "12px 12px",
                    textAlign: "center",
                    color: "#33348B",
                }}
            >
                <div style={cornerTopLeft}></div>
                <div style={cornerBottomRight}></div>

                <h2 style={numberStyle} className="style-script-regular">{number}</h2>
                <h3 style={titleStyle} dangerouslySetInnerHTML={{ __html: title }}></h3>
                <p style={descStyle}>{description}</p>
            </div>
        </div>
    );
};

export default NumberCard;
