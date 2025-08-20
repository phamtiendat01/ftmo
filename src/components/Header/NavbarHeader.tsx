import React, { useEffect, useRef, useState } from "react";
import { mixGetV1, mixPostV1 } from "services/mixin";
import { ToastContainer, toast } from "react-toastify";

const NavbarHeader: React.FC = () => {
    const [showActions, setShowActions] = useState(false);
    const [showMessages, setShowMessages] = useState(false);
    const [isSidebarShown, setSidebarShown] = useState(false);
    const [username, setUsername] = useState<string>('')
    const [emailUser, setEmailUser] = useState<string>('')
    const [avatarLetter, setAvatarLetter] = useState<string>('')
    const [idLast, setIdLast] = useState<number>()

    const wrapperRef = useRef<HTMLDivElement>(null);
    const wrapperRefMessages = useRef<HTMLDivElement>(null);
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
        const getUser = localStorage.getItem('user')
        if (getUser) {
            try {
                const user = JSON.parse(getUser)
                const getUsername = `${user.last_name} ${user.first_name}`
                const getAvatar = user.last_name.slice(0, 1)
                setAvatarLetter(getAvatar)
                setUsername(getUsername)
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
                <div className="navbar__content">
                    <button
                        type="button"
                        className={`sidebar-hamburger ${isSidebarShown ? 'sidebar-hamburger--active' : ''}`}
                        onClick={handleToggle}
                    >
                        <span className="sidebar-hamburger__icon"></span>
                    </button>
                    <a href="/accounts-overview" className="brand__image ">
                        <img src="/images/logo-lumir-trang.svg" alt="logo" />
                    </a>

                    <div className="navbar__buttons">
                        <span
                            className="navbar-link nav-item text--medium d-none d-sm-flex cursor-pointer"
                            onClick={toggleActions}
                        >{username}</span>
                        <div className="navbar-link nav-item cursor-pointer avatar  avatar--lg" onClick={toggleActions}>
                            <img src="" alt="" className="avatar__img d-none" />
                            <div className="avatar__badge">{avatarLetter}</div>
                        </div>
                        <div className="navbar-link navbar-link__notifications nav-item notifications__toggle" onClick={toggleMessages}>
                            <div
                                ref={wrapperRefMessages}
                                className={`_notificationWrapper_1i6uc_11 ${showMessages ? "_visible_1i6uc_7" : ""
                                    }`}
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
                                        <span className="_heading_1i6uc_98">Notifications</span>
                                    </div>
                                    <div data-notifications-target="errorArea"></div>
                                    <div className="renderIfVisible ">
                                        <a href="/metrix/1510971109/start" target="_self" data-id="72665760" className="_notificationItem_fdu3h_1" rel="noreferrer">
                                            <div className="_iconWrapper_fdu3h_44">
                                                <svg width="33" height="35" viewBox="0 0 33 35" fill="none" xmlns="http://www.w3.org/2000/svg" className="_icon_fdu3h_20">
                                                    <path
                                                        d="M11.9786 18.4995L9.74959 10.5582C9.56837 9.92213 9.74959 9.24975 10.2208 8.77727L18.4662 0.508834C19.1549 -0.181717 20.3509 -0.181717 21.0214 0.508834L32.4745 11.9938C32.8188 12.3391 33 12.7934 33 13.284C33 13.7565 32.8007 14.229 32.4745 14.5743L24.229 22.8427C23.8847 23.188 23.4135 23.3697 22.9423 23.3697C22.7792 23.3697 22.6161 23.3515 22.4531 23.297L14.5519 21.0618L8.73476 26.8951L10.6557 28.8214L8.10049 31.3837L6.16145 29.4574L5.1285 30.4933L7.04942 32.4195L4.49423 34.9818L0 30.5114L11.9786 18.4995ZM22.4168 19.5171L28.6326 13.284L19.7529 4.36138L13.5189 10.5945L15.4761 17.5364L22.4168 19.5171Z"
                                                        fill="currentColor"
                                                    ></path>
                                                    <path
                                                        d="M20.8765 7.28715L25.7151 12.1392C26.2406 12.6662 26.2406 13.5384 25.7151 14.0654C25.4433 14.338 25.0989 14.4652 24.7546 14.4652C24.4103 14.4652 24.066 14.338 23.7942 14.0654L18.9556 9.21342C18.4301 8.68642 18.4301 7.81415 18.9556 7.28715C19.4811 6.76015 20.351 6.74198 20.8765 7.28715Z"
                                                        fill="currentColor"
                                                    ></path>
                                                </svg>
                                            </div>
                                            <div className="_preview_fdu3h_67">
                                                <p className="_text_fdu3h_26">
                                                    <span className="_heading_fdu3h_29">Free Trial</span> Thank you for taking the Free Trial. Your trading account login credentials can be found directly in your Client Area or Account MetriX. Trade safe!
                                                </p>
                                                <div className="_timestamp_fdu3h_32"><button data-state="closed" className="_button_xdxg0_33">last week</button></div>
                                                <button className="_button_1n7ox_1 _primary_1n7ox_14 _button_fdu3h_38">Credentials</button>
                                            </div>
                                            <div className="_indicator_fdu3h_126"></div>
                                        </a>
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
                            >1</span>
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
                                        {/* <img src="" alt="" className="avatar__img d-none" onError={e => {
                                            const target = e.currentTarget;
                                            target.onerror = null;
                                            target.classList.add('d-none');
                                            target.nextElementSibling?.classList.remove('d-none');
                                        }} /> */}
                                        <div className="avatar__badge">h</div>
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
                                        <a href="/profile" className="quick-actions__item-link">
                                            <i className="fi fi--primary fi--user quick-actions__item-icon"></i>
                                            <div className="quick-actions__item-body">
                                                <div className="quick-actions__item-title">
                                                    My Profile
                                                </div>
                                                <div className="quick-actions__item-subtitle">
                                                    Account settings and more
                                                </div>
                                            </div>
                                        </a>
                                    </li>
                                    <li className="quick-actions__list-item">
                                        <a href="/billing" className="quick-actions__item-link">
                                            <i className="fi fi--primary fi--price-tag quick-actions__item-icon"></i>
                                            <div className="quick-actions__item-body">
                                                <div className="quick-actions__item-title">
                                                    Billing
                                                </div>
                                                <div className="quick-actions__item-subtitle">
                                                    Billing & statements
                                                </div>
                                            </div>
                                        </a>
                                    </li>
                                    <li className="quick-actions__list-item">
                                        <a href="#personalizationSettingModal" id="personalizationSettingButton" className="quick-actions__item-link" data-bs-toggle="modal">
                                            <i className="fi fi--primary fi--settings quick-actions__item-icon"></i>
                                            <div className="quick-actions__item-body">
                                                <div className="quick-actions__item-title">
                                                    Personalisation
                                                </div>
                                                <div className="quick-actions__item-subtitle">
                                                    Personalisation options
                                                </div>
                                            </div>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="quick-actions__footer" style={{ padding: "0 24px" }}>
                                <div className="btn btn-primary w-100" data-clear-local-storage="true" onClick={buyPoint}>
                                    Buy Point
                                </div>
                            </div>
                            <div className="quick-actions__footer">
                                <div onClick={() => {
                                    localStorage.removeItem('token')
                                    localStorage.removeItem('birthday')
                                    localStorage.removeItem('lastname')
                                    window.location.href = '/sign-up'
                                }} className="btn btn-primary w-100" data-clear-local-storage="true">
                                    Log Out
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