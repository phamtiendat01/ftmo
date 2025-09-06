import React from "react";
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
    return (
        <div
            onClick={() => {
                markAsRead(Number(id));
                window.open(`/notifications/${id}`, '_self');

            }}
            className={`notification-box ${isRead ? 'isread' : ''}`} style={{ width: '100%', wordBreak: 'break-word' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p>
                    <strong>{title}</strong>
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
            <p style={{ margin: 0, wordBreak: 'break-word' }}>
                {message.length > 200 ? message.slice(0, 200) + "..." : message}
            </p>
            <p style={{ fontSize: '0.8em', color: '#888', marginTop: '5px' }}>{new Date(createdAt).toLocaleString()}</p>
        </div>
    );
};

export default NotificationBox;