import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from 'react-i18next';
import { mixGetV1, mixPostV1 } from "services/mixin";
import { ToastContainer, toast } from "react-toastify";
import { getUnreadCount, NotificationData, getNotificationPageUnread } from "pages/Notifications/function";
import NotificationBox from "pages/Notifications/notificationBox";
import { Link } from "react-router-dom";


const NavbarHeader: React.FC = () => {
    const { t } = useTranslation();
    const [showActions, setShowActions] = useState(false);
    const [showMessages, setShowMessages] = useState(false);
    const [isSidebarShown, setSidebarShown] = useState(false);
    const [username, setUsername] = useState<string>('')
    const [emailUser, setEmailUser] = useState<string>('')
    const [avatarLetter, setAvatarLetter] = useState<string>('')
    const [idLast, setIdLast] = useState<number>()
    const [notificationList, setNotificationList] = useState<NotificationData[]>([])
    const [notificationCount, setNotificationCount] = useState<number>(0)
    const [notificationPage, setNotificationPage] = useState<number>(1)

    const wrapperRef = useRef<HTMLDivElement>(null);
    const wrapperRefMessages = useRef<HTMLDivElement>(null);
    const [avatar, setAvatar] = useState(JSON.parse(localStorage.getItem('user') || '{}').avatar_url || '/images/avatar.jpg')
    const [getName, setGetName] = useState<string>('')

    useEffect(() => {
        const userData = localStorage.getItem('user');

        if (userData) {
            const user = JSON.parse(userData)

            setAvatar(user.avatar_url)
            const lang = localStorage.getItem('i18nextLng')

            if (lang === 'en') setGetName(`${user.first_name} ${user.last_name}`)
            if (lang === 'vi') setGetName(`${user.last_name} ${user.first_name}`)
        }

    }, [])
    const toggleActions = () => {
        setShowActions((prev) => !prev);
    };
    const toggleMessages = () => {
        setShowMessages((prev) => !prev);
    };

    const getIdLast = async () => {
        const res = await mixGetV1('/api/v1/be/point_ledger')

        if (res.status) {
            setIdLast(res.data.items[0].id)
        }
    }

    const buyPoint = async () => {
        getIdLast()

        const localeData = localStorage.getItem('user')

        if (localeData) {
            const id = JSON.parse(localeData).id

            const res = await mixPostV1('/api/v1/be/point_ledger/purchase', {
                "user_id": id,
                "provider": "bank_transfer",
                "amount_cents": 1000000,
                "currency": "VND",
                "status": "succeeded",
                "idempotency_key": `purchase_${idLast}`,
                "meta": { "note": "Topup 1000k" }
            })

            if (res.status) {
                toast.success('Purched point successful', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });
            }
        }
    }

    useEffect(() => {
        getNotificationPageUnread(1, 10).then((unread) => {
            if (unread && typeof unread === 'object' && 'data' in unread && Array.isArray(unread.data)) {
                setNotificationList(unread.data);
            } else if (Array.isArray(unread)) {
                setNotificationList(unread);
            } else {
                setNotificationList([]);
            }
        });
        getUnreadCount().then((count) => {
            setNotificationCount(count);
        });
    }, []);

    async function loadMoreNotifications() {
        if (notificationList.length === 0) return;
        const nextPage = notificationPage + 1;
        const newNotifications = await getNotificationPageUnread(nextPage, 10);
        if (newNotifications && Array.isArray(newNotifications.data)) {
            setNotificationList((prev) => [...prev, ...newNotifications.data]);
        }
    }

    useEffect(() => {
        const getUser = localStorage.getItem('user')
        if (getUser) {
            try {
                const user = JSON.parse(getUser)
                const getUsername = `${user.first_name} ${user.last_name}`
                const getAvatar = user.last_name?.slice(0, 1)
                setAvatarLetter(getAvatar)
                if (getUsername === 'null null') {
                    setUsername('Unknown')
                } else {
                    setUsername(getUsername)
                }
                setEmailUser(user.email)
            } catch (error) {
                console.error('Lỗi parse JSON:', error)
            }
        }
    }, [])
    // Click outside để ẩn
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target as Node) &&
                wrapperRefMessages.current &&
                !wrapperRefMessages.current.contains(event.target as Node)
            ) {
                setShowActions(false);
                setShowMessages(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleToggle = () => {
        const htmlElement = document.documentElement; // <html>
        const sidebarElement = document.querySelector('#sidebar-main');

        if (!isSidebarShown) {
            htmlElement.classList.add('scroll-disabled');
            sidebarElement?.classList.add('shown');
        } else {
            htmlElement.classList.remove('scroll-disabled');
            sidebarElement?.classList.remove('shown');
        }

        setSidebarShown(!isSidebarShown);
    };

    return (
        <nav id="top-bar" className="navbar navbar--fixed navbar--main navbar--expand-lg" data-avatar-with-picture="false" style={{ top: 0 }}>

            <div className="container">
                <div className="navbar__content relative">
                    <button
                        type="button"
                        className={`sidebar-hamburger ${isSidebarShown ? 'sidebar-hamburger--active' : ''}`}
                        onClick={handleToggle}
                    >
                        <span className="sidebar-hamburger__icon"></span>
                    </button>
                    <Link to="/accounts-overview" className="logo-image-head">
                        {/* <img src="/images/logo-lumir-trang.svg" alt="logo" /> */}
                        <img src="/images/logo2.png" className="max-lg:hidden" alt="logo" />
                    </Link>

                    <div className="navbar__buttons">
                        <span
                            className="navbar-link nav-item text--medium d-none d-sm-flex cursor-pointer"
                            onClick={toggleActions}
                        >{getName}</span>
                        <div className="navbar-link nav-item cursor-pointer avatar  avatar--lg" onClick={toggleActions}>
                            <img src={avatar} alt="" className="avatar__img"
                                ref={(img: HTMLImageElement | null) => {
                                    if (!img) return;
                                    if (!img.dataset.cacheBusted) {
                                        const separator = avatar && avatar.includes('?') ? '&' : '?';
                                        img.src = `${avatar}${separator}cb=${Date.now()}`;
                                        img.dataset.cacheBusted = '1';
                                    }
                                }}
                                onError={(e) => {
                                    const img = e.currentTarget as HTMLImageElement;
                                    const color = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

                                    const fallback = document.createElement('div');
                                    fallback.className = 'avatar__img avatar__fallback';
                                    fallback.style.display = 'flex';
                                    fallback.style.alignItems = 'center';
                                    fallback.style.justifyContent = 'center';
                                    fallback.style.background = '#e9b460';
                                    fallback.style.color = '#fff';
                                    fallback.style.fontWeight = '700';
                                    fallback.style.fontSize = '32px';
                                    fallback.style.width = '100%';
                                    fallback.style.height = '100%';
                                    fallback.style.borderRadius = getComputedStyle(img).borderRadius || '50%';
                                    const svgns = "http://www.w3.org/2000/svg";
                                    const svg = document.createElementNS(svgns, "svg");
                                    svg.setAttribute("viewBox", "0 0 256 256");
                                    svg.setAttribute("xmlns", svgns);
                                    svg.setAttribute("width", "48");
                                    svg.setAttribute("height", "48");
                                    svg.style.maxWidth = "100%";
                                    svg.style.height = "auto";

                                    const rect = document.createElementNS(svgns, "rect");
                                    rect.setAttribute("width", "256");
                                    rect.setAttribute("height", "256");
                                    rect.setAttribute("fill", "none");

                                    const circle = document.createElementNS(svgns, "circle");
                                    circle.setAttribute("cx", "128");
                                    circle.setAttribute("cy", "96");
                                    circle.setAttribute("r", "64");
                                    circle.setAttribute("fill", "none");
                                    circle.setAttribute("stroke", "currentColor");
                                    circle.setAttribute("stroke-linecap", "round");
                                    circle.setAttribute("stroke-linejoin", "round");
                                    circle.setAttribute("stroke-width", "16");

                                    const path = document.createElementNS(svgns, "path");
                                    path.setAttribute("d", "M32,216c19.37-33.47,54.55-56,96-56s76.63,22.53,96,56");
                                    path.setAttribute("fill", "none");
                                    path.setAttribute("stroke", "currentColor");
                                    path.setAttribute("stroke-linecap", "round");
                                    path.setAttribute("stroke-linejoin", "round");
                                    path.setAttribute("stroke-width", "16");

                                    svg.appendChild(rect);
                                    svg.appendChild(circle);
                                    svg.appendChild(path);
                                    fallback.appendChild(svg);

                                    img.replaceWith(fallback);

                                }}
                                onLoad={(e) => {
                                    const img = e.currentTarget as HTMLImageElement;
                                    img.style.display = 'block';
                                }}
                            />
                            {/* <div className="avatar__badge">{avatarLetter}</div> */}
                            {/* <img src='/images/avatar.jpg' alt="" className="avatar__img" /> */}
                        </div>
                        <div className="navbar-link navbar-link__notifications nav-item notifications__toggle" onClick={toggleMessages}>
                            <div
                                ref={wrapperRefMessages}
                                className={`_notificationWrapper_1i6uc_11 ${showMessages ? "_visible_1i6uc_7" : ""
                                    }`}
                                style={{
                                    height: '30rem',
                                }}
                            >
                                <div className="_notificationArea_1i6uc_41">
                                    <div className="_closeIcon_1i6uc_113" data-notifications-target="close" >
                                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M12.8536 2.85355C13.0488 2.65829 13.0488 2.34171 12.8536 2.14645C12.6583 1.95118 12.3417 1.95118 12.1464 2.14645L7.5 6.79289L2.85355 2.14645C2.65829 1.95118 2.34171 1.95118 2.14645 2.14645C1.95118 2.34171 1.95118 2.65829 2.14645 2.85355L6.79289 7.5L2.14645 12.1464C1.95118 12.3417 1.95118 12.6583 2.14645 12.8536C2.34171 13.0488 2.65829 13.0488 2.85355 12.8536L7.5 8.20711L12.1464 12.8536C12.3417 13.0488 12.6583 13.0488 12.8536 12.8536C13.0488 12.6583 13.0488 12.3417 12.8536 12.1464L8.20711 7.5L12.8536 2.85355Z"
                                                fill="currentColor"
                                                fillRule="evenodd"
                                                clipRule="evenodd"
                                            ></path>
                                        </svg>
                                    </div>
                                    <div className="_notificationAreaItem_1i6uc_91">
                                        <span className="_heading_1i6uc_98">{t('Notifications')}</span>
                                        <Link to="/notifications" className="_seeAll_1i6uc_102">{t('See all')}</Link>
                                    </div>
                                    <div data-notifications-target="errorArea"></div>
                                    <div
                                        className="renderIfVisible"
                                        style={{ overflowY: 'auto', maxHeight: '22rem' }}
                                        onScroll={async (e) => {
                                            const target = e.currentTarget;
                                            if (
                                                target.scrollTop + target.clientHeight >= target.scrollHeight - 10 &&
                                                notificationPage < 4
                                            ) {
                                                await loadMoreNotifications();
                                                setNotificationPage((prev) => prev + 1);
                                            }
                                        }}
                                    >
                                        {
                                            notificationList.length === 0 ? (
                                                <div className="_notificationAreaItem_1i6uc_91">
                                                    <span className="_noNotifications_1i6uc_107">No new notifications</span>
                                                </div>
                                            ) : (
                                                <>
                                                    {notificationList.map((notification) => (
                                                        <NotificationBox
                                                            id={notification.id.toString()}
                                                            key={notification.id}
                                                            title={notification.title}
                                                            message={notification.message}
                                                            isRead={notification.is_read}
                                                            createdAt={notification.createdAt}
                                                        />
                                                    ))}
                                                    {notificationPage >= 4 && (
                                                        <div style={{ textAlign: 'center', margin: '1rem 0' }}>
                                                            <Link to="/notifications" className="_seeAll_1i6uc_102">
                                                                View full
                                                            </Link>
                                                        </div>
                                                    )}
                                                </>
                                            )
                                        }
                                    </div>
                                    <div style={{ height: '1px' }}></div>
                                </div>
                                <button className="_scrollToTopButton_1i6uc_151">
                                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M11.1464 6.85355C11.3417 7.04882 11.6583 7.04882 11.8536 6.85355C12.0488 6.65829 12.0488 6.34171 11.8536 6.14645L7.85355 2.14645C7.65829 1.95118 7.34171 1.95118 7.14645 2.14645L3.14645 6.14645C2.95118 6.34171 2.95118 6.65829 3.14645 6.85355C3.34171 7.04882 3.65829 7.04882 3.85355 6.85355L7.5 3.20711L11.1464 6.85355ZM11.1464 12.8536C11.3417 13.0488 11.6583 13.0488 11.8536 12.8536C12.0488 12.6583 12.0488 12.3417 11.8536 12.1464L7.85355 8.14645C7.65829 7.95118 7.34171 7.95118 7.14645 8.14645L3.14645 12.1464C2.95118 12.3417 2.95118 12.6583 3.14645 12.8536C3.34171 13.0488 3.65829 13.0488 3.85355 12.8536L7.5 9.20711L11.1464 12.8536Z"
                                            fill="currentColor"
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                        ></path>
                                    </svg>
                                </button>
                            </div>
                            <span
                                data-notifications-target="notificationCount"
                                style={{
                                    display: "flex",
                                    width: "18px",
                                    height: "18px",
                                    fontSize: "10px",
                                    backgroundColor: "red",
                                    borderRadius: "100%",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    right: "-4px",
                                    top: "-3px",
                                    position: "absolute",
                                    pointerEvents: "none",
                                    userSelect: "none"
                                }}
                            >
                                {notificationCount > 9 ? '9+' : notificationCount}
                            </span>
                        </div>
                    </div>

                    <div
                        id="quick-actions-profile"
                        ref={wrapperRef}
                        className={`quick-actions transition--fade-in ${showActions ? "faded-in" : ""
                            }`}
                        data-top-bar-action=""
                        data-toggle-on-click-outside=""
                    >
                        <div className="quick-actions__content">
                            <div className="quick-actions__header">
                                <div className="quick-actions__header-icon">
                                    <div className="avatar  avatar--xl">
                                        <img src={avatar} alt="" className="avatar__img"
                                            ref={(img: HTMLImageElement | null) => {
                                                if (!img) return;
                                                if (!img.dataset.cacheBusted) {
                                                    const separator = avatar && avatar.includes('?') ? '&' : '?';
                                                    img.src = `${avatar}${separator}cb=${Date.now()}`;
                                                    img.dataset.cacheBusted = '1';
                                                }
                                            }}
                                            onError={(e) => {
                                                const img = e.currentTarget as HTMLImageElement;
                                                const color = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

                                                const fallback = document.createElement('div');
                                                fallback.className = 'avatar__img avatar__fallback';
                                                fallback.style.display = 'flex';
                                                fallback.style.alignItems = 'center';
                                                fallback.style.justifyContent = 'center';
                                                fallback.style.background = '#e9b460';
                                                fallback.style.color = '#fff';
                                                fallback.style.fontWeight = '700';
                                                fallback.style.fontSize = '32px';
                                                fallback.style.width = '100%';
                                                fallback.style.height = '100%';
                                                fallback.style.borderRadius = getComputedStyle(img).borderRadius || '50%';
                                                const svgns = "http://www.w3.org/2000/svg";
                                                const svg = document.createElementNS(svgns, "svg");
                                                svg.setAttribute("viewBox", "0 0 256 256");
                                                svg.setAttribute("xmlns", svgns);
                                                svg.setAttribute("width", "48");
                                                svg.setAttribute("height", "48");
                                                svg.style.maxWidth = "100%";
                                                svg.style.height = "auto";

                                                const rect = document.createElementNS(svgns, "rect");
                                                rect.setAttribute("width", "256");
                                                rect.setAttribute("height", "256");
                                                rect.setAttribute("fill", "none");

                                                const circle = document.createElementNS(svgns, "circle");
                                                circle.setAttribute("cx", "128");
                                                circle.setAttribute("cy", "96");
                                                circle.setAttribute("r", "64");
                                                circle.setAttribute("fill", "none");
                                                circle.setAttribute("stroke", "currentColor");
                                                circle.setAttribute("stroke-linecap", "round");
                                                circle.setAttribute("stroke-linejoin", "round");
                                                circle.setAttribute("stroke-width", "16");

                                                const path = document.createElementNS(svgns, "path");
                                                path.setAttribute("d", "M32,216c19.37-33.47,54.55-56,96-56s76.63,22.53,96,56");
                                                path.setAttribute("fill", "none");
                                                path.setAttribute("stroke", "currentColor");
                                                path.setAttribute("stroke-linecap", "round");
                                                path.setAttribute("stroke-linejoin", "round");
                                                path.setAttribute("stroke-width", "16");

                                                svg.appendChild(rect);
                                                svg.appendChild(circle);
                                                svg.appendChild(path);
                                                fallback.appendChild(svg);

                                                img.replaceWith(fallback);
                                            }}
                                            onLoad={(e) => {
                                                const img = e.currentTarget as HTMLImageElement;
                                                img.style.display = 'block';
                                            }}
                                        />
                                        {/* {!avatar && <div className="avatar__badge">{avatarLetter}</div>} */}
                                        {/* <img src='/images/avatar.jpg' alt="" className="avatar__img" /> */}
                                    </div>
                                </div>
                                <div className="quick-actions__header-body">
                                    <div className="quick-actions__header-titletext--contrast">
                                        {username}
                                    </div>
                                    <div className="quick-actions__header-subtitle">
                                        <i className="fi fi--user fi--primary quick-actions__header-body-icon"></i>
                                        <span className="text-break" id="quick-actions-profile-email">{emailUser}</span>
                                    </div>
                                    <div className="quick-actions__header-subtitle">
                                        <i className="fi fi--coin-stack fi--primary quick-actions__header-body-icon"></i>
                                        <span data-testid="points" className="quick-actions-points__total me-1">0</span>
                                        <span className="">LUMIR Points</span>
                                    </div>
                                </div>
                                <button type="button" className="btn btn--close top-bar__close top-bar__close--quick-actions" onClick={toggleActions}></button>
                            </div>
                            <div className="quick-actions__body">
                                <ul className="quick-actions__list">
                                    <li className="quick-actions__list-item">
                                        <Link to="/profile" className="quick-actions__item-link">
                                            <i className="fi fi--primary fi--user quick-actions__item-icon"></i>
                                            <div className="quick-actions__item-body">
                                                <div className="quick-actions__item-title">
                                                    {t('acc_title_profile')}
                                                </div>
                                                <div className="quick-actions__item-subtitle">
                                                    {t('acc_title_desc')}
                                                </div>
                                            </div>
                                        </Link>
                                    </li>
                                    <li className="quick-actions__list-item">
                                        <Link to="/profile/inventory" className="quick-actions__item-link">
                                            <i className="fi fi--primary fi--price-tag quick-actions__item-icon"></i>
                                            <div className="quick-actions__item-body">
                                                <div className="quick-actions__item-title">
                                                    {t('acc_inventory_title')}
                                                </div>
                                                <div className="quick-actions__item-subtitle">
                                                    {t('acc_inventory_desc')}
                                                </div>
                                            </div>
                                        </Link>
                                    </li>
                                    <li className="quick-actions__list-item !opacity-50 pointer-events-none">
                                        <Link to="#personalizationSettingModal" id="personalizationSettingButton" className="quick-actions__item-link" data-bs-toggle="modal">
                                            <i className="fi fi--primary fi--settings quick-actions__item-icon"></i>
                                            <div className="quick-actions__item-body">
                                                <div className="quick-actions__item-title">
                                                    {t('acc_personalisation_title')}
                                                </div>
                                                <div className="quick-actions__item-subtitle">
                                                    {t('acc_personalisation_desc')}
                                                </div>
                                            </div>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="quick-actions__footer" style={{ padding: "0 24px" }}>
                                <div className="btn btn-primary w-100" data-clear-local-storage="true" onClick={buyPoint}>
                                    {t('acc_buy_point')}
                                </div>
                            </div>
                            <div className="quick-actions__footer">
                                <div onClick={() => {
                                    localStorage.removeItem('token')
                                    localStorage.removeItem('birthday')
                                    localStorage.removeItem('lastname')
                                    window.location.href = '/sign-up'
                                }} className="btn btn-primary w-100" data-clear-local-storage="true">
                                    {t('acc_logout')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </nav>
    );
}

export default NavbarHeader;