import React, { useState } from 'react';
import Layout from 'Layout'
import MiniLineChart from './MiniLineChart'
import './styles.scss'
import { Tooltip } from 'antd';

const Dashboard: React.FC = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [checked, setChecked] = useState(true);
  const [checkedUser, setCheckedUser] = useState(true);
  const [checkedUser1, setCheckedUser1] = useState(true);
  const [checkedUser2, setCheckedUser2] = useState(true);
  const [checkedUser3, setCheckedUser3] = useState(true);
  const [isShowModalCredentials, setIsShowModalCredentials] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(true);
  const [isShowModalPasswordChange, setIsShowModalPasswordChange] = useState(false);
  const [isShowModalReadOnlyPasswordChange, setIsShowModalReadOnlyPasswordChange] = useState(false);

  const handleToggle = () => {
    setChecked((prev) => !prev);
  };

  const handleModalCredentials = () => {
    setIsShowModalCredentials((prev) => !prev);
  };

  const handleModalAllClose = () => {
    setIsShowModalCredentials(false);
    setIsShowModalPasswordChange(false)
    setIsShowModalReadOnlyPasswordChange(false);
  };

  const handleShowModalChangePassword = () => {
    setIsShowModalCredentials(false);
    setIsShowModalPasswordChange(true);
  };

  const handleShowModalReadOnlyPasswordChange = () => {
    setIsShowModalCredentials(false);
    setIsShowModalReadOnlyPasswordChange(true);
  };

  const handleShowModalCredentials = () => {
    setIsShowModalReadOnlyPasswordChange(false);
    setIsShowModalPasswordChange(false);
    setIsShowModalCredentials(true);
  };

  return (
    <Layout>
      <div className="accounts-overview _tw">
        <nav className="breadcrumb__container">
          <div className="breadcrumb__gradient breadcrumb__gradient--left" data-gradient="left" style={{ display: 'none' }}></div>
          <ul className="breadcrumb" data-breadcrumb-scroll-container="">
            <li className="breadcrumb-item"><a href="/accounts-overview">Trader</a></li>
            <li className="breadcrumb-item active">
              Accounts Overview
            </li>
          </ul>
          <div className="breadcrumb__gradient breadcrumb__gradient--right" data-gradient="right" style={{ display: 'none' }}></div>
        </nav>

        <div className="_sectionHeaderItem_1aplf_3">
          <div className="_mainSectionContainer_1aplf_56">
            <div className="_itemTitleWrapper_1aplf_32">
              <div className="relative flex size-4 items-center justify-center -mr-2" data-sentry-component="Pulse" data-sentry-source-file="Pulse.tsx">
                <div className="_animation_unxb2_3 bg-symbol-badge-success-opacity absolute inset-0 rounded-full"></div>
                <div className="bg-symbol-badge-success-full size-[4px] flex-shrink-0 rounded-full"></div>
              </div>
              <h6 className="_itemTitle_1aplf_17 text-headings-h6">Active accounts</h6>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <label
                  className="cursor-pointer select-none text-labels-small text-content-primary text-right"
                  htmlFor="custom-checkbox"
                  onClick={handleToggle} // Click vào label cũng toggle luôn
                >
                  Show only visible
                </label>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  data-state={checked ? 'checked' : 'unchecked'}
                  value="on"
                  id="custom-checkbox"
                  className={`_checkbox_ve4hm_3 _medium_ve4hm_39 ${checked ? 'checked-class' : ''}`}
                  onClick={handleToggle}
                >
                  {checked ? (
                    <span className="_indicator_ve4hm_23" data-sentry-element="RadixCheckbox.Indicator" data-sentry-source-file="Checkbox.tsx" style={{ pointerEvents: 'none' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="_icon_ve4hm_34" data-sentry-element="CheckIcon" data-sentry-source-file="Checkbox.tsx">
                        <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                      </svg>
                    </span>
                  ) : null}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-1 relative overflow-hidden bg-background-secondary p-3 sm:p-6" data-testid="account-info-card-1510971109">
            <div className="relative">
              <div className="flex justify-between">
                <div className="">
                  <div className="flex gap-2">
                    <div className="_badge_n9yea_3 _size-small_n9yea_12 _type-success_n9yea_70 _kind-filled_n9yea_37" data-sentry-component="Badge" data-sentry-source-file="Badge.tsx">Ongoing</div>
                    <div className="_badge_n9yea_3 _size-small_n9yea_12 _type-secondary_n9yea_51 _kind-outlined_n9yea_42" data-sentry-component="Badge" data-sentry-source-file="Badge.tsx">Free trial</div>
                  </div>
                  <div className="mt-3 flex">
                    <span className="text-body-large text-content-secondary">Login:</span>
                    <h6 className="mb-0 ml-2.5 text-headings-h6 text-content-primary">1510971109</h6>
                  </div>
                </div>
                <label className="flex" onClick={() => setCheckedUser(!checkedUser)}>
                  <span className="mr-3 text-body-large text-content-tertiary max-sm:hidden">Visible</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={checkedUser}
                    data-state={checkedUser ? 'checked' : 'unchecked'}
                    value="on"
                    className="w-[48px] h-[24px] group relative m-0 flex rounded-full border border-solid border-border-secondary bg-background-primary px-[6px] py-[1px] data-[disabled]:pointer-events-none data-[disabled]:opacity-25"
                  >
                    <span
                      data-state={checkedUser ? 'checked' : 'unchecked'}
                      className="flex translate-x-[-7px] translate-y-[-2px] items-center justify-center rounded-full border-2 border-solid border-symbol-button-danger-base bg-background-secondary transition-[transform,border-color,background-color] duration-200 group-hover:border-symbol-button-danger-hover data-[state=checked]:border-symbol-button-primary-base data-[state=checked]:bg-symbol-button-primary-base group-hover:data-[state=checked]:border-symbol-button-primary-hover group-hover:data-[state=checked]:bg-symbol-button-primary-hover size-[24px] shadow-[0px_2px_3px_rgba(0,0,0,0.16)] data-[state=checked]:translate-x-[17px]"
                      data-sentry-element="Switch.Thumb"
                      data-sentry-source-file="Toggle.tsx"
                    >
                      <div>
                        <div className="sm:hidden">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-3 text-content-white">
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M0.545887 11.7513C1.93691 7.65645 6.55343 4 11.5002 4C16.4471 4 21.0636 7.65645 22.4546 11.7513C22.5155 11.9133 22.5155 12.0867 22.4546 12.2487C21.0636 16.3436 16.4471 20 11.5002 20C6.55343 20 1.93691 16.3436 0.545887 12.2487C0.48503 12.0867 0.48503 11.9133 0.545887 11.7513ZM2.29336 11.9992V12.0008C3.57136 15.3816 7.39674 18.364 11.5002 18.364C15.6037 18.364 19.4291 15.3816 20.7071 11.9992C19.4291 8.6184 15.6037 5.63599 11.5002 5.63599C7.39674 5.63599 3.57136 8.6184 2.29336 11.9992ZM11.5002 8.30267C13.665 8.30267 15.4299 9.95913 15.4299 12C15.4299 14.0409 13.665 15.6973 11.5002 15.6973C9.33547 15.6973 7.5706 14.0409 7.5706 12C7.5706 9.95913 9.33547 8.30267 11.5002 8.30267ZM11.5002 9.93866C10.2918 9.93866 9.30937 10.8622 9.30937 12C9.30937 13.1379 10.2918 14.0613 11.5002 14.0613C12.7087 14.0613 13.6911 13.1379 13.6911 12C13.6911 10.8622 12.7087 9.93866 11.5002 9.93866Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </span>
                  </button>
                </label>
              </div>
            </div>
            {checkedUser && (
              <div className="relative mt-3">
                <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
                <div className="mt-3">
                  <div className="flex flex-wrap items-center gap-3 text-body-medium sm:gap-8">
                    <div className="flex">
                      <span className="text-content-tertiary">Balance:</span><span className="ml-1 text-content-primary"><span>$9,990.84</span></span>
                    </div>
                    <div className="flex"><span className="text-content-tertiary">End:</span><span className="ml-1 text-content-primary">3 Jul 2025</span></div>
                    <div className="flex"><span className="text-content-tertiary">Status:</span><span className="ml-1 text-content-primary">Active</span></div>
                  </div>
                  <div className="mt-3 flex flex-col xl:flex-row xl:flex-wrap 2xl:flex-nowrap">
                    <div className="grid grid-cols-2 gap-3 xl:flex xl:gap-10 2xl:mr-7 2xl:flex-grow 2xl:justify-between 2xl:gap-4">
                      <div>
                        <div
                          className="tv-lightweight-charts"
                          style={{
                            overflow: 'hidden',
                            direction: 'ltr',
                            width: '88px',
                            height: '48px',
                            userSelect: 'none',
                            WebkitTapHighlightColor: 'transparent'
                          }}
                        >
                          <MiniLineChart />
                        </div>
                      </div>
                      <button className="group flex items-center border-none bg-transparent p-0 no-underline" type="button" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71" onClick={() => setIsShowModalCredentials(true)}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_334)">
                                <path
                                  d="M9.23676 12.6854L7.70405 7.23988C7.57944 6.80374 7.70405 6.34268 8.02804 6.0187L13.6978 0.348915C14.1713 -0.124606 14.9938 -0.124606 15.4548 0.348915L23.3302 8.2243C23.567 8.46106 23.6916 8.77259 23.6916 9.10904C23.6916 9.43303 23.5545 9.75702 23.3302 9.99378L17.6604 15.6636C17.4237 15.9003 17.0997 16.0249 16.7757 16.0249C16.6636 16.0249 16.5514 16.0125 16.4393 15.9751L11.0062 14.4424L7.00623 18.4424L8.3271 19.7632L6.57009 21.5203L5.23676 20.1994L4.52648 20.9097L5.84735 22.2305L4.09034 23.9875L1 20.9221L9.23676 12.6854ZM16.4143 13.3832L20.6885 9.10904L14.5826 2.99066L10.2959 7.2648L11.6417 12.0249L16.4143 13.3832Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M15.3551 4.99689L18.6822 8.32399C19.0435 8.68536 19.0435 9.28349 18.6822 9.64486C18.4952 9.83178 18.2585 9.91901 18.0217 9.91901C17.785 9.91901 17.5482 9.83178 17.3613 9.64486L14.0342 6.31776C13.6728 5.95639 13.6728 5.35826 14.0342 4.99689C14.3956 4.63552 14.9937 4.62306 15.3551 4.99689Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_334"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">Credentials</span>
                      </button>
                      <a className="group flex items-center border-none bg-transparent p-0 no-underline" href="/metrix/1510971109" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_6_2798)">
                                <path d="M2.59566 21.4054V0H0V24H24V21.4054H2.59566Z" fill="currentColor"></path>
                                <path
                                  d="M4.94773 11.8576H6.86175C7.22307 11.8576 7.56485 11.6526 7.73087 11.3305L10.4945 6.01051C10.5628 5.88361 10.7484 5.89337 10.7679 5.89337C10.7972 5.89337 10.9534 5.91289 10.9925 6.01051L14.8596 15.8988C15.1721 16.709 15.9631 17.2361 16.881 17.2556C16.9006 17.2556 16.9103 17.2556 16.9299 17.2556C17.8283 17.2556 18.6193 16.7578 18.9611 15.9769L21.2852 10.7057H23.0235C23.5606 10.7057 24 10.2665 24 9.72959C24 9.19272 23.5606 8.75345 23.0235 8.75345H20.6505C20.2599 8.75345 19.9083 8.97796 19.7521 9.33914L17.174 15.1862C17.1252 15.3033 16.9592 15.3131 16.9201 15.3131C16.8615 15.3131 16.7248 15.3033 16.676 15.196L12.8089 5.29792C12.4964 4.50725 11.7542 3.9899 10.8656 3.94109C9.96714 3.89229 9.16638 4.34131 8.766 5.1027L6.27582 9.9053H4.94773C4.41063 9.9053 3.97119 10.3446 3.97119 10.8814C3.97119 11.4183 4.41063 11.8576 4.94773 11.8576Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2798"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">MetriX</span>
                      </a>
                      <a className="group flex items-center border-none bg-transparent p-0 no-underline" href="/live-metrix/1510971109" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_335)">
                                <path
                                  d="M20.2205 2.31902H15.1056L14.1985 0.650307C13.9843 0.257669 13.5559 0 13.0898 0H10.9103C10.4441 0 10.0158 0.257669 9.78901 0.650307L8.89451 2.31902H3.77954C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77954 24H20.2205C22.2993 24 24.0001 22.3436 24.0001 20.319V6C24.0001 3.97546 22.2993 2.31902 20.2205 2.31902ZM21.4804 20.3313C21.4804 21.0061 20.9134 21.5583 20.2205 21.5583H3.77954C3.08662 21.5583 2.51969 21.0061 2.51969 20.3313V6C2.51969 5.32515 3.08662 4.77301 3.77954 4.77301H20.2205C20.9134 4.77301 21.4804 5.32515 21.4804 6V20.3313Z"
                                  fill="currentColor"
                                ></path>
                                <path d="M6.62686 10.1596H7.59695V15.313H9.19695V16.1719H6.62686V10.1596Z" fill="currentColor"></path>
                                <path d="M9.66309 10.1596H10.6332V16.1719H9.66309V10.1596Z" fill="currentColor"></path>
                                <path d="M12.7254 14.8222H12.7128L12.0829 10.1596H11.1002L12.0325 16.1719H13.3176L14.2624 10.1596H13.368L12.7254 14.8222Z" fill="currentColor"></path>
                                <path d="M17.3734 16.1719H14.7277V10.1596H17.3734V11.0185H15.6978V12.6014H17.0206V13.4603H15.6978V15.313H17.3734V16.1719Z" fill="currentColor"></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_335"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">Live MetriX</span>
                      </a>
                      <div className="pointer-events-none invisible">
                        <button className="group flex items-center border-none bg-transparent p-0 no-underline" type="button" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                          <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                            <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_17_329)">
                                  <path d="M8.52154 9.87731L7.22093 11.1779L11.0123 14.9693L17.7363 8.24541L16.4357 6.94479L11.0123 12.3681L8.52154 9.87731Z" fill="currentColor"></path>
                                  <path
                                    d="M22.7423 2.07362H13.7117V1.22699C13.7117 0.552147 13.1595 0 12.4847 0C11.8098 0 11.2577 0.552147 11.2577 1.22699V2.07362H2.22699C1.55215 2.07362 1 2.62577 1 3.30061V17.9632C1 18.638 1.55215 19.1902 2.22699 19.1902H7.44172L4.12883 21.816C3.60123 22.2331 3.50307 23.0061 3.93252 23.5337C4.17791 23.8405 4.53374 24 4.90184 24C5.17178 24 5.44172 23.9141 5.66258 23.7301L11.2699 19.3006V22.773C11.2699 23.4479 11.8221 24 12.4969 24C13.1718 24 13.7239 23.4479 13.7239 22.773V19.3006L19.3313 23.7301C19.5521 23.9141 19.8221 24 20.092 24C20.4479 24 20.816 23.8405 21.0613 23.5337C21.4785 23.0061 21.3926 22.2331 20.865 21.816L17.5521 19.1902H22.7669C23.4417 19.1902 23.9939 18.638 23.9939 17.9632V3.30061C23.9693 2.62577 23.4172 2.07362 22.7423 2.07362ZM21.5153 16.7362H3.45399V4.52761H21.5153V16.7362Z"
                                    fill="currentColor"
                                  ></path>
                                </g>
                                <defs>
                                  <clipPath id="clip0_17_329"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                </defs>
                              </svg>
                            </div>
                          </div>
                          <span className="ml-[15px] text-left text-body-medium text-content-primary">Analysis</span>
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 xl:ml-auto xl:w-full 2xl:mt-0 2xl:w-auto">
                      <a href="/live-metrix/1510971109" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 whitespace-nowrap _fullWidth_rcmwj_278">
                        Detail
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-3">
                          <path d="M12.9039 12.0001L5.5 3.95122L8.21474 1L18.3334 12.0001L8.21484 23.0001L5.5001 20.0488L12.9039 12.0001Z" fill="currentColor"></path>
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-3 md:grid md:grid-cols-3">
                    <div data-testid="today-profit-card" className="flex-grow max-md:order-2 max-md:w-full">
                      <div className="align-center mb-2 flex items-center gap-2" data-testid="label">
                        <span className="truncate text-labels-medium text-content-secondary">Today's profit</span>
                        <Tooltip title="Today's profit is calculated based on the current balance and the previous day's balance.">
                          <span className="text-content-secondary" data-state="closed">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_307)">
                                <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                                <path
                                  d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </span>
                        </Tooltip>
                      </div>
                      <div
                        className="rounded-1 flex items-center justify-center overflow-hidden px-4 py-3 text-center text-labels-medium min-h-14 text-functional-danger bg-symbol-badge-danger-opacity"
                        data-sentry-component="BalanceNumber"
                        data-sentry-source-file="BalanceNumber.tsx"
                      >
                        <span>-$15.89</span>
                      </div>
                    </div>
                    <div data-testid="equity-card" className="flex-grow max-md:max-w-1/2 max-md:flex-1">
                      <div className="align-center mb-2 flex items-center gap-2" data-testid="label">
                        <span className="truncate text-labels-medium text-content-secondary">Equity</span>
                        <Tooltip title="Equity is the total value of your account, including both realized and unrealized profits and losses.">
                          <span className="text-content-secondary">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_307)">
                                <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                                <path
                                  d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </span>
                        </Tooltip>
                      </div>
                      <div
                        className="rounded-1 flex items-center justify-center overflow-hidden px-4 py-3 text-center text-labels-medium min-h-14 text-functional-danger bg-symbol-badge-danger-opacity"
                        data-sentry-component="BalanceNumber"
                        data-sentry-source-file="BalanceNumber.tsx"
                      >
                        <span>$9,974.95</span>
                      </div>
                    </div>
                    <div data-testid="unrealized-pnl-card" className="flex-grow max-md:max-w-1/2 max-md:flex-1">
                      <div className="align-center mb-2 flex items-center gap-2" data-testid="label">
                        <span className="truncate text-labels-medium text-content-secondary">Unrealized PnL</span>
                        <Tooltip title="Unrealized PnL (Profit and Loss) represents the potential profit or loss of your open positions. It is calculated based on the current market price of your assets compared to their purchase price.">
                          <span className="text-content-secondary">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_307)">
                                <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                                <path
                                  d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </span>
                        </Tooltip>
                      </div>
                      <div
                        className="rounded-1 flex items-center justify-center overflow-hidden px-4 py-3 text-center text-labels-medium min-h-14 text-functional-danger bg-symbol-badge-danger-opacity"
                        data-sentry-component="BalanceNumber"
                        data-sentry-source-file="BalanceNumber.tsx"
                      >
                        <span>-$15.89</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* danh sach user */}

        <div className="_sectionHeaderItem_1aplf_3">
          <div className="_mainSectionContainer_1aplf_56">
            <div className="_itemTitleWrapper_1aplf_32">
              <div className="relative flex size-4 items-center justify-center -mr-2" data-sentry-component="Pulse" data-sentry-source-file="Pulse.tsx">
                <div className="_animation_unxb2_3 bg-symbol-badge-success-opacity absolute inset-0 rounded-full"></div>
                <div className="bg-symbol-badge-success-full size-[4px] flex-shrink-0 rounded-full"></div>
              </div>
              <h6 className="_itemTitle_1aplf_17 text-headings-h6">FTMO account</h6>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <label
                  className="cursor-pointer select-none text-labels-small text-content-primary text-right"
                  htmlFor="custom-checkbox"
                  onClick={handleToggle} // Click vào label cũng toggle luôn
                >
                  Show all
                </label>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  data-state={checked ? 'checked' : 'unchecked'}
                  value="on"
                  id="custom-checkbox"
                  className={`_checkbox_ve4hm_3 _medium_ve4hm_39 ${checked ? 'checked-class' : ''}`}
                  onClick={handleToggle}
                >
                  {checked ? (
                    <span className="_indicator_ve4hm_23" data-sentry-element="RadixCheckbox.Indicator" data-sentry-source-file="Checkbox.tsx" style={{ pointerEvents: 'none' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="_icon_ve4hm_34" data-sentry-element="CheckIcon" data-sentry-source-file="Checkbox.tsx">
                        <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                      </svg>
                    </span>
                  ) : null}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-1 relative overflow-hidden bg-background-secondary p-3 sm:p-6" data-testid="account-info-card-1510971109">
            <div className="relative">
              <div className="flex justify-between">
                <div className="">
                  <div className="flex">
                    <span className="text-body-large text-content-secondary">Login ID:</span>
                    <h6 className="mb-0 ml-2.5 text-headings-h6 text-content-primary">1510971109</h6>
                  </div>
                </div>
                <label className="flex" onClick={() => setCheckedUser1(!checkedUser1)}>
                  <span className="mr-3 text-body-large text-content-tertiary max-sm:hidden">Visible</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={checkedUser1}
                    data-state={checkedUser1 ? 'checked' : 'unchecked'}
                    value="on"
                    className="w-[48px] h-[24px] group relative m-0 flex rounded-full border border-solid border-border-secondary bg-background-primary px-[6px] py-[1px] data-[disabled]:pointer-events-none data-[disabled]:opacity-25"
                  >
                    <span
                      data-state={checkedUser1 ? 'checked' : 'unchecked'}
                      className="flex translate-x-[-7px] translate-y-[-2px] items-center justify-center rounded-full border-2 border-solid border-symbol-button-danger-base bg-background-secondary transition-[transform,border-color,background-color] duration-200 group-hover:border-symbol-button-danger-hover data-[state=checked]:border-symbol-button-primary-base data-[state=checked]:bg-symbol-button-primary-base group-hover:data-[state=checked]:border-symbol-button-primary-hover group-hover:data-[state=checked]:bg-symbol-button-primary-hover size-[24px] shadow-[0px_2px_3px_rgba(0,0,0,0.16)] data-[state=checked]:translate-x-[17px]"
                      data-sentry-element="Switch.Thumb"
                      data-sentry-source-file="Toggle.tsx"
                    >
                      <div>
                        <div className="sm:hidden">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-3 text-content-white">
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M0.545887 11.7513C1.93691 7.65645 6.55343 4 11.5002 4C16.4471 4 21.0636 7.65645 22.4546 11.7513C22.5155 11.9133 22.5155 12.0867 22.4546 12.2487C21.0636 16.3436 16.4471 20 11.5002 20C6.55343 20 1.93691 16.3436 0.545887 12.2487C0.48503 12.0867 0.48503 11.9133 0.545887 11.7513ZM2.29336 11.9992V12.0008C3.57136 15.3816 7.39674 18.364 11.5002 18.364C15.6037 18.364 19.4291 15.3816 20.7071 11.9992C19.4291 8.6184 15.6037 5.63599 11.5002 5.63599C7.39674 5.63599 3.57136 8.6184 2.29336 11.9992ZM11.5002 8.30267C13.665 8.30267 15.4299 9.95913 15.4299 12C15.4299 14.0409 13.665 15.6973 11.5002 15.6973C9.33547 15.6973 7.5706 14.0409 7.5706 12C7.5706 9.95913 9.33547 8.30267 11.5002 8.30267ZM11.5002 9.93866C10.2918 9.93866 9.30937 10.8622 9.30937 12C9.30937 13.1379 10.2918 14.0613 11.5002 14.0613C12.7087 14.0613 13.6911 13.1379 13.6911 12C13.6911 10.8622 12.7087 9.93866 11.5002 9.93866Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </span>
                  </button>
                </label>
              </div>
            </div>
            {checkedUser1 && (
              <div className="relative mt-3">
                <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
                <div className="mt-3">
                  <div className="flex flex-wrap items-center gap-3 text-body-medium sm:gap-8">
                    <div className="flex">
                      <span className="text-content-tertiary">Balance:</span><span className="ml-1 text-content-primary"><span>$9,990.84</span></span>
                    </div>
                    <div className="flex"><span className="text-content-tertiary">End:</span><span className="ml-1 text-content-primary">3 Jul 2025</span></div>
                    <div className="flex"><span className="text-content-tertiary">Status:</span><span className="ml-1 text-content-primary">Active</span></div>
                  </div>
                  <div className="mt-3 flex flex-col xl:flex-row xl:flex-wrap 2xl:flex-nowrap">
                    <div className="grid grid-cols-2 gap-3 xl:flex xl:gap-10 2xl:mr-7 2xl:flex-grow 2xl:justify-start 2xl:gap-4">
                      <div>
                        <div
                          className="tv-lightweight-charts"
                          style={{
                            overflow: 'hidden',
                            direction: 'ltr',
                            width: '88px',
                            height: '48px',
                            userSelect: 'none',
                            WebkitTapHighlightColor: 'transparent'
                          }}
                        >
                          <MiniLineChart />
                        </div>
                      </div>
                      <button className="group flex items-center border-none bg-transparent p-0 no-underline" type="button" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71" onClick={() => setIsShowModalCredentials(true)}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_334)">
                                <path
                                  d="M9.23676 12.6854L7.70405 7.23988C7.57944 6.80374 7.70405 6.34268 8.02804 6.0187L13.6978 0.348915C14.1713 -0.124606 14.9938 -0.124606 15.4548 0.348915L23.3302 8.2243C23.567 8.46106 23.6916 8.77259 23.6916 9.10904C23.6916 9.43303 23.5545 9.75702 23.3302 9.99378L17.6604 15.6636C17.4237 15.9003 17.0997 16.0249 16.7757 16.0249C16.6636 16.0249 16.5514 16.0125 16.4393 15.9751L11.0062 14.4424L7.00623 18.4424L8.3271 19.7632L6.57009 21.5203L5.23676 20.1994L4.52648 20.9097L5.84735 22.2305L4.09034 23.9875L1 20.9221L9.23676 12.6854ZM16.4143 13.3832L20.6885 9.10904L14.5826 2.99066L10.2959 7.2648L11.6417 12.0249L16.4143 13.3832Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M15.3551 4.99689L18.6822 8.32399C19.0435 8.68536 19.0435 9.28349 18.6822 9.64486C18.4952 9.83178 18.2585 9.91901 18.0217 9.91901C17.785 9.91901 17.5482 9.83178 17.3613 9.64486L14.0342 6.31776C13.6728 5.95639 13.6728 5.35826 14.0342 4.99689C14.3956 4.63552 14.9937 4.62306 15.3551 4.99689Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_334"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">Credentials</span>
                      </button>
                      <a className="group flex items-center border-none bg-transparent p-0 no-underline" href="/metrix/1510971109" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_6_2798)">
                                <path d="M2.59566 21.4054V0H0V24H24V21.4054H2.59566Z" fill="currentColor"></path>
                                <path
                                  d="M4.94773 11.8576H6.86175C7.22307 11.8576 7.56485 11.6526 7.73087 11.3305L10.4945 6.01051C10.5628 5.88361 10.7484 5.89337 10.7679 5.89337C10.7972 5.89337 10.9534 5.91289 10.9925 6.01051L14.8596 15.8988C15.1721 16.709 15.9631 17.2361 16.881 17.2556C16.9006 17.2556 16.9103 17.2556 16.9299 17.2556C17.8283 17.2556 18.6193 16.7578 18.9611 15.9769L21.2852 10.7057H23.0235C23.5606 10.7057 24 10.2665 24 9.72959C24 9.19272 23.5606 8.75345 23.0235 8.75345H20.6505C20.2599 8.75345 19.9083 8.97796 19.7521 9.33914L17.174 15.1862C17.1252 15.3033 16.9592 15.3131 16.9201 15.3131C16.8615 15.3131 16.7248 15.3033 16.676 15.196L12.8089 5.29792C12.4964 4.50725 11.7542 3.9899 10.8656 3.94109C9.96714 3.89229 9.16638 4.34131 8.766 5.1027L6.27582 9.9053H4.94773C4.41063 9.9053 3.97119 10.3446 3.97119 10.8814C3.97119 11.4183 4.41063 11.8576 4.94773 11.8576Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2798"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">MetriX</span>
                      </a>
                      <a className="group flex items-center border-none bg-transparent p-0 no-underline" href="/live-metrix/1510971109" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_335)">
                                <path
                                  d="M20.2205 2.31902H15.1056L14.1985 0.650307C13.9843 0.257669 13.5559 0 13.0898 0H10.9103C10.4441 0 10.0158 0.257669 9.78901 0.650307L8.89451 2.31902H3.77954C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77954 24H20.2205C22.2993 24 24.0001 22.3436 24.0001 20.319V6C24.0001 3.97546 22.2993 2.31902 20.2205 2.31902ZM21.4804 20.3313C21.4804 21.0061 20.9134 21.5583 20.2205 21.5583H3.77954C3.08662 21.5583 2.51969 21.0061 2.51969 20.3313V6C2.51969 5.32515 3.08662 4.77301 3.77954 4.77301H20.2205C20.9134 4.77301 21.4804 5.32515 21.4804 6V20.3313Z"
                                  fill="currentColor"
                                ></path>
                                <path d="M6.62686 10.1596H7.59695V15.313H9.19695V16.1719H6.62686V10.1596Z" fill="currentColor"></path>
                                <path d="M9.66309 10.1596H10.6332V16.1719H9.66309V10.1596Z" fill="currentColor"></path>
                                <path d="M12.7254 14.8222H12.7128L12.0829 10.1596H11.1002L12.0325 16.1719H13.3176L14.2624 10.1596H13.368L12.7254 14.8222Z" fill="currentColor"></path>
                                <path d="M17.3734 16.1719H14.7277V10.1596H17.3734V11.0185H15.6978V12.6014H17.0206V13.4603H15.6978V15.313H17.3734V16.1719Z" fill="currentColor"></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_335"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">Live MetriX</span>
                      </a>
                      <div className="pointer-events-none invisible">
                      </div>
                    </div>
                    {/* <div className="mt-3 xl:ml-auto xl:w-full 2xl:mt-0 2xl:w-auto">
                      <a href="/live-metrix/1510971109" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 whitespace-nowrap _fullWidth_rcmwj_278">
                        Detail
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-3">
                          <path d="M12.9039 12.0001L5.5 3.95122L8.21474 1L18.3334 12.0001L8.21484 23.0001L5.5001 20.0488L12.9039 12.0001Z" fill="currentColor"></path>
                        </svg>
                      </a>
                    </div> */}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-3">
          <div className="rounded-1 relative overflow-hidden bg-background-secondary p-3 sm:p-6" data-testid="account-info-card-1510971109">
            <div className="relative">
              <div className="flex justify-between">
                <div className="">
                  <div className="flex">
                    <span className="text-body-large text-content-secondary">Login ID:</span>
                    <h6 className="mb-0 ml-2.5 text-headings-h6 text-content-primary">123456789</h6>
                  </div>
                </div>
                <label className="flex" onClick={() => setCheckedUser2(!checkedUser2)}>
                  <span className="mr-3 text-body-large text-content-tertiary max-sm:hidden">Visible</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={checkedUser2}
                    data-state={checkedUser2 ? 'checked' : 'unchecked'}
                    value="on"
                    className="w-[48px] h-[24px] group relative m-0 flex rounded-full border border-solid border-border-secondary bg-background-primary px-[6px] py-[1px] data-[disabled]:pointer-events-none data-[disabled]:opacity-25"
                  >
                    <span
                      data-state={checkedUser2 ? 'checked' : 'unchecked'}
                      className="flex translate-x-[-7px] translate-y-[-2px] items-center justify-center rounded-full border-2 border-solid border-symbol-button-danger-base bg-background-secondary transition-[transform,border-color,background-color] duration-200 group-hover:border-symbol-button-danger-hover data-[state=checked]:border-symbol-button-primary-base data-[state=checked]:bg-symbol-button-primary-base group-hover:data-[state=checked]:border-symbol-button-primary-hover group-hover:data-[state=checked]:bg-symbol-button-primary-hover size-[24px] shadow-[0px_2px_3px_rgba(0,0,0,0.16)] data-[state=checked]:translate-x-[17px]"
                      data-sentry-element="Switch.Thumb"
                      data-sentry-source-file="Toggle.tsx"
                    >
                      <div>
                        <div className="sm:hidden">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-3 text-content-white">
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M0.545887 11.7513C1.93691 7.65645 6.55343 4 11.5002 4C16.4471 4 21.0636 7.65645 22.4546 11.7513C22.5155 11.9133 22.5155 12.0867 22.4546 12.2487C21.0636 16.3436 16.4471 20 11.5002 20C6.55343 20 1.93691 16.3436 0.545887 12.2487C0.48503 12.0867 0.48503 11.9133 0.545887 11.7513ZM2.29336 11.9992V12.0008C3.57136 15.3816 7.39674 18.364 11.5002 18.364C15.6037 18.364 19.4291 15.3816 20.7071 11.9992C19.4291 8.6184 15.6037 5.63599 11.5002 5.63599C7.39674 5.63599 3.57136 8.6184 2.29336 11.9992ZM11.5002 8.30267C13.665 8.30267 15.4299 9.95913 15.4299 12C15.4299 14.0409 13.665 15.6973 11.5002 15.6973C9.33547 15.6973 7.5706 14.0409 7.5706 12C7.5706 9.95913 9.33547 8.30267 11.5002 8.30267ZM11.5002 9.93866C10.2918 9.93866 9.30937 10.8622 9.30937 12C9.30937 13.1379 10.2918 14.0613 11.5002 14.0613C12.7087 14.0613 13.6911 13.1379 13.6911 12C13.6911 10.8622 12.7087 9.93866 11.5002 9.93866Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </span>
                  </button>
                </label>
              </div>
            </div>
            {checkedUser2 && (
              <div className="relative mt-3">
                <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
                <div className="mt-3">
                  <div className="flex flex-wrap items-center gap-3 text-body-medium sm:gap-8">
                    <div className="flex">
                      <span className="text-content-tertiary">Balance:</span><span className="ml-1 text-content-primary"><span>$9,990.84</span></span>
                    </div>
                    <div className="flex"><span className="text-content-tertiary">End:</span><span className="ml-1 text-content-primary">3 Jul 2025</span></div>
                    <div className="flex"><span className="text-content-tertiary">Status:</span><span className="ml-1 text-content-primary">Active</span></div>
                  </div>
                  <div className="mt-3 flex flex-col xl:flex-row xl:flex-wrap 2xl:flex-nowrap">
                    <div className="grid grid-cols-2 gap-3 xl:flex xl:gap-10 2xl:mr-7 2xl:flex-grow 2xl:justify-start 2xl:gap-4">
                      <div>
                        <div
                          className="tv-lightweight-charts"
                          style={{
                            overflow: 'hidden',
                            direction: 'ltr',
                            width: '88px',
                            height: '48px',
                            userSelect: 'none',
                            WebkitTapHighlightColor: 'transparent'
                          }}
                        >
                          <MiniLineChart />
                        </div>
                      </div>
                      <button className="group flex items-center border-none bg-transparent p-0 no-underline" type="button" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71" onClick={() => setIsShowModalCredentials(true)}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_334)">
                                <path
                                  d="M9.23676 12.6854L7.70405 7.23988C7.57944 6.80374 7.70405 6.34268 8.02804 6.0187L13.6978 0.348915C14.1713 -0.124606 14.9938 -0.124606 15.4548 0.348915L23.3302 8.2243C23.567 8.46106 23.6916 8.77259 23.6916 9.10904C23.6916 9.43303 23.5545 9.75702 23.3302 9.99378L17.6604 15.6636C17.4237 15.9003 17.0997 16.0249 16.7757 16.0249C16.6636 16.0249 16.5514 16.0125 16.4393 15.9751L11.0062 14.4424L7.00623 18.4424L8.3271 19.7632L6.57009 21.5203L5.23676 20.1994L4.52648 20.9097L5.84735 22.2305L4.09034 23.9875L1 20.9221L9.23676 12.6854ZM16.4143 13.3832L20.6885 9.10904L14.5826 2.99066L10.2959 7.2648L11.6417 12.0249L16.4143 13.3832Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M15.3551 4.99689L18.6822 8.32399C19.0435 8.68536 19.0435 9.28349 18.6822 9.64486C18.4952 9.83178 18.2585 9.91901 18.0217 9.91901C17.785 9.91901 17.5482 9.83178 17.3613 9.64486L14.0342 6.31776C13.6728 5.95639 13.6728 5.35826 14.0342 4.99689C14.3956 4.63552 14.9937 4.62306 15.3551 4.99689Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_334"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">Credentials</span>
                      </button>
                      <a className="group flex items-center border-none bg-transparent p-0 no-underline" href="/metrix/1510971109" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_6_2798)">
                                <path d="M2.59566 21.4054V0H0V24H24V21.4054H2.59566Z" fill="currentColor"></path>
                                <path
                                  d="M4.94773 11.8576H6.86175C7.22307 11.8576 7.56485 11.6526 7.73087 11.3305L10.4945 6.01051C10.5628 5.88361 10.7484 5.89337 10.7679 5.89337C10.7972 5.89337 10.9534 5.91289 10.9925 6.01051L14.8596 15.8988C15.1721 16.709 15.9631 17.2361 16.881 17.2556C16.9006 17.2556 16.9103 17.2556 16.9299 17.2556C17.8283 17.2556 18.6193 16.7578 18.9611 15.9769L21.2852 10.7057H23.0235C23.5606 10.7057 24 10.2665 24 9.72959C24 9.19272 23.5606 8.75345 23.0235 8.75345H20.6505C20.2599 8.75345 19.9083 8.97796 19.7521 9.33914L17.174 15.1862C17.1252 15.3033 16.9592 15.3131 16.9201 15.3131C16.8615 15.3131 16.7248 15.3033 16.676 15.196L12.8089 5.29792C12.4964 4.50725 11.7542 3.9899 10.8656 3.94109C9.96714 3.89229 9.16638 4.34131 8.766 5.1027L6.27582 9.9053H4.94773C4.41063 9.9053 3.97119 10.3446 3.97119 10.8814C3.97119 11.4183 4.41063 11.8576 4.94773 11.8576Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2798"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">MetriX</span>
                      </a>
                      <a className="group flex items-center border-none bg-transparent p-0 no-underline" href="/live-metrix/1510971109" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_335)">
                                <path
                                  d="M20.2205 2.31902H15.1056L14.1985 0.650307C13.9843 0.257669 13.5559 0 13.0898 0H10.9103C10.4441 0 10.0158 0.257669 9.78901 0.650307L8.89451 2.31902H3.77954C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77954 24H20.2205C22.2993 24 24.0001 22.3436 24.0001 20.319V6C24.0001 3.97546 22.2993 2.31902 20.2205 2.31902ZM21.4804 20.3313C21.4804 21.0061 20.9134 21.5583 20.2205 21.5583H3.77954C3.08662 21.5583 2.51969 21.0061 2.51969 20.3313V6C2.51969 5.32515 3.08662 4.77301 3.77954 4.77301H20.2205C20.9134 4.77301 21.4804 5.32515 21.4804 6V20.3313Z"
                                  fill="currentColor"
                                ></path>
                                <path d="M6.62686 10.1596H7.59695V15.313H9.19695V16.1719H6.62686V10.1596Z" fill="currentColor"></path>
                                <path d="M9.66309 10.1596H10.6332V16.1719H9.66309V10.1596Z" fill="currentColor"></path>
                                <path d="M12.7254 14.8222H12.7128L12.0829 10.1596H11.1002L12.0325 16.1719H13.3176L14.2624 10.1596H13.368L12.7254 14.8222Z" fill="currentColor"></path>
                                <path d="M17.3734 16.1719H14.7277V10.1596H17.3734V11.0185H15.6978V12.6014H17.0206V13.4603H15.6978V15.313H17.3734V16.1719Z" fill="currentColor"></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_335"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">Live MetriX</span>
                      </a>
                      <div className="pointer-events-none invisible">

                      </div>
                    </div>
                    {/* <div className="mt-3 xl:ml-auto xl:w-full 2xl:mt-0 2xl:w-auto">
                      <a href="/live-metrix/1510971109" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 whitespace-nowrap _fullWidth_rcmwj_278">
                        Detail
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-3">
                          <path d="M12.9039 12.0001L5.5 3.95122L8.21474 1L18.3334 12.0001L8.21484 23.0001L5.5001 20.0488L12.9039 12.0001Z" fill="currentColor"></path>
                        </svg>
                      </a>
                    </div> */}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-3">
          <div className="rounded-1 relative overflow-hidden bg-background-secondary p-3 sm:p-6" data-testid="account-info-card-1510971109">
            <div className="relative">
              <div className="flex justify-between">
                <div className="">
                  <div className="flex">
                    <span className="text-body-large text-content-secondary">Login ID:</span>
                    <h6 className="mb-0 ml-2.5 text-headings-h6 text-content-primary">6868686868</h6>
                  </div>
                </div>
                <label className="flex" onClick={() => setCheckedUser3(!checkedUser3)}>
                  <span className="mr-3 text-body-large text-content-tertiary max-sm:hidden">Visible</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={checkedUser3}
                    data-state={checkedUser3 ? 'checked' : 'unchecked'}
                    value="on"
                    className="w-[48px] h-[24px] group relative m-0 flex rounded-full border border-solid border-border-secondary bg-background-primary px-[6px] py-[1px] data-[disabled]:pointer-events-none data-[disabled]:opacity-25"
                  >
                    <span
                      data-state={checkedUser3 ? 'checked' : 'unchecked'}
                      className="flex translate-x-[-7px] translate-y-[-2px] items-center justify-center rounded-full border-2 border-solid border-symbol-button-danger-base bg-background-secondary transition-[transform,border-color,background-color] duration-200 group-hover:border-symbol-button-danger-hover data-[state=checked]:border-symbol-button-primary-base data-[state=checked]:bg-symbol-button-primary-base group-hover:data-[state=checked]:border-symbol-button-primary-hover group-hover:data-[state=checked]:bg-symbol-button-primary-hover size-[24px] shadow-[0px_2px_3px_rgba(0,0,0,0.16)] data-[state=checked]:translate-x-[17px]"
                      data-sentry-element="Switch.Thumb"
                      data-sentry-source-file="Toggle.tsx"
                    >
                      <div>
                        <div className="sm:hidden">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-3 text-content-white">
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M0.545887 11.7513C1.93691 7.65645 6.55343 4 11.5002 4C16.4471 4 21.0636 7.65645 22.4546 11.7513C22.5155 11.9133 22.5155 12.0867 22.4546 12.2487C21.0636 16.3436 16.4471 20 11.5002 20C6.55343 20 1.93691 16.3436 0.545887 12.2487C0.48503 12.0867 0.48503 11.9133 0.545887 11.7513ZM2.29336 11.9992V12.0008C3.57136 15.3816 7.39674 18.364 11.5002 18.364C15.6037 18.364 19.4291 15.3816 20.7071 11.9992C19.4291 8.6184 15.6037 5.63599 11.5002 5.63599C7.39674 5.63599 3.57136 8.6184 2.29336 11.9992ZM11.5002 8.30267C13.665 8.30267 15.4299 9.95913 15.4299 12C15.4299 14.0409 13.665 15.6973 11.5002 15.6973C9.33547 15.6973 7.5706 14.0409 7.5706 12C7.5706 9.95913 9.33547 8.30267 11.5002 8.30267ZM11.5002 9.93866C10.2918 9.93866 9.30937 10.8622 9.30937 12C9.30937 13.1379 10.2918 14.0613 11.5002 14.0613C12.7087 14.0613 13.6911 13.1379 13.6911 12C13.6911 10.8622 12.7087 9.93866 11.5002 9.93866Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </span>
                  </button>
                </label>
              </div>
            </div>
            {checkedUser3 && (
              <div className="relative mt-3">
                <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
                <div className="mt-3">
                  <div className="flex flex-wrap items-center gap-3 text-body-medium sm:gap-8">
                    <div className="flex">
                      <span className="text-content-tertiary">Balance:</span><span className="ml-1 text-content-primary"><span>$9,990.84</span></span>
                    </div>
                    <div className="flex"><span className="text-content-tertiary">End:</span><span className="ml-1 text-content-primary">3 Jul 2025</span></div>
                    <div className="flex"><span className="text-content-tertiary">Status:</span><span className="ml-1 text-content-primary">Active</span></div>
                  </div>
                  <div className="mt-3 flex flex-col xl:flex-row xl:flex-wrap 2xl:flex-nowrap">
                    <div className="grid grid-cols-2 gap-3 xl:flex xl:gap-10 2xl:mr-7 2xl:flex-grow 2xl:justify-start 2xl:gap-4">
                      <div>
                        <div
                          className="tv-lightweight-charts"
                          style={{
                            overflow: 'hidden',
                            direction: 'ltr',
                            width: '88px',
                            height: '48px',
                            userSelect: 'none',
                            WebkitTapHighlightColor: 'transparent'
                          }}
                        >
                          <MiniLineChart />
                        </div>
                      </div>
                      <button className="group flex items-center border-none bg-transparent p-0 no-underline" type="button" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71" onClick={() => setIsShowModalCredentials(true)}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_334)">
                                <path
                                  d="M9.23676 12.6854L7.70405 7.23988C7.57944 6.80374 7.70405 6.34268 8.02804 6.0187L13.6978 0.348915C14.1713 -0.124606 14.9938 -0.124606 15.4548 0.348915L23.3302 8.2243C23.567 8.46106 23.6916 8.77259 23.6916 9.10904C23.6916 9.43303 23.5545 9.75702 23.3302 9.99378L17.6604 15.6636C17.4237 15.9003 17.0997 16.0249 16.7757 16.0249C16.6636 16.0249 16.5514 16.0125 16.4393 15.9751L11.0062 14.4424L7.00623 18.4424L8.3271 19.7632L6.57009 21.5203L5.23676 20.1994L4.52648 20.9097L5.84735 22.2305L4.09034 23.9875L1 20.9221L9.23676 12.6854ZM16.4143 13.3832L20.6885 9.10904L14.5826 2.99066L10.2959 7.2648L11.6417 12.0249L16.4143 13.3832Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M15.3551 4.99689L18.6822 8.32399C19.0435 8.68536 19.0435 9.28349 18.6822 9.64486C18.4952 9.83178 18.2585 9.91901 18.0217 9.91901C17.785 9.91901 17.5482 9.83178 17.3613 9.64486L14.0342 6.31776C13.6728 5.95639 13.6728 5.35826 14.0342 4.99689C14.3956 4.63552 14.9937 4.62306 15.3551 4.99689Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_334"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">Credentials</span>
                      </button>
                      <a className="group flex items-center border-none bg-transparent p-0 no-underline" href="/metrix/1510971109" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_6_2798)">
                                <path d="M2.59566 21.4054V0H0V24H24V21.4054H2.59566Z" fill="currentColor"></path>
                                <path
                                  d="M4.94773 11.8576H6.86175C7.22307 11.8576 7.56485 11.6526 7.73087 11.3305L10.4945 6.01051C10.5628 5.88361 10.7484 5.89337 10.7679 5.89337C10.7972 5.89337 10.9534 5.91289 10.9925 6.01051L14.8596 15.8988C15.1721 16.709 15.9631 17.2361 16.881 17.2556C16.9006 17.2556 16.9103 17.2556 16.9299 17.2556C17.8283 17.2556 18.6193 16.7578 18.9611 15.9769L21.2852 10.7057H23.0235C23.5606 10.7057 24 10.2665 24 9.72959C24 9.19272 23.5606 8.75345 23.0235 8.75345H20.6505C20.2599 8.75345 19.9083 8.97796 19.7521 9.33914L17.174 15.1862C17.1252 15.3033 16.9592 15.3131 16.9201 15.3131C16.8615 15.3131 16.7248 15.3033 16.676 15.196L12.8089 5.29792C12.4964 4.50725 11.7542 3.9899 10.8656 3.94109C9.96714 3.89229 9.16638 4.34131 8.766 5.1027L6.27582 9.9053H4.94773C4.41063 9.9053 3.97119 10.3446 3.97119 10.8814C3.97119 11.4183 4.41063 11.8576 4.94773 11.8576Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2798"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">MetriX</span>
                      </a>
                      <a className="group flex items-center border-none bg-transparent p-0 no-underline" href="/live-metrix/1510971109" data-sentry-element="Wrapper" data-sentry-component="BorderedIconLink" data-sentry-source-file="AccountItem.tsx">
                        <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                          <div className="_button_4x09j_27 _size-extra-large_4x09j_62 _kind-with-border_4x09j_71">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_17_335)">
                                <path
                                  d="M20.2205 2.31902H15.1056L14.1985 0.650307C13.9843 0.257669 13.5559 0 13.0898 0H10.9103C10.4441 0 10.0158 0.257669 9.78901 0.650307L8.89451 2.31902H3.77954C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77954 24H20.2205C22.2993 24 24.0001 22.3436 24.0001 20.319V6C24.0001 3.97546 22.2993 2.31902 20.2205 2.31902ZM21.4804 20.3313C21.4804 21.0061 20.9134 21.5583 20.2205 21.5583H3.77954C3.08662 21.5583 2.51969 21.0061 2.51969 20.3313V6C2.51969 5.32515 3.08662 4.77301 3.77954 4.77301H20.2205C20.9134 4.77301 21.4804 5.32515 21.4804 6V20.3313Z"
                                  fill="currentColor"
                                ></path>
                                <path d="M6.62686 10.1596H7.59695V15.313H9.19695V16.1719H6.62686V10.1596Z" fill="currentColor"></path>
                                <path d="M9.66309 10.1596H10.6332V16.1719H9.66309V10.1596Z" fill="currentColor"></path>
                                <path d="M12.7254 14.8222H12.7128L12.0829 10.1596H11.1002L12.0325 16.1719H13.3176L14.2624 10.1596H13.368L12.7254 14.8222Z" fill="currentColor"></path>
                                <path d="M17.3734 16.1719H14.7277V10.1596H17.3734V11.0185H15.6978V12.6014H17.0206V13.4603H15.6978V15.313H17.3734V16.1719Z" fill="currentColor"></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_17_335"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                        <span className="ml-[15px] text-left text-body-medium text-content-primary">Live MetriX</span>
                      </a>
                      <div className="pointer-events-none invisible">

                      </div>
                    </div>
                    {/* <div className="mt-3 xl:ml-auto xl:w-full 2xl:mt-0 2xl:w-auto">
                      <a href="/live-metrix/1510971109" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 whitespace-nowrap _fullWidth_rcmwj_278">
                        Detail
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-3">
                          <path d="M12.9039 12.0001L5.5 3.95122L8.21474 1L18.3334 12.0001L8.21484 23.0001L5.5001 20.0488L12.9039 12.0001Z" fill="currentColor"></path>
                        </svg>
                      </a>
                    </div> */}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2" data-sentry-component="PotentialAccount" data-sentry-source-file="PotentialAccount.tsx">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[4px] bg-background-secondary px-3 py-6 text-center" data-sentry-component="PotentialAccountBox" data-sentry-source-file="PotentialAccountBox.tsx">
              <div className="pointer-events-none absolute left-[0px] top-0">
                <div className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-active left-[-10px] top-[-100px]" data-sentry-component="Gradient" data-sentry-source-file="Gradient.tsx"></div>
                <div className="relative bottom-[140px] right-[250px]">
                  <svg width="441" height="322" viewBox="0 0 441 322" fill="none" xmlns="http://www.w3.org/2000/svg" data-sentry-element="OrnamentsBoldIcon" data-sentry-source-file="PotentialAccountBox.tsx">
                    <g opacity="0.35">
                      <path
                        d="M301.514 235.324L301.773 235.048L301.514 234.772L258.301 188.857V149.136L339.157 235.048L258.301 320.986V281.265L301.514 235.324ZM166.383 235.074L247.239 149.136V188.857L185.062 254.922L166.383 235.074ZM221.564 293.68L247.239 266.375V320.959L221.564 293.68ZM193.729 264.102L247.241 207.244V247.935L212.877 284.448L193.729 264.102Z"
                        stroke="#0781FE"
                        stroke-width="0.805"
                      ></path>
                    </g>
                    <g opacity="0.07">
                      <path
                        d="M135.684 198.293L135.943 198.017L135.684 197.741L92.471 151.826V112.105L173.327 198.017L92.471 283.955V244.233L135.684 198.293ZM0.55269 198.043L81.409 112.105V151.826L19.2324 217.891L0.55269 198.043ZM55.7343 256.649L81.4086 229.344V283.928L55.7343 256.649ZM27.8988 227.071L81.4107 170.213V210.904L47.047 247.416L27.8988 227.071Z"
                        stroke="#0781FE"
                        stroke-width="0.805"
                      ></path>
                    </g>
                    <g opacity="0.08">
                      <path
                        d="M402.139 129.062L402.398 128.786L402.139 128.51L358.926 82.5957V42.8743L439.782 128.786L358.926 214.724V175.003L402.139 129.062ZM267.008 128.812L347.864 42.8746V82.5957L285.687 148.66L267.008 128.812ZM322.189 187.418L347.864 160.113V214.698L322.189 187.418ZM294.354 157.84L347.866 100.983V141.674L313.502 178.186L294.354 157.84Z"
                        stroke="#0781FE"
                        stroke-width="0.805"
                      ></path>
                    </g>
                    <g opacity="0.1">
                      <path
                        d="M239.529 87.2027L239.788 86.9268L239.528 86.651L196.316 40.7364V1.01496L277.172 86.9269L196.316 172.865V133.144L239.529 87.2027ZM104.397 86.953L185.254 1.01518V40.7364L123.077 106.801L104.397 86.953ZM159.579 145.559L185.253 118.254V172.838L159.579 145.559ZM131.744 115.981L185.255 59.1234V99.8141L150.892 136.326L131.744 115.981Z"
                        stroke="#0781FE"
                        stroke-width="0.805"
                      ></path>
                    </g>
                  </svg>
                </div>
              </div>
              <div>
                <div className="mb-2 grid justify-center">
                  <span className="flex w-fit justify-center rounded-[5px] border-solid border-border-secondary p-3 text-content-active">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M18.4909 6.6135L19.4725 5.27607L17.497 3.81595L16.4541 5.22699C15.4479 4.71166 14.3314 4.35583 13.1534 4.20859V2.45399H16.2209V0H7.63197V2.45399H10.6995V4.20859C5.79147 4.82209 1.98779 8.99387 1.98779 14.0614C1.98779 19.546 6.44178 24 11.9264 24C17.4111 24 21.8651 19.546 21.8651 14.0614C21.8774 11.092 20.5645 8.42945 18.4909 6.6135ZM11.9387 21.546C7.81601 21.546 4.45405 18.184 4.45405 14.0614C4.45405 9.93865 7.81601 6.57669 11.9387 6.57669C16.0614 6.57669 19.4234 9.93865 19.4234 14.0614C19.4234 18.1963 16.0614 21.546 11.9387 21.546Z"
                        fill="currentColor"
                      ></path>
                      <path d="M12.8588 8.40491H11.0183V14.0736C11.0183 14.5767 11.4355 14.9939 11.9386 14.9939H17.6073V13.1534H12.8588V8.40491Z" fill="currentColor"></path>
                    </svg>
                  </span>
                </div>
                <h3 className="m-0 mb-2 text-headings-h3 text-content-primary">Free Trial</h3>
                <div className="mb-3 text-headings-headline text-functional-active">Master your skills</div>
                <div className="mx-5 mb-3 text-body-small text-content-tertiary">Practice your trading without risking anything, and be ready for the real challenge when it comes!</div>
              </div>
              <ul className="mb-0 list-none p-6">
                <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                  <div
                    aria-hidden="true"
                    className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                    data-sentry-component="FunctionalIcon"
                    data-sentry-source-file="FunctionalIcon.tsx"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                    </svg>
                  </div>
                  No eligibility for FTMO Account
                </li>
                <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                  <div
                    aria-hidden="true"
                    className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                    data-sentry-component="FunctionalIcon"
                    data-sentry-source-file="FunctionalIcon.tsx"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                    </svg>
                  </div>
                  14 days
                </li>
                <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                  <div
                    aria-hidden="true"
                    className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                    data-sentry-component="FunctionalIcon"
                    data-sentry-source-file="FunctionalIcon.tsx"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                    </svg>
                  </div>
                  Basic Account Analysis
                </li>
                <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                  <div
                    aria-hidden="true"
                    className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                    data-sentry-component="FunctionalIcon"
                    data-sentry-source-file="FunctionalIcon.tsx"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                    </svg>
                  </div>
                  Limited Apps
                </li>
              </ul>
              <a href="/free-trial" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 relative z-0 mt-3 _fullWidth_rcmwj_278">Start Free Trial</a>
            </div>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[4px] bg-background-secondary px-3 py-6 text-center" data-sentry-component="PotentialAccountBox" data-sentry-source-file="PotentialAccountBox.tsx">
              <div className="pointer-events-none absolute left-[0px] top-0">
                <div className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-active left-[-10px] top-[-100px]" data-sentry-component="Gradient" data-sentry-source-file="Gradient.tsx"></div>
                <div className="relative bottom-[140px] right-[250px]">
                  <svg width="441" height="322" viewBox="0 0 441 322" fill="none" xmlns="http://www.w3.org/2000/svg" data-sentry-element="OrnamentsBoldIcon" data-sentry-source-file="PotentialAccountBox.tsx">
                    <g opacity="0.35">
                      <path
                        d="M301.514 235.324L301.773 235.048L301.514 234.772L258.301 188.857V149.136L339.157 235.048L258.301 320.986V281.265L301.514 235.324ZM166.383 235.074L247.239 149.136V188.857L185.062 254.922L166.383 235.074ZM221.564 293.68L247.239 266.375V320.959L221.564 293.68ZM193.729 264.102L247.241 207.244V247.935L212.877 284.448L193.729 264.102Z"
                        stroke="#0781FE"
                        stroke-width="0.805"
                      ></path>
                    </g>
                    <g opacity="0.07">
                      <path
                        d="M135.684 198.293L135.943 198.017L135.684 197.741L92.471 151.826V112.105L173.327 198.017L92.471 283.955V244.233L135.684 198.293ZM0.55269 198.043L81.409 112.105V151.826L19.2324 217.891L0.55269 198.043ZM55.7343 256.649L81.4086 229.344V283.928L55.7343 256.649ZM27.8988 227.071L81.4107 170.213V210.904L47.047 247.416L27.8988 227.071Z"
                        stroke="#0781FE"
                        stroke-width="0.805"
                      ></path>
                    </g>
                    <g opacity="0.08">
                      <path
                        d="M402.139 129.062L402.398 128.786L402.139 128.51L358.926 82.5957V42.8743L439.782 128.786L358.926 214.724V175.003L402.139 129.062ZM267.008 128.812L347.864 42.8746V82.5957L285.687 148.66L267.008 128.812ZM322.189 187.418L347.864 160.113V214.698L322.189 187.418ZM294.354 157.84L347.866 100.983V141.674L313.502 178.186L294.354 157.84Z"
                        stroke="#0781FE"
                        stroke-width="0.805"
                      ></path>
                    </g>
                    <g opacity="0.1">
                      <path
                        d="M239.529 87.2027L239.788 86.9268L239.528 86.651L196.316 40.7364V1.01496L277.172 86.9269L196.316 172.865V133.144L239.529 87.2027ZM104.397 86.953L185.254 1.01518V40.7364L123.077 106.801L104.397 86.953ZM159.579 145.559L185.253 118.254V172.838L159.579 145.559ZM131.744 115.981L185.255 59.1234V99.8141L150.892 136.326L131.744 115.981Z"
                        stroke="#0781FE"
                        stroke-width="0.805"
                      ></path>
                    </g>
                  </svg>
                </div>
              </div>
              <div>
                <div className="mb-2 grid justify-center">
                  <span className="flex w-fit justify-center rounded-[5px] border-solid border-border-secondary p-3 text-content-active">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clip-path="url(#clip0_22_213)">
                        <path
                          d="M17.2818 6.71587C17.8188 6.71587 18.2581 6.2765 18.2581 5.7395V2.97637C18.2581 2.43937 17.8188 2 17.2818 2H0.97637C0.439367 2 0 2.43937 0 2.97637V14.3901C0 14.9271 0.439367 15.3665 0.97637 15.3665H17.2818C17.8188 15.3665 18.2581 14.9271 18.2581 14.3901C18.2581 13.8531 17.8188 13.4138 17.2818 13.4138H1.95274V3.95274H16.3054V5.7395C16.3054 6.28627 16.7448 6.71587 17.2818 6.71587Z"
                          fill="currentColor"
                        ></path>
                        <path d="M6.68847 7.27241L3.31024 10.6604L4.34519 11.6954L6.68847 9.34232L8.53381 11.1877L13.0056 6.71588L11.9706 5.68093L8.53381 9.11775L6.68847 7.27241Z" fill="currentColor"></path>
                        <path
                          d="M17.2826 13.4138C13.5821 13.4138 10.5651 16.4307 10.5651 20.1312C10.5651 20.6682 11.0045 21.1076 11.5415 21.1076C12.0785 21.1076 12.5179 20.6682 12.5179 20.1312C12.5179 17.5048 14.6561 15.3665 17.2826 15.3665C19.909 15.3665 22.0473 17.5048 22.0473 20.1312C22.0473 20.6682 22.4866 21.1076 23.0236 21.1076C23.5606 21.1076 24 20.6682 24 20.1312V20.0628C24 20.0531 24 20.0336 24 20.0238C23.9414 16.3722 20.9537 13.4138 17.2826 13.4138Z"
                          fill="currentColor"
                        ></path>
                        <path
                          d="M21.6061 9.08848C21.6061 6.70614 19.6631 4.76316 17.2808 4.76316C14.8984 4.76316 12.9555 6.70614 12.9555 9.08848C12.9555 11.4708 14.8984 13.4138 17.2808 13.4138C19.6631 13.4138 21.6061 11.4806 21.6061 9.08848ZM17.2808 11.4611C15.9725 11.4611 14.9082 10.3968 14.9082 9.08848C14.9082 7.78014 15.9725 6.7159 17.2808 6.7159C18.5891 6.7159 19.6534 7.78014 19.6534 9.08848C19.6534 10.3968 18.5891 11.4611 17.2808 11.4611Z"
                          fill="currentColor"
                        ></path>
                      </g>
                      <defs>
                        <clipPath id="clip0_22_213"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                      </defs>
                    </svg>
                  </span>
                </div>
                <h3 className="m-0 mb-2 text-headings-h3 text-content-primary">FTMO Challenge</h3>
                <div className="mb-3 text-headings-headline text-functional-active">Trade up to $200,000 FTMO Account</div>
                <div className="mx-5 mb-3 text-body-small text-content-tertiary">Show us your trading skills. Pass the Evaluation Course and receive the FTMO Account!</div>
              </div>
              <ul className="mb-0 list-none p-6">
                <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                  <div
                    aria-hidden="true"
                    className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                    data-sentry-component="FunctionalIcon"
                    data-sentry-source-file="FunctionalIcon.tsx"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                    </svg>
                  </div>
                  We provide you with up to $200,000 FTMO Account
                </li>
                <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                  <div
                    aria-hidden="true"
                    className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                    data-sentry-component="FunctionalIcon"
                    data-sentry-source-file="FunctionalIcon.tsx"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                    </svg>
                  </div>
                  Prove your trading skills
                </li>
                <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                  <div
                    aria-hidden="true"
                    className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                    data-sentry-component="FunctionalIcon"
                    data-sentry-source-file="FunctionalIcon.tsx"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                    </svg>
                  </div>
                  Full Account Analysis
                </li>
                <li className="align-center mb-4 flex items-center gap-3 text-left text-buttons-large text-content-secondary last:mb-0">
                  <div
                    aria-hidden="true"
                    className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-primary-opacity text-symbol-badge-primary-full h-fit w-fit leading-[0px]"
                    data-sentry-component="FunctionalIcon"
                    data-sentry-source-file="FunctionalIcon.tsx"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                    </svg>
                  </div>
                  Premium Apps
                </li>
              </ul>
              <a href="/start-challenge" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-primary_rcmwj_31 _kind-filled_rcmwj_31 relative z-0 mt-3 _fullWidth_rcmwj_278">Start FTMO Challenge</a>
            </div>
          </div>
        </div>

        <div className="footer mb-5 mb-md-auto">
          <div className="row my-4 small">
            <div className="col-12 small text-center text-md-end mb-md-1 mb-2 fw-bold">
              <a href="#" id="ftmo-cookie-settings" className=""> Cookie settings </a>
              &nbsp;
              <a href="#" data-bs-toggle="modal" data-bs-target="#modal_privacy_policy"> Privacy policy </a>
              &nbsp;
              <a href="#" id="footer__link-terms-conditions"> Terms &amp; Conditions </a>
            </div>

            <div className="col-12 small">
              <p>
                All information provided on this site is intended solely for educational purposes related to trading on financial markets and does not serve in any way as a specific investment recommendation, business recommendation, investment
                opportunity analysis or similar general recommendation regarding the trading of investment instruments. FTMO only provides services of simulated trading and educational tools for traders. The information on this site is not directed
                at residents in any country or jurisdiction where such distribution or use would be contrary to local laws or regulations. FTMO companies do not act as a broker and do not accept any deposits. The offered technical solution for the
                FTMO platforms and data feed is powered by liquidity providers.
              </p>
            </div>
            <div className="col-12 small text-left">2025 © Copyright - FTMO.com Made with <span className="text-danger">❤</span> for trading.</div>
            <div className="col-12">
              <small>Version: 375a29ca </small>
            </div>
          </div>
        </div>

        {isShowModalCredentials && (
          <>
            <div onClick={() => handleModalAllClose()} data-state="open" className="fixed inset-0 cursor-pointer _overlay_aboc3_8 _blur_aboc3_13" style={{ pointerEvents: 'auto' }}></div>
          </>
        )}
        {isShowModalPasswordChange && (
          <>
            <div onClick={() => handleModalAllClose()} data-state="open" className="fixed inset-0 cursor-pointer _overlay_aboc3_8 _blur_aboc3_13" style={{ pointerEvents: 'auto' }}></div>
          </>
        )}
        {isShowModalReadOnlyPasswordChange && (
          <>
            <div onClick={() => handleModalAllClose()} data-state="open" className="fixed inset-0 cursor-pointer _overlay_aboc3_8 _blur_aboc3_13" style={{ pointerEvents: 'auto' }}></div>
          </>
        )}
        {isShowModalCredentials && (
          <div
            data-sentry-element="ContentElement"
            data-sentry-source-file="Modal.tsx"
            role="dialog"
            id="radix-«ra»"
            aria-describedby="radix-«rc»"
            aria-labelledby="radix-«rb»"
            data-state="open"
            className="flex cursor-default flex-col rounded-[4px] bg-background-secondary data-[state=open]:animate-contentShow center-x center-y fixed max-h-[85vh] w-[100vw] max-w-[352px] focus:outline-none sm:w-[90vw] sm:max-w-[688px] _content_aboc3_3"
            style={{ pointerEvents: 'auto' }}
          >
            <div className="flex items-baseline justify-between px-4 pt-3">
              <h2 id="radix-«rb»" className="m-0 break-words text-headings-h5 text-content-primary">Login Credentials</h2>
              <div className="flex-grow"></div>
              <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-without-border_4x09j_75 text-content-tertiary" onClick={() => setIsShowModalCredentials(false)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.72477 1L1.05505 2.66972L10.3578 11.9725L1 21.3486L2.65138 23L12.0275 13.6422L21.3853 23L23.055 21.3303L13.6972 11.9725L23 2.66972L21.3303 1L12.0275 10.3028L2.72477 1Z" fill="currentColor"></path>
                  </svg>
                </button>
              </div>
            </div>
            <div className="h-px bg-separators-primary mt-3" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
            <div className="px-4 sm:px-[24px] md:px-[32px] flex-basis-0 flex h-min min-h-0 flex-shrink flex-grow flex-col overflow-auto pb-4 pt-3">
              <span
                style={{
                  position: 'absolute',
                  border: 0,
                  width: '1px',
                  height: '1px',
                  padding: 0,
                  margin: '-1px',
                  overflow: 'hidden',
                  clip: 'rect(0px, 0px, 0px, 0px)',
                  whiteSpace: 'nowrap',
                  overflowWrap: 'normal'
                }}
              >
                <p id="radix-«rc»">Default modal description placeholder for accessibility</p>
              </span>
              <div className="grid gap-4">
                <div className="grid grid-cols-[1.5fr_1.5fr_1fr] items-center gap-4 md:grid-cols-[1.5fr_1fr_1fr]" data-testid="credentials-container">
                  <div className="inline items-center text-body-small text-content-tertiary md:text-body-large">Login:</div>
                  <div className="items-center justify-end text-right text-body-small text-content-primary md:justify-start md:text-start md:text-body-large grid"><span className="_passwordText_193hu_3">1510971109</span></div>
                  <div className="grid min-h-[68px] items-center gap-1">
                    <div className="flex items-center justify-end gap-[8px]">
                      <span className="text-labels-small text-content-tertiary">Copy</span>
                      <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                        <button type="button" aria-label="copy-password" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_6_2803)">
                              <path
                                d="M15.0061 24H1.22699C0.552147 24 0 23.4479 0 22.773V9.00614C0 8.33129 0.552147 7.77914 1.22699 7.77914H7.77914V1.22699C7.77914 0.552147 8.33129 0 9.00614 0H22.7853C23.4601 0 24.0123 0.552147 24.0123 1.22699V15.0061C24.0123 15.681 23.4601 16.2331 22.7853 16.2331H16.2331V22.7853C16.2331 23.4601 15.681 24 15.0061 24ZM2.45399 21.546H13.7791V14.9939C13.7791 14.319 14.3313 13.7669 15.0061 13.7669H21.5583V2.45399H10.2331V9.00614C10.2331 9.68098 9.68098 10.2331 9.00614 10.2331H2.45399V21.546Z"
                                fill="currentColor"
                              ></path>
                              <path
                                d="M15.0061 15.9264H9.0061C8.50303 15.9264 8.08585 15.5092 8.08585 15.0061V9.00613C8.08585 8.50307 8.50303 8.08589 9.0061 8.08589H15.0061C15.5092 8.08589 15.9263 8.50307 15.9263 9.00613V15.0061C15.9263 15.5092 15.5092 15.9264 15.0061 15.9264ZM9.92635 14.0859H14.0859V9.92638H9.92635V14.0859Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_6_2803"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="md:flex inline items-center text-body-small text-content-tertiary md:text-body-large">
                    Master password:
                    <span className="relative ml-1">
                      <span data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g clip-path="url(#clip0_17_307)">
                            <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                            <path
                              d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                              fill="currentColor"
                            ></path>
                            <path
                              d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                              fill="currentColor"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                          </defs>
                        </svg>
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center justify-end text-right text-body-small text-content-primary md:justify-start md:text-start md:text-body-large">
                    <div className="contents text-right md:text-start">
                      <div className="flex justify-end md:justify-start">
                        {!isShowPassword ? 'NkJl5*f7Rq@g1l' : '●●●●●●●●●●'}
                        <span className="ml-1 hover:cursor-pointer" style={{ display: 'flex', alignItems: 'center' }} onClick={() => setIsShowPassword(!isShowPassword)}>
                          {isShowPassword
                            ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path
                                d="M20.0435 16.6742C21.1317 15.6037 22.144 14.1818 22.9285 12.3023C23.0129 12.1062 23.0129 11.8856 22.9285 11.6895C19.8073 4.21246 13.084 4 12.3248 4C11.8186 4 8.59617 4.10623 5.59304 6.45965L2.34527 4.16343C1.96566 3.90194 1.44264 3.97549 1.16426 4.34321C0.885883 4.71093 0.970242 5.21757 1.34985 5.48723L4.34455 7.60368C3.35756 8.64147 2.43806 9.96527 1.71259 11.6977C1.62823 11.8938 1.62823 12.1144 1.71259 12.3105C4.83382 19.7794 11.5656 20 12.3248 20C12.814 20 15.8256 19.8938 18.736 17.7773L21.6547 19.8366C21.8066 19.9428 21.9753 19.9918 22.1524 19.9918C22.4139 19.9918 22.667 19.8774 22.8357 19.6568C23.1141 19.2891 23.0298 18.7824 22.6502 18.5128L20.0435 16.6742ZM12.3248 5.63432C12.9575 5.63432 18.4829 5.8141 21.2329 11.9918C20.5159 13.5935 19.6133 14.7947 18.6516 15.6854L15.7244 13.618C15.9775 13.1113 16.1293 12.5557 16.1293 11.9918C16.1293 9.9571 14.4168 8.29826 12.3163 8.29826C11.3125 8.29826 10.3677 8.68233 9.66751 9.33606L7.01025 7.45659C9.44818 5.72421 11.9114 5.63432 12.3248 5.63432ZM14.3409 12.6374L11.0847 10.333C11.439 10.0797 11.8692 9.92441 12.3248 9.92441C13.4973 9.92441 14.4506 10.8478 14.4506 11.9837C14.4506 12.2125 14.4084 12.4331 14.3409 12.6374ZM12.3248 18.3493C11.6921 18.3493 6.16667 18.1696 3.41661 11.9918C4.06617 10.5373 4.86756 9.42595 5.71958 8.56793L17.3103 16.764C14.982 18.284 12.7128 18.3493 12.3248 18.3493Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                            : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_22_199)">
                                <path
                                  d="M12.0011 7.99408C9.6303 7.99408 7.71472 9.92145 7.71472 12.2856C7.71472 14.6497 9.63978 16.5771 12.0011 16.5771C14.3623 16.5771 16.2874 14.6497 16.2874 12.2856C16.2874 9.92145 14.3623 7.99408 12.0011 7.99408ZM12.0011 14.6877C10.6829 14.6877 9.61133 13.6148 9.61133 12.2951C9.61133 10.9753 10.6829 9.90246 12.0011 9.90246C13.3192 9.90246 14.3908 10.9753 14.3908 12.2951C14.3908 13.6148 13.3192 14.6877 12.0011 14.6877Z"
                                  fill="currentColor"
                                ></path>
                                <path
                                  d="M21.721 16.5106C22.546 15.4567 23.2952 14.1845 23.921 12.6464C24.0159 12.4185 24.0159 12.1621 23.921 11.9343C23.2952 10.3867 22.5365 9.12392 21.721 8.07004L23.7409 5.86732C24.0917 5.47805 24.0728 4.8799 23.684 4.52861C23.2952 4.17731 22.6977 4.1963 22.3468 4.58557L20.4502 6.64587C16.8561 3.15191 12.6267 3 12.0008 3C11.3749 3 7.14549 3.15191 3.54193 6.64587L1.64531 4.58557C1.29444 4.1963 0.697005 4.16782 0.3082 4.51911C-0.0806061 4.87041 -0.0995722 5.47805 0.251301 5.85783L2.27119 8.06054C1.45565 9.12392 0.697005 10.3867 0.071123 11.9343C-0.0237077 12.1621 -0.0237077 12.4185 0.071123 12.6464C0.697005 14.194 1.45565 15.4567 2.27119 16.5106L0.251301 18.7133C-0.0995722 19.1026 -0.0806061 19.7007 0.3082 20.052C0.488378 20.2229 0.715972 20.2989 0.953048 20.2989C1.20909 20.2989 1.46513 20.1945 1.6548 19.9951L3.55141 17.9348C7.14549 21.4287 11.3844 21.5806 12.0008 21.5806C12.6172 21.5806 16.8561 21.4287 20.4502 17.9348L22.3468 19.9951C22.5365 20.1945 22.7925 20.2989 23.0486 20.2989C23.2762 20.2989 23.5038 20.2134 23.6934 20.052C24.0822 19.7007 24.1012 19.0931 23.7503 18.7133L21.721 16.5106ZM12.0008 19.6723C11.2896 19.6723 5.07818 19.4634 1.9867 12.2856C5.07818 5.10777 11.2896 4.89889 12.0008 4.89889C12.7121 4.89889 18.9235 5.10777 22.0149 12.2856C18.914 19.4634 12.7121 19.6723 12.0008 19.6723Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_22_199"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          }
                        </span>
                      </div>
                      <div></div>
                    </div>
                  </div>
                  <div className="grid min-h-[68px] items-center gap-1">
                    <div className="flex items-center justify-end gap-[8px]">
                      <span className="text-labels-small text-content-tertiary">Copy</span>
                      <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                        <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_6_2803)">
                              <path
                                d="M15.0061 24H1.22699C0.552147 24 0 23.4479 0 22.773V9.00614C0 8.33129 0.552147 7.77914 1.22699 7.77914H7.77914V1.22699C7.77914 0.552147 8.33129 0 9.00614 0H22.7853C23.4601 0 24.0123 0.552147 24.0123 1.22699V15.0061C24.0123 15.681 23.4601 16.2331 22.7853 16.2331H16.2331V22.7853C16.2331 23.4601 15.681 24 15.0061 24ZM2.45399 21.546H13.7791V14.9939C13.7791 14.319 14.3313 13.7669 15.0061 13.7669H21.5583V2.45399H10.2331V9.00614C10.2331 9.68098 9.68098 10.2331 9.00614 10.2331H2.45399V21.546Z"
                                fill="currentColor"
                              ></path>
                              <path
                                d="M15.0061 15.9264H9.0061C8.50303 15.9264 8.08585 15.5092 8.08585 15.0061V9.00613C8.08585 8.50307 8.50303 8.08589 9.0061 8.08589H15.0061C15.5092 8.08589 15.9263 8.50307 15.9263 9.00613V15.0061C15.9263 15.5092 15.5092 15.9264 15.0061 15.9264ZM9.92635 14.0859H14.0859V9.92638H9.92635V14.0859Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_6_2803"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="flex items-baseline justify-end gap-[8px]">
                      <span className="text-labels-small text-content-tertiary">Change</span>
                      <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary" onClick={() => handleShowModalChangePassword()}>
                        <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_17_334)">
                              <path
                                d="M9.23676 12.6854L7.70405 7.23988C7.57944 6.80374 7.70405 6.34268 8.02804 6.0187L13.6978 0.348915C14.1713 -0.124606 14.9938 -0.124606 15.4548 0.348915L23.3302 8.2243C23.567 8.46106 23.6916 8.77259 23.6916 9.10904C23.6916 9.43303 23.5545 9.75702 23.3302 9.99378L17.6604 15.6636C17.4237 15.9003 17.0997 16.0249 16.7757 16.0249C16.6636 16.0249 16.5514 16.0125 16.4393 15.9751L11.0062 14.4424L7.00623 18.4424L8.3271 19.7632L6.57009 21.5203L5.23676 20.1994L4.52648 20.9097L5.84735 22.2305L4.09034 23.9875L1 20.9221L9.23676 12.6854ZM16.4143 13.3832L20.6885 9.10904L14.5826 2.99066L10.2959 7.2648L11.6417 12.0249L16.4143 13.3832Z"
                                fill="currentColor"
                              ></path>
                              <path
                                d="M15.3551 4.99689L18.6822 8.32399C19.0435 8.68536 19.0435 9.28349 18.6822 9.64486C18.4952 9.83178 18.2585 9.91901 18.0217 9.91901C17.785 9.91901 17.5482 9.83178 17.3613 9.64486L14.0342 6.31776C13.6728 5.95639 13.6728 5.35826 14.0342 4.99689C14.3956 4.63552 14.9937 4.62306 15.3551 4.99689Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_17_334"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="md:flex inline items-center text-body-small text-content-tertiary md:text-body-large">
                    Read-only password:
                    <span className="relative ml-1">
                      <span data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g clip-path="url(#clip0_17_307)">
                            <path d="M13.2271 10.4172H10.7731V16.6748H13.2271V10.4172Z" fill="currentColor"></path>
                            <path
                              d="M12.0001 8.55216C12.3191 8.55216 12.6381 8.41719 12.8712 8.19633C13.1044 7.9632 13.2271 7.65645 13.2271 7.32516C13.2271 7.00614 13.0921 6.68713 12.8712 6.454C12.4172 6.00001 11.5952 6.00001 11.1412 6.454C10.908 6.68713 10.7731 7.00614 10.7731 7.32516C10.7731 7.64418 10.908 7.9632 11.1289 8.19633C11.362 8.41719 11.681 8.55216 12.0001 8.55216Z"
                              fill="currentColor"
                            ></path>
                            <path
                              d="M12 0C5.3865 0 0 5.3865 0 12C0 18.6135 5.3865 24 12 24C18.6135 24 24 18.6135 24 12C24 5.3865 18.6258 0 12 0ZM12 21.546C6.7362 21.546 2.45399 17.2638 2.45399 12C2.45399 6.7362 6.7362 2.45399 12 2.45399C17.2638 2.45399 21.546 6.7362 21.546 12C21.546 17.2638 17.2638 21.546 12 21.546Z"
                              fill="currentColor"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_17_307"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                          </defs>
                        </svg>
                      </span>
                    </span>
                  </div>
                  <div className="items-center justify-end text-right text-body-small text-content-primary md:justify-start md:text-start md:text-body-large grid"><span className="_passwordText_193hu_3">s73frD8R!c*22$</span></div>
                  <div className="grid min-h-[68px] items-center gap-1">
                    <div className="flex items-center justify-end gap-[8px]">
                      <span className="text-labels-small text-content-tertiary">Copy</span>
                      <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                        <button type="button" aria-label="copy-password" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_6_2803)">
                              <path
                                d="M15.0061 24H1.22699C0.552147 24 0 23.4479 0 22.773V9.00614C0 8.33129 0.552147 7.77914 1.22699 7.77914H7.77914V1.22699C7.77914 0.552147 8.33129 0 9.00614 0H22.7853C23.4601 0 24.0123 0.552147 24.0123 1.22699V15.0061C24.0123 15.681 23.4601 16.2331 22.7853 16.2331H16.2331V22.7853C16.2331 23.4601 15.681 24 15.0061 24ZM2.45399 21.546H13.7791V14.9939C13.7791 14.319 14.3313 13.7669 15.0061 13.7669H21.5583V2.45399H10.2331V9.00614C10.2331 9.68098 9.68098 10.2331 9.00614 10.2331H2.45399V21.546Z"
                                fill="currentColor"
                              ></path>
                              <path
                                d="M15.0061 15.9264H9.0061C8.50303 15.9264 8.08585 15.5092 8.08585 15.0061V9.00613C8.08585 8.50307 8.50303 8.08589 9.0061 8.08589H15.0061C15.5092 8.08589 15.9263 8.50307 15.9263 9.00613V15.0061C15.9263 15.5092 15.5092 15.9264 15.0061 15.9264ZM9.92635 14.0859H14.0859V9.92638H9.92635V14.0859Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_6_2803"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="flex items-baseline justify-end gap-[8px]">
                      <span className="text-labels-small text-content-tertiary">Change</span>
                      <div
                        className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary"
                        onClick={() => handleShowModalReadOnlyPasswordChange()}
                      >
                        <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_17_334)">
                              <path
                                d="M9.23676 12.6854L7.70405 7.23988C7.57944 6.80374 7.70405 6.34268 8.02804 6.0187L13.6978 0.348915C14.1713 -0.124606 14.9938 -0.124606 15.4548 0.348915L23.3302 8.2243C23.567 8.46106 23.6916 8.77259 23.6916 9.10904C23.6916 9.43303 23.5545 9.75702 23.3302 9.99378L17.6604 15.6636C17.4237 15.9003 17.0997 16.0249 16.7757 16.0249C16.6636 16.0249 16.5514 16.0125 16.4393 15.9751L11.0062 14.4424L7.00623 18.4424L8.3271 19.7632L6.57009 21.5203L5.23676 20.1994L4.52648 20.9097L5.84735 22.2305L4.09034 23.9875L1 20.9221L9.23676 12.6854ZM16.4143 13.3832L20.6885 9.10904L14.5826 2.99066L10.2959 7.2648L11.6417 12.0249L16.4143 13.3832Z"
                                fill="currentColor"
                              ></path>
                              <path
                                d="M15.3551 4.99689L18.6822 8.32399C19.0435 8.68536 19.0435 9.28349 18.6822 9.64486C18.4952 9.83178 18.2585 9.91901 18.0217 9.91901C17.785 9.91901 17.5482 9.83178 17.3613 9.64486L14.0342 6.31776C13.6728 5.95639 13.6728 5.35826 14.0342 4.99689C14.3956 4.63552 14.9937 4.62306 15.3551 4.99689Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_17_334"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="inline items-center text-body-small text-content-tertiary md:text-body-large">Server:</div>
                  <div className="items-center justify-end text-right text-body-small text-content-primary md:justify-start md:text-start md:text-body-large grid"><span className="_passwordText_193hu_3">FTMO-Demo</span></div>
                  <div className="grid min-h-[68px] items-center gap-1">
                    <div className="flex items-center justify-end gap-[8px]">
                      <span className="text-labels-small text-content-tertiary">Copy</span>
                      <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                        <button type="button" aria-label="copy-password" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_6_2803)">
                              <path
                                d="M15.0061 24H1.22699C0.552147 24 0 23.4479 0 22.773V9.00614C0 8.33129 0.552147 7.77914 1.22699 7.77914H7.77914V1.22699C7.77914 0.552147 8.33129 0 9.00614 0H22.7853C23.4601 0 24.0123 0.552147 24.0123 1.22699V15.0061C24.0123 15.681 23.4601 16.2331 22.7853 16.2331H16.2331V22.7853C16.2331 23.4601 15.681 24 15.0061 24ZM2.45399 21.546H13.7791V14.9939C13.7791 14.319 14.3313 13.7669 15.0061 13.7669H21.5583V2.45399H10.2331V9.00614C10.2331 9.68098 9.68098 10.2331 9.00614 10.2331H2.45399V21.546Z"
                                fill="currentColor"
                              ></path>
                              <path
                                d="M15.0061 15.9264H9.0061C8.50303 15.9264 8.08585 15.5092 8.08585 15.0061V9.00613C8.08585 8.50307 8.50303 8.08589 9.0061 8.08589H15.0061C15.5092 8.08589 15.9263 8.50307 15.9263 9.00613V15.0061C15.9263 15.5092 15.5092 15.9264 15.0061 15.9264ZM9.92635 14.0859H14.0859V9.92638H9.92635V14.0859Z"
                                fill="currentColor"
                              ></path>
                            </g>
                            <defs>
                              <clipPath id="clip0_6_2803"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                            </defs>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
                <h6 className="m-0 text-headings-h6 text-content-primary">Platform: MT5</h6>
                <div>
                  <div className="mb-4 text-headings-headline text-content-tertiary md:mb-2">Web</div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span className="mr-[8px] text-content-tertiary">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g clip-path="url(#clip0_22_200)">
                            <path
                              d="M19.589 18.5H4.40902C3.07902 18.5 1.99904 17.34 1.99904 15.93V4.58C1.99904 3.16 3.07902 2 4.40902 2H19.589C20.919 2 21.999 3.16 21.999 4.58V15.92C21.999 17.34 20.919 18.5 19.589 18.5ZM4.40902 4C4.21902 4 3.99905 4.24 3.99905 4.58V15.92C3.99905 16.26 4.21902 16.49 4.40902 16.49H19.589C19.779 16.49 19.999 16.25 19.999 15.92V4.58C19.999 4.24 19.779 4 19.589 4H4.40902Z"
                              fill="currentColor"
                            ></path>
                            <path d="M23 21.57H1C0.45 21.57 0 21.12 0 20.57C0 20.02 0.45 19.57 1 19.57H23C23.55 19.57 24 20.02 24 20.57C24 21.12 23.55 21.57 23 21.57Z" fill="currentColor"></path>
                            <path
                              d="M6.36902 13.96C6.11902 13.96 5.87901 13.84 5.73901 13.61C5.51901 13.26 5.61899 12.8 5.96899 12.58C6.20899 12.43 6.90903 11.92 7.18903 11.45L7.24902 11.35C7.56902 10.8 8.09901 9.88995 9.04901 9.87995H9.05902C10.069 9.87995 10.729 10.98 10.949 11.35C11.349 12.01 11.599 12.25 11.719 12.33C11.819 12.2 12.059 11.82 12.299 10.72C12.699 8.89995 13.689 6.71995 15.149 6.56995C15.749 6.50995 16.619 6.75995 17.329 8.32996C17.559 8.82996 17.819 9.19996 18.109 9.42996C18.429 9.68996 18.489 10.16 18.229 10.48C17.969 10.8 17.499 10.86 17.179 10.6C16.699 10.22 16.289 9.65995 15.969 8.93995C15.629 8.18995 15.359 8.04995 15.309 8.04995C14.999 8.07995 14.189 9.13995 13.769 11.03C13.499 12.24 13.049 13.66 11.969 13.83C10.939 14 10.169 12.93 9.66901 12.11C9.26901 11.44 9.04901 11.37 9.04901 11.37C8.94901 11.43 8.66902 11.91 8.55902 12.1L8.48901 12.21C7.97901 13.08 6.909 13.77 6.789 13.85C6.649 13.92 6.50902 13.96 6.36902 13.96Z"
                              fill="currentColor"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_22_200"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                          </defs>
                        </svg>
                      </span>
                      <a className="text-body-small text-content-primary" href="https://mt5demo.ftmo.com/" target="_blank" rel="noopener noreferrer">Open Web</a>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="mb-4 text-headings-headline text-content-tertiary md:mb-2">Desktop</div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span className="mr-[8px] text-content-tertiary">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g clip-path="url(#clip0_373_59)">
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M0.00749972 11.1989L0 3.39716L9.5999 2.09371V11.1989H0.00753722H0.00749972ZM11.1993 1.86118L23.9955 -0.0012207V11.1989H11.1992L11.1993 1.86118ZM23.9991 12.7987L23.9964 23.9988L11.1997 22.1984V12.7987H23.9991L23.9991 12.7987ZM9.599 21.9938L0.00708723 20.6783V12.7969H9.599V21.9938Z"
                              fill="currentColor"
                            ></path>
                          </g>
                          <defs>
                            <clipPath id="clip0_373_59"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                          </defs>
                        </svg>
                      </span>
                      <a className="text-body-small text-content-primary" href="https://download.mql5.com/cdn/web/ftmo.global.markets/mt5/ftmo5setup.exe" target="_blank" rel="noopener noreferrer">Download for Windows</a>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span className="mr-[8px] text-content-tertiary">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M12.0547 5.53846C13.138 5.53846 14.4959 4.8061 15.3045 3.82962C16.0369 2.94469 16.5709 1.70884 16.5709 0.472982C16.5709 0.30515 16.5556 0.137317 16.5251 0C15.3198 0.0457724 13.8703 0.808646 13.0006 1.8309C12.3141 2.60903 11.6885 3.82963 11.6885 5.08074C11.6885 5.26383 11.719 5.44692 11.7343 5.50795C11.8106 5.5232 11.9326 5.53846 12.0547 5.53846ZM8.2403 24C9.72028 24 10.3764 23.0083 12.2225 23.0083C14.0992 23.0083 14.5111 23.9695 16.1589 23.9695C17.7762 23.9695 18.8595 22.4743 19.8818 21.0095C21.0261 19.3312 21.499 17.6834 21.5296 17.6071C21.4228 17.5766 18.3255 16.3102 18.3255 12.7552C18.3255 9.67324 20.7667 8.28481 20.904 8.178C19.2867 5.85887 16.8303 5.79784 16.1589 5.79784C14.3433 5.79784 12.8633 6.89638 11.9326 6.89638C10.9256 6.89638 9.59822 5.85887 8.0267 5.85887C5.03624 5.85887 2 8.33058 2 12.9994C2 15.8983 3.12905 18.965 4.51748 20.9485C5.70756 22.6268 6.74507 24 8.2403 24Z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </span>
                      <a className="text-body-small text-content-primary" href="https://download.mql5.com/cdn/web/metaquotes.software.corp/mt5/MetaTrader5.pkg.zip" target="_blank" rel="noopener noreferrer">Download for MacOS</a>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="mb-4 text-headings-headline text-content-tertiary md:mb-2">Mobile</div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span className="mr-[8px] text-content-tertiary">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M4.94425 8.6032V18.8943H7.51219V22.1345C7.51219 22.9564 8.17793 23.6222 8.99993 23.6222C9.82193 23.6222 10.4877 22.9564 10.4877 22.1345V18.8943H12.5122V22.1345C12.5122 22.9564 13.1779 23.6222 14 23.6222C14.8219 23.6222 15.4877 22.9564 15.4877 22.1345V18.8943H18.0557V8.6032H4.94425Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M2.98777 7.61133C2.16576 7.61133 1.5 8.277 1.5 9.09893V15.1683C1.5 15.9903 2.16576 16.6559 2.98777 16.6559C3.80979 16.6559 4.47554 15.9903 4.47554 15.1683V9.09893C4.47554 8.277 3.80979 7.61133 2.98777 7.61133Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M20.0123 7.61133C19.1903 7.61133 18.5245 8.277 18.5245 9.09893V15.1683C18.5245 15.9903 19.1903 16.6559 20.0123 16.6559C20.8343 16.6559 21.5 15.9903 21.5 15.1683V9.09893C21.5 8.277 20.8343 7.61133 20.0123 7.61133Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M15.104 2.28239L16.1094 0.540031L15.1753 0L14.1495 1.77293C13.3377 1.4231 12.4443 1.22951 11.5001 1.22951C10.5557 1.22951 9.659 1.42649 8.85053 1.77293L7.82475 0L6.88725 0.540031L7.89269 2.28239C6.11619 3.42359 4.94092 5.38332 4.94092 7.6114H18.0523C18.0557 5.38332 16.8839 3.42359 15.104 2.28239ZM8.56187 5.11841C8.195 5.11841 7.89948 4.82291 7.89948 4.4561C7.89948 4.08929 8.195 3.7938 8.56187 3.7938C8.92867 3.7938 9.2242 4.08929 9.2242 4.4561C9.2242 4.82291 8.92867 5.11841 8.56187 5.11841ZM14.4382 5.11841C14.0714 5.11841 13.7759 4.82291 13.7759 4.4561C13.7759 4.08929 14.0714 3.7938 14.4382 3.7938C14.8051 3.7938 15.1006 4.08929 15.1006 4.4561C15.1006 4.82291 14.8017 5.11841 14.4382 5.11841Z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </span>
                      <a
                        className="text-body-small text-content-primary"
                        href="https://download.mql5.com/cdn/mobile/mt5/android?server=FTMO-Demo,FTMO-Demo2,FTMO-Server,FTMO-Server2,FTMO-Server3,FTMO-Server4,FTMO-Server5"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Download for Android
                      </a>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span className="mr-[8px] text-content-tertiary">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M12.0547 5.53846C13.138 5.53846 14.4959 4.8061 15.3045 3.82962C16.0369 2.94469 16.5709 1.70884 16.5709 0.472982C16.5709 0.30515 16.5556 0.137317 16.5251 0C15.3198 0.0457724 13.8703 0.808646 13.0006 1.8309C12.3141 2.60903 11.6885 3.82963 11.6885 5.08074C11.6885 5.26383 11.719 5.44692 11.7343 5.50795C11.8106 5.5232 11.9326 5.53846 12.0547 5.53846ZM8.2403 24C9.72028 24 10.3764 23.0083 12.2225 23.0083C14.0992 23.0083 14.5111 23.9695 16.1589 23.9695C17.7762 23.9695 18.8595 22.4743 19.8818 21.0095C21.0261 19.3312 21.499 17.6834 21.5296 17.6071C21.4228 17.5766 18.3255 16.3102 18.3255 12.7552C18.3255 9.67324 20.7667 8.28481 20.904 8.178C19.2867 5.85887 16.8303 5.79784 16.1589 5.79784C14.3433 5.79784 12.8633 6.89638 11.9326 6.89638C10.9256 6.89638 9.59822 5.85887 8.0267 5.85887C5.03624 5.85887 2 8.33058 2 12.9994C2 15.8983 3.12905 18.965 4.51748 20.9485C5.70756 22.6268 6.74507 24 8.2403 24Z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </span>
                      <a
                        className="text-body-small text-content-primary"
                        href="https://download.mql5.com/cdn/mobile/mt5/ios?server=FTMO-Demo,FTMO-Demo2,FTMO-Server,FTMO-Server2,FTMO-Server3,FTMO-Server4,FTMO-Server5"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Download for iOS
                      </a>
                    </div>
                  </div>
                </div>
                <div role="alert" className="_alertBox_1mkfq_44 _infoAlert_1mkfq_21 mt-4" data-sentry-component="Alert" data-sentry-source-file="Alert.tsx">
                  <div className="flex flex-col items-start gap-[8px] md:flex-row md:items-center md:justify-between md:gap-4">
                    <div className="flex items-start gap-[8px]">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-4 flex-shrink-0">
                        <g clip-path="url(#clip0_17_311)">
                          <path d="M12.6308 4.98669H10.2249V11.2508H12.6308V4.98669Z" fill="currentColor"></path>
                          <path
                            d="M10.5738 13.4862C10.3452 13.7073 10.2249 14.0266 10.2249 14.3582C10.2249 14.6776 10.3572 14.9969 10.5738 15.2303C10.8023 15.4637 11.103 15.5865 11.4278 15.5865C11.7406 15.5865 12.0534 15.4514 12.2819 15.2303C12.5105 14.9969 12.6308 14.6899 12.6308 14.3582C12.6308 14.0389 12.4984 13.7195 12.2819 13.4862C11.8368 13.0194 11.0309 13.0194 10.5738 13.4862Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M22.8556 3.68475C22.8556 1.65814 21.2317 0 19.2469 0H3.60879C1.62395 0 0 1.65814 0 3.68475V22.7717C0 23.2631 0.288703 23.7175 0.745816 23.9017C0.890167 23.9632 1.04655 24 1.20293 24C1.51569 24 1.81642 23.8772 2.04498 23.6438L5.49738 20.1556H19.3912C21.376 20.1556 23 18.4974 23 16.4585L22.8556 3.68475ZM19.3912 17.6991H5.00418C4.69142 17.6991 4.37866 17.8219 4.16213 18.0553L2.40586 19.8239V3.68475C2.40586 3.00921 2.94718 2.4565 3.60879 2.4565H19.2469C19.9085 2.4565 20.4498 3.00921 20.4498 3.69703L20.5941 16.4708C20.5941 17.1464 20.0528 17.6991 19.3912 17.6991Z"
                            fill="currentColor"
                          ></path>
                        </g>
                        <defs>
                          <clipPath id="clip0_17_311"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                        </defs>
                      </svg>
                      <span className="text-headings-headline">We recommend using the desktop platform as the webtrader does not store history.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {isShowModalPasswordChange && (
          <form
            id="radix-«rc»"
            aria-describedby="radix-«re»"
            aria-labelledby="radix-«rd»"
            data-state="open"
            className="flex cursor-default flex-col rounded-[4px] bg-background-secondary data-[state=open]:animate-contentShow center-x center-y fixed max-h-[85vh] w-[100vw] max-w-[352px] focus:outline-none sm:w-[90vw] sm:max-w-[768px] _content_aboc3_3"
            data-test-id="passwordChangeModal"
            style={{ pointerEvents: 'auto' }}
          >
            <div className="flex items-baseline justify-between px-4 pt-3">
              <h2 id="radix-«rd»" className="m-0 break-words text-headings-h5 text-content-primary">Master password change</h2>
              <div className="flex-grow"></div>
              <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-without-border_4x09j_75 text-content-tertiary">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.72477 1L1.05505 2.66972L10.3578 11.9725L1 21.3486L2.65138 23L12.0275 13.6422L21.3853 23L23.055 21.3303L13.6972 11.9725L23 2.66972L21.3303 1L12.0275 10.3028L2.72477 1Z" fill="currentColor"></path>
                  </svg>
                </button>
              </div>
            </div>
            <div className="h-px bg-separators-primary mt-3" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
            <div className="px-4 sm:px-[24px] md:px-[32px] lg:px-[40px] flex-basis-0 flex h-min min-h-0 flex-shrink flex-grow flex-col overflow-auto pb-4 pt-3">
              <span style={{
                position: 'absolute',
                border: 0,
                width: '1px',
                height: '1px',
                padding: 0,
                margin: '-1px',
                overflow: 'hidden',
                clip: 'rect(0px, 0px, 0px, 0px)',
                whiteSpace: 'nowrap',
                overflowWrap: 'normal'
              }}>
                <p id="radix-«re»">Default modal description placeholder for accessibility</p>
              </span>
              <div className="grid gap-2">
                <div className="flex flex-col gap-[8px]" data-sentry-component="FieldContainer" data-sentry-source-file="FieldContainer.tsx">
                  <div className="_sectionLabelContainer_8d9j0_14" data-sentry-component="SectionLabel" data-sentry-source-file="SectionLabel.tsx"><span className="_sectionLabel_8d9j0_7">Master password</span></div>
                  <div className="group transition-all duration-150 rounded focus-within:bg-transparent group relative flex w-full border border-solid border-border-secondary bg-background-tertiary focus-within:border-functional-active">
                    <input
                      type="password"
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="_small_fzuuo_13 max-h-[300px] w-full rounded border-none bg-transparent text-labels-medium text-content-primary caret-content-active placeholder:text-content-primary focus:text-content-secondary !overflow-x-hidden"
                      autoComplete="new-password"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-[8px]" data-sentry-component="FieldContainer" data-sentry-source-file="FieldContainer.tsx">
                  <div className="_sectionLabelContainer_8d9j0_14" data-sentry-component="SectionLabel" data-sentry-source-file="SectionLabel.tsx"><span className="_sectionLabel_8d9j0_7">Verify password</span></div>
                  <div className="group transition-all duration-150 rounded focus-within:bg-transparent group relative flex w-full border border-solid border-border-secondary bg-background-tertiary focus-within:border-functional-active">
                    <input
                      type="password"
                      name="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="_small_fzuuo_13 max-h-[300px] w-full rounded border-none bg-transparent text-labels-medium text-content-primary caret-content-active placeholder:text-content-primary focus:text-content-secondary !overflow-x-hidden"
                      autoComplete="new-password"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
            <div className="px-4 sm:px-[24px] md:px-[32px] lg:px-[40px] flex flex-col items-stretch justify-end gap-2 pb-4 pt-3 sm:flex-row">
              <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:justify-end">
                <button type="button" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-filled_rcmwj_31 w-full md:w-auto" onClick={() => handleShowModalCredentials()}>Back</button>
                <button type="submit" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-primary_rcmwj_31 _kind-filled_rcmwj_31 w-full md:w-auto" onClick={() => handleShowModalCredentials()}>Save</button>
              </div>
            </div>
          </form>
        )}

        {isShowModalReadOnlyPasswordChange && (
          <form
            id="radix-«rc»"
            aria-describedby="radix-«re»"
            aria-labelledby="radix-«rd»"
            data-state="open"
            className="flex cursor-default flex-col rounded-[4px] bg-background-secondary data-[state=open]:animate-contentShow center-x center-y fixed max-h-[85vh] w-[100vw] max-w-[352px] focus:outline-none sm:w-[90vw] sm:max-w-[768px] _content_aboc3_3"
            data-test-id="passwordChangeModal"
            style={{ pointerEvents: 'auto' }}
          >
            <div className="flex items-baseline justify-between px-4 pt-3">
              <h2 id="radix-«rd»" className="m-0 break-words text-headings-h5 text-content-primary">Read-only password change</h2>
              <div className="flex-grow"></div>
              <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                <button type="button" className="_button_4x09j_27 _size-large_4x09j_57 _kind-without-border_4x09j_75 text-content-tertiary">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.72477 1L1.05505 2.66972L10.3578 11.9725L1 21.3486L2.65138 23L12.0275 13.6422L21.3853 23L23.055 21.3303L13.6972 11.9725L23 2.66972L21.3303 1L12.0275 10.3028L2.72477 1Z" fill="currentColor"></path>
                  </svg>
                </button>
              </div>
            </div>
            <div className="h-px bg-separators-primary mt-3" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
            <div className="px-4 sm:px-[24px] md:px-[32px] lg:px-[40px] flex-basis-0 flex h-min min-h-0 flex-shrink flex-grow flex-col overflow-auto pb-4 pt-3">
              <span style={{
                position: 'absolute',
                border: 0,
                width: '1px',
                height: '1px',
                padding: 0,
                margin: '-1px',
                overflow: 'hidden',
                clip: 'rect(0px, 0px, 0px, 0px)',
                whiteSpace: 'nowrap',
                overflowWrap: 'normal'
              }}>
                <p id="radix-«re»">Default modal description placeholder for accessibility</p>
              </span>
              <div className="grid gap-2">
                <div className="flex flex-col gap-[8px]" data-sentry-component="FieldContainer" data-sentry-source-file="FieldContainer.tsx">
                  <div className="_sectionLabelContainer_8d9j0_14" data-sentry-component="SectionLabel" data-sentry-source-file="SectionLabel.tsx"><span className="_sectionLabel_8d9j0_7">Read-only password</span></div>
                  <div className="group transition-all duration-150 rounded focus-within:bg-transparent group relative flex w-full border border-solid border-border-secondary bg-background-tertiary focus-within:border-functional-active">
                    <input
                      type="password"
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="_small_fzuuo_13 max-h-[300px] w-full rounded border-none bg-transparent text-labels-medium text-content-primary caret-content-active placeholder:text-content-primary focus:text-content-secondary !overflow-x-hidden"
                      autoComplete="new-password"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-[8px]" data-sentry-component="FieldContainer" data-sentry-source-file="FieldContainer.tsx">
                  <div className="_sectionLabelContainer_8d9j0_14" data-sentry-component="SectionLabel" data-sentry-source-file="SectionLabel.tsx"><span className="_sectionLabel_8d9j0_7">Verify password</span></div>
                  <div className="group transition-all duration-150 rounded focus-within:bg-transparent group relative flex w-full border border-solid border-border-secondary bg-background-tertiary focus-within:border-functional-active">
                    <input
                      type="password"
                      name="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="_small_fzuuo_13 max-h-[300px] w-full rounded border-none bg-transparent text-labels-medium text-content-primary caret-content-active placeholder:text-content-primary focus:text-content-secondary !overflow-x-hidden"
                      autoComplete="new-password"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="h-px bg-separators-primary" data-sentry-component="Separator" data-sentry-source-file="Separator.tsx"></div>
            <div className="px-4 sm:px-[24px] md:px-[32px] lg:px-[40px] flex flex-col items-stretch justify-end gap-2 pb-4 pt-3 sm:flex-row">
              <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:justify-end">
                <button type="button" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-secondary_rcmwj_71 _kind-filled_rcmwj_31 w-full md:w-auto" onClick={() => handleShowModalCredentials()}>Back</button>
                <button type="submit" className="_button_rcmwj_3 _size-large_rcmwj_242 _type-primary_rcmwj_31 _kind-filled_rcmwj_31 w-full md:w-auto" onClick={() => handleShowModalCredentials()}>Save</button>
              </div>
            </div>
          </form>
        )}
      </div>
    </Layout>
  )
}
export default Dashboard