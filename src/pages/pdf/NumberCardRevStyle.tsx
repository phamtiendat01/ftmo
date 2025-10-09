import React from "react";

interface NumberCardProps {
    number: number | string;
    title: string;
    description: string;
}

const NumberCardRev: React.FC<NumberCardProps> = ({ number, title, description }) => {
    const containerStyle: React.CSSProperties = {
        position: "relative",
        backgroundColor: "#fff",
        border: "1px solid gold",
        zIndex: 10,
        width: "220px",
        height: "220px",
        padding: "24px",
        textAlign: "center",
        color: "#33348B",
        fontFamily: "'Roboto', sans-serif",
    };

    const cornerTopLeft: React.CSSProperties = {
        position: "absolute",
        top: 0,
        left: 0,
        width: "18px",
        height: "18px",
        borderTop: "2px solid #D2B887",
        borderLeft: "2px solid #D2B887",
        borderTopLeftRadius: "2px",
    };

    const cornerBottomRight: React.CSSProperties = {
        position: "absolute",
        bottom: 0,
        right: 0,
        width: "18px",
        height: "18px",
        borderBottom: "2px solid #D2B887",
        borderRight: "2px solid #D2B887",
        borderBottomRightRadius: "2px",
    };

    const numberStyle: React.CSSProperties = {
        marginTop: "24px",
        fontSize: "32px",
        fontWeight: "bold",
        marginBottom: "8px",
        color: "#fff",
    };

    const titleStyle: React.CSSProperties = {
        fontSize: "16px",
        fontWeight: 800,
        marginBottom: "8px",
        textTransform: "uppercase",
        color: "#fff",
    };

    const descStyle: React.CSSProperties = {
        fontSize: "12px",
        lineHeight: "1.1",
        color: "#fff",
        textAlign: "justify",
        lineClamp: 6,
    };

    return (
        <div
            style={{
                height: "220px",
                width: "220px",
                zIndex: 10,
                position: "relative",
                display: "block",
                background: "#00008B"
            }}
        >
            <div
                style={{
                    position: "absolute",
                    display: "block",
                    overflow: "hidden",
                    backgroundColor: "#fff",
                    border: "1px solid #00008B",
                    width: "215px",
                    height: "215px",
                    top: -5,
                    left: -5,
                    zIndex: 0,
                    padding: "8px",
                    textAlign: "center",
                    color: "#fff",
                }}
            >
                <div style={{
                    width: "100%",
                    height: "100%",
                    color: "#fff",
                    padding: "8px",
                    backgroundColor: "rgb(74 82 204)",
                }}>
                    <h2 style={numberStyle} className="style-script-regular">{number}</h2>
                    <h3 style={titleStyle} dangerouslySetInnerHTML={{ __html: title }}></h3>
                    <p style={descStyle}>{description}</p>
                </div>
            </div>
        </div>
    );
};

export default NumberCardRev;
