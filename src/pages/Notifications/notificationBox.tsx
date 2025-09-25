import React, { useEffect, useState } from "react";
import { markAsRead } from "./function";

interface NotificationBoxProps {
    id: string;
    title: string;
    message: string;
    isRead: boolean;
    createdAt: string;
}

// NotificationBox component to display individual notifications in popup navbar
const NotificationBox: React.FC<NotificationBoxProps> = ({ id, title, message, isRead, createdAt }) => {

    let textPart = message;
    let details: Record<string, any> | null = null;

    const [isTrue, setIsTrue] = useState<boolean>(false)
    const [titleHandled, setTitleHandled] = useState<string>('')

    const parseTitle = (rawTitle: string) => {
        let isTrue2 = false;
        let title2 = rawTitle;

        if (rawTitle.startsWith("[true]")) {
            isTrue2 = true;
            title2 = rawTitle.replace("[true]", "").trim();
        } else if (rawTitle.startsWith("[WARNING]")) {
            isTrue2 = false;
            title2 = rawTitle.replace("[WARNING]", "").trim();
        }

        setIsTrue(isTrue2)
        setTitleHandled(title2)
    };

    useEffect(() => {
        parseTitle(title)
    }, [title])

    const match = message.match(/Details:\s*(\{.*\})/);
    if (match) {
        try {
            details = JSON.parse(match[1]);
            textPart = message.split("Details:")[0].trim();
        } catch (e) {
            details = null;
        }
    }


    const formatKey = (key: string) => {
        return key
            .replace(/_/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
    };

    return (
        <div
            onClick={async () => {
                await markAsRead(Number(id));
                window.open(`/notifications/${id}`, '_self');

            }}
            className={`notification-box ${isRead ? 'isread' : ''}`} style={{ width: '100%', wordBreak: 'break-word' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p>
                    <strong>{titleHandled}</strong>
                </p>
                <span>
                    {!isRead && <span className="unread-indicator" style={{
                        display: 'inline-block',
                        width: '10px',
                        height: '10px',
                        backgroundColor: '#007bff',
                        borderRadius: '50%',
                        marginLeft: '8px'
                    }}>
                    </span>}
                </span>
            </div>
            <div style={{ margin: 0, wordBreak: 'break-word' }}>
                <p>{textPart}</p>
                {details && (
                    <>
                        <p>Detail:</p>
                        <ul>
                            {Object.entries(details).map(([key, value]) => (
                                <li key={key}>
                                    - {formatKey(key)}: {value ?? "N/A"}
                                </li>
                            ))}
                        </ul>
                    </>
                )}
                {/* {message.length > 200 ? message.slice(0, 200) + "..." : message} */}
            </div>
            <p style={{ fontSize: '0.8em', color: '#888', marginTop: '5px' }}>{new Date(createdAt).toLocaleString()}</p>
        </div>
    );
};

export default NotificationBox;