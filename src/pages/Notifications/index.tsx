import Layout from 'Layout'
import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { getNotificationPage, getNotificationPageUnread, getNotifications, getUnreadCount, markAsRead, NotificationData } from './function'
import NotificationItem from './notificationList'
import { ArrowBigLeft, ArrowBigLeftDash, ArrowBigRight, ArrowBigRightDash } from 'lucide-react'
import { Pagination , Select } from 'antd';

// Main Notifications page component
const NotificationMainPage = () => {
    const [notifications, setNotifications] = useState<NotificationData[] | []>([])
    const [notificationUnreadLength, setNotificationUnreadLength] = useState(0)
    const [notificationCount, setNotificationCount] = useState(0)
    const [currentPage, setCurrentPage] = useState(1)
    const [filter, setFilter] = useState<'all' | 'read' | 'unread'>('all')

    async function reloadCurrentPage() {
        setNotifications([]);
        if (filter === 'all') {
            getNotificationPage(currentPage, 10).then(data => {
                if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
                    setNotifications(data.data);
                    setNotificationCount(data.count);
                } else if (Array.isArray(data)) {
                    setNotifications(data);
                } else {
                    setNotifications([]);
                }
            });
        } else if (filter === 'read') {
            getNotificationPageUnread(currentPage, 10 , true).then(data => {
                if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
                    setNotifications(data.data);
                    setNotificationCount(data.count);
                } else if (Array.isArray(data)) {
                    setNotifications(data);
                } else {
                    setNotifications([]);
                }
            });
        } else if (filter === 'unread') {
            getNotificationPageUnread(currentPage, 10).then(data => {
                if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
                    setNotifications(data.data);
                    setNotificationCount(data.count);
                } else if (Array.isArray(data)) {
                    setNotifications(data);
                } else {
                    setNotifications([]);
                }
            });
        }

        getUnreadCount().then(count => {
            setNotificationUnreadLength(count);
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
        if (filter === 'all') {
            getNotificationPage(currentPage, 10).then(data => {
                if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
                    setNotifications(data.data);
                    setNotificationCount(data.count);
                } else if (Array.isArray(data)) {
                    setNotifications(data);
                } else {
                    setNotifications([]);
                }
            });
        } else if (filter === 'read') {
            getNotificationPageUnread(currentPage, 10 , true).then(data => {
                if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
                    setNotifications(data.data);
                    setNotificationCount(data.count);
                } else if (Array.isArray(data)) {
                    setNotifications(data);
                } else {
                    setNotifications([]);
                }
            });
        } else if (filter === 'unread') {
            getNotificationPageUnread(currentPage, 10).then(data => {
                if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
                    setNotifications(data.data);
                    setNotificationCount(data.count);
                } else if (Array.isArray(data)) {
                    setNotifications(data);
                } else {
                    setNotifications([]);
                }
            });
        }
        getUnreadCount().then(count => {
            setNotificationUnreadLength(count);
        });
    }, [])

    useEffect(() => {
        if (filter === 'all') {
            getNotificationPage(currentPage, 10).then(data => {
                if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
                    setNotifications(data.data);
                    setNotificationCount(data.count);
                } else if (Array.isArray(data)) {
                    setNotifications(data);
                } else {
                    setNotifications([]);
                }
            });
        } else if (filter === 'read') {
            getNotificationPageUnread(currentPage, 10 , true).then(data => {
                if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
                    setNotifications(data.data);
                    setNotificationCount(data.count);
                } else if (Array.isArray(data)) {
                    setNotifications(data);
                } else {
                    setNotifications([]);
                }
            });
        } else if (filter === 'unread') {
            getNotificationPageUnread(currentPage, 10, false).then(data => {
                if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
                    setNotifications(data.data);
                    setNotificationCount(data.count);
                } else if (Array.isArray(data)) {
                    setNotifications(data);
                } else {
                    setNotifications([]);
                }
            });
        }
        getUnreadCount().then(count => {
            setNotificationUnreadLength(count);
        });
        
    }, [currentPage , filter])

    return (
        <Layout>
            <Helmet>
                <title>
                    {notificationUnreadLength === 0
                        ? 'Notifications'
                        : `(${notificationUnreadLength}) Notifications`}
                </title>
                <meta name="description" content="Notifications page" />
            </Helmet>
            <div style={{ padding: '20px', maxWidth: '1200px' ,borderRadius: '8px'}}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <Select
                            defaultValue="all"
                            className='notificationPageSelect'
                            style={{ width: 120 }}
                            onChange={(value: 'all' | 'read' | 'unread') => {
                                setFilter(value);
                                setCurrentPage(1);
                            }}
                            options={[
                                { value: 'all', label: 'All' },
                                { value: 'read', label: 'Read' },
                                { value: 'unread', label: 'Unread' },
                            ]}
                            />
                    </div>
                    <div>
                        <span style={{ fontSize: '0.9em', color: '#555' }}>
                            Total Notifications: {notificationCount} | Unread: {notificationUnreadLength}
                        </span>
                    </div>
                </div>
            </div>
            <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column'}}>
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
                    <Pagination defaultCurrent={1} total={notificationCount} onChange={
                        (page) => {
                            setCurrentPage(page);
                        }
                    } align='center' showSizeChanger={false} />
                </div>
            </div>
        </Layout>
    )
}
export default NotificationMainPage