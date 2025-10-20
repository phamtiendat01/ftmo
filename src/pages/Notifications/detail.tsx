import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom'
import { getNotificationByID, markAsRead, NotificationData } from './function';
import Layout from 'Layout'
export default function NotificationDetailPage() {
    const { id } = useParams();
    const [notificationData, setNotificationData] = useState<NotificationData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [titleHandled, setTitleHandled] = useState<string>('')

    const parseTitle = (rawTitle: string) => {
        let title2 = rawTitle;

        if (rawTitle.startsWith("[true]")) {
            title2 = rawTitle.replace("[true]", "").trim();
        } else if (rawTitle.startsWith("[WARNING]")) {
            title2 = rawTitle.replace("[WARNING]", "").trim();
        }

        setTitleHandled(title2)
    };


    function formatNotificationMessage(message: string): string {
        let textPart = message;
        let details: Record<string, any> | null = null;

        // Tìm phần JSON trong "Details"
        const match = message.match(/Details:\s*(\{.*\})/);
        if (match) {
            try {
                details = JSON.parse(match[1]);
                textPart = message.split("Details:")[0].trim();
            } catch (e) {
                details = null;
            }
        }

        // Format key
        const formatKey = (key: string) => {
            return key
                .replace(/_/g, " ")
                .replace(/\b\w/g, (c) => c.toUpperCase());
        };

        let formatted = textPart;

        // if (details) {
        //     formatted += `\nDetail:`;
        //     for (const [key, value] of Object.entries(details)) {
        //         let displayVal: string;
        //         if (typeof value === "number") {
        //             // hiển thị số có 2 chữ số thập phân
        //             displayVal = value.toFixed(2);
        //         } else {
        //             displayVal = String(value ?? "N/A");
        //         }
        //         formatted += `\n- ${formatKey(key)}: ${displayVal}`;
        //     }
        // }

        return formatted;
    }

    useEffect(() => {
        getNotificationByID(Number(id)).then(data => {
            if (data) {
                parseTitle(data.title)
                setNotificationData(data);

            } else {
                setError('Notification not found');
            }
            setLoading(false);
        }).catch(err => {
            setError('Error fetching notification');
            setLoading(false);
        });
        markAsRead(Number(id));
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!notificationData) {
        return <div>No notification data available.</div>;
    }

    return (
        <Layout>
            <div style={{ padding: '20px', }}>
                <Link to="/notifications" style={{ textDecoration: 'none', color: '#007bff', display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-arrow-left" viewBox="0 0 16 16" style={{ marginRight: '8px' }}>
                        <path fillRule="evenodd" d="M15 8a.5.5 0 0 1-.5.5H2.707l3.147 3.146a.5.5 0 0 1-.708.708l-4-4a.5.5 0 0 1 0-.708l4-4a.5.5 0 1 1 .708.708L2.707 7.5H14.5A.5.5 0 0 1 15 8z" />
                    </svg>
                    Back to Notifications
                </Link>
            </div>
            <div className="detailNotification" style={{ padding: '20px', borderRadius: '8px' }}>
                <h3 style={{ color: '#666' }}>
                    {(notificationData.subtitle ?? '').replace(/^\[|\]$/g, '')}
                </h3>
                <p style={{ color: '#888', fontSize: '0.9em' }}>{new Date(notificationData.createdAt).toLocaleString().replace(/^\[|\]$/g, '')}</p>
                <div style={{ marginTop: '20px', whiteSpace: 'pre-wrap' }}>
                    {formatNotificationMessage(notificationData.message)}
                </div>
            </div>
        </Layout>
    );
}