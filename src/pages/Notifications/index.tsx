import Layout from 'Layout'
import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { getNotificationPage, getNotificationPageUnread, getUnreadCount, markAsRead, NotificationData } from './function'
import NotificationItem from './notificationList'
import { Pagination, Select, Popconfirm } from 'antd';
import { API_URL } from 'env'
import { toast } from 'react-toastify'
import { useTranslation } from 'react-i18next'

// Main Notifications page component
const NotificationMainPage = () => {
    const [notifications, setNotifications] = useState<NotificationData[] | []>([])
    const [notificationUnreadLength, setNotificationUnreadLength] = useState(0)
    const [notificationCount, setNotificationCount] = useState(0)
    const [currentPage, setCurrentPage] = useState(1)
    const [filter, setFilter] = useState<'all' | 'read' | 'unread'>('all')
    const { t } = useTranslation();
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
            getNotificationPageUnread(currentPage, 10, true).then(data => {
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
        try {
            const user = localStorage.getItem('user');
            if (!user) {
                toast.error('User not logged in');
                return;
            }
            const uid = JSON.parse(user).id;
            if (!uid) {
                toast.error('User ID not found');
                return;
            }
            const res = await fetch(API_URL + `/api/v1/be/notifications/mark-all-as-read`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ user_id: Number(uid) })
            });
            const data = await res.json();
            if (data.status) {
                toast.success('All notifications marked as read');
                reloadCurrentPage();
            } else {
                toast.error('Failed to mark all as read. Error: ' + (JSON.stringify(data.error) || 'Unknown error'));
            }
        }
        catch (error) {
            toast.error('Network error while marking all as read');
        }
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
            getNotificationPageUnread(currentPage, 10, true).then(data => {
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
            getNotificationPageUnread(currentPage, 10, true).then(data => {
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
    }, [currentPage, filter])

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
            <div style={{ padding: '20px', maxWidth: '1200px', borderRadius: '8px' }}>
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
                                { value: 'all', label: t('All') },
                                { value: 'read', label: t('notification_read') },
                                { value: 'unread', label: t('notification_unread') },
                            ]}
                        />
                        <Popconfirm
                            title="Are you sure to mark all notification as read?"
                            onConfirm={markAllAsRead}
                            okText="Yes"
                            cancelText="No"
                        >
                            <button className='markAllAsReadButton'>{t('notification_mark_all_read')}</button>
                        </Popconfirm>
                    </div>
                    <div>
                        <span style={{ fontSize: '0.9em', color: '#555' }}>
                            {t('notification_total')}: {notificationCount} | {t('notification_unread')}: {notificationUnreadLength}
                        </span>
                    </div>
                </div>
            </div>
            <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', width: '100%' }}>
                {notifications.length === 0 ? (
                    <p>{t('notification_no_notification')}</p>
                ) : (
                    notifications.map((notification) => (
                        <NotificationItem
                            id={notification.id.toString()}
                            key={notification.id}
                            title={notification.title}
                            message={notification.message}
                            subtitle={notification.subtitle}
                            isRead={notification.is_read}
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