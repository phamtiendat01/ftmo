
import React, { useState, useRef, useEffect } from 'react';
import Layout from 'Layout'
import './styles.scss'
import { timeZones } from './timezoneList';
import { API_URL } from 'env';
import { error } from 'console';
import { toast } from 'react-toastify';

const AccountInfoPage: React.FC = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [userId, setUserId] = useState(0);
    const [language, setLanguage] = useState('en');
    const [timeZone, setTimeZone] = useState('');

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            const userObject = JSON.parse(userData)
            setLastName(userObject.last_name)
            setFirstName(userObject.first_name)
            setUserId(userObject.id)
        }
    }, [])


    async function handleSubmit() {
        // Handle form submission logic here
        try {
            const token = localStorage.getItem('token');
            if (language) {
                localStorage.setItem('language', language)
            }

            if (timeZone) {
                localStorage.setItem('timezone', timeZone)
            }

            const response = await fetch(`${API_URL}/api/v1/be/user/${userId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ first_name: firstName, last_name: lastName })
            })
            if (!response) {
                toast.error('Updated account information failed', {
                    position: "top-right",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                });
            } else {
                toast.success('Updated account information successfully', {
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
        } catch (error) {
            console.error(error)
        }
    }
    return (
        <Layout>
            <>
                <nav className="breadcrumb__container mb-3">
                    <div className="breadcrumb__gradient breadcrumb__gradient--left" data-gradient="left" style={{ display: 'none' }}></div>
                    <ul className="breadcrumb" data-breadcrumb-scroll-container="">
                        <li className="breadcrumb-item"><a href="/accounts-overview">Trader</a></li>
                        <li className="breadcrumb-item ">
                            <a href="/profile">
                                Profile
                            </a>
                        </li>
                        <li className="breadcrumb-item active">Personal Information</li>
                    </ul>
                    <div className="breadcrumb__gradient breadcrumb__gradient--right" data-gradient="right" style={{ display: 'none' }}></div>
                </nav>

                <div className="section-header mb-4">
                    <div className="section-title">
                        <div className="section-title__title-wrap">
                            <div className="section-title__icon">
                                <i className="fi fi--user fi--themed"></i>
                            </div>
                            <div className="section-title--main">Profile</div>
                        </div>
                    </div>
                    <div className="section-header__tabs">
                        <ul className="nav nav-tabs">
                            <li className="nav-item">
                                <a href="/profile" className="nav-link ">
                                    <span className="nav-link__label">Personal Information</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/account" className="nav-link active">
                                    <span className="nav-link__label">Account Information</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/security" className="nav-link ">
                                    <span className="nav-link__label">Security</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/teams" className="nav-link ">
                                    <span className="nav-link__label">Teams</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/profile/affiliate" className="nav-link ">
                                    <span className="nav-link__label">Affiliate</span>
                                </a>
                            </li>
                            <li className="nav-item" style={{ pointerEvents: 'none', cursor: 'default', color: 'gray', opacity: '0.6' }}>
                                <a href="#" data-notification-target="nav-profile-identity" className="nav-link disabled" tabIndex={-1} aria-disabled="true">
                                    <span className="nav-link__label">LUMIR Identity</span>
                                </a>
                            </li>
                            <li className="nav-item" style={{ pointerEvents: 'none', cursor: 'default', color: 'gray', opacity: '0.6' }}>
                                <a href="#" className="nav-link disabled" tabIndex={-1} aria-disabled="true">
                                    <span className="nav-link__label">Email Newsletters</span>
                                </a>
                            </li>
                            <li className="nav-item" style={{ pointerEvents: 'none', cursor: 'default', color: 'gray', opacity: '0.6' }}>
                                <a href="#" className="nav-link disabled" tabIndex={-1} aria-disabled="true">
                                    <span className="nav-link__label">LUMIR Points</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="portlet mt-3 mb-4 pt-0">
                    <div className="portlet__body">
                        <div className="row">
                            <div className="col-12 col-md-6 mb-4">
                                <label htmlFor="first_name" className="form-label">First Name</label>
                                <input type="text" id="first_name" name="first_name" className="form-control " required={true} pattern="^[^&lt;&gt;±!@£$%^&amp;_+§¡€#¢§¶•ªº«\/\\&lt;&gt;?:;\|=.,]{1,50}$" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                                <div className="invalid-feedback">First name must be between 1 and 50 characters and must not include '.' or '@'.</div>
                            </div>
                            <div className="col-12 col-md-6 mb-4">
                                <label htmlFor="last_name" className="form-label">Last Name</label>
                                <input type="text" id="last_name" name="last_name" className="form-control " required={true} pattern="^[^&lt;&gt;±!@£$%^&amp;_+§¡€#¢§¶•ªº«\/\\&lt;&gt;?:;\|=.,]{1,50}$" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                                <div className="invalid-feedback">Last name must be between 1 and 50 characters and must not include '.' or '@'.</div>
                            </div>
                            <div className="col-12 col-md-6 mb-4">
                                <label htmlFor="language" className="form-label">Language</label>
                                <select id="language" name="language"
                                    onChange={(e) => setLanguage(e.target.value)}
                                    value={language}
                                    className="form-select" required>
                                    <option value="en">English
                                    </option>
                                    <option value="vi" style={{ fontFamily: 'Roboto, sans-serif' }}>Tiếng Việt
                                    </option>
                                </select>
                                <div className="invalid-feedback">Last name must be between 1 and 50 characters and must not include '.' or '@'.</div>
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="time_zone" className="form-label">TimeZone</label>
                                <select id="time_zone" name="time_zone" className="form-select" value={timeZone}
                                    onChange={(e) => setTimeZone(e.target.value)}>
                                    {timeZones.map((zone) => (
                                        <option key={zone.value} value={zone.value}>
                                            {zone.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="text-center mb-5">
                    <button id="submit-account-information" type="submit" className="btn btn-primary col-8 mb-3 col-md-4 mx-md-3 my-md-0" onClick={handleSubmit}>Save</button>
                </div>
                <div className="footer mb-5 mb-md-auto">
                    <div className="row my-4 small">
                        <div className="col-12 small text-center text-md-end mb-md-1 mb-2 fw-bold">
                            <a href="#" id="ftmo-cookie-settings" className=""> Cookie Settings </a>
                            &nbsp;
                            <a href="#" data-bs-toggle="modal" data-bs-target="#modal_privacy_policy"> Privacy Policy </a>
                            &nbsp;
                            <a href="#" id="footer__link-terms-conditions"> Terms and Conditions </a>
                        </div>

                        <div className="col-12 small">
                            <div className="col-12 small">
                                <p className="text-justify">
                                    All information related to transactions on financial markets provided on this website is for research purposes only and does not constitute an investment recommendation or specific business advice. It also does not serve as an analysis of investment opportunities or a general recommendation related to the trading of investment instruments. LUMIR only provides traders with simulated trading services and educational tools. The information on this website is not intended for residents of any country or jurisdiction where sharing or using it would violate local laws or regulations. LUMIR companies do not operate as brokers and do not accept any deposits from clients. Technical solutions for LUMIR's trading platforms and data sources are provided by liquidity providers.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </>
        </Layout>
    );
}

export default AccountInfoPage;