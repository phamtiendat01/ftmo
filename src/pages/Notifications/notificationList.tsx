import React from "react";
import { markAsRead } from "./function";

interface NotificationItemProps {
    title: string;
    id: string;
    message: string;
    subtitle: string;
    isRead: boolean;
    createdAt: string;
}
// NotificationItem component to display individual notifications in the notification list page
const NotificationItem: React.FC<NotificationItemProps> = ({ title, id, message, subtitle, isRead, createdAt }) => {
    return (
        <div
            onClick={
                async () => {
                    const success = await markAsRead(Number(id));
                    console.log('Mark as read success:', success);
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
            <p>
                <em>{subtitle}</em>
            </p>
            <p style={{ margin: 0, wordBreak: 'break-word' }}>
                {message}
            </p>
            <p style={{ fontSize: '0.8em', color: '#888', marginTop: '5px' }}>{new Date(createdAt).toLocaleString()}</p>
        </div>
    );
};

export default NotificationItem;