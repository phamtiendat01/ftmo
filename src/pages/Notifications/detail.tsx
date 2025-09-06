import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getNotificationByID, NotificationData } from './function';
import Layout from 'Layout'
export default function NotificationDetailPage() {
    const { id } = useParams();
    const [notificationData, setNotificationData] = useState<NotificationData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        getNotificationByID(Number(id)).then(data => {
            if (data) {
                setNotificationData(data);
            } else {
                setError('Notification not found');
            }
            setLoading(false);
        }).catch(err => {
            setError('Error fetching notification');
            setLoading(false);
        });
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
            <div  className="detailNotification" style={{ padding: '20px',  borderRadius: '8px' }}>
                <h2>{notificationData.title}</h2>
                <h3 style={{ color: '#666' }}>{notificationData.subtitle}</h3>
                <p style={{ color: '#888', fontSize: '0.9em' }}>{new Date(notificationData.createdAt).toLocaleString()}</p>
                <div style={{ marginTop: '20px', whiteSpace: 'pre-wrap' }}>
                    {notificationData.message}
                </div>
            </div>
        </Layout>
    );
}