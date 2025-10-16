import React, { useEffect, useState } from "react";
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
    const [titleHandled, setTitleHandled] = useState<string>('')
    let textPart = message;
    let details: Record<string, any> | null = null;

    const parseTitle = (rawTitle: string) => {
        let title2 = rawTitle;

        if (rawTitle.startsWith("[true]")) {
            title2 = rawTitle.replace("[true]", "").trim();
        } else if (rawTitle.startsWith("[WARNING]")) {
            title2 = rawTitle.replace("[WARNING]", "").trim();
        }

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
            onClick={
                async () => {
                    const success = await markAsRead(Number(id));
                    window.open(`/notifications/${id}`, '_self');
                }}
            className={`notification-box ${isRead ? 'isread' : ''}`} style={{ width: '100%', wordBreak: 'break-word' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p>
                    <strong>{titleHandled}</strong>
                </p>
                <span>
                    {
                        !isRead ? (<span className="unread-indicator" style={{
                            display: 'inline-block',
                            width: '10px',
                            height: '10px',
                            backgroundColor: '#007bff',
                            borderRadius: '50%',
                            marginLeft: '8px'
                        }}>
                        </span>) : null
                    }
                </span>
            </div>
            <p>
                <em>{subtitle} {isRead}</em>
            </p>
            <div style={{ margin: 0, wordBreak: 'break-word', width: '100%' }}>
                {/* {message} */}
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
            </div>
            <p style={{ fontSize: '0.8em', color: '#888', marginTop: '5px' }}>{new Date(createdAt).toLocaleString()}</p>
        </div>
    );
};

export default NotificationItem;