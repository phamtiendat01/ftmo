import Layout from 'Layout'
import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { getNotificationPage, getNotifications, getUnreadCount, markAsRead, NotificationData } from './function'
import NotificationItem from './notificationList'
import { ArrowBigLeft, ArrowBigLeftDash, ArrowBigRight, ArrowBigRightDash, LucideAArrowUp, LucideArrowLeft, LucideArrowRight, LucideDecimalsArrowLeft } from 'lucide-react'
const NotificationMainPage = () => {
    const [notifications, setNotifications] = useState<NotificationData[] | []>([])
    const [notificationLeght, setNotificationLeght] = useState(0)
    const [currentPage, setCurrentPage] = useState(1)
    const maxPage = Math.ceil(notificationLeght / 10)

    async function reloadCurrentPage() {
        setNotifications([]);
        getNotificationPage(currentPage, 10).then(data => {
            if (Array.isArray(data)) {
                setNotifications(data);
            } else {
                setNotifications([]);
            }
        });
        getUnreadCount().then(count => {
            setNotificationLeght(count);
        });
    }

    async function markAllAsRead() {
        notifications.forEach(async (notification) => {
            if (!notification.isRead) {
                await markAsRead(notification.id);
            }
        });
    }

    useEffect(() => {
        // Fetch notifications and update state
        getNotifications().then(data => {
            if (Array.isArray(data)) {
                setNotifications(data);
            } else {
                setNotifications([]);
            }
        });
        getUnreadCount().then(count => {
            setNotificationLeght(count);
        });
    }, [])

    useEffect(() => {
        // Fetch notifications for the current page
        getNotificationPage(currentPage, 10).then(data => {
            if (Array.isArray(data)) {
                setNotifications(data);
            } else {
                setNotifications([]);
            }
        });
        getUnreadCount().then(count => {
            setNotificationLeght(count);
        });
    }, [currentPage])

    return (
        <Layout>
            <Helmet>
                <title>
                    {notificationLeght === 0
                        ? 'Notifications'
                        : `(${notificationLeght}) Notifications`}
                </title>
                <meta name="description" content="Notifications page" />
            </Helmet>
            <div style={{ padding: '20px', maxWidth: '1200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
                <button
                    onClick={async () => {
                        await markAllAsRead();
                        await reloadCurrentPage();

                    }}
                    style={{
                        padding: '10px 15px',
                        backgroundColor: '#007bff',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Mark all as read
                </button>
            </div>
            <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {notifications.length === 0 ? (
                    <p>No notifications available.</p>
                ) : (
                    notifications.map((notification) => (
                        <NotificationItem
                            id={notification.id.toString()}
                            key={notification.id}
                            title={notification.title}
                            message={notification.message}
                            subtitle={notification.subtitle}
                            isRead={notification.isRead}
                            createdAt={notification.createdAt}
                        />
                    ))
                )}
            </div>
            <div>
                <div style={{ height: '50px' }}>
                    {notificationLeght > 0 && (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                            <button
                                disabled={currentPage === 1}
                                style={{
                                    padding: '7px 10px',
                                    border: '1px solid #ccc',
                                    borderRadius: '4px',
                                    backgroundColor: currentPage === 1 ? '#e9ecef' : '#fff',
                                    color: '#000',
                                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
                                }}
                                onClick={() => {
                                    if (currentPage > 1) setCurrentPage(1)
                                }}
                            >
                                <ArrowBigLeftDash size={18} style={{}} />
                            </button>
                            <button
                                disabled={currentPage === 1}
                                style={{
                                    padding: '7px 10px',
                                    border: '1px solid #ccc',
                                    borderRadius: '4px',
                                    backgroundColor: currentPage === 1 ? '#e9ecef' : '#fff',
                                    color: '#000',
                                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
                                }}
                                onClick={() => {
                                    if (currentPage > 1) setCurrentPage(currentPage - 1)
                                }}
                            >
                                <ArrowBigLeft size={18} style={{}} />
                            </button>
                            {(() => {
                                const totalPages = Math.ceil(notificationLeght / 10);
                                const pageNumbers = [];
                                // Show up to 3 pages before and after current page
                                const startPage = Math.max(1, currentPage - 3);
                                const endPage = Math.min(totalPages, currentPage + 3);

                                for (let page = startPage; page <= endPage; page++) {
                                    pageNumbers.push(page);
                                }

                                return pageNumbers.map((page) => (
                                    <button
                                        className={`pageChoise  ${currentPage === page ? 'active' : ''}`}
                                        key={page}
                                        style={{
                                            padding: '4px 10px',
                                            border: '1px solid #ccc',
                                            borderRadius: '4px',
                                            color: currentPage === page ? '#fff' : '#000',
                                            cursor: 'pointer'
                                        }}
                                        onClick={() => setCurrentPage(page)}
                                    >
                                        {page}
                                    </button>
                                ));
                            })()}
                            <button
                                disabled={currentPage === Math.ceil(notificationLeght / 10)}
                                style={{
                                    padding: '7px 10px',
                                    border: '1px solid #ccc',
                                    borderRadius: '4px',
                                    backgroundColor: currentPage === Math.ceil(notificationLeght / 10) ? '#e9ecef' : '#fff',
                                    color: '#000',
                                    cursor: currentPage === Math.ceil(notificationLeght / 10) ? 'not-allowed' : 'pointer'
                                }}
                                onClick={() => {
                                    if (currentPage < Math.ceil(notificationLeght / 10)) setCurrentPage(currentPage + 1)
                                }}
                            >
                                <ArrowBigRight size={18} style={{}} />
                            </button>
                            <button
                                disabled={currentPage === Math.ceil(notificationLeght / 10)}
                                style={{
                                    padding: '7px 10px',
                                    border: '1px solid #ccc',
                                    borderRadius: '4px',
                                    backgroundColor: currentPage === Math.ceil(notificationLeght / 10) ? '#e9ecef' : '#fff',
                                    color: '#000',
                                    cursor: currentPage === Math.ceil(notificationLeght / 10) ? 'not-allowed' : 'pointer'
                                }}
                                onClick={() => {
                                    if (currentPage < Math.ceil(notificationLeght / 10)) setCurrentPage(Math.ceil(notificationLeght / 10))
                                }}
                            >
                                <ArrowBigRightDash size={18} style={{}} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    )
}
export default NotificationMainPage