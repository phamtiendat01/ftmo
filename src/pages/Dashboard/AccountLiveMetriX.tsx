import React, { useState } from 'react'
import Layout from 'Layout'
import './AccountLiveMetriX.scss'
import ChartLine from './ChartLine'
import { Tooltip } from 'antd';

const AccountLiveMetriX: React.FC = () => {
  const [isShowSelectPnl, setShowSelectPnl] = useState(false);
  const [isShowSelectGDL, setShowSelectGDL] = useState(false);
  const [isShowLine, setShowLine] = useState(true);
  const [isShowTrade, setShowTrade] = useState(false);
  const [isShowTrade1, setShowTrade1] = useState(false);

  return (
    <Layout>
      <div className='_tw'>
        <div className="_breadcrumbContainer_x7nfb_3 mb-3 mr-0 sm:mx-0">
          <nav className="_breadcrumbWrapper_x7nfb_38">
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="_homeIcon_x7nfb_95">
                <g clipPath="url(#clip0_17_303)">
                  <path
                    d="M23.4923 8.29219L12.4816 2.12579C12.1856 1.95807 11.8206 1.95807 11.5147 2.12579L0.503991 8.29219C0.109342 8.50924 -0.0781117 8.96309 0.0304168 9.40707C0.138945 9.84118 0.53358 10.147 0.987427 10.147H2.20098V20.3191C2.20098 20.8618 2.64496 21.3057 3.18761 21.3057C3.73025 21.3057 4.17423 20.8618 4.17423 20.3191V9.16041C4.17423 8.95322 4.11502 8.76576 3.99663 8.59804L11.9981 4.11877L19.9996 8.59804C19.8911 8.7559 19.8221 8.95322 19.8221 9.16041V20.3191C19.8221 20.8618 20.266 21.3057 20.8087 21.3057C21.3513 21.3057 21.7953 20.8618 21.7953 20.3191V10.147H23.0089C23.4627 10.147 23.8475 9.84118 23.9659 9.40707C24.0843 8.97295 23.8869 8.50924 23.4923 8.29219Z"
                    fill="currentColor"
                  ></path>
                  <path
                    d="M11.9981 11.2126C10.2025 11.2126 8.74225 12.6728 8.74225 14.4684V20.3191C8.74225 20.7236 9.07771 21.0591 9.48222 21.0591H14.514C14.9185 21.0591 15.254 20.7236 15.254 20.3191V14.4684C15.254 12.6728 13.7938 11.2126 11.9981 11.2126ZM13.774 19.5791H10.2222V14.4684C10.2222 13.4917 11.0214 12.6925 11.9981 12.6925C12.9749 12.6925 13.774 13.4917 13.774 14.4684V19.5791Z"
                    fill="currentColor"
                  ></path>
                </g>
                <defs>
                  <clipPath id="clip0_17_303"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                </defs>
              </svg>
              <a href="/accounts-overview" className="text-labels-medium _link_x7nfb_12">Nhà giao dịch</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <svg width="7" height="17" viewBox="0 0 7 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="_divider_x7nfb_87"><path d="M6.348 0.783999L2.54 16.464H0.986L4.794 0.783999H6.348Z" fill="currentColor"></path></svg>
              <a href="/accounts-overview" className="text-labels-medium _link_x7nfb_12">Tổng quan về các tài khoản</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <svg width="7" height="17" viewBox="0 0 7 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="_divider_x7nfb_87"><path d="M6.348 0.783999L2.54 16.464H0.986L4.794 0.783999H6.348Z" fill="currentColor"></path></svg>
              <a href="/metrix/1510971109" className="text-labels-medium _link_x7nfb_12">Ứng dụng MetriX</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <svg width="7" height="17" viewBox="0 0 7 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="_divider_x7nfb_87"><path d="M6.348 0.783999L2.54 16.464H0.986L4.794 0.783999H6.348Z" fill="currentColor"></path></svg>
              <a className="text-labels-medium _link_x7nfb_12 _activeLink_x7nfb_79">Account Live MetriX 1510971109</a>
            </div>
          </nav>
        </div>

        <div className="mb-3">
          <div className="rounded-1 bg-background-secondary">
            <div className="_sectionHeaderItem_1aplf_3 _itemWithPadding_1aplf_8">
              <div className="_mainSectionContainer_1aplf_56">
                <div className="_itemTitleWrapper_1aplf_32">
                  <span className="_itemIcon_1aplf_24">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_6_2798)">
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
                  </span>
                  <h5 className="_itemTitle_1aplf_17 text-headings-h5">
                    <span>Account MetriX<span className="inline-block ms-1">1510971109</span></span>
                  </h5>
                </div>
                <div></div>
              </div>
            </div>
            <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
              <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
            </div>
          </div>
        </div>

        <div className="_liveMetrixGridWithNewComponent_1na7g_94">
          <div className="_liveMetrixActions_1na7g_66 mb-3">
            <div className="mr-2 flex items-center justify-between md:mr-0">
              <div className="_sectionHeaderItem_1aplf_3 _showActionScrollButton_1fok4_50 px-3 sm:px-0">
                <div className="_mainSectionContainer_1aplf_56">
                  <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6">Free Trial</h6></div>
                  <div></div>
                </div>
              </div>
              <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
                <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
              </div>
            </div>
            <div className="relative">
              <div className="_noScrollbar_1hzrj_37 flex w-full snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth">
                <div className="ml-3 mr-3 flex gap-3 sm:ml-0 sm:mr-0">
                  <div className="mb-4 lg:mb-0">
                    <button
                      type="button"
                      className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 flex items-center whitespace-nowrap"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
                        <g clipPath="url(#clip0_17_334)">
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
                      Thông tin đăng nhập
                    </button>
                  </div>
                  <div>
                    <button type="button" className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 flex items-center whitespace-nowrap">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="_contactUsIcon_qo7w6_29">
                        <path
                          d="M14.3673 20.0368H10.5759C10.0729 20.0368 9.65567 19.6196 9.65567 19.1166C9.65567 18.6135 10.0729 18.1963 10.5759 18.1963H14.3673C14.8704 18.1963 15.2876 18.6135 15.2876 19.1166C15.2876 19.6196 14.8704 20.0368 14.3673 20.0368Z"
                          fill="currentColor"
                        ></path>
                        <path
                          d="M17.1166 24H7.82822C5.71779 24 4 22.2945 4 20.1841V3.82822C4 1.71779 5.71779 0 7.82822 0H17.1166C19.227 0 20.9448 1.71779 20.9448 3.82822V20.1718C20.9448 22.2945 19.227 24 17.1166 24ZM7.82822 2.45399C7.06748 2.45399 6.45399 3.06748 6.45399 3.82822V20.1718C6.45399 20.9325 7.06748 21.546 7.82822 21.546H17.1166C17.8773 21.546 18.4908 20.9325 18.4908 20.1718V3.82822C18.4908 3.06748 17.865 2.45399 17.1166 2.45399H7.82822Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      Liên hệ chúng tôi
                    </button>
                  </div>
                  <div>
                    <button type="button" className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 flex items-center whitespace-nowrap">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_22_216)">
                          <path
                            d="M20.5763 3.51314C16.0094 -1.17104 8.59438 -1.17104 4.02743 3.51314L2.50931 5.07024V0.115819H0V9.45844H9.10881V6.88472H4.27838L5.7965 5.32762C9.38482 1.64719 15.219 1.64719 18.7948 5.32762C22.3705 9.00804 22.3831 14.992 18.7948 18.6595C18.4435 19.0198 18.0671 19.3544 17.6656 19.6375L19.1335 21.7222C19.6354 21.3491 20.1121 20.9244 20.5638 20.474C25.1433 15.8155 25.1433 8.19732 20.5763 3.51314Z"
                            fill="currentColor"
                          ></path>
                          <path d="M3.11258 12.341L0.603264 12.4311C0.665997 14.3614 1.19293 16.2531 2.10883 17.926L4.29195 16.652C3.5768 15.3394 3.16276 13.8466 3.11258 12.341Z" fill="currentColor"></path>
                          <path d="M5.60904 18.4665L3.77726 20.2295L4.02816 20.4869C5.29537 21.7866 6.77586 22.7389 8.4571 23.3308L9.28517 20.8986C7.96779 20.4354 6.80097 19.6761 5.80979 18.6595L5.60904 18.4665Z" fill="currentColor"></path>
                          <path d="M11.4308 21.3877L11.1924 23.9485C11.5562 23.9871 11.9326 24 12.309 24C13.8271 24 15.3076 23.704 16.7003 23.1249L15.7593 20.7442C14.3917 21.3105 12.9113 21.5421 11.4308 21.3877Z" fill="currentColor"></path>
                        </g>
                        <defs>
                          <clipPath id="clip0_22_216"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                        </defs>
                      </svg>
                      Cập nhật
                    </button>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 flex items-center whitespace-nowrap"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-[16px] w-[16px]">
                        <g clipPath="url(#clip0_22_221)">
                          <path
                            d="M16.5691 20.6531H2.27598V9.0797H7.18072V6.80372H1.13799C0.512096 6.80372 0 7.31581 0 7.94171V21.791C0 22.4169 0.512096 22.929 1.13799 22.929H17.7071C18.333 22.929 18.8451 22.4169 18.8451 21.791V15.0883H16.5691V20.6531Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M17.7297 7.93036H19.6416L16.6031 10.9688L18.2077 12.5734L24.0001 6.78099L18.2077 1L16.6031 2.60457L19.6416 5.643H17.7297C12.5291 5.643 8.29579 9.87632 8.29579 15.0769H10.5718C10.5604 11.1395 13.7809 7.93036 17.7297 7.93036Z"
                            fill="currentColor"
                          ></path>
                        </g>
                        <defs>
                          <clipPath id="clip0_22_221"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                        </defs>
                      </svg>
                      Chia sẻ
                    </button>
                  </div>
                  <div>
                    <button type="button" className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 flex items-center whitespace-nowrap">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_6_2813)">
                          <path
                            d="M16.5823 9.14314L14.8471 7.4079L11.9926 10.2624L9.13814 7.40791L7.40291 9.14314L10.2574 11.9976L7.39423 14.8607L9.12946 16.596L11.9926 13.7328L14.8557 16.596L16.591 14.8607L13.7278 11.9976L16.5823 9.14314Z"
                            fill="currentColor"
                          ></path>
                          <path d="M2.45399 2.45399H8.04908V0H0V8.04908H2.45399V2.45399Z" fill="currentColor"></path>
                          <path d="M21.546 21.546H15.9509V24H24V15.9509H21.546V21.546Z" fill="currentColor"></path>
                          <path d="M2.45399 15.9509H0V24H8.04908V21.546H2.45399V15.9509Z" fill="currentColor"></path>
                          <path d="M15.9509 0V2.45399H21.546V8.04908H24V0H15.9509Z" fill="currentColor"></path>
                        </g>
                        <defs>
                          <clipPath id="clip0_6_2813"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                        </defs>
                      </svg>
                      Hủy bỏ tài khoản
                    </button>
                  </div>

                </div>
                <div className="_shadowRight_1hzrj_59 top-[-8px] bottom-[8px] xl:bottom-[-8px] bg-gradient-to-r from-transparent via-[rgba(244,244,244,0.8)_60%] to-[rgba(244,244,244,0.95)_85%]"></div>
              </div>
            </div>
          </div>
          <div className="_metaTraderBanner_1na7g_14"></div>
          <div className="_generalInfo_1na7g_22" data-testid="general-info-container">
            <div className="_sectionHeaderItem_1aplf_3 _showActionScrollTitle_1fok4_41 px-3 md:px-0">
              <div className="_mainSectionContainer_1aplf_56">
                <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6">Free Trial</h6></div>
                <div></div>
              </div>
            </div>
            <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
              <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
            </div>
            <div className="relative rounded-[4px] bg-background-secondary p-[12px] lg:p-[0px]">
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[4px]">
                <div className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-success absolute right-[-50px] top-[-100px]"></div>
              </div>
              <div className="grid grid-cols-1 gap-[8px] rounded-[4px] lg:block">
                <div className="_infoItem_1fok4_3">
                  <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Trạng thái:</div>
                  <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">Đang hoạt động</div>
                </div>
                <div className="h-px bg-separators-primary"></div>
                <div className="_infoItem_1fok4_3">
                  <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Free Trial:</div>
                  <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">1510971109</div>
                </div>
                <div className="h-px bg-separators-primary"></div>
                <div className="_infoItem_1fok4_3">
                  <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Bắt đầu:</div>
                  <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">
                    20 thg 6 2025
                    <span className="relative bottom-[2px] ml-1 text-content-tertiary">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_17_307)">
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
                  </div>
                </div>
                <div className="h-px bg-separators-primary"></div>
                <div className="_infoItem_1fok4_3">
                  <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Kết thúc:</div>
                  <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">
                    03 thg 7 2025
                    <span className="relative bottom-[2px] ml-1 text-content-tertiary" data-state="closed">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_17_307)">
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
                  </div>
                </div>
                <div className="h-px bg-separators-primary"></div>
                <div className="_infoItem_1fok4_3">
                  <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Số vốn ban đầu:</div>
                  <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium"><span>$10,000.00</span></div>
                </div>
                <div className="h-px bg-separators-primary"></div>
                <div className="_infoItem_1fok4_3">
                  <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Loại tài khoản:</div>
                  <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">FTMO</div>
                </div>
                <div className="h-px bg-separators-primary"></div>
                <div className="_infoItem_1fok4_3">
                  <div className="_infoValue_1fok4_18 mb-1 text-labels-small text-content-tertiary lg:mb-0 lg:text-left lg:text-body-medium">Nền tảng (MT5):</div>
                  <div className="_infoValue_1fok4_18 flex justify-center text-buttons-large text-content-primary lg:justify-end lg:text-body-medium">
                    <button type="button" className="_infoValue_1fok4_18 appearance-none border-none bg-transparent p-0 text-buttons-large text-content-primary hover:cursor-pointer xl:text-body-medium">Tải xuống</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="_currentResults_1na7g_18 lg:mr-3 xl:mr-4 xl:flex xl:flex-col">
            <div className="_sectionHeaderItem_1aplf_3 px-3 sm:px-0">
              <div className="_mainSectionContainer_1aplf_56">
                <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6">Kết quả hiện tại</h6></div>
                <div></div>
              </div>
            </div>
            <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
              <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
            </div>
            <div className="_chartContainer_1fqjh_3 bg-background-secondary xl:flex-grow" data-testid="final-lightweight-chart" data-sentry-component="CurrentResultsChartViewBase" data-sentry-source-file="CurrentResultsChartViewBase.tsx">
              <div className="grid grid-cols-2 gap-2 md:grid-cols-3" data-testid="current-results-cards">
                <div data-testid="balance-card" className="flex-grow">
                  <div className="align-center mb-2 flex items-baseline gap-2" data-testid="label">
                    <span className="truncate text-labels-medium text-content-secondary">Số dư tài khoản</span>
                    <Tooltip className="text-content-secondary" title="Số dư tài khoản là số tiền bạn gửi ban đầu và mọi khoản lãi hoặc lỗ từ các giao dich đã đóng.">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_17_307)">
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
                    </Tooltip>
                  </div>
                  <div className="rounded-[4px] bg-background-tertiary p-2 text-center" data-sentry-component="GreyBox" data-sentry-source-file="StatisticCard.tsx">
                    <span className="text-buttons-large text-content-primary"><span>$9,995.00</span></span>
                  </div>
                </div>
                <div data-testid="equity-card" className="flex-grow">
                  <div className="align-center mb-2 flex items-baseline gap-2" data-testid="label">
                    <span className="truncate text-labels-medium text-content-secondary">Vốn chủ sở hữu</span>
                    <Tooltip className="text-content-secondary" title="Vốn chủ sở hữu là giá trị tính theo thời gian thực của chủ sở hữu">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_17_307)">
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
                    </Tooltip>
                  </div>
                  <div className="rounded-[4px] bg-background-tertiary p-2 text-center" data-sentry-component="GreyBox" data-sentry-source-file="StatisticCard.tsx">
                    <span className="text-buttons-large text-functional-success"><span>$9,995.67</span></span>
                  </div>
                </div>
                <div data-testid="todays-profit-card" className="flex-grow">
                  <div className="align-center mb-2 flex items-baseline gap-2" data-testid="label">
                    <span className="truncate text-labels-medium text-content-secondary">Lãi/lỗ chưa thực hiện</span>
                    <Tooltip className="text-content-secondary" title="Giá trị thực cho biết lãi hoặc lỗ">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_17_307)">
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
                    </Tooltip>
                  </div>
                  <div className="rounded-[4px] bg-background-tertiary p-2 text-center" data-sentry-component="GreyBox" data-sentry-source-file="StatisticCard.tsx">
                    <span className="text-buttons-large text-functional-success"><span>$0.67</span></span>
                  </div>
                </div>
              </div>
              <div className="mb-6 mt-3 grid grid-cols-[1fr_1fr] items-end gap-2 md:grid-cols-[2fr_1fr_1fr]">
                <div>
                  <div className="mb-2 truncate text-labels-medium text-content-secondary">Các đường mục tiêu giao dịch</div>
                  <div className="_switchContainer_1fqjh_76 h-[40px] rounded-[4px] bg-background-tertiary p-1" data-testid="switchContainer">
                    <div className={`_chip_1fqjh_85 ${!isShowLine ? '_moveRight_1fqjh_93' : ''}`}></div>
                    <div className={`z-1 inline w-[50%] select-none truncate text-center text-labels-medium ${isShowLine ? 'text-content-white' : 'text-content-tertiary'}`} onClick={() => setShowLine(true)}>Bật</div>
                    <div className={`z-1 inline w-[50%] select-none truncate text-center text-labels-medium ${!isShowLine ? 'text-content-white' : 'text-content-tertiary'}`} onClick={() => setShowLine(false)}>Tắt</div>
                  </div>
                </div>
                <div id="chart-toggle" data-sentry-component="PNLSelectComponent" data-sentry-source-file="PNLSelect.tsx">
                  <div className="mb-2 truncate text-labels-medium text-content-secondary">Các giá trị PnL</div>
                  <div className="css-oe4zih-container">
                    <div className="css-1evir0q-control" onClick={() => setShowSelectPnl(!isShowSelectPnl)}>
                      <div className="css-138nhis">
                        <div className="css-nfimb8-singleValue">Tuyệt đối</div>
                        <div className="css-1b33x7g" data-value="">
                          <input
                            autoCapitalize="none"
                            autoComplete="off"
                            autoCorrect="off"
                            id="react-select-20-input"
                            spellCheck={false}
                            tabIndex={0}
                            aria-autocomplete="list"
                            aria-expanded="false"
                            aria-haspopup="true"
                            role="combobox"
                            aria-activedescendant=""
                            type="text"
                            value=""
                            style={{
                              color: 'inherit',
                              background: '0px center',
                              opacity: 1,
                              width: '100%',
                              gridArea: '1 / 2',
                              font: 'inherit',
                              minWidth: '2px',
                              border: 0,
                              margin: 0,
                              outline: 0,
                              padding: 0,
                            }}
                          />
                        </div>
                      </div>
                      <div className="css-1c0nlh9">
                        <span className="css-1uei4ir-indicatorSeparator"></span>
                        <div className="css-q44c6n-indicatorContainer" aria-hidden="true">
                          <svg height="20" width="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="css-8mmkcg">
                            <path
                              d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0 0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className={`list-options-pnl ${isShowSelectPnl ? 'active' : ''}`}>
                      <div className="one-option" onClick={() => setShowSelectPnl(!isShowSelectPnl)}>Tuyệt đối</div>
                      <div className="one-option" onClick={() => setShowSelectPnl(!isShowSelectPnl)}>Tỉ lệ phần trăm</div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-outlined_rcmwj_62 col-span-2 inline truncate md:col-span-1 _fullWidth_rcmwj_278"
                >
                  Thu nhỏ
                </button>
              </div>
              <div className="h-px bg-separators-primary mb-6"></div>
              <div className="relative h-[300px] xl:min-h-[300px] xl:flex-grow">
                <div data-testid="lightweight-chart" className="absolute inset-0">
                  <div
                    className="tv-lightweight-charts"
                    style={{
                      overflow: 'hidden',
                      direction: 'ltr',
                      width: '100%',
                      height: '300px',
                      userSelect: 'none',
                      WebkitTapHighlightColor: 'transparent',
                    }}
                  >
                    <ChartLine />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="_openTrades_1na7g_26">
          <div>
            <div className="_sectionHeaderItem_1aplf_3 px-3 sm:px-0">
              <div className="_mainSectionContainer_1aplf_56">
                <div className="_itemTitleWrapper_1aplf_32">
                  <div className="relative flex size-4 items-center justify-center -mr-2">
                    <div className="_animation_unxb2_3 bg-symbol-badge-success-opacity absolute inset-0 rounded-full"></div>
                    <div className="bg-symbol-badge-success-full size-[4px] flex-shrink-0 rounded-full"></div>
                  </div>
                  <h6 className="_itemTitle_1aplf_17 text-headings-h6">Các giao dịch mở</h6>
                </div>
                <div></div>
              </div>
            </div>
            <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
              <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
            </div>
            <div>
              <div className="rounded-b-none">
                <table className="_table_11ccc_13 dn-1400">
                  <thead>
                    <tr>
                      <th colSpan={1} style={{ width: '100px', minWidth: '100px', maxWidth: '104px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary">Lệnh</div>
                      </th>
                      <th colSpan={1} style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary">Mở</div>
                      </th>
                      <th colSpan={1} style={{ width: '80px', minWidth: '80px', maxWidth: '80px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary">Khối lượng</div>
                      </th>
                      <th colSpan={1} style={{ width: '120px', minWidth: '110px', maxWidth: '120px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary">Mã</div>
                      </th>
                      <th colSpan={1} style={{ width: '216px', minWidth: '200px', maxWidth: '216px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary">PnL</div>
                      </th>
                      <th colSpan={1} style={{ width: '100px', minWidth: '100px', maxWidth: '100px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary">Số píp</div>
                      </th>
                      <th colSpan={1} style={{ width: '132px', minWidth: '132px', maxWidth: '132px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary">Thời lượng</div>
                      </th>
                      <th colSpan={1} style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary"></div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={`${isShowTrade ? 'border-none' : ''}`} data-testid="trades-row-260230978">
                      <td style={{ width: '100px', minWidth: '100px', maxWidth: '104px' }}>
                        <div>
                          <div className="flex"><button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-labels-medium text-content-primary">260230978</button></div>
                          <div className="flex items-center capitalize _buyIcon_1le52_53">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon">
                              <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
                            </svg>
                            <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium">buy</span>
                          </div>
                        </div>
                      </td>
                      <td style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                        <div className="text-labels-medium text-content-primary"><span>24 thg 6 2025 06:58:46</span></div>
                      </td>
                      <td style={{ width: '80px', minWidth: '80px', maxWidth: '80px' }}><div className="text-labels-medium text-content-primary">0.01</div></td>
                      <td style={{ width: '120px', minWidth: '110px', maxWidth: '120px' }}><div className="text-labels-medium text-content-primary">AUDNZD</div></td>
                      <td style={{ width: 216, minWidth: 200, maxWidth: 216 }}>
                        <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium">
                          <span className="text-functional-danger">
                            <span>-$0.12</span>
                          </span>
                        </div>
                      </td>
                      <td style={{ width: '100px', minWidth: '100px', maxWidth: '100px' }}>
                        <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium">
                          <span className="text-functional-danger">-2.0</span>
                        </div>
                      </td>
                      <td style={{ width: '132px', minWidth: '132px', maxWidth: '132px' }}>
                        <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium">
                          <span><span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">00:15:34</span></span>
                        </div>
                      </td>
                      <td style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                        <div className="flex w-full items-center justify-end gap-[10px] xl:grid 2xl:flex">
                          <button type="button" className={`_iconButton_1ljpm_11 _buttonSizeLarge_1ljpm_43 text-content-primary ${isShowTrade ? '_isActive_1ljpm_39' : ''}`} onClick={() => setShowTrade(!isShowTrade)}>
                            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={`_transition_1ljpm_7 ${isShowTrade ? '_rotatedIcon_1ljpm_3' : ''}`}>
                              <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>

                    {isShowTrade && (
                      <tr>
                        <td colSpan={8} className="_detailTableItem_11ccc_3">
                          <div className="mb-3 rounded-[4px] bg-background-primary px-4 py-3 xl:py-6">
                            <div className="_tradeSections_1jkqp_16">
                              <div>
                                <div className="flex items-center gap-1 pb-[10px]">
                                  <span className="text-content-primary">
                                    <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                      <path
                                        d="M10.2991 7.9704H8.0574V4.89698H12.9426V2.84804H8.0574V0H5.9426V2.85828H3.70091C1.66012 2.85828 0 4.4667 0 6.44394C0 8.42117 1.66012 10.0296 3.70091 10.0296H5.9426V13.103H1.0574V15.152H5.9426V18H8.0574V15.152H10.2991C12.3399 15.152 14 13.5435 14 11.5663C14 9.58907 12.3399 7.9704 10.2991 7.9704ZM3.70091 7.9704C2.82326 7.9704 2.1148 7.28401 2.1148 6.43369C2.1148 5.58338 2.82326 4.89698 3.70091 4.89698H5.9426V7.9704H3.70091ZM10.2991 13.0928H8.0574V10.0194H10.2991C11.1767 10.0194 11.8852 10.7057 11.8852 11.5561C11.8852 12.4064 11.1767 13.0928 10.2991 13.0928Z"
                                        fill="currentColor"
                                      ></path>
                                    </svg>
                                  </span>
                                  <span className="text-headings-headline text-content-primary">Giá đóng lệnh</span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Lệnh</span><span className="flex-1 text-labels-small text-content-primary"><span className="text-content-primary">BUY</span></span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08045</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Đóng</span><span className="flex-1 text-labels-small text-content-primary"><span>-</span></span>
                                </div>
                                <div className="_currentSubSection_1jkqp_42">
                                  <div className="mb-2"><span>Hiện tại</span></div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">Bid</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08006</span>
                                      </span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">Ask</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08019</span>
                                      </span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">Spread</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">0,00013</span>
                                      </span>
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                <div className="flex items-center gap-1 pb-[10px]">
                                  <span className="text-content-primary">
                                    <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                      <path
                                        d="M13.157 0H2.84297C1.27509 0 0 1.24233 0 2.76994V13.3067C0 13.6472 0.188902 13.9509 0.491146 14.1166L7.54663 17.8896C7.68831 17.9632 7.84888 18 8 18C8.16056 18 8.31169 17.9632 8.45336 17.8896L15.5089 14.1166C15.8111 13.9509 16 13.6472 16 13.3067V2.76994C16 1.24233 14.7249 0 13.157 0ZM14.111 12.773L8 16.0399L1.88902 12.773V2.76994C1.88902 2.2546 2.31405 1.84049 2.84297 1.84049H13.157C13.686 1.84049 14.111 2.2546 14.111 2.76994V12.773Z"
                                        fill="currentColor"
                                      ></path>
                                    </svg>
                                  </span>
                                  <span className="text-headings-headline text-content-primary">Quản lý giao dịch</span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Cắt Lỗ</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07575</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">SL Pips</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-47.0</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Chốt Lời</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08289</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">TP Pips</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">24.4</span></span>
                                  </span>
                                </div>
                              </div>
                              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                <div className="flex items-center gap-1 pb-[10px]">
                                  <span className="text-content-primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-check-circle" viewBox="0 0 16 16">
                                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"></path>
                                      <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"></path>
                                    </svg>
                                  </span>
                                  <span className="text-headings-headline text-content-primary">Kết quả</span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận gộp</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-$0.24</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Phí qua đêm</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Phí hoa hồng</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận ròng</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-$0.24</span></span>
                                  </span>
                                </div>
                              </div>
                              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                <div className="flex items-center gap-1 pb-[10px]">
                                  <span className="text-content-primary">
                                    <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                      <path
                                        d="M13.2839 4.96012L14.074 3.95706L12.4839 2.86196L11.6444 3.92025C10.8345 3.53374 9.93576 3.26687 8.98762 3.15644V1.84049H11.4567V0H4.54319V1.84049H7.01232V3.15644C3.06172 3.61656 0 6.7454 0 10.546C0 14.6595 3.58517 18 7.99997 18C12.4148 18 15.9999 14.6595 15.9999 10.546C16.0098 8.31902 14.953 6.32209 13.2839 4.96012ZM8.00984 16.1595C4.69134 16.1595 1.98518 13.638 1.98518 10.546C1.98518 7.45399 4.69134 4.93252 8.00984 4.93252C11.3283 4.93252 14.0345 7.45399 14.0345 10.546C14.0345 13.6472 11.3283 16.1595 8.00984 16.1595Z"
                                        fill="currentColor"
                                      ></path>
                                      <path d="M8.75003 9.85586V6.30371H7.26855V10.5552C7.26855 10.9325 7.60436 11.2454 8.00929 11.2454H12.5722V9.86506H8.75003V9.85586Z" fill="currentColor"></path>
                                    </svg>
                                  </span>
                                  <span className="text-headings-headline text-content-primary">Thời gian</span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span>
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 06:43:48</span></span>
                                    </span>
                                  </span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Đã đóng</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span><span>-</span></span>
                                  </span>
                                </div>
                              </div>
                              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                <div className="flex items-center gap-1 pb-[10px]">
                                  <span className="text-content-primary">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <g clipPath="url(#clip0_6_2798)">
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
                                  </span>
                                  <span className="text-headings-headline text-content-primary">Thống kê giao dịch</span>
                                </div>
                                <div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">MAE pip</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-18.0</span></span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">MAE</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07865</span>
                                      </span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MAE</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span>
                                        <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">12:50:01</span></span>
                                      </span>
                                    </span>
                                  </div>
                                </div>
                                <div className="pt-[10px]">
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">MFE pip</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">4.0</span></span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">MFE</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08085</span>
                                      </span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MFE</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span>
                                        <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">07:26:33</span></span>
                                      </span>
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}

                    <tr className={`${isShowTrade1 ? 'border-none' : ''}`} data-testid="trades-row-260230978">
                      <td style={{ width: '100px', minWidth: '100px', maxWidth: '104px' }}>
                        <div>
                          <div className="flex"><button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-labels-medium text-content-primary">260230978</button></div>
                          <div className="flex items-center capitalize _buyIcon_1le52_53" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon">
                              <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
                            </svg>
                            <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium">buy</span>
                          </div>
                        </div>
                      </td>
                      <td style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                        <div className="text-labels-medium text-content-primary"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 06:58:46</span></div>
                      </td>
                      <td style={{ width: '80px', minWidth: '80px', maxWidth: '80px' }}><div className="text-labels-medium text-content-primary">0.01</div></td>
                      <td style={{ width: '120px', minWidth: '110px', maxWidth: '120px' }}><div className="text-labels-medium text-content-primary">AUDNZD</div></td>
                      <td style={{ width: 216, minWidth: 200, maxWidth: 216 }}>
                        <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                          <span className="text-functional-danger">
                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-$0.12</span></span>
                          </span>
                        </div>
                      </td>
                      <td style={{ width: '100px', minWidth: '100px', maxWidth: '100px' }}>
                        <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                          <span className="text-functional-danger">-2.0</span>
                        </div>
                      </td>
                      <td style={{ width: '132px', minWidth: '132px', maxWidth: '132px' }}>
                        <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                          <span><span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">00:15:34</span></span>
                        </div>
                      </td>
                      <td style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                        <div className="flex w-full items-center justify-end gap-[10px] xl:grid 2xl:flex" data-sentry-component="ActionCell" data-sentry-source-file="ActionCell.tsx">
                          <button type="button" className={`_iconButton_1ljpm_11 _buttonSizeLarge_1ljpm_43 text-content-primary ${isShowTrade1 ? '_isActive_1ljpm_39' : ''}`} onClick={() => setShowTrade1(!isShowTrade1)}>
                            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={`_transition_1ljpm_7 ${isShowTrade1 ? '_rotatedIcon_1ljpm_3' : ''}`} data-sentry-element="ChevronDownIcon" data-sentry-source-file="Expander.tsx">
                              <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>

                    {isShowTrade1 && (
                      <tr>
                        <td colSpan={8} className="_detailTableItem_11ccc_3">
                          <div className="mb-3 rounded-[4px] bg-background-primary px-4 py-3 xl:py-6">
                            <div className="_tradeSections_1jkqp_16">
                              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                <div className="flex items-center gap-1 pb-[10px]">
                                  <span className="text-content-primary">
                                    <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                      <path
                                        d="M10.2991 7.9704H8.0574V4.89698H12.9426V2.84804H8.0574V0H5.9426V2.85828H3.70091C1.66012 2.85828 0 4.4667 0 6.44394C0 8.42117 1.66012 10.0296 3.70091 10.0296H5.9426V13.103H1.0574V15.152H5.9426V18H8.0574V15.152H10.2991C12.3399 15.152 14 13.5435 14 11.5663C14 9.58907 12.3399 7.9704 10.2991 7.9704ZM3.70091 7.9704C2.82326 7.9704 2.1148 7.28401 2.1148 6.43369C2.1148 5.58338 2.82326 4.89698 3.70091 4.89698H5.9426V7.9704H3.70091ZM10.2991 13.0928H8.0574V10.0194H10.2991C11.1767 10.0194 11.8852 10.7057 11.8852 11.5561C11.8852 12.4064 11.1767 13.0928 10.2991 13.0928Z"
                                        fill="currentColor"
                                      ></path>
                                    </svg>
                                  </span>
                                  <span className="text-headings-headline text-content-primary">Giá đóng lệnh</span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Lệnh</span><span className="flex-1 text-labels-small text-content-primary"><span className="text-content-primary">BUY</span></span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08045</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Đóng</span><span className="flex-1 text-labels-small text-content-primary"><span>-</span></span>
                                </div>
                                <div className="_currentSubSection_1jkqp_42">
                                  <div className="mb-2"><span>Hiện tại</span></div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">Bid</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08006</span>
                                      </span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">Ask</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08019</span>
                                      </span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">Spread</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">0,00013</span>
                                      </span>
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                <div className="flex items-center gap-1 pb-[10px]">
                                  <span className="text-content-primary">
                                    <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                      <path
                                        d="M13.157 0H2.84297C1.27509 0 0 1.24233 0 2.76994V13.3067C0 13.6472 0.188902 13.9509 0.491146 14.1166L7.54663 17.8896C7.68831 17.9632 7.84888 18 8 18C8.16056 18 8.31169 17.9632 8.45336 17.8896L15.5089 14.1166C15.8111 13.9509 16 13.6472 16 13.3067V2.76994C16 1.24233 14.7249 0 13.157 0ZM14.111 12.773L8 16.0399L1.88902 12.773V2.76994C1.88902 2.2546 2.31405 1.84049 2.84297 1.84049H13.157C13.686 1.84049 14.111 2.2546 14.111 2.76994V12.773Z"
                                        fill="currentColor"
                                      ></path>
                                    </svg>
                                  </span>
                                  <span className="text-headings-headline text-content-primary">Quản lý giao dịch</span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Cắt Lỗ</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07575</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">SL Pips</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-47.0</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Chốt Lời</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08289</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2">
                                  <span className="flex-1 text-labels-small text-content-tertiary">TP Pips</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">24.4</span></span>
                                  </span>
                                </div>
                              </div>
                              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                <div className="flex items-center gap-1 pb-[10px]">
                                  <span className="text-content-primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-check-circle" viewBox="0 0 16 16">
                                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"></path>
                                      <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"></path>
                                    </svg>
                                  </span>
                                  <span className="text-headings-headline text-content-primary">Kết quả</span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận gộp</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-$0.24</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Phí qua đêm</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Phí hoa hồng</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                  </span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận ròng</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-$0.24</span></span>
                                  </span>
                                </div>
                              </div>
                              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                <div className="flex items-center gap-1 pb-[10px]">
                                  <span className="text-content-primary">
                                    <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                      <path
                                        d="M13.2839 4.96012L14.074 3.95706L12.4839 2.86196L11.6444 3.92025C10.8345 3.53374 9.93576 3.26687 8.98762 3.15644V1.84049H11.4567V0H4.54319V1.84049H7.01232V3.15644C3.06172 3.61656 0 6.7454 0 10.546C0 14.6595 3.58517 18 7.99997 18C12.4148 18 15.9999 14.6595 15.9999 10.546C16.0098 8.31902 14.953 6.32209 13.2839 4.96012ZM8.00984 16.1595C4.69134 16.1595 1.98518 13.638 1.98518 10.546C1.98518 7.45399 4.69134 4.93252 8.00984 4.93252C11.3283 4.93252 14.0345 7.45399 14.0345 10.546C14.0345 13.6472 11.3283 16.1595 8.00984 16.1595Z"
                                        fill="currentColor"
                                      ></path>
                                      <path d="M8.75003 9.85586V6.30371H7.26855V10.5552C7.26855 10.9325 7.60436 11.2454 8.00929 11.2454H12.5722V9.86506H8.75003V9.85586Z" fill="currentColor"></path>
                                    </svg>
                                  </span>
                                  <span className="text-headings-headline text-content-primary">Thời gian</span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span>
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 06:43:48</span></span>
                                    </span>
                                  </span>
                                </div>
                                <div className="flex pb-2 mb-1 flex-col">
                                  <span className="flex-1 text-labels-small text-content-tertiary">Đã đóng</span>
                                  <span className="flex-1 text-labels-small text-content-primary">
                                    <span><span>-</span></span>
                                  </span>
                                </div>
                              </div>
                              <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                <div className="flex items-center gap-1 pb-[10px]">
                                  <span className="text-content-primary">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <g clipPath="url(#clip0_6_2798)">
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
                                  </span>
                                  <span className="text-headings-headline text-content-primary">Thống kê giao dịch</span>
                                </div>
                                <div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">MAE pip</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-18.0</span></span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">MAE</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07865</span>
                                      </span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MAE</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span>
                                        <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">12:50:01</span></span>
                                      </span>
                                    </span>
                                  </div>
                                </div>
                                <div className="pt-[10px]">
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">MFE pip</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">4.0</span></span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">MFE</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">
                                        <span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08085</span>
                                      </span>
                                    </span>
                                  </div>
                                  <div className="flex pb-2">
                                    <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MFE</span>
                                    <span className="flex-1 text-labels-small text-content-primary">
                                      <span>
                                        <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">07:26:33</span></span>
                                      </span>
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                <div className="_mobileContainer_nes5f_3" data-sentry-component="MobileList" data-sentry-source-file="MobileList.tsx">
                  <div>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <div className="w-full">
                        <div className="item">
                          <div className="_card_1w24f_3" data-testid="open-trade-260227789" data-sentry-component="MobileCard" data-sentry-source-file="MobileCard.tsx">
                            <div className="_titleRow_1w24f_13">
                              <div className="w-full text-headings-headline text-content-primary">
                                <div className="flex w-full items-center justify-between">
                                  <div>Mã số giao dịch <button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-content-primary text-headings-headline">260227789</button></div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                <div className="_mobileLabelValueWrapper_16bu2_16">
                                  <span className="text-labels-tiny text-content-tertiary">Lệnh:</span>
                                  <span className="text-labels-tiny" data-testid="open-trade-type">
                                    <div className="flex items-center capitalize _buyIcon_1le52_53" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon">
                                        <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
                                      </svg>
                                      <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium">buy</span>
                                    </div>
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div></div>
                            <div>
                              <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Khối lượng:</span><span className="text-labels-tiny" data-testid="open-trade-volume">0.01</span></div>
                              </div>
                            </div>
                            <div>
                              <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Mã:</span><span className="text-labels-tiny" data-testid="open-trade-symbol">AUDNZD</span></div>
                              </div>
                            </div>
                            <div>
                              <div className="grip gap-1 border-0 border-b-[1px] border-solid border-separators-primary p-3">
                                <span className="text-labels-medium text-content-secondary">PnL</span>
                                <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                  <span className="text-functional-success">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.07</span></span>
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div className="flex gap-2 p-3">
                                <div className="w-full">
                                  <span className="text-labels-medium text-content-secondary">Số píp</span>
                                  <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                    <span className="text-functional-success">1.1</span>
                                  </div>
                                </div>
                                <div className="w-full">
                                  <span className="text-labels-medium text-content-secondary">Thời lượng</span>
                                  <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                    <span><span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">13:43:06</span></span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {isShowTrade && (
                              <div className="m-3 mt-0">
                                <div className="mb-3 rounded-[4px] bg-background-primary px-4 py-3 xl:py-6">
                                  <div className="_tradeSections_1jkqp_16">
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                      <div className="flex items-center gap-1 pb-[10px]">
                                        <span className="text-content-primary">
                                          <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                              d="M10.2991 7.9704H8.0574V4.89698H12.9426V2.84804H8.0574V0H5.9426V2.85828H3.70091C1.66012 2.85828 0 4.4667 0 6.44394C0 8.42117 1.66012 10.0296 3.70091 10.0296H5.9426V13.103H1.0574V15.152H5.9426V18H8.0574V15.152H10.2991C12.3399 15.152 14 13.5435 14 11.5663C14 9.58907 12.3399 7.9704 10.2991 7.9704ZM3.70091 7.9704C2.82326 7.9704 2.1148 7.28401 2.1148 6.43369C2.1148 5.58338 2.82326 4.89698 3.70091 4.89698H5.9426V7.9704H3.70091ZM10.2991 13.0928H8.0574V10.0194H10.2991C11.1767 10.0194 11.8852 10.7057 11.8852 11.5561C11.8852 12.4064 11.1767 13.0928 10.2991 13.0928Z"
                                              fill="currentColor"
                                            ></path>
                                          </svg>
                                        </span>
                                        <span className="text-headings-headline text-content-primary">Giá đóng lệnh</span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Lệnh</span><span className="flex-1 text-labels-small text-content-primary"><span className="text-content-primary">BUY</span></span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08045</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Đóng</span><span className="flex-1 text-labels-small text-content-primary"><span>-</span></span>
                                      </div>
                                      <div className="_currentSubSection_1jkqp_42">
                                        <div className="mb-2"><span>Hiện tại</span></div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">Bid</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08062</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">Ask</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08072</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">Spread</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">0,00010</span></span>
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                      <div className="flex items-center gap-1 pb-[10px]">
                                        <span className="text-content-primary">
                                          <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                              d="M13.157 0H2.84297C1.27509 0 0 1.24233 0 2.76994V13.3067C0 13.6472 0.188902 13.9509 0.491146 14.1166L7.54663 17.8896C7.68831 17.9632 7.84888 18 8 18C8.16056 18 8.31169 17.9632 8.45336 17.8896L15.5089 14.1166C15.8111 13.9509 16 13.6472 16 13.3067V2.76994C16 1.24233 14.7249 0 13.157 0ZM14.111 12.773L8 16.0399L1.88902 12.773V2.76994C1.88902 2.2546 2.31405 1.84049 2.84297 1.84049H13.157C13.686 1.84049 14.111 2.2546 14.111 2.76994V12.773Z"
                                              fill="currentColor"
                                            ></path>
                                          </svg>
                                        </span>
                                        <span className="text-headings-headline text-content-primary">Quản lý giao dịch</span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Cắt Lỗ</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07575</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">SL Pips</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-47.0</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Chốt Lời</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08289</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">TP Pips</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">24.4</span></span>
                                        </span>
                                      </div>
                                    </div>
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                      <div className="flex items-center gap-1 pb-[10px]">
                                        <span className="text-content-primary">
                                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-check-circle" viewBox="0 0 16 16">
                                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"></path>
                                            <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"></path>
                                          </svg>
                                        </span>
                                        <span className="text-headings-headline text-content-primary">Kết quả</span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận gộp</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Phí qua đêm</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Phí hoa hồng</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận ròng</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                        </span>
                                      </div>
                                    </div>
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                      <div className="flex items-center gap-1 pb-[10px]">
                                        <span className="text-content-primary">
                                          <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                              d="M13.2839 4.96012L14.074 3.95706L12.4839 2.86196L11.6444 3.92025C10.8345 3.53374 9.93576 3.26687 8.98762 3.15644V1.84049H11.4567V0H4.54319V1.84049H7.01232V3.15644C3.06172 3.61656 0 6.7454 0 10.546C0 14.6595 3.58517 18 7.99997 18C12.4148 18 15.9999 14.6595 15.9999 10.546C16.0098 8.31902 14.953 6.32209 13.2839 4.96012ZM8.00984 16.1595C4.69134 16.1595 1.98518 13.638 1.98518 10.546C1.98518 7.45399 4.69134 4.93252 8.00984 4.93252C11.3283 4.93252 14.0345 7.45399 14.0345 10.546C14.0345 13.6472 11.3283 16.1595 8.00984 16.1595Z"
                                              fill="currentColor"
                                            ></path>
                                            <path d="M8.75003 9.85586V6.30371H7.26855V10.5552C7.26855 10.9325 7.60436 11.2454 8.00929 11.2454H12.5722V9.86506H8.75003V9.85586Z" fill="currentColor"></path>
                                          </svg>
                                        </span>
                                        <span className="text-headings-headline text-content-primary">Thời gian</span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span>
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 03:43:48</span></span>
                                          </span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Đã đóng</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span><span>-</span></span>
                                        </span>
                                      </div>
                                    </div>
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                      <div className="flex items-center gap-1 pb-[10px]">
                                        <span className="text-content-primary">
                                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_6_2798)">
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
                                        </span>
                                        <span className="text-headings-headline text-content-primary">Thống kê giao dịch</span>
                                        <span data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_17_307)">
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
                                      </div>
                                      <div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">MAE pip</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-18.0</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">MAE</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07865</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MAE</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span>
                                              <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 09:50:01</span></span>
                                            </span>
                                          </span>
                                        </div>
                                      </div>
                                      <div className="pt-[10px]">
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">MFE pip</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">4.0</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">MFE</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08085</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MFE</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span>
                                              <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 04:26:33</span></span>
                                            </span>
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                            <div>
                              <div className="border-0 border-t-[1px] border-solid border-separators-primary">
                                <button type="button" className="flex w-full justify-center border-none bg-transparent py-2">
                                  <div className="_showMoreWrapper_1v83m_3" data-testid="show-more-wrapper" data-sentry-component="ShowMore" data-sentry-source-file="ShowMore.tsx">
                                    <span className="text-labels-small" onClick={() => setShowTrade(!isShowTrade)}> {isShowTrade ? "Ẩn bớt" : "Hiển thị thêm"}</span>
                                    <span>
                                      <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={isShowTrade ? "_rotatedIcon_1v83m_14" : ""} data-sentry-element="ChevronDownIcon" data-sentry-source-file="ShowMore.tsx">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
                                      </svg>
                                    </span>
                                  </div>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="w-full">
                        <div className="item">
                          <div className="_card_1w24f_3" data-testid="open-trade-260227755" data-sentry-component="MobileCard" data-sentry-source-file="MobileCard.tsx">
                            <div className="_titleRow_1w24f_13">
                              <div className="w-full text-headings-headline text-content-primary">
                                <div className="flex w-full items-center justify-between">
                                  <div>Mã số giao dịch <button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-content-primary text-headings-headline">260227755</button></div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                <div className="_mobileLabelValueWrapper_16bu2_16">
                                  <span className="text-labels-tiny text-content-tertiary">Lệnh:</span>
                                  <span className="text-labels-tiny" data-testid="open-trade-type">
                                    <div className="flex items-center capitalize _sellIcon_1le52_57" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="sell-icon">
                                        <path d="M7.02833 22.0002L7.02833 19.1654L17.1558 19.1654L2 3.99883L4.01133 2.00024L19.1671 17.1668L19.1671 7.01796L22 7.01796L22 22.0002L7.02833 22.0002Z" fill="currentColor"></path>
                                      </svg>
                                      <span className="_sellIcon_1le52_57 ml-2 text-labels-tiny md:text-labels-medium">sell</span>
                                    </div>
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div></div>
                            <div>
                              <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Khối lượng:</span><span className="text-labels-tiny" data-testid="open-trade-volume">0.01</span></div>
                              </div>
                            </div>
                            <div>
                              <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Mã:</span><span className="text-labels-tiny" data-testid="open-trade-symbol">GBPUSD</span></div>
                              </div>
                            </div>
                            <div>
                              <div className="grip gap-1 border-0 border-b-[1px] border-solid border-separators-primary p-3">
                                <span className="text-labels-medium text-content-secondary">PnL</span>
                                <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                  <span className="text-functional-danger">
                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-$7.34</span></span>
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div className="flex gap-2 p-3">
                                <div className="w-full">
                                  <span className="text-labels-medium text-content-secondary">Số píp</span>
                                  <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                    <span className="text-functional-danger">-73.4</span>
                                  </div>
                                </div>
                                <div className="w-full">
                                  <span className="text-labels-medium text-content-secondary">Thời lượng</span>
                                  <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                    <span><span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">13:43:24</span></span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            {isShowTrade1 && (
                              <div className="m-3 mt-0">
                                <div className="mb-3 rounded-[4px] bg-background-primary px-4 py-3 xl:py-6">
                                  <div className="_tradeSections_1jkqp_16">
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                      <div className="flex items-center gap-1 pb-[10px]">
                                        <span className="text-content-primary">
                                          <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                              d="M10.2991 7.9704H8.0574V4.89698H12.9426V2.84804H8.0574V0H5.9426V2.85828H3.70091C1.66012 2.85828 0 4.4667 0 6.44394C0 8.42117 1.66012 10.0296 3.70091 10.0296H5.9426V13.103H1.0574V15.152H5.9426V18H8.0574V15.152H10.2991C12.3399 15.152 14 13.5435 14 11.5663C14 9.58907 12.3399 7.9704 10.2991 7.9704ZM3.70091 7.9704C2.82326 7.9704 2.1148 7.28401 2.1148 6.43369C2.1148 5.58338 2.82326 4.89698 3.70091 4.89698H5.9426V7.9704H3.70091ZM10.2991 13.0928H8.0574V10.0194H10.2991C11.1767 10.0194 11.8852 10.7057 11.8852 11.5561C11.8852 12.4064 11.1767 13.0928 10.2991 13.0928Z"
                                              fill="currentColor"
                                            ></path>
                                          </svg>
                                        </span>
                                        <span className="text-headings-headline text-content-primary">Giá đóng lệnh</span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Lệnh</span><span className="flex-1 text-labels-small text-content-primary"><span className="text-content-primary">BUY</span></span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08045</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Đóng</span><span className="flex-1 text-labels-small text-content-primary"><span>-</span></span>
                                      </div>
                                      <div className="_currentSubSection_1jkqp_42">
                                        <div className="mb-2"><span>Hiện tại</span></div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">Bid</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08062</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">Ask</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08072</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">Spread</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">0,00010</span></span>
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                      <div className="flex items-center gap-1 pb-[10px]">
                                        <span className="text-content-primary">
                                          <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                              d="M13.157 0H2.84297C1.27509 0 0 1.24233 0 2.76994V13.3067C0 13.6472 0.188902 13.9509 0.491146 14.1166L7.54663 17.8896C7.68831 17.9632 7.84888 18 8 18C8.16056 18 8.31169 17.9632 8.45336 17.8896L15.5089 14.1166C15.8111 13.9509 16 13.6472 16 13.3067V2.76994C16 1.24233 14.7249 0 13.157 0ZM14.111 12.773L8 16.0399L1.88902 12.773V2.76994C1.88902 2.2546 2.31405 1.84049 2.84297 1.84049H13.157C13.686 1.84049 14.111 2.2546 14.111 2.76994V12.773Z"
                                              fill="currentColor"
                                            ></path>
                                          </svg>
                                        </span>
                                        <span className="text-headings-headline text-content-primary">Quản lý giao dịch</span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Cắt Lỗ</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07575</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">SL Pips</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-47.0</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Chốt Lời</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08289</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">TP Pips</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">24.4</span></span>
                                        </span>
                                      </div>
                                    </div>
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                      <div className="flex items-center gap-1 pb-[10px]">
                                        <span className="text-content-primary">
                                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-check-circle" viewBox="0 0 16 16">
                                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"></path>
                                            <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"></path>
                                          </svg>
                                        </span>
                                        <span className="text-headings-headline text-content-primary">Kết quả</span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận gộp</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Phí qua đêm</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Phí hoa hồng</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận ròng</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                        </span>
                                      </div>
                                    </div>
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                      <div className="flex items-center gap-1 pb-[10px]">
                                        <span className="text-content-primary">
                                          <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                              d="M13.2839 4.96012L14.074 3.95706L12.4839 2.86196L11.6444 3.92025C10.8345 3.53374 9.93576 3.26687 8.98762 3.15644V1.84049H11.4567V0H4.54319V1.84049H7.01232V3.15644C3.06172 3.61656 0 6.7454 0 10.546C0 14.6595 3.58517 18 7.99997 18C12.4148 18 15.9999 14.6595 15.9999 10.546C16.0098 8.31902 14.953 6.32209 13.2839 4.96012ZM8.00984 16.1595C4.69134 16.1595 1.98518 13.638 1.98518 10.546C1.98518 7.45399 4.69134 4.93252 8.00984 4.93252C11.3283 4.93252 14.0345 7.45399 14.0345 10.546C14.0345 13.6472 11.3283 16.1595 8.00984 16.1595Z"
                                              fill="currentColor"
                                            ></path>
                                            <path d="M8.75003 9.85586V6.30371H7.26855V10.5552C7.26855 10.9325 7.60436 11.2454 8.00929 11.2454H12.5722V9.86506H8.75003V9.85586Z" fill="currentColor"></path>
                                          </svg>
                                        </span>
                                        <span className="text-headings-headline text-content-primary">Thời gian</span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span>
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 03:43:48</span></span>
                                          </span>
                                        </span>
                                      </div>
                                      <div className="flex pb-2">
                                        <span className="flex-1 text-labels-small text-content-tertiary">Đã đóng</span>
                                        <span className="flex-1 text-labels-small text-content-primary">
                                          <span><span>-</span></span>
                                        </span>
                                      </div>
                                    </div>
                                    <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                      <div className="flex items-center gap-1 pb-[10px]">
                                        <span className="text-content-primary">
                                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_6_2798)">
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
                                        </span>
                                        <span className="text-headings-headline text-content-primary">Thống kê giao dịch</span>
                                        <span data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_17_307)">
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
                                      </div>
                                      <div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">MAE pip</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-18.0</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">MAE</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07865</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MAE</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span>
                                              <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 09:50:01</span></span>
                                            </span>
                                          </span>
                                        </div>
                                      </div>
                                      <div className="pt-[10px]">
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">MFE pip</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">4.0</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">MFE</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08085</span></span>
                                          </span>
                                        </div>
                                        <div className="flex pb-2">
                                          <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MFE</span>
                                          <span className="flex-1 text-labels-small text-content-primary">
                                            <span>
                                              <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 04:26:33</span></span>
                                            </span>
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                            <div>
                              <div className="border-0 border-t-[1px] border-solid border-separators-primary">
                                <button type="button" className="flex w-full justify-center border-none bg-transparent py-2">
                                  <div className="_showMoreWrapper_1v83m_3" data-testid="show-more-wrapper" data-sentry-component="ShowMore" data-sentry-source-file="ShowMore.tsx">
                                    <span className="text-labels-small" onClick={() => setShowTrade1(!isShowTrade1)}> {isShowTrade1 ? "Ẩn bớt" : "Hiển thị thêm"}</span>
                                    <span>
                                      <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={isShowTrade1 ? "_rotatedIcon_1v83m_14" : ""} data-sentry-element="ChevronDownIcon" data-sentry-source-file="ShowMore.tsx">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
                                      </svg>
                                    </span>
                                  </div>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="_paginationWrapper_f7gul_3">
                <div className="_totalTrades_f7gul_42">Tổng số giao dịch mở: 5</div>
                <div className="_pagination_f7gul_3">
                  <div className="_openTradesPagination_1q9g2_3" role="navigation" aria-label="pagination-navigation">
                    <button type="button" aria-label="go-to-next-page" className="_paginationButton_1q9g2_56">
                      <svg width="8" height="12" viewBox="0 0 8 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="text-content-primary">
                        <g clipPath="url(#clip0_1915_519)"><path fillRule="evenodd" clipRule="evenodd" d="M3.46155 5.99995L7.50005 10.3902L6.01928 12L1.98077 7.6097L0.500053 6L6.01923 -0.000103238L7.5 1.6097L3.46155 5.99995Z" fill="currentColor"></path></g>
                        <defs>
                          <clipPath id="clip0_1915_519"><rect width="12" height="8" fill="currentColor" transform="translate(0 12) rotate(-90)"></rect></clipPath>
                        </defs>
                      </svg>
                    </button>
                    <span>Trang</span><input aria-label="current-page-number" min="1" max="2" type="number" value="1" />
                    <span>số 2</span>
                    <button type="button" aria-label="go-to-next-page" className="_paginationButton_1q9g2_56">
                      <svg width="8" height="12" viewBox="0 0 8 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <g clipPath="url(#clip0_1915_521)">
                          <path fillRule="evenodd" clipRule="evenodd" d="M4.53845 6.00005L0.499946 1.60976L1.98072 -2.41256e-07L6.01923 4.3903L7.49995 6L1.98077 12.0001L0.499996 10.3903L4.53845 6.00005Z" fill="currentColor"></path>
                        </g>
                        <defs>
                          <clipPath id="clip0_1915_521"><rect width="12" height="8" fill="currentColor" transform="translate(8) rotate(90)"></rect></clipPath>
                        </defs>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="_sectionHeaderItem_1aplf_3 _statsTitle_1na7g_62 px-3 sm:px-0">
          <div className="_mainSectionContainer_1aplf_56">
            <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6">Thống kê của bạn</h6></div>
            <div></div>
          </div>
        </div>
        <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
          <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
        </div>
        <div className="d-flex column-767">
          <div className="_consistencyScore_1l4jq_3 _consistency_1na7g_38 mt-4 md:mr-4 lg:mt-0" data-sentry-component="ConsistencyScore" data-sentry-source-file="ConsistencyScore.tsx">
            <div className="_consistencyScoreContent_1l4jq_12">
              <div>
                <div className="_consistencyScoreHeader_1l4jq_19" data-sentry-component="ScoreHeader" data-sentry-source-file="ScoreHeader.tsx">
                  <h6 className="mb-0 text-headings-h6">Điểm bền vững</h6>
                  <div className="_consistencyScoreTooltip_1l4jq_100">
                    <Tooltip title="Điểm bền vững là một chỉ số đo lường hiệu suất giao dịch của bạn. Nó phản ánh khả năng của bạn trong việc duy trì lợi nhuận ổn định qua thời gian.">
                      <svg className="w-[12px] h-[12px]" width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-sentry-element="InfoIcon" data-sentry-source-file="ScoreHeader.tsx">
                        <g clipPath="url(#clip0_17_307)">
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
                    </Tooltip>
                  </div>
                </div>
                <div className="_scoreLegendWrap_1l4jq_27" data-sentry-component="ScoreLegend" data-sentry-source-file="ScoreLegend.tsx">
                  <div className="_scoreLegend_1l4jq_27"><span className="_scoreLegendDotDanger_1l4jq_36"></span><span className="_scoreLegendLabel_1l4jq_50">0 - 30%</span></div>
                  <div className="_scoreLegend_1l4jq_27"><span className="_scoreLegendDotWarning_1l4jq_36"></span><span className="_scoreLegendLabel_1l4jq_50">30 - 80%</span></div>
                  <div className="_scoreLegend_1l4jq_27"><span className="_scoreLegendDotSuccess_1l4jq_36"></span><span className="_scoreLegendLabel_1l4jq_50">80 - 100%</span></div>
                </div>
              </div>
              <div>
                <div className="_gaugeContainer_1l4jq_121">
                  <div id="gaugeChart" className="semicircle-gauge">
                    <svg width="316" height="159.215087890625">
                      <g transform="translate(46.28, 28)">
                        <g className="doughnut" transform="translate(111.72000000000003, 111.72000000000003)">
                          <g className="subArc"><path d="M-111.681,-2.949A111.72,111.72,0,0,1,-111.609,-4.982L-89.293,-3.843A89.376,89.376,0,0,0,-89.341,-2.503Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-111.536,-6.411A111.72,111.72,0,0,1,-111.401,-8.441L-89.131,-6.61A89.376,89.376,0,0,0,-89.22,-5.272Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-111.283,-9.867A111.72,111.72,0,0,1,-111.085,-11.892L-88.883,-9.371A89.376,89.376,0,0,0,-89.014,-8.036Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-110.924,-13.313A111.72,111.72,0,0,1,-110.663,-15.331L-88.55,-12.123A89.376,89.376,0,0,0,-88.722,-10.793Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-110.458,-16.747A111.72,111.72,0,0,1,-110.134,-18.755L-88.131,-14.863A89.376,89.376,0,0,0,-88.345,-13.539Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-109.885,-20.164A111.72,111.72,0,0,1,-109.5,-22.162L-87.628,-17.589A89.376,89.376,0,0,0,-87.882,-16.272Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-109.207,-23.562A111.72,111.72,0,0,1,-108.76,-25.547L-87.041,-20.298A89.376,89.376,0,0,0,-87.335,-18.99Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-108.424,-26.937A111.72,111.72,0,0,1,-107.915,-28.907L-86.369,-22.987A89.376,89.376,0,0,0,-86.704,-21.689Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-107.536,-30.287A111.72,111.72,0,0,1,-106.967,-32.24L-85.615,-25.655A89.376,89.376,0,0,0,-85.99,-24.367Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-106.545,-33.607A111.72,111.72,0,0,1,-105.916,-35.541L-84.778,-28.297A89.376,89.376,0,0,0,-85.193,-27.022Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-105.452,-36.895A111.72,111.72,0,0,1,-104.763,-38.809L-83.86,-30.913A89.376,89.376,0,0,0,-84.314,-29.651Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-104.257,-40.147A111.72,111.72,0,0,1,-103.509,-42.039L-82.861,-33.499A89.376,89.376,0,0,0,-83.354,-32.251Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-102.962,-43.361A111.72,111.72,0,0,1,-102.155,-45.229L-81.782,-36.052A89.376,89.376,0,0,0,-82.314,-34.821Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-101.568,-46.533A111.72,111.72,0,0,1,-100.704,-48.375L-80.625,-38.571A89.376,89.376,0,0,0,-81.195,-37.357Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-100.076,-49.661A111.72,111.72,0,0,1,-99.155,-51.475L-79.39,-41.053A89.376,89.376,0,0,0,-79.997,-39.857Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-98.488,-52.74A111.72,111.72,0,0,1,-97.511,-54.525L-78.079,-43.495A89.376,89.376,0,0,0,-78.723,-42.318Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-96.805,-55.769A111.72,111.72,0,0,1,-95.773,-57.522L-76.692,-45.895A89.376,89.376,0,0,0,-77.372,-44.739Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-95.029,-58.744A111.72,111.72,0,0,1,-93.943,-60.465L-75.232,-48.251A89.376,89.376,0,0,0,-75.948,-47.117Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-93.161,-61.663A111.72,111.72,0,0,1,-92.023,-63.349L-73.7,-50.561A89.376,89.376,0,0,0,-74.45,-49.45Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-91.204,-64.522A111.72,111.72,0,0,1,-90.014,-66.172L-72.096,-52.822A89.376,89.376,0,0,0,-72.881,-51.734Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-89.16,-67.319A111.72,111.72,0,0,1,-87.919,-68.932L-70.423,-55.033A89.376,89.376,0,0,0,-71.241,-53.97Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-87.029,-70.052A111.72,111.72,0,0,1,-85.739,-71.625L-68.683,-57.19A89.376,89.376,0,0,0,-69.534,-56.153Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-84.815,-72.717A111.72,111.72,0,0,1,-83.477,-74.25L-66.876,-59.293A89.376,89.376,0,0,0,-67.759,-58.282Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-82.519,-75.312A111.72,111.72,0,0,1,-81.134,-76.802L-65.006,-61.338A89.376,89.376,0,0,0,-65.919,-60.356Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-80.144,-77.835A111.72,111.72,0,0,1,-78.713,-79.282L-63.072,-63.324A89.376,89.376,0,0,0,-64.015,-62.371Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-77.692,-80.283A111.72,111.72,0,0,1,-76.217,-81.684L-61.078,-65.25A89.376,89.376,0,0,0,-62.05,-64.326Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-75.165,-82.654A111.72,111.72,0,0,1,-73.647,-84.009L-59.025,-67.113A89.376,89.376,0,0,0,-60.026,-66.219Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-72.565,-84.945A111.72,111.72,0,0,1,-71.006,-86.252L-56.916,-68.911A89.376,89.376,0,0,0,-57.943,-68.049Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          ```
                          <g className="subArc"><path d="M-69.896,-87.154A111.72,111.72,0,0,1,-68.298,-88.413L-54.751,-70.643A89.376,89.376,0,0,0,-55.805,-69.813Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-67.16,-89.28A111.72,111.72,0,0,1,-65.523,-90.488L-52.534,-72.306A89.376,89.376,0,0,0,-53.613,-71.51Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-64.359,-91.32A111.72,111.72,0,0,1,-62.685,-92.477L-50.267,-73.901A89.376,89.376,0,0,0,-51.37,-73.138Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-61.496,-93.272A111.72,111.72,0,0,1,-59.787,-94.376L-47.951,-75.424A89.376,89.376,0,0,0,-49.077,-74.696Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-58.574,-95.134A111.72,111.72,0,0,1,-56.832,-96.185L-45.589,-76.875A89.376,89.376,0,0,0,-46.737,-76.182Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-55.596,-96.905A111.72,111.72,0,0,1,-53.822,-97.901L-43.183,-78.252A89.376,89.376,0,0,0,-44.352,-77.595Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-52.564,-98.582A111.72,111.72,0,0,1,-50.76,-99.523L-40.735,-79.553A89.376,89.376,0,0,0,-41.925,-78.933Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-49.481,-100.165A111.72,111.72,0,0,1,-47.649,-101.049L-38.249,-80.778A89.376,89.376,0,0,0,-39.457,-80.195Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-46.351,-101.651A111.72,111.72,0,0,1,-44.493,-102.478L-35.725,-81.925A89.376,89.376,0,0,0,-36.951,-81.38Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-43.177,-103.039A111.72,111.72,0,0,1,-41.293,-103.809L-33.168,-82.994A89.376,89.376,0,0,0,-34.409,-82.487Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-39.961,-104.329A111.72,111.72,0,0,1,-38.054,-105.039L-30.578,-83.983A89.376,89.376,0,0,0,-31.835,-83.514Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-36.706,-105.518A111.72,111.72,0,0,1,-34.779,-106.169L-27.959,-84.89A89.376,89.376,0,0,0,-29.23,-84.461Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-33.416,-106.605A111.72,111.72,0,0,1,-31.469,-107.196L-25.313,-85.717A89.376,89.376,0,0,0,-26.596,-85.327Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-30.094,-107.59A111.72,111.72,0,0,1,-28.13,-108.121L-22.643,-86.46A89.376,89.376,0,0,0,-23.938,-86.111Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-26.743,-108.472A111.72,111.72,0,0,1,-24.764,-108.941L-19.95,-87.121A89.376,89.376,0,0,0,-21.256,-86.812Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-23.367,-109.249A111.72,111.72,0,0,1,-21.373,-109.656L-17.239,-87.698A89.376,89.376,0,0,0,-18.553,-87.429Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-19.967,-109.921A111.72,111.72,0,0,1,-17.963,-110.267L-14.511,-88.19A89.376,89.376,0,0,0,-15.833,-87.962Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-16.549,-110.488A111.72,111.72,0,0,1,-14.534,-110.771L-11.769,-88.598A89.376,89.376,0,0,0,-13.098,-88.411Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-13.115,-110.948A111.72,111.72,0,0,1,-11.092,-111.168L-9.016,-88.92A89.376,89.376,0,0,0,-10.35,-88.775Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-9.668,-111.301A111.72,111.72,0,0,1,-7.64,-111.458L-6.254,-89.157A89.376,89.376,0,0,0,-7.592,-89.053Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-6.212,-111.547A111.72,111.72,0,0,1,-4.179,-111.642L-3.487,-89.308A89.376,89.376,0,0,0,-4.826,-89.246Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M-2.749,-111.686A111.72,111.72,0,0,1,-0.715,-111.718L-0.715,-89.373A89.376,89.376,0,0,0,-2.057,-89.352Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M0.715,-111.718A111.72,111.72,0,0,1,2.749,-111.686L2.057,-89.352A89.376,89.376,0,0,0,0.715,-89.373Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M4.179,-111.642A111.72,111.72,0,0,1,6.212,-111.547L4.826,-89.246A89.376,89.376,0,0,0,3.487,-89.308Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M7.64,-111.458A111.72,111.72,0,0,1,9.668,-111.301L7.592,-89.053A89.376,89.376,0,0,0,6.254,-89.157Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M11.092,-111.168A111.72,111.72,0,0,1,13.115,-110.948L10.35,-88.775A89.376,89.376,0,0,0,9.016,-88.92Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M14.534,-110.771A111.72,111.72,0,0,1,16.549,-110.488L13.098,-88.411A89.376,89.376,0,0,0,11.769,-88.598Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M17.963,-110.267A111.72,111.72,0,0,1,19.967,-109.921L15.833,-87.962A89.376,89.376,0,0,0,14.511,-88.19Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M21.373,-109.656A111.72,111.72,0,0,1,23.367,-109.249L18.553,-87.429A89.376,89.376,0,0,0,17.239,-87.698Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M24.764,-108.941A111.72,111.72,0,0,1,26.743,-108.472L21.256,-86.812A89.376,89.376,0,0,0,19.95,-87.121Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M28.13,-108.121A111.72,111.72,0,0,1,30.094,-107.59L23.938,-86.111A89.376,89.376,0,0,0,22.643,-86.46Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M31.469,-107.196A111.72,111.72,0,0,1,33.416,-106.605L26.596,-85.327A89.376,89.376,0,0,0,25.313,-85.717Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M34.779,-106.169A111.72,111.72,0,0,1,36.706,-105.518L29.23,-84.461A89.376,89.376,0,0,0,27.959,-84.89Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M38.054,-105.039A111.72,111.72,0,0,1,39.961,-104.329L31.835,-83.514A89.376,89.376,0,0,0,30.578,-83.983Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M41.293,-103.809A111.72,111.72,0,0,1,43.177,-103.039L34.409,-82.487A89.376,89.376,0,0,0,33.168,-82.994Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M44.493,-102.478A111.72,111.72,0,0,1,46.351,-101.651L36.951,-81.38A89.376,89.376,0,0,0,35.725,-81.925Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M47.649,-101.049A111.72,111.72,0,0,1,49.481,-100.165L39.457,-80.195A89.376,89.376,0,0,0,38.249,-80.778Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M71.006,-86.252A111.72,111.72,0,0,1,72.565,-84.945L57.943,-68.049A89.376,89.376,0,0,0,56.916,-68.911Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M73.647,-84.009A111.72,111.72,0,0,1,75.165,-82.654L60.026,-66.219A89.376,89.376,0,0,0,59.025,-67.113Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M76.217,-81.684A111.72,111.72,0,0,1,77.692,-80.283L62.05,-64.326A89.376,89.376,0,0,0,61.078,-65.25Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M78.713,-79.282A111.72,111.72,0,0,1,80.144,-77.835L64.015,-62.371A89.376,89.376,0,0,0,63.072,-63.324Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M81.134,-76.802A111.72,111.72,0,0,1,82.519,-75.312L65.919,-60.356A89.376,89.376,0,0,0,65.006,-61.338Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M83.477,-74.25A111.72,111.72,0,0,1,84.815,-72.717L67.759,-58.282A89.376,89.376,0,0,0,66.876,-59.293Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M85.739,-71.625A111.72,111.72,0,0,1,87.029,-70.052L69.534,-56.153A89.376,89.376,0,0,0,68.683,-57.19Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M87.919,-68.932A111.72,111.72,0,0,1,89.16,-67.319L71.241,-53.97A89.376,89.376,0,0,0,70.423,-55.033Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M90.014,-66.172A111.72,111.72,0,0,1,91.204,-64.522L72.881,-51.734A89.376,89.376,0,0,0,72.096,-52.822Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M92.023,-63.349A111.72,111.72,0,0,1,93.161,-61.663L74.45,-49.45A89.376,89.376,0,0,0,73.7,-50.561Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M93.943,-60.465A111.72,111.72,0,0,1,95.029,-58.744L75.948,-47.117A89.376,89.376,0,0,0,75.232,-48.251Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M95.773,-57.522A111.72,111.72,0,0,1,96.805,-55.769L77.372,-44.739A89.376,89.376,0,0,0,76.692,-45.895Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M97.511,-54.525A111.72,111.72,0,0,1,98.488,-52.74L78.723,-42.318A89.376,89.376,0,0,0,78.079,-43.495Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M99.155,-51.475A111.72,111.72,0,0,1,100.076,-49.661L79.997,-39.857A89.376,89.376,0,0,0,79.39,-41.053Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M100.704,-48.375A111.72,111.72,0,0,1,101.568,-46.533L81.195,-37.357A89.376,89.376,0,0,0,80.625,-38.571Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M102.155,-45.229A111.72,111.72,0,0,1,102.962,-43.361L82.314,-34.821A89.376,89.376,0,0,0,81.782,-36.052Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M103.509,-42.039A111.72,111.72,0,0,1,104.257,-40.147L83.354,-32.251A89.376,89.376,0,0,0,82.861,-33.499Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M104.763,-38.809A111.72,111.72,0,0,1,105.452,-36.895L84.314,-29.651A89.376,89.376,0,0,0,83.86,-30.913Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M105.916,-35.541A111.72,111.72,0,0,1,106.545,-33.607L85.193,-27.022A89.376,89.376,0,0,0,84.778,-28.297Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M106.967,-32.24A111.72,111.72,0,0,1,107.536,-30.287L85.99,-24.367A89.376,89.376,0,0,0,85.615,-25.655Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M107.915,-28.907A111.72,111.72,0,0,1,108.424,-26.937L86.704,-21.689A89.376,89.376,0,0,0,86.369,-22.987Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M108.76,-25.547A111.72,111.72,0,0,1,109.207,-23.562L87.335,-18.99A89.376,89.376,0,0,0,87.041,-20.298Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M109.5,-22.162A111.72,111.72,0,0,1,109.885,-20.164L87.882,-16.272A89.376,89.376,0,0,0,87.628,-17.589Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M110.134,-18.755A111.72,111.72,0,0,1,110.458,-16.747L88.345,-13.539A89.376,89.376,0,0,0,88.131,-14.863Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M110.663,-15.331A111.72,111.72,0,0,1,110.924,-13.313L88.722,-10.793A89.376,89.376,0,0,0,88.55,-12.123Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M111.085,-11.892A111.72,111.72,0,0,1,111.283,-9.867L89.014,-8.036A89.376,89.376,0,0,0,88.883,-9.371Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M111.401,-8.441A111.72,111.72,0,0,1,111.536,-6.411L89.22,-5.272A89.376,89.376,0,0,0,89.131,-6.61Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                          <g className="subArc"><path d="M111.609,-4.982A111.72,111.72,0,0,1,111.681,-2.949L89.341,-2.503A89.376,89.376,0,0,0,89.293,-3.843Z" style={{ fill: "rgb(147, 157, 172)" }}></path></g>
                        </g>
                        <g className="pointer"></g>
                        <g className="value-text" transform="translate(111.72000000000003, 94.48000000000002)">
                          <text
                            transform="rotate(0)"
                            style={{
                              fontSize: '15.9264px',
                              fill: 'rgb(54, 55, 59)',
                              textShadow: 'none',
                              fontWeight: 600,
                              textAnchor: 'middle',
                            }}
                          >0%</text>
                        </g>
                        <g className="tick-value" transform="translate(-7.985230440704399, 112.57407997142886)">
                          <text
                            transform="rotate(0)"
                            style={{
                              fontSize: 10,
                              fill: 'rgb(162, 172, 189)',
                              fontWeight: 600,
                              textAnchor: 'end',
                            }}
                          >0%</text>
                        </g>
                        <g className="tick-value" transform="translate(41.96029577407809, 17.158814634069998)">
                          <text
                            transform="rotate(0)"
                            style={{
                              fontSize: 10,
                              fill: 'rgb(162, 172, 189)',
                              fontWeight: 600,
                              textAnchor: 'end',
                            }}
                          >30%</text>
                        </g>
                        <g className="tick-value" transform="translate(111.72000000000001, -6.265439999999998)">
                          <text
                            transform="rotate(0)"
                            style={{
                              fontSize: 10,
                              fill: 'rgb(162, 172, 189)',
                              fontWeight: 600,
                              textAnchor: 'middle',
                            }}
                          >50%</text>
                        </g>
                        <g className="tick-value" transform="translate(207.90800442142398, 43.17520671011577)">
                          <text
                            transform="rotate(0)"
                            style={{
                              fontSize: 10,
                              fill: 'rgb(162, 172, 189)',
                              fontWeight: 600,
                              textAnchor: 'start',
                            }}
                          >80%</text>
                        </g>
                        <g className="tick-value" transform="translate(231.42523044070447, 112.57407997142886)">
                          <text
                            transform="rotate(0)"
                            style={{
                              fontSize: 10,
                              fill: 'rgb(162, 172, 189)',
                              fontWeight: 600,
                              textAnchor: 'start',
                            }}
                          >100%</text>
                        </g>
                      </g>
                    </svg>
                  </div>
                  <div className="_scoreLevelLabel_1l4jq_65 _scoreLevelLabelPoor_1l4jq_87">Poor</div>
                </div>
              </div>
            </div>
            <div className="_gradientWrapper_vdvau_18 _large_vdvau_3 bg-functional-danger _consistencyScoreGradient_1l4jq_110" data-sentry-component="Gradient" data-sentry-source-file="Gradient.tsx"></div>
          </div>
          <div className="_objectives_1na7g_42 mt-3 rounded-[4px] flex-grow-1 bg-background-secondary md:mt-0 xl:mt-0" data-testid="objectives-container" data-sentry-component="TradingObjectivesWrapper" data-sentry-source-file="TradingObjectivesWrapper.tsx">
            <h6 className="m-0 rounded-[4px] p-3 pb-1 text-headings-h6 md:p-4">Quy tắc</h6>
            <table className="_table_11ccc_13 _tradingObjectivesTable_13r60_4">
              <thead>
                <tr>
                  <th colSpan={1} style={{ width: 280, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                    <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                      <div className="text-headings-headline text-content-secondary">Các mục tiêu giao dịch</div>
                    </div>
                  </th>
                  <th colSpan={1} style={{ width: 150, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                    <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="text-headings-headline text-content-secondary">Kết quả</div></div>
                  </th>
                  <th colSpan={1} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                    <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                      <div className="text-right text-headings-headline text-content-secondary">Tóm lược</div>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="cursor-pointer" data-testid="trading-objectives-minTradingDays">
                  <td tabIndex={0} style={{ width: 280, minWidth: 20, maxWidth: 9.0072e15 }}><div className="text-body-small text-content-active md:text-body-medium">Giao dịch tối thiểu 2 ngày</div></td>
                  <td tabIndex={1} style={{ width: 150, minWidth: 20, maxWidth: 9.0072e15 }}><div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary">1</div></td>
                  <td tabIndex={2} style={{ width: 150, minWidth: 20, maxWidth: 9.0072e15 }}>
                    <div className="flex justify-end">
                      <div
                        aria-hidden="true"
                        className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-danger-opacity text-symbol-badge-danger-full h-fit w-fit leading-[0px]"
                        data-sentry-component="FunctionalIcon"
                        data-sentry-source-file="FunctionalIcon.tsx"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M8.69603 11.9991L1 19.6951L4.30486 23L12.0009 15.304L19.6969 23L23.0018 19.6951L15.3058 11.9991L23 4.30486L19.6951 1L12.0009 8.69424L4.30665 1L1.00179 4.30486L8.69603 11.9991Z" fill="currentColor"></path>
                        </svg>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr className="cursor-pointer" data-testid="trading-objectives-maxDailyLoss">
                  <td tabIndex={0} style={{ width: '280px', minWidth: '20px', maxWidth: '9.0072e15px' }}>
                    <div className="text-body-small text-content-active md:text-body-medium">Mức lỗ tối đa hàng ngày <span>-$500</span></div>
                  </td>
                  <td tabIndex={1} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                    <div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary"><span>-$6.18</span> (0%)</div>
                  </td>
                  <td tabIndex={2} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                    <div className="flex justify-end">
                      <div
                        aria-hidden="true"
                        className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-success-opacity text-symbol-badge-success-full h-fit w-fit leading-[0px]"
                        data-sentry-component="FunctionalIcon"
                        data-sentry-source-file="FunctionalIcon.tsx"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                        </svg>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr className="cursor-pointer" data-testid="trading-objectives-maxLoss">
                  <td tabIndex={0} style={{ width: '280px', minWidth: 20, maxWidth: 9.0072e15 }}>
                    <div className="text-body-small text-content-active md:text-body-medium">Lỗ tối đa <span>-$1,000</span></div>
                  </td>
                  <td tabIndex={1} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                    <div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary"><span>-$6.31</span> (0%)</div>
                  </td>
                  <td tabIndex={2} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                    <div className="flex justify-end">
                      <div
                        aria-hidden="true"
                        className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-success-opacity text-symbol-badge-success-full h-fit w-fit leading-[0px]"
                        data-sentry-component="FunctionalIcon"
                        data-sentry-source-file="FunctionalIcon.tsx"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M19.7209 3L8.60465 14.8446L4.30232 10.2604L1 13.7791L8.60465 21.8571L23 6.51868L19.7209 3Z" fill="currentColor"></path>
                        </svg>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr className="cursor-pointer" data-testid="trading-objectives-profitTarget">
                  <td tabIndex={0} style={{ width: '280px', minWidth: 20, maxWidth: 9.0072e15 }}>
                    <div className="text-body-small text-content-active md:text-body-medium">Mục tiêu lợi nhuận <span>$500</span></div>
                  </td>
                  <td tabIndex={1} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                    <div className="text-body-small text-content-secondary md:text-body-medium md:text-content-primary"><span>-$4.33</span> (0%)</div>
                  </td>
                  <td tabIndex={2} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                    <div className="flex justify-end">
                      <div
                        aria-hidden="true"
                        className="_svgXs_12opb_18 p-[6px] rounded-[4px] bg-symbol-badge-danger-opacity text-symbol-badge-danger-full h-fit w-fit leading-[0px]"
                        data-sentry-component="FunctionalIcon"
                        data-sentry-source-file="FunctionalIcon.tsx"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M8.69603 11.9991L1 19.6951L4.30486 23L12.0009 15.304L19.6969 23L23.0018 19.6951L15.3058 11.9991L23 4.30486L19.6951 1L12.0009 8.69424L4.30665 1L1.00179 4.30486L8.69603 11.9991Z" fill="currentColor"></path>
                        </svg>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="_results_1na7g_46 mt-3 rounded-[4px] bg-background-secondary md:mt-4" data-testid="results-container" data-sentry-component="Results" data-sentry-source-file="Results.tsx">
          <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-3">
            <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
              <div className="mb-1 text-center text-labels-small text-content-tertiary d-flex">
                Khoản lỗ cho phép của ngày hôm nay
                <Tooltip className="ml-1 text-content-secondary" title="Khoản lỗ cho phép của ngày hôm nay">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_17_307)">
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
                </Tooltip>
              </div>
              <div className="text-center text-buttons-large text-content-primary"><span>$500.67</span></div>
            </div>
            <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
              <div className="mb-1 text-center text-labels-small text-content-tertiary d-flex">
                Khoản lỗ tối đa cho phép
                <Tooltip className="ml-1 text-content-secondary" title="Khoản lỗ cho phép của ngày hôm nay">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_17_307)">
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
                </Tooltip>
              </div>
              <div className="text-center text-buttons-large text-content-primary"><span>$995.67</span></div>
            </div>
            <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
              <div className="mb-1 text-center text-labels-small text-content-tertiary d-flex">
                Lợi nhuận của ngày hôm nay
                <Tooltip className="ml-1 text-content-secondary" title="Khoản lỗ cho phép của ngày hôm nay">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_17_307)">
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
                </Tooltip>
              </div>
              <div className="text-center text-buttons-large text-content-primary"><span>$0.67</span></div>
            </div>
          </div>
        </div>
        <div className="d-flex column-767">
          <div className="_statistics_1na7g_54 mr-0 mt-3 md:mt-4 lg:mr-3 xl:pt-0">
            <div className="box-border flex min-h-[380px] w-full min-w-0 flex-col rounded bg-background-secondary" data-testid="statistics-container">
              <h6 className="m-0 p-3 text-headings-h6 md:p-4">Thống kê</h6>
              <div className="grid grid-cols-1 gap-3 px-3 pb-3 sm:grid-cols-2 md:px-4">
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">Vốn chủ sở hữu</div>
                  <div className="text-center text-buttons-large text-content-primary"><span>$9,995.72</span></div>
                </div>
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">Số dư tài khoản</div>
                  <div className="text-center text-buttons-large text-content-primary"><span>$9,995.00</span></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 px-3 pb-4 sm:grid-cols-3 md:px-4">
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">Tỉ lệ chiến thắng</div>
                  <div className="text-center text-buttons-large text-functional-success">42.86 %</div>
                </div>
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">Lợi nhuận trung bình</div>
                  <div className="text-center text-buttons-large text-functional-success"><span>$0.57</span></div>
                </div>
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">Khoản lỗ trung bình</div>
                  <div className="text-center text-buttons-large text-functional-danger"><span>-$1.65</span></div>
                </div>
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">Số lệnh</div>
                  <div className="text-center text-buttons-large text-content-primary">7</div>
                </div>
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">Số lô</div>
                  <div className="text-center text-buttons-large text-content-primary">0.10</div>
                </div>
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">Tỷ lệ Sharpe</div>
                  <div className="text-center text-buttons-large text-content-primary">–</div>
                </div>
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">RRR trung bình</div>
                  <div className="text-center text-buttons-large text-content-primary">0.34</div>
                </div>
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">Kỳ vọng</div>
                  <div className="text-center text-buttons-large text-content-primary"><span>-$0.70</span></div>
                </div>
                <div className="grid justify-center rounded bg-background-primary px-2.5 py-3" data-sentry-component="StatisticCell" data-sentry-source-file="StatisticCell.tsx">
                  <div className="mb-1 text-center text-labels-small text-content-tertiary">Hệ số lợi nhuận</div>
                  <div className="text-center text-buttons-large text-content-primary">0.26</div>
                </div>
              </div>
            </div>
          </div>
          <div className="_summary_1na7g_58 mt-3 md:mt-4 xl:mt-4 xl:pt-0">
            <div className="h-full w-full rounded bg-background-secondary" data-testid="daily-summary-container" data-sentry-component="DailySummary" data-sentry-source-file="DailySummary.tsx">
              <div className="box-border flex max-h-[380px] min-h-[380px] w-full min-w-0 flex-col overflow-y-hidden rounded-b">
                <div className="flex items-center justify-between p-4 pb-1">
                  <div className="flex items-center gap-1">
                    <h6 className="m-0 p-0 text-headings-h6">Tổng hợp hàng ngày</h6>
                    <Tooltip className="text-content-secondary" title="Thông tin">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-sentry-element="InfoIcon" data-sentry-source-file="DailySummary.tsx">
                        <g clipPath="url(#clip0_17_307)">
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
                    </Tooltip>
                  </div>
                  <div className="_container_4x09j_3 group-hover:bg-background-hover group-active:bg-background-primary">
                    <button type="button" aria-label="show-daily-summary-chart" className="_button_4x09j_27 _size-large_4x09j_57 _kind-with-border_4x09j_71" data-testid="display-daily-summary-chart-button">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_6_2798)">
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
                    </button>
                  </div>
                </div>
                <div className="overflow-y-auto bg-white-500">
                  <table className="_table_11ccc_13 _dailySummaryTable_v5c2k_3">
                    <thead>
                      <tr>
                        <th colSpan={1} style={{ width: 150, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                          <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">Ngày</div>
                        </th>
                        <th colSpan={1} style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                          <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">Các giao dịch</div>
                        </th>
                        <th colSpan={1} style={{ width: '150px', minWidth: '20px', maxWidth: '9.0072e15px' }}>
                          <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">Số lô</div>
                        </th>
                        <th colSpan={1} style={{ width: '150px', minWidth: '20px', maxWidth: '9.0072e15px' }}>
                          <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="text-right">Kết quả</div></div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="">
                        <td style={{ width: 150, minWidth: 20, maxWidth: Number.MAX_VALUE }}>
                          <div className="w-[100px] text-content-active"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">20 thg 6</span></div>
                        </td>
                        <td style={{ width: '150px', minWidth: '20px', maxWidth: 9.0072e15 }}><div className="text-labels-medium text-content-primary">7</div></td>
                        <td style={{ width: '150px', minWidth: '20px', maxWidth: 9.0072e15 }}><div className="text-labels-medium text-content-primary">0.1</div></td>
                        <td style={{ width: '150px', minWidth: 20, maxWidth: 9.0072e15 }}>
                          <div className="text-right text-labels-medium font-semibold text-functional-danger"><span>-$4.90</span></div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <div className="_chartContainer_1na7g_30">
          <div className="_chartWrapper_1na7g_30">
            <div className="_chartHeader_1na7g_30">
              <h6 className="_chartTitle_1na7g_30">Biểu đồ giao dịch</h6>
            </div>
            <div className="_chartContent_1na7g_30">
              <div className="_chartPlaceholder_1na7g_30">Chưa có dữ liệu</div>
            </div>
          </div>
        </div> */}

        <div className="_closedTrades_1na7g_30">
          <div role="radiogroup" aria-required="false" dir="ltr" aria-label="View density" data-sentry-element="RadioGroup.Root" data-sentry-source-file="ComponentsRootProvider.tsx" tabIndex={-1} style={{ outline: 'none' }}>
            <div dir="ltr" data-orientation="horizontal" data-sentry-element="Tabs.Root" data-sentry-source-file="ComponentsRootProvider.tsx">
              <div role="group" dir="ltr" data-sentry-element="ToggleGroup.Root" data-sentry-source-file="ComponentsRootProvider.tsx" tabIndex={-1} style={{ outline: 'none' }}>
                <div className="flex flex-col" data-testid="closed-trades-container">
                  <div className="_sectionHeaderItem_1aplf_3 px-3 sm:px-0">
                    <div className="_mainSectionContainer_1aplf_56">
                      <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6">Nhật ký giao dịch</h6></div>
                      <div></div>
                    </div>
                  </div>
                  <div className="_contentBoxTransitionWrapper_1aplf_90 _close_1aplf_106">
                    <div className="p-3 md:p-6"><div className="m-0 text-content-secondary"></div></div>
                  </div>
                  <div className="border-0 border-b border-solid border-separators-primary bg-background-secondary">
                    <div className="_tabContainer_1dcxo_29" data-sentry-component="PrimaryItemTabs" data-sentry-source-file="PrimaryItemTabs.tsx">
                      <div className="_tabListWrapper_1dcxo_65">
                        <div role="tablist" aria-orientation="horizontal" className="_tabList_1dcxo_65" data-sentry-element="Tabs.List" data-sentry-source-file="PrimaryItemTabs.tsx" tabIndex={0} data-orientation="horizontal" style={{ outline: 'none' }}>
                          <div>
                            <button
                              type="button"
                              role="tab"
                              aria-selected="true"
                              aria-controls="radix-«r6k»-content-CLOSED_TRADES"
                              data-state="active"
                              id="radix-«r6k»-trigger-CLOSED_TRADES"
                              className="text-labels-medium _tabItem_1dcxo_3 _activeTabItem_1dcxo_18"
                              data-sentry-element="Tabs.Trigger"
                              data-sentry-component="TabTrigger"
                              data-sentry-source-file="PrimaryItemTab.tsx"
                              tabIndex={-1}
                              data-orientation="horizontal"
                              data-radix-collection-item=""
                            >
                              Các giao dịch đã đóng
                            </button>
                          </div>
                          <div>
                            <button
                              type="button"
                              role="tab"
                              aria-selected="false"
                              aria-controls="radix-«r6k»-content-CHARTS"
                              data-state="inactive"
                              id="radix-«r6k»-trigger-CHARTS"
                              className="text-labels-medium _tabItem_1dcxo_3"
                              data-sentry-element="Tabs.Trigger"
                              data-sentry-component="TabTrigger"
                              data-sentry-source-file="PrimaryItemTab.tsx"
                              tabIndex={-1}
                              data-orientation="horizontal"
                              data-radix-collection-item=""
                            >
                              Biểu đồ
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mb-3 xl:mb-0">
                    <div className="gap-3 bg-background-secondary px-3 py-3 md:px-6 _grid_15g01_3">
                      <div className="_area_sort_15g01_57 flex flex-col gap-1">
                        <div className="text-labels-small font-semibold text-content-tertiary">Sắp xếp theo</div>
                        <div className="w-full css-dwi5zf-container" style={{ position: 'relative' }}>
                          <span id="react-select-47-live-region" className="css-7pg0cj-a11yText"></span><span aria-live="polite" aria-atomic="false" aria-relevant="additions text" role="log" className="css-7pg0cj-a11yText"></span>
                          <div className="css-vwm274-control py-4px" onClick={() => setShowSelectGDL(!isShowSelectGDL)}>
                            <div className="css-138nhis">
                              <div className="css-ca5q89-singleValue">Giờ đóng lệnh ↓</div>
                              <div className="css-1b33x7g" data-value="">
                                <input
                                  className=""
                                  autoCapitalize="none"
                                  autoComplete="off"
                                  autoCorrect="off"
                                  id="react-select-47-input"
                                  spellCheck={false}
                                  tabIndex={0}
                                  aria-autocomplete="list"
                                  aria-expanded="false"
                                  aria-haspopup="true"
                                  role="combobox"
                                  aria-activedescendant=""
                                  type="text"
                                  value=""
                                  style={{
                                    color: 'inherit',
                                    background: '0px center',
                                    opacity: 1,
                                    width: '100%',
                                    gridArea: '1 / 2',
                                    font: 'inherit',
                                    minWidth: '2px',
                                    border: 0,
                                    margin: 0,
                                    outline: 0,
                                    padding: 0,
                                  }}
                                />
                              </div>
                            </div>
                            <div className="css-yef67a">
                              <span className="css-1uei4ir-indicatorSeparator"></span>
                              <div className="css-q44c6n-indicatorContainer" aria-hidden="true">
                                <svg height="20" width="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="css-8mmkcg">
                                  <path
                                    d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0 0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z"
                                  ></path>
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div className={`list-options-pnl ${isShowSelectGDL ? 'active' : ''}`}>
                            <div className="one-option" onClick={() => setShowSelectGDL(!isShowSelectGDL)} style={{ fontSize: '10px' }}>Giờ đóng lệnh ↓</div>
                            <div className="one-option" onClick={() => setShowSelectGDL(!isShowSelectGDL)} style={{ fontSize: '10px' }}>Giờ đóng lệnh ↑</div>
                          </div>
                        </div>
                      </div>

                      <div className="_area_search_15g01_27 flex flex-col gap-1">
                        <div className="text-labels-small font-semibold text-content-tertiary">Tìm kiếm tag hoặc mã số giao dịch</div>
                        <div className="w-full css-dwi5zf-container">
                          <span id="react-select-15-live-region" className="css-7pg0cj-a11yText"></span><span aria-live="polite" aria-atomic="false" aria-relevant="additions text" role="log" className="css-7pg0cj-a11yText"></span>
                          <div className="css-135gybz-control">
                            <div className="css-138nhis">
                              <div className="css-1b33x7g" data-value="">
                                <input
                                  autoCapitalize="none"
                                  autoComplete="off"
                                  autoCorrect="off"
                                  id="react-select-15-input"
                                  spellCheck={false}
                                  tabIndex={0}
                                  aria-autocomplete="list"
                                  aria-haspopup="true"
                                  aria-activedescendant=""
                                  aria-describedby="react-select-15-placeholder"
                                  type="text"
                                  value=""
                                  placeholder='Key...'
                                  style={{
                                    color: 'rgb(38, 39, 41)',
                                    background: '0px center',
                                    opacity: 1,
                                    gridArea: '1 / 2',
                                    font: 'inherit',
                                    minWidth: '2px',
                                    fontSize: '10px',
                                    border: 0,
                                    margin: 0,
                                    outline: 0,
                                    padding: 0,
                                  }}
                                />
                              </div>
                            </div>
                            <div className="css-1rdphav">
                              <span className="css-1uei4ir-indicatorSeparator"></span>
                              <div className="relative h-[12px] w-[24px] d-flex align-items-center justify-content-center" data-sentry-component="CustomDropdownIndicator" data-sentry-source-file="SearchInput.tsx">
                                <svg width="12" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute" data-sentry-element="SearchIcon" data-sentry-source-file="SearchInput.tsx">
                                  <g clipPath="url(#clip0_22_192)">
                                    <path
                                      d="M23.6442 21.9141L19.0552 17.3252C20.5521 15.4479 21.3742 13.1288 21.3742 10.6871C21.3742 7.82822 20.2577 5.1411 18.2454 3.12883C16.2209 1.11656 13.546 0 10.6871 0C7.82822 0 5.1411 1.11656 3.12883 3.12883C-1.04295 7.30061 -1.04295 14.0736 3.12883 18.2454C5.15337 20.2699 7.82822 21.3742 10.6871 21.3742C13.1288 21.3742 15.4479 20.5521 17.3252 19.0552L21.9141 23.6442C22.1595 23.8896 22.4663 24 22.7853 24C23.1043 24 23.411 23.8773 23.6564 23.6442C24.1227 23.1656 24.1227 22.3926 23.6442 21.9141ZM4.8589 16.5153C1.64417 13.3006 1.64417 8.07362 4.8589 4.87117C6.41718 3.31288 8.4908 2.45399 10.6871 2.45399C12.8834 2.45399 14.9571 3.31288 16.5153 4.87117C18.0736 6.42945 18.9325 8.4908 18.9325 10.6994C18.9325 12.908 18.0736 14.9693 16.5153 16.5276C14.9571 18.0859 12.8957 18.9448 10.6871 18.9448C8.47853 18.9448 6.41718 18.0736 4.8589 16.5153Z"
                                      fill="currentColor"
                                    ></path>
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_22_192"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                  </defs>
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="_area_export_15g01_42 hidden xl:visible xl:block xl:h-auto xl:opacity-100">
                        <button
                          type="button"
                          className="_button_rcmwj_3 _type-primary_rcmwj_31 _kind-filled_rcmwj_31 _size-small_rcmwj_266"
                          aria-label="show-actions-dropdown-menu"
                          aria-haspopup="menu"
                          aria-expanded="false"
                          data-state="closed"
                          data-sentry-element="DropdownMenu.Trigger"
                          data-sentry-source-file="MultiActionButton.tsx"
                        >
                          <div className="flex items-center gap-2">
                            Xuất
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="" data-sentry-element="ArrowDownIcon" data-sentry-source-file="MultiActionButton.tsx">
                              <path d="M12.0001 13.4039L3.95121 6L1 8.71473L12 18.8333L23 8.71483L20.0488 6.0001L12.0001 13.4039Z" fill="currentColor"></path>
                            </svg>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div data-state="active" data-orientation="horizontal" role="tabpanel" aria-labelledby="radix-«r6k»-trigger-CLOSED_TRADES" id="radix-«r6k»-content-CLOSED_TRADES" tabIndex={0}>
                <div>
                  <div>
                    <div className="" data-sentry-component="TradesTable" data-sentry-source-file="TradesTable.tsx">
                      <table className="_table_11ccc_13 dn-1400">
                        <thead>
                          <tr>
                            <th colSpan={1} style={{ width: '100px', minWidth: '100px', maxWidth: '104px' }}>
                              <div
                                className="flex items-center gap-[4px] text-content-tertiary underline"
                                role="button"
                                aria-expanded="false"
                                aria-controls="radix-«r6s»"
                                data-sentry-element="Popover.Trigger"
                                data-sentry-source-file="FilterPopover.tsx"
                              >
                                <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><span className="">Lệnh</span></div>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="">
                                  <path
                                    d="M20.3333 3.66663H3.66667C3.22464 3.66663 2.80072 3.84222 2.48816 4.15478C2.17559 4.46734 2 4.89127 2 5.33329C2 5.77532 2.17559 6.19924 2.48816 6.5118C2.80072 6.82436 3.22464 6.99996 3.66667 6.99996H20.3333C20.7754 6.99996 21.1993 6.82436 21.5118 6.5118C21.8244 6.19924 22 5.77532 22 5.33329C22 4.89127 21.8244 4.46734 21.5118 4.15478C21.1993 3.84222 20.7754 3.66663 20.3333 3.66663Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M17 10.3333H7C6.55797 10.3333 6.13405 10.5089 5.82149 10.8215C5.50893 11.134 5.33333 11.558 5.33333 12C5.33333 12.442 5.50893 12.8659 5.82149 13.1785C6.13405 13.4911 6.55797 13.6667 7 13.6667H17C17.442 13.6667 17.8659 13.4911 18.1785 13.1785C18.4911 12.8659 18.6667 12.442 18.6667 12C18.6667 11.558 18.4911 11.134 18.1785 10.8215C17.8659 10.5089 17.442 10.3333 17 10.3333Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M13.6667 17H10.3333C9.89131 17 9.46738 17.1756 9.15482 17.4882C8.84226 17.8007 8.66667 18.2246 8.66667 18.6667C8.66667 19.1087 8.84226 19.5326 9.15482 19.8452C9.46738 20.1577 9.89131 20.3333 10.3333 20.3333H13.6667C14.1087 20.3333 14.5326 20.1577 14.8452 19.8452C15.1577 19.5326 15.3333 19.1087 15.3333 18.6667C15.3333 18.2246 15.1577 17.8007 14.8452 17.4882C14.5326 17.1756 14.1087 17 13.6667 17Z"
                                    fill="currentColor"
                                  ></path>
                                </svg>
                              </div>
                            </th>
                            <th colSpan={1} style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">Mở</div>
                            </th>
                            <th colSpan={1} style={{ width: '80px', minWidth: '80px', maxWidth: '80px' }}>
                              <div
                                className="flex items-center gap-[4px] text-content-tertiary underline"
                                role="button"
                                aria-expanded="false"
                                aria-controls="radix-«r6t»"
                                data-state="closed"
                                data-sentry-element="Popover.Trigger"
                                data-sentry-source-file="FilterPopover.tsx"
                              >
                                <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><span className="">Khối lượng</span></div>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="">
                                  <path
                                    d="M20.3333 3.66663H3.66667C3.22464 3.66663 2.80072 3.84222 2.48816 4.15478C2.17559 4.46734 2 4.89127 2 5.33329C2 5.77532 2.17559 6.19924 2.48816 6.5118C2.80072 6.82436 3.22464 6.99996 3.66667 6.99996H20.3333C20.7754 6.99996 21.1993 6.82436 21.5118 6.5118C21.8244 6.19924 22 5.77532 22 5.33329C22 4.89127 21.8244 4.46734 21.5118 4.15478C21.1993 3.84222 20.7754 3.66663 20.3333 3.66663Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M17 10.3333H7C6.55797 10.3333 6.13405 10.5089 5.82149 10.8215C5.50893 11.134 5.33333 11.558 5.33333 12C5.33333 12.442 5.50893 12.8659 5.82149 13.1785C6.13405 13.4911 6.55797 13.6667 7 13.6667H17C17.442 13.6667 17.8659 13.4911 18.1785 13.1785C18.4911 12.8659 18.6667 12.442 18.6667 12C18.6667 11.558 18.4911 11.134 18.1785 10.8215C17.8659 10.5089 17.442 10.3333 17 10.3333Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M13.6667 17H10.3333C9.89131 17 9.46738 17.1756 9.15482 17.4882C8.84226 17.8007 8.66667 18.2246 8.66667 18.6667C8.66667 19.1087 8.84226 19.5326 9.15482 19.8452C9.46738 20.1577 9.89131 20.3333 10.3333 20.3333H13.6667C14.1087 20.3333 14.5326 20.1577 14.8452 19.8452C15.1577 19.5326 15.3333 19.1087 15.3333 18.6667C15.3333 18.2246 15.1577 17.8007 14.8452 17.4882C14.5326 17.1756 14.1087 17 13.6667 17Z"
                                    fill="currentColor"
                                  ></path>
                                </svg>
                              </div>
                            </th>
                            <th colSpan={1} style={{ width: '120px', minWidth: '110px', maxWidth: '120px' }}>
                              <div
                                className="flex items-center gap-[4px] text-content-tertiary underline"
                                role="button"
                                aria-expanded="false"
                                aria-controls="radix-«r6u»"
                                data-state="closed"
                                data-sentry-element="Popover.Trigger"
                                data-sentry-source-file="FilterPopover.tsx"
                              >
                                <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><span className="">Mã</span></div>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="">
                                  <path
                                    d="M20.3333 3.66663H3.66667C3.22464 3.66663 2.80072 3.84222 2.48816 4.15478C2.17559 4.46734 2 4.89127 2 5.33329C2 5.77532 2.17559 6.19924 2.48816 6.5118C2.80072 6.82436 3.22464 6.99996 3.66667 6.99996H20.3333C20.7754 6.99996 21.1993 6.82436 21.5118 6.5118C21.8244 6.19924 22 5.77532 22 5.33329C22 4.89127 21.8244 4.46734 21.5118 4.15478C21.1993 3.84222 20.7754 3.66663 20.3333 3.66663Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M17 10.3333H7C6.55797 10.3333 6.13405 10.5089 5.82149 10.8215C5.50893 11.134 5.33333 11.558 5.33333 12C5.33333 12.442 5.50893 12.8659 5.82149 13.1785C6.13405 13.4911 6.55797 13.6667 7 13.6667H17C17.442 13.6667 17.8659 13.4911 18.1785 13.1785C18.4911 12.8659 18.6667 12.442 18.6667 12C18.6667 11.558 18.4911 11.134 18.1785 10.8215C17.8659 10.5089 17.442 10.3333 17 10.3333Z"
                                    fill="currentColor"
                                  ></path>
                                  <path
                                    d="M13.6667 17H10.3333C9.89131 17 9.46738 17.1756 9.15482 17.4882C8.84226 17.8007 8.66667 18.2246 8.66667 18.6667C8.66667 19.1087 8.84226 19.5326 9.15482 19.8452C9.46738 20.1577 9.89131 20.3333 10.3333 20.3333H13.6667C14.1087 20.3333 14.5326 20.1577 14.8452 19.8452C15.1577 19.5326 15.3333 19.1087 15.3333 18.6667C15.3333 18.2246 15.1577 17.8007 14.8452 17.4882C14.5326 17.1756 14.1087 17 13.6667 17Z"
                                    fill="currentColor"
                                  ></path>
                                </svg>
                              </div>
                            </th>
                            <th colSpan={1} style={{ width: '216px', minWidth: '200px', maxWidth: '216px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">PnL</div>
                            </th>
                            <th colSpan={1} style={{ width: '100px', minWidth: '100px', maxWidth: '100px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">Số píp</div>
                            </th>
                            <th colSpan={1} style={{ width: '132px', minWidth: '132px', maxWidth: '132px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">Thời lượng</div>
                            </th>
                            <th colSpan={1} style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                              <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"></div>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td style={{ width: '100px', minWidth: '100px', maxWidth: '104px' }}>
                              <div>
                                <div className="flex"><button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-labels-medium text-content-primary">258937104</button></div>
                                <div className="flex items-center capitalize _buyIcon_1le52_53" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon">
                                    <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
                                  </svg>
                                  <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium">buy</span>
                                </div>
                              </div>
                            </td>
                            <td style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}><div className="text-labels-medium text-content-primary">20 thg 6 2025 19:29:55</div></td>
                            <td style={{ width: '80px', minWidth: '80px', maxWidth: '80px' }}><div className="text-labels-medium text-content-primary">0.01</div></td>
                            <td style={{ width: '120px', minWidth: '110px', maxWidth: '120px' }}><div className="text-labels-medium text-content-primary">AUDJPY</div></td>
                            <td style={{ width: '216px', minWidth: '200px', maxWidth: '216px' }}>
                              <div
                                className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium"
                                data-sentry-component="BoxValueCell"
                                data-sentry-source-file="BoxValueCell.tsx"
                              >
                                <span className="text-functional-danger">
                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-$0.71</span></span>
                                </span>
                              </div>
                            </td>
                            <td style={{ width: '100px', minWidth: '100px', maxWidth: '100px' }}>
                              <div
                                className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium"
                                data-sentry-component="BoxValueCell"
                                data-sentry-source-file="BoxValueCell.tsx"
                              >
                                <span className="text-functional-danger">-10.4</span>
                              </div>
                            </td>
                            <td style={{ width: '132px', minWidth: '132px', maxWidth: '132px' }}>
                              <div
                                className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium"
                                data-sentry-component="BoxValueCell"
                                data-sentry-source-file="BoxValueCell.tsx"
                              >
                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">01:00:03</span>
                              </div>
                            </td>
                            <td style={{ width: '112px', minWidth: '112px', maxWidth: '112px' }}>
                              <div className="flex w-full items-center justify-end gap-[10px] xl:grid 2xl:flex" data-sentry-component="ActionCell" data-sentry-source-file="ActionCell.tsx">
                                <a
                                  href="/live-metrix/1510971109/trade-chart/258937104"
                                  target="_blank"
                                  className="_iconButton_1le52_72"
                                  rel="noreferrer"
                                  aria-label="open-closed-trader-in-new-tab"
                                  data-sentry-component="TradeChartTabIcon"
                                  data-sentry-source-file="ActionCell.tsx"
                                >
                                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-sentry-element="NewTabIcon" data-sentry-source-file="ActionCell.tsx">
                                    <g clipPath="url(#clip0_119_13)">
                                      <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M21.5536 4.12064L9.6132 15.7303L7.90162 13.9749L19.7599 2.44506H13.9568V0H24.0038V9.7972H21.5536V4.12064ZM10.6097 3.64755V6.14965H2.5029V21.4979H17.849V14.7043H20.3519V22.7519C20.3519 23.4415 19.7892 24 19.1034 24H1.24848C0.562659 24 0 23.4415 0 22.7519V4.90152C0 4.2062 0.562659 3.64755 1.24848 3.64755H10.6097Z"
                                        fill="currentColor"
                                      ></path>
                                    </g>
                                    <defs>
                                      <clipPath id="clip0_119_13"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                    </defs>
                                  </svg>
                                </a>
                                <button type="button" aria-label="open-trade-detail" className="_iconButton_1ljpm_11 _buttonSizeLarge_1ljpm_43 text-content-primary" data-sentry-component="Expander" data-sentry-source-file="Expander.tsx">
                                  <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="_transition_1ljpm_7" data-sentry-element="ChevronDownIcon" data-sentry-source-file="Expander.tsx">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
                                  </svg>
                                </button>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="_mobileContainer_nes5f_3" data-sentry-component="MobileList" data-sentry-source-file="MobileList.tsx">
                        <div>
                          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            <div className="w-full">
                              <div className="item">
                                <div className="_card_1w24f_3" data-testid="open-trade-260227789" data-sentry-component="MobileCard" data-sentry-source-file="MobileCard.tsx">
                                  <div className="_titleRow_1w24f_13">
                                    <div className="w-full text-headings-headline text-content-primary">
                                      <div className="flex w-full items-center justify-between">
                                        <div>Mã số giao dịch <button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-content-primary text-headings-headline">260227789</button></div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16">
                                        <span className="text-labels-tiny text-content-tertiary">Lệnh:</span>
                                        <span className="text-labels-tiny" data-testid="open-trade-type">
                                          <div className="flex items-center capitalize _buyIcon_1le52_53" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="buy-icon">
                                              <path d="M7.02833 2L7.02833 4.83487L17.1558 4.83487L2 20.0014L4.01134 22L19.1671 6.83345L19.1671 16.9823L22 16.9823L22 2L7.02833 2Z" fill="currentColor"></path>
                                            </svg>
                                            <span className="_buyIcon_1le52_53 ml-2 text-labels-tiny md:text-labels-medium">buy</span>
                                          </div>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div></div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Khối lượng:</span><span className="text-labels-tiny" data-testid="open-trade-volume">0.01</span></div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Mã:</span><span className="text-labels-tiny" data-testid="open-trade-symbol">AUDNZD</span></div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="grip gap-1 border-0 border-b-[1px] border-solid border-separators-primary p-3">
                                      <span className="text-labels-medium text-content-secondary">PnL</span>
                                      <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                        <span className="text-functional-success">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.07</span></span>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="flex gap-2 p-3">
                                      <div className="w-full">
                                        <span className="text-labels-medium text-content-secondary">Số píp</span>
                                        <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                          <span className="text-functional-success">1.1</span>
                                        </div>
                                      </div>
                                      <div className="w-full">
                                        <span className="text-labels-medium text-content-secondary">Thời lượng</span>
                                        <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                          <span><span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">13:43:06</span></span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {isShowTrade && (
                                    <div className="m-3 mt-0">
                                      <div className="mb-3 rounded-[4px] bg-background-primary px-4 py-3 xl:py-6">
                                        <div className="_tradeSections_1jkqp_16">
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M10.2991 7.9704H8.0574V4.89698H12.9426V2.84804H8.0574V0H5.9426V2.85828H3.70091C1.66012 2.85828 0 4.4667 0 6.44394C0 8.42117 1.66012 10.0296 3.70091 10.0296H5.9426V13.103H1.0574V15.152H5.9426V18H8.0574V15.152H10.2991C12.3399 15.152 14 13.5435 14 11.5663C14 9.58907 12.3399 7.9704 10.2991 7.9704ZM3.70091 7.9704C2.82326 7.9704 2.1148 7.28401 2.1148 6.43369C2.1148 5.58338 2.82326 4.89698 3.70091 4.89698H5.9426V7.9704H3.70091ZM10.2991 13.0928H8.0574V10.0194H10.2991C11.1767 10.0194 11.8852 10.7057 11.8852 11.5561C11.8852 12.4064 11.1767 13.0928 10.2991 13.0928Z"
                                                    fill="currentColor"
                                                  ></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Giá đóng lệnh</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Lệnh</span><span className="flex-1 text-labels-small text-content-primary"><span className="text-content-primary">BUY</span></span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08045</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Đóng</span><span className="flex-1 text-labels-small text-content-primary"><span>-</span></span>
                                            </div>
                                            <div className="_currentSubSection_1jkqp_42">
                                              <div className="mb-2"><span>Hiện tại</span></div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Bid</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08062</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Ask</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08072</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Spread</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">0,00010</span></span>
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M13.157 0H2.84297C1.27509 0 0 1.24233 0 2.76994V13.3067C0 13.6472 0.188902 13.9509 0.491146 14.1166L7.54663 17.8896C7.68831 17.9632 7.84888 18 8 18C8.16056 18 8.31169 17.9632 8.45336 17.8896L15.5089 14.1166C15.8111 13.9509 16 13.6472 16 13.3067V2.76994C16 1.24233 14.7249 0 13.157 0ZM14.111 12.773L8 16.0399L1.88902 12.773V2.76994C1.88902 2.2546 2.31405 1.84049 2.84297 1.84049H13.157C13.686 1.84049 14.111 2.2546 14.111 2.76994V12.773Z"
                                                    fill="currentColor"
                                                  ></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Quản lý giao dịch</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Cắt Lỗ</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07575</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">SL Pips</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-47.0</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Chốt Lời</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08289</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">TP Pips</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">24.4</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-check-circle" viewBox="0 0 16 16">
                                                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"></path>
                                                  <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Kết quả</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận gộp</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Phí qua đêm</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Phí hoa hồng</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận ròng</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M13.2839 4.96012L14.074 3.95706L12.4839 2.86196L11.6444 3.92025C10.8345 3.53374 9.93576 3.26687 8.98762 3.15644V1.84049H11.4567V0H4.54319V1.84049H7.01232V3.15644C3.06172 3.61656 0 6.7454 0 10.546C0 14.6595 3.58517 18 7.99997 18C12.4148 18 15.9999 14.6595 15.9999 10.546C16.0098 8.31902 14.953 6.32209 13.2839 4.96012ZM8.00984 16.1595C4.69134 16.1595 1.98518 13.638 1.98518 10.546C1.98518 7.45399 4.69134 4.93252 8.00984 4.93252C11.3283 4.93252 14.0345 7.45399 14.0345 10.546C14.0345 13.6472 11.3283 16.1595 8.00984 16.1595Z"
                                                    fill="currentColor"
                                                  ></path>
                                                  <path d="M8.75003 9.85586V6.30371H7.26855V10.5552C7.26855 10.9325 7.60436 11.2454 8.00929 11.2454H12.5722V9.86506H8.75003V9.85586Z" fill="currentColor"></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Thời gian</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span>
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 03:43:48</span></span>
                                                </span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Đã đóng</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span><span>-</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                  <g clipPath="url(#clip0_6_2798)">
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
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Thống kê giao dịch</span>
                                              <span data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                  <g clipPath="url(#clip0_17_307)">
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
                                            </div>
                                            <div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MAE pip</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-18.0</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MAE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07865</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MAE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span>
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 09:50:01</span></span>
                                                  </span>
                                                </span>
                                              </div>
                                            </div>
                                            <div className="pt-[10px]">
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MFE pip</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">4.0</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MFE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08085</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MFE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span>
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 04:26:33</span></span>
                                                  </span>
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                  <div>
                                    <div className="border-0 border-t-[1px] border-solid border-separators-primary">
                                      <button type="button" className="flex w-full justify-center border-none bg-transparent py-2">
                                        <div className="_showMoreWrapper_1v83m_3" data-testid="show-more-wrapper" data-sentry-component="ShowMore" data-sentry-source-file="ShowMore.tsx">
                                          <span className="text-labels-small" onClick={() => setShowTrade(!isShowTrade)}> {isShowTrade ? "Ẩn bớt" : "Hiển thị thêm"}</span>
                                          <span>
                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={isShowTrade ? "_rotatedIcon_1v83m_14" : ""} data-sentry-element="ChevronDownIcon" data-sentry-source-file="ShowMore.tsx">
                                              <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
                                            </svg>
                                          </span>
                                        </div>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="w-full">
                              <div className="item">
                                <div className="_card_1w24f_3" data-testid="open-trade-260227755" data-sentry-component="MobileCard" data-sentry-source-file="MobileCard.tsx">
                                  <div className="_titleRow_1w24f_13">
                                    <div className="w-full text-headings-headline text-content-primary">
                                      <div className="flex w-full items-center justify-between">
                                        <div>Mã số giao dịch <button type="button" className="max-w-[100px] truncate border-none bg-transparent p-0 text-content-primary text-headings-headline">260227755</button></div>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16">
                                        <span className="text-labels-tiny text-content-tertiary">Lệnh:</span>
                                        <span className="text-labels-tiny" data-testid="open-trade-type">
                                          <div className="flex items-center capitalize _sellIcon_1le52_57" data-sentry-component="TradeTypeCell" data-sentry-source-file="TradeTypeCell.tsx">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[12px] lg:size-[16px]" data-testid="sell-icon">
                                              <path d="M7.02833 22.0002L7.02833 19.1654L17.1558 19.1654L2 3.99883L4.01133 2.00024L19.1671 17.1668L19.1671 7.01796L22 7.01796L22 22.0002L7.02833 22.0002Z" fill="currentColor"></path>
                                            </svg>
                                            <span className="_sellIcon_1le52_57 ml-2 text-labels-tiny md:text-labels-medium">sell</span>
                                          </div>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div></div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Khối lượng:</span><span className="text-labels-tiny" data-testid="open-trade-volume">0.01</span></div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="_innerRecordRow_16bu2_3" data-sentry-component="MobileLabelValueRow" data-sentry-source-file="MobileLabelValueRow.tsx">
                                      <div className="_mobileLabelValueWrapper_16bu2_16"><span className="text-labels-tiny text-content-tertiary">Mã:</span><span className="text-labels-tiny" data-testid="open-trade-symbol">GBPUSD</span></div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="grip gap-1 border-0 border-b-[1px] border-solid border-separators-primary p-3">
                                      <span className="text-labels-medium text-content-secondary">PnL</span>
                                      <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                        <span className="text-functional-danger">
                                          <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>-$7.34</span></span>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="flex gap-2 p-3">
                                      <div className="w-full">
                                        <span className="text-labels-medium text-content-secondary">Số píp</span>
                                        <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                          <span className="text-functional-danger">-73.4</span>
                                        </div>
                                      </div>
                                      <div className="w-full">
                                        <span className="text-labels-medium text-content-secondary">Thời lượng</span>
                                        <div className="flex items-center justify-center rounded-[4px] bg-background-primary py-2 text-buttons-large xl:py-1 xl:text-labels-medium" data-sentry-component="BoxValueCell" data-sentry-source-file="BoxValueCell.tsx">
                                          <span><span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx">13:43:24</span></span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  {isShowTrade1 && (
                                    <div className="m-3 mt-0">
                                      <div className="mb-3 rounded-[4px] bg-background-primary px-4 py-3 xl:py-6">
                                        <div className="_tradeSections_1jkqp_16">
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M10.2991 7.9704H8.0574V4.89698H12.9426V2.84804H8.0574V0H5.9426V2.85828H3.70091C1.66012 2.85828 0 4.4667 0 6.44394C0 8.42117 1.66012 10.0296 3.70091 10.0296H5.9426V13.103H1.0574V15.152H5.9426V18H8.0574V15.152H10.2991C12.3399 15.152 14 13.5435 14 11.5663C14 9.58907 12.3399 7.9704 10.2991 7.9704ZM3.70091 7.9704C2.82326 7.9704 2.1148 7.28401 2.1148 6.43369C2.1148 5.58338 2.82326 4.89698 3.70091 4.89698H5.9426V7.9704H3.70091ZM10.2991 13.0928H8.0574V10.0194H10.2991C11.1767 10.0194 11.8852 10.7057 11.8852 11.5561C11.8852 12.4064 11.1767 13.0928 10.2991 13.0928Z"
                                                    fill="currentColor"
                                                  ></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Giá đóng lệnh</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Lệnh</span><span className="flex-1 text-labels-small text-content-primary"><span className="text-content-primary">BUY</span></span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08045</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Đóng</span><span className="flex-1 text-labels-small text-content-primary"><span>-</span></span>
                                            </div>
                                            <div className="_currentSubSection_1jkqp_42">
                                              <div className="mb-2"><span>Hiện tại</span></div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Bid</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08062</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Ask</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08072</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Spread</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">0,00010</span></span>
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M13.157 0H2.84297C1.27509 0 0 1.24233 0 2.76994V13.3067C0 13.6472 0.188902 13.9509 0.491146 14.1166L7.54663 17.8896C7.68831 17.9632 7.84888 18 8 18C8.16056 18 8.31169 17.9632 8.45336 17.8896L15.5089 14.1166C15.8111 13.9509 16 13.6472 16 13.3067V2.76994C16 1.24233 14.7249 0 13.157 0ZM14.111 12.773L8 16.0399L1.88902 12.773V2.76994C1.88902 2.2546 2.31405 1.84049 2.84297 1.84049H13.157C13.686 1.84049 14.111 2.2546 14.111 2.76994V12.773Z"
                                                    fill="currentColor"
                                                  ></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Quản lý giao dịch</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Cắt Lỗ</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07575</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">SL Pips</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-47.0</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Chốt Lời</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08289</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">TP Pips</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">24.4</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-check-circle" viewBox="0 0 16 16">
                                                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"></path>
                                                  <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Kết quả</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận gộp</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Phí qua đêm</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Phí hoa hồng</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.00</span></span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Lợi nhuận ròng</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span>$0.10</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                  <path
                                                    d="M13.2839 4.96012L14.074 3.95706L12.4839 2.86196L11.6444 3.92025C10.8345 3.53374 9.93576 3.26687 8.98762 3.15644V1.84049H11.4567V0H4.54319V1.84049H7.01232V3.15644C3.06172 3.61656 0 6.7454 0 10.546C0 14.6595 3.58517 18 7.99997 18C12.4148 18 15.9999 14.6595 15.9999 10.546C16.0098 8.31902 14.953 6.32209 13.2839 4.96012ZM8.00984 16.1595C4.69134 16.1595 1.98518 13.638 1.98518 10.546C1.98518 7.45399 4.69134 4.93252 8.00984 4.93252C11.3283 4.93252 14.0345 7.45399 14.0345 10.546C14.0345 13.6472 11.3283 16.1595 8.00984 16.1595Z"
                                                    fill="currentColor"
                                                  ></path>
                                                  <path d="M8.75003 9.85586V6.30371H7.26855V10.5552C7.26855 10.9325 7.60436 11.2454 8.00929 11.2454H12.5722V9.86506H8.75003V9.85586Z" fill="currentColor"></path>
                                                </svg>
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Thời gian</span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Mở</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span>
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 03:43:48</span></span>
                                                </span>
                                              </span>
                                            </div>
                                            <div className="flex pb-2">
                                              <span className="flex-1 text-labels-small text-content-tertiary">Đã đóng</span>
                                              <span className="flex-1 text-labels-small text-content-primary">
                                                <span><span>-</span></span>
                                              </span>
                                            </div>
                                          </div>
                                          <div data-sentry-component="DetailSectionWrapper" data-sentry-source-file="DetailSectionWrapper.tsx">
                                            <div className="flex items-center gap-1 pb-[10px]">
                                              <span className="text-content-primary">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                  <g clipPath="url(#clip0_6_2798)">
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
                                              </span>
                                              <span className="text-headings-headline text-content-primary">Thống kê giao dịch</span>
                                              <span data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                  <g clipPath="url(#clip0_17_307)">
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
                                            </div>
                                            <div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MAE pip</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">-18.0</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MAE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,07865</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MAE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span>
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 09:50:01</span></span>
                                                  </span>
                                                </span>
                                              </div>
                                            </div>
                                            <div className="pt-[10px]">
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MFE pip</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="FormattedPips" data-sentry-source-file="FormattedPips.tsx">4.0</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">MFE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="LocalizedSymbolWithoutCurrency" data-sentry-source-file="LocalizedSymbolWithoutCurrency.tsx">1,08085</span></span>
                                                </span>
                                              </div>
                                              <div className="flex pb-2">
                                                <span className="flex-1 text-labels-small text-content-tertiary">Thời gian MFE</span>
                                                <span className="flex-1 text-labels-small text-content-primary">
                                                  <span>
                                                    <span data-sentry-component="TradeValue" data-sentry-source-file="TradeValue.tsx"><span data-sentry-component="DateWithPlatformOffset" data-sentry-source-file="DateWithPlatformOffset.tsx">24 thg 6 2025 04:26:33</span></span>
                                                  </span>
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                  <div>
                                    <div className="border-0 border-t-[1px] border-solid border-separators-primary">
                                      <button type="button" className="flex w-full justify-center border-none bg-transparent py-2">
                                        <div className="_showMoreWrapper_1v83m_3" data-testid="show-more-wrapper" data-sentry-component="ShowMore" data-sentry-source-file="ShowMore.tsx">
                                          <span className="text-labels-small" onClick={() => setShowTrade1(!isShowTrade1)}> {isShowTrade1 ? "Ẩn bớt" : "Hiển thị thêm"}</span>
                                          <span>
                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={isShowTrade1 ? "_rotatedIcon_1v83m_14" : ""} data-sentry-element="ChevronDownIcon" data-sentry-source-file="ShowMore.tsx">
                                              <path fillRule="evenodd" clipRule="evenodd" d="M6.00005 4.53851L1.60976 0.5L0 1.98077L4.3903 6.01929L6 7.5L6.00005 7.50006L12.0001 1.98082L10.3903 0.500053L6.00005 4.53851Z" fill="currentColor"></path>
                                            </svg>
                                          </span>
                                        </div>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="_sectionHeaderItem_1aplf_3 _statsTitle_12n6c_62 px-3 sm:px-0">
          <div className="_mainSectionContainer_1aplf_56">
            <div className="_itemTitleWrapper_1aplf_32"><h6 className="_itemTitle_1aplf_17 text-headings-h6">Lịch kinh tế</h6></div>
            <div></div>
          </div>
        </div>

        <div>
          <div id="economicalCalendarEventsList" data-sentry-component="DayCardLite" data-sentry-source-file="DayCardLite.tsx">
            <div id="2025-06-24" className="relative flex flex-col border border-solid !border-border-secondary bg-background-secondary md:rounded _dayCardLite_1hlel_3">
              <div className="z-[1] flex max-h-[544px] flex-col overflow-y-auto _dayCardLiteScroll_1hlel_56">
                <table className="_table_11ccc_13 _eventsTableLite_1hlel_23">
                  <thead>
                    <tr>
                      <th colSpan={1} style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="flex flex-col justify-end h-[88px] pb-[12px]">Mô tả:</div></div>
                      </th>
                      <th colSpan={1} style={{ width: 108, minWidth: 100, maxWidth: 108 }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="flex flex-col justify-end h-[88px] pb-[12px]">Công cụ:</div></div>
                      </th>
                      <th colSpan={1} style={{ width: 108, minWidth: 108, maxWidth: 108 }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx"><div className="flex flex-col justify-end h-[88px] pb-[12px]">Ngày:</div></div>
                      </th>
                      <th colSpan={1} style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                          <div className="flex flex-col justify-end text-right h-[88px] pb-[12px]">Hiện tại:</div>
                        </div>
                      </th>
                      <th colSpan={1} style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                          <div className="flex flex-col justify-end text-right h-[88px] pb-[12px]">Dự báo:</div>
                        </div>
                      </th>
                      <th colSpan={1} style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                          <div className="flex flex-col justify-end text-right h-[88px] pb-[12px]">Trước:</div>
                        </div>
                      </th>
                      <th colSpan={1} style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}>
                        <div className="select-none text-headings-headline text-content-tertiary" data-sentry-component="HeaderWrapper" data-sentry-source-file="Table.tsx">
                          <div className="flex flex-col justify-end text-right h-[88px] pb-[12px]">Hoạt động:</div>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-background-hover opacity-50">
                      <td style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                        <div className="flex items-center gap-2" data-sentry-component="EventDetailsCell" data-sentry-source-file="EventDetailsCell.tsx">
                          <div data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect y="12" width="4.66667" height="4" rx="1" fill="#0EB8CF"></rect>
                              <rect x="5.66406" y="6" width="4.66667" height="10" rx="1" fill="#EAEAEA"></rect>
                              <rect x="11.3359" width="4.66667" height="16" rx="1" fill="#EAEAEA"></rect>
                            </svg>
                          </div>
                          <div className="flex flex-col">
                            <div className="max-w-[240px] text-body-small text-content-secondary">MPC Member Greene Speaks</div>
                            <div className="flex gap-3"><div className="flex items-center gap-2"></div></div>
                          </div>
                        </div>
                      </td>
                      <td style={{ width: 108, minWidth: 100, maxWidth: 108 }}>
                        <div className="flex items-center gap-[10px]">
                          <div className="_tabActionDefaultFlag_1581y_16 relative flex"><img alt="GBP flag" loading="lazy" src="https://cdn.ftmo.com/static/react/prod/script/static/3af9/Dc1OSEFs/GBP.svg" /></div>
                          <div className="text-labels-medium text-functional-success">GBP</div>
                        </div>
                      </td>
                      <td style={{ width: 108, minWidth: 108, maxWidth: 108 }}>
                        <div className="w-[100px] text-content-active">
                          <div className="flex flex-col" data-sentry-component="DateCell" data-sentry-source-file="DateCell.tsx">
                            <div className="text-labels-small text-content-secondary"><span className="font-bold">16:30</span> 24 thg 6</div>
                            <div><div className="text-labels-small text-content-tertiary">Đã hết hạn</div></div>
                          </div>
                        </div>
                      </td>
                      <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-medium text-content-primary">-</div></td>
                      <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-small text-content-primary">-</div></td>
                      <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-small text-content-primary">-</div></td>
                      <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}>
                        <div className="flex h-full items-center justify-end">
                          <div role="button" className="h-6 w-6 cursor-pointer border-none p-0 text-content-tertiary hover:bg-transparent" data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                            <svg width="16" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_6_2797)">
                                <path d="M8.31433 12.3436H5.79464V19.3374H8.31433V12.3436Z" fill="currentColor"></path>
                                <path d="M13.2527 14.7975H10.733V19.3374H13.2527V14.7975Z" fill="currentColor"></path>
                                <path d="M18.205 17.2515H15.6853V19.3374H18.205V17.2515Z" fill="currentColor"></path>
                                <path
                                  d="M20.2205 2.31902H19.2252V1.22699C19.2252 0.552147 18.6583 0 17.9654 0C17.2724 0 16.7055 0.552147 16.7055 1.22699V2.31902H7.2189V1.22699C7.2189 0.552147 6.65197 0 5.95905 0C5.26614 0 4.69921 0.552147 4.69921 1.22699V2.31902H3.77953C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77953 24H20.2205C22.2992 24 24 22.3436 24 20.319V6C24 3.97546 22.2992 2.31902 20.2205 2.31902ZM3.77953 4.77301H20.2205C20.9134 4.77301 21.4803 5.32515 21.4803 6V7.98773H2.51969V6C2.51969 5.32515 3.08661 4.77301 3.77953 4.77301ZM20.2205 21.546H3.77953C3.08661 21.546 2.51969 20.9939 2.51969 20.319V9.84049H21.4803V20.3313C21.4803 21.0061 20.9134 21.546 20.2205 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2797"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr className="_restrictedRow_ctp7s_3 bg-symbol-badge-danger-opacity opacity-50">
                      <td style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                        <div className="flex items-center gap-2" data-sentry-component="EventDetailsCell" data-sentry-source-file="EventDetailsCell.tsx">
                          <div data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect y="12" width="4.66667" height="4" rx="1" fill="#FF3648"></rect>
                              <rect x="5.66406" y="6" width="4.66667" height="10" rx="1" fill="#FF3648"></rect>
                              <rect x="11.3359" width="4.66667" height="16" rx="1" fill="#FF3648"></rect>
                            </svg>
                          </div>
                          <div className="flex flex-col">
                            <div className="max-w-[240px] text-body-small text-content-secondary">CPI m/m</div>
                            <div className="flex gap-3">
                              <div className="flex shrink-0 cursor-help items-center gap-1 text-functional-danger" data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                                  <g clipPath="url(#clip0_6_2812)">
                                    <path
                                      d="M23.3149 15.9188L14.9799 2.65149C14.326 1.6207 13.2176 1 11.9984 1C10.7792 1 9.65969 1.6207 9.01683 2.65149L0.681837 15.9188C-0.182699 17.3043 -0.227035 18.9779 0.559915 20.4077C1.34686 21.8375 2.79883 22.691 4.42815 22.691H19.5908C21.2201 22.691 22.6721 21.8375 23.459 20.4077C24.2238 18.9779 24.1795 17.3043 23.3149 15.9188ZM21.4972 19.3326C21.1093 20.042 20.3888 20.4631 19.5686 20.4631H4.40597C3.59686 20.4631 2.87642 20.042 2.47741 19.3326C2.08947 18.6232 2.11164 17.7919 2.54391 17.0937L10.8789 3.82637C11.1228 3.43844 11.5329 3.21676 11.9873 3.21676C12.4528 3.21676 12.8518 3.43844 13.0957 3.82637L21.4307 17.0937C21.863 17.7919 21.8851 18.6232 21.4972 19.3326Z"
                                      fill="currentColor"
                                    ></path>
                                    <path d="M13.094 8.89164H10.8773V14.5444H13.094V8.89164Z" fill="currentColor"></path>
                                    <path
                                      d="M11.2114 16.5506C11.0008 16.7612 10.89 17.0383 10.89 17.3375C10.89 17.6368 11.0119 17.9139 11.2114 18.1245C11.422 18.3351 11.6991 18.4459 11.9984 18.4459C12.2865 18.4459 12.5747 18.324 12.7853 18.1245C12.9959 17.9139 13.1067 17.6368 13.1067 17.3375C13.1067 17.0493 12.9848 16.7612 12.7853 16.5506C12.3641 16.1405 11.6215 16.1405 11.2114 16.5506Z"
                                      fill="currentColor"
                                    ></path>
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_6_2812"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                  </defs>
                                </svg>
                                <div className="text-xs font-semibold underline underline-offset-auto">Sự kiện bị hạn chế</div>
                              </div>
                              <div className="flex items-center gap-2">
                                <a href="https://www.youtube.com/watch?v=9pF1BGhcQAk" className="leading-xs text-functional-danger" target="_blank" rel="noreferrer">
                                  <svg width="16" height="12" viewBox="0 0 66 49" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                      d="M64.2491 10.3701C63.4007 3.02807 59.0173 2.17545 55.2467 1.51229C51.4761 0.849142 33 0.612305 33 0.612305C33 0.612305 14.5711 0.801774 10.7534 1.51229C6.9356 2.17545 2.5994 3.02807 1.75101 10.3701C1.09116 16.1964 0.76123 20.5068 0.76123 24.3437C0.76123 28.1805 1.09116 32.4909 1.75101 38.3172C2.5994 45.6592 6.98273 46.5119 10.7534 47.175C14.524 47.8382 33 48.075 33 48.075C33 48.075 51.4289 47.8855 55.2467 47.175C59.0173 46.5119 63.4007 45.6592 64.2491 38.3172C64.9089 32.4909 65.2388 28.1805 65.2388 24.3437C65.2388 20.5068 64.9089 16.1964 64.2491 10.3701ZM25.2703 35.0962V13.5911L42.7094 24.3437L25.2703 35.0962Z"
                                      fill="currentColor"
                                    ></path>
                                  </svg>
                                </a>
                                <a href="https://ftmo.com/en/economic-calendar-inflation-can-be-tricky/" className="leading-xs text-content-tertiary" target="_blank" rel="noreferrer">
                                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_6_2784)">
                                      <path
                                        d="M22.9021 1H5.70906C5.41262 1 5.13815 1.11997 4.92955 1.31629C4.72095 1.52352 4.61116 1.79618 4.61116 2.09066V10.6524C1.98719 11.1541 0 13.4554 0 16.2147V18.9632C0 20.8282 1.52607 22.3442 3.40348 22.3442C5.28088 22.3442 6.80695 20.8282 6.80695 18.9741V3.18132H21.8042V18.9523C21.8042 19.6176 21.2553 20.1629 20.5855 20.1629H10.1775C9.57365 20.1629 9.0796 20.6537 9.0796 21.2536C9.0796 21.8534 9.57365 22.3442 10.1775 22.3442H20.5855C22.4629 22.3442 24 20.8282 24 18.9523V2.09066C24 1.4908 23.5059 1 22.9021 1ZM4.61116 18.9523C4.61116 19.6176 4.07319 20.152 3.40348 20.152C2.73376 20.152 2.19579 19.6176 2.19579 18.9523V16.2038C2.19579 14.6551 3.20585 13.3463 4.61116 12.8882V18.9523Z"
                                        fill="currentColor"
                                      ></path>
                                      <path
                                        d="M10.1774 16.0402H18.4336C18.8837 16.0402 19.257 15.6694 19.257 15.2222C19.257 14.7751 18.8837 14.4042 18.4336 14.4042H10.1774C9.72726 14.4042 9.35397 14.7751 9.35397 15.2222C9.35397 15.6803 9.71628 16.0402 10.1774 16.0402Z"
                                        fill="currentColor"
                                      ></path>
                                      <path
                                        d="M9.35397 11.514C9.35397 11.9611 9.72726 12.332 10.1774 12.332H18.4336C18.8837 12.332 19.257 11.9611 19.257 11.514C19.257 11.0668 18.8837 10.696 18.4336 10.696H10.1774C9.71628 10.696 9.35397 11.0559 9.35397 11.514Z"
                                        fill="currentColor"
                                      ></path>
                                      <path
                                        d="M18.4335 8.61282C18.8837 8.61282 19.2569 8.24199 19.2569 7.79482C19.2569 7.34765 18.8837 6.97682 18.4335 6.97682H13.7565C13.3063 6.97682 12.9331 7.34765 12.9331 7.79482C12.9331 8.24199 13.3063 8.61282 13.7565 8.61282H18.4335Z"
                                        fill="currentColor"
                                      ></path>
                                    </g>
                                    <defs>
                                      <clipPath id="clip0_6_2784"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                                    </defs>
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ width: 108, minWidth: 100, maxWidth: 108 }}>
                        <div className="flex items-center gap-[10px]">
                          <div className="_tabActionDefaultFlag_1581y_16 relative flex"><img alt="CAD flag" loading="lazy" src="https://cdn.ftmo.com/static/react/prod/script/static/3af9/CWIUrhyI/CAD.svg" /></div>
                          <div className="text-labels-medium text-functional-success">CAD</div>
                        </div>
                      </td>
                      <td style={{ width: 108, minWidth: 108, maxWidth: 108 }}>
                        <div className="w-[100px] text-content-active">
                          <div className="flex flex-col" data-sentry-component="DateCell" data-sentry-source-file="DateCell.tsx">
                            <div className="text-labels-small text-content-secondary"><span className="font-bold">19:30</span> 24 thg 6</div>
                            <div><div className="text-labels-small text-content-tertiary">Đã hết hạn</div></div>
                          </div>
                        </div>
                      </td>
                      <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-medium text-functional-success">0.6 %</div></td>
                      <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-small text-content-primary">0.5 %</div></td>
                      <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-small text-content-primary">-0.1 %</div></td>
                      <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}>
                        <div className="flex h-full items-center justify-end">
                          <div role="button" className="h-6 w-6 cursor-pointer border-none p-0 text-content-tertiary hover:bg-transparent" data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                            <svg width="16" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_6_2797)">
                                <path d="M8.31433 12.3436H5.79464V19.3374H8.31433V12.3436Z" fill="currentColor"></path>
                                <path d="M13.2527 14.7975H10.733V19.3374H13.2527V14.7975Z" fill="currentColor"></path>
                                <path d="M18.205 17.2515H15.6853V19.3374H18.205V17.2515Z" fill="currentColor"></path>
                                <path
                                  d="M20.2205 2.31902H19.2252V1.22699C19.2252 0.552147 18.6583 0 17.9654 0C17.2724 0 16.7055 0.552147 16.7055 1.22699V2.31902H7.2189V1.22699C7.2189 0.552147 6.65197 0 5.95905 0C5.26614 0 4.69921 0.552147 4.69921 1.22699V2.31902H3.77953C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77953 24H20.2205C22.2992 24 24 22.3436 24 20.319V6C24 3.97546 22.2992 2.31902 20.2205 2.31902ZM3.77953 4.77301H20.2205C20.9134 4.77301 21.4803 5.32515 21.4803 6V7.98773H2.51969V6C2.51969 5.32515 3.08661 4.77301 3.77953 4.77301ZM20.2205 21.546H3.77953C3.08661 21.546 2.51969 20.9939 2.51969 20.319V9.84049H21.4803V20.3313C21.4803 21.0061 20.9134 21.546 20.2205 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2797"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr className="hover:bg-background-hover opacity-50">
                      <td style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                        <div className="flex items-center gap-2" data-sentry-component="EventDetailsCell" data-sentry-source-file="EventDetailsCell.tsx">
                          <div data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect y="12" width="4.66667" height="4" rx="1" fill="#FE9B07"></rect>
                              <rect x="5.66406" y="6" width="4.66667" height="10" rx="1" fill="#FE9B07"></rect>
                              <rect x="11.3359" width="4.66667" height="16" rx="1" fill="#EAEAEA"></rect>
                            </svg>
                          </div>
                          <div className="flex flex-col">
                            <div className="max-w-[240px] text-body-small text-content-secondary">Richmond Manufacturing Index</div>
                            <div className="flex gap-3"><div className="flex items-center gap-2"></div></div>
                          </div>
                        </div>
                      </td>
                      <td style={{ width: 108, minWidth: 100, maxWidth: 108 }}>
                        <div className="flex items-center gap-[10px]">
                          <div className="_tabActionDefaultFlag_1581y_16 relative flex"><img alt="USD flag" loading="lazy" src="https://cdn.ftmo.com/static/react/prod/script/static/3af9/Cvs5erLL/USD.svg" /></div>
                          <div className="text-labels-medium text-functional-success">USD</div>
                        </div>
                      </td>
                      <td style={{ width: 108, minWidth: 108, maxWidth: 108 }}>
                        <div className="w-[100px] text-content-active">
                          <div className="flex flex-col" data-sentry-component="DateCell" data-sentry-source-file="DateCell.tsx">
                            <div className="text-labels-small text-content-secondary"><span className="font-bold">20:59</span> 24 thg 6</div>
                            <div><div className="text-labels-small text-content-tertiary">Đã hết hạn</div></div>
                          </div>
                        </div>
                      </td>
                      <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-medium text-functional-success">-7</div></td>
                      <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-small text-content-primary">-10</div></td>
                      <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-small text-content-primary">-9</div></td>
                      <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}>
                        <div className="flex h-full items-center justify-end">
                          <div role="button" className="h-6 w-6 cursor-pointer border-none p-0 text-content-tertiary hover:bg-transparent" data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                            <svg width="16" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_6_2797)">
                                <path d="M8.31433 12.3436H5.79464V19.3374H8.31433V12.3436Z" fill="currentColor"></path>
                                <path d="M13.2527 14.7975H10.733V19.3374H13.2527V14.7975Z" fill="currentColor"></path>
                                <path d="M18.205 17.2515H15.6853V19.3374H18.205V17.2515Z" fill="currentColor"></path>
                                <path
                                  d="M20.2205 2.31902H19.2252V1.22699C19.2252 0.552147 18.6583 0 17.9654 0C17.2724 0 16.7055 0.552147 16.7055 1.22699V2.31902H7.2189V1.22699C7.2189 0.552147 6.65197 0 5.95905 0C5.26614 0 4.69921 0.552147 4.69921 1.22699V2.31902H3.77953C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77953 24H20.2205C22.2992 24 24 22.3436 24 20.319V6C24 3.97546 22.2992 2.31902 20.2205 2.31902ZM3.77953 4.77301H20.2205C20.9134 4.77301 21.4803 5.32515 21.4803 6V7.98773H2.51969V6C2.51969 5.32515 3.08661 4.77301 3.77953 4.77301ZM20.2205 21.546H3.77953C3.08661 21.546 2.51969 20.9939 2.51969 20.319V9.84049H21.4803V20.3313C21.4803 21.0061 20.9134 21.546 20.2205 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2797"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr className="hover:bg-background-hover">
                      <td style={{ width: 219, minWidth: 219, maxWidth: 219 }}>
                        <div className="flex items-center gap-2" data-sentry-component="EventDetailsCell" data-sentry-source-file="EventDetailsCell.tsx">
                          <div data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect y="12" width="4.66667" height="4" rx="1" fill="#0EB8CF"></rect>
                              <rect x="5.66406" y="6" width="4.66667" height="10" rx="1" fill="#EAEAEA"></rect>
                              <rect x="11.3359" width="4.66667" height="16" rx="1" fill="#EAEAEA"></rect>
                            </svg>
                          </div>
                          <div className="flex flex-col">
                            <div className="max-w-[240px] text-body-small text-content-secondary">FOMC Member Williams Speaks</div>
                            <div className="flex gap-3"><div className="flex items-center gap-2"></div></div>
                          </div>
                        </div>
                      </td>
                      <td style={{ width: '108px', minWidth: '100px', maxWidth: '108px' }}>
                        <div className="flex items-center gap-[10px]">
                          <div className="_tabActionDefaultFlag_1581y_16 relative flex"><img alt="USD flag" loading="lazy" src="https://cdn.ftmo.com/static/react/prod/script/static/3af9/Cvs5erLL/USD.svg" /></div>
                          <div className="text-labels-medium text-functional-success">USD</div>
                        </div>
                      </td>
                      <td style={{ width: '108px', minWidth: '108px', maxWidth: '108px' }}>
                        <div className="w-[100px] text-content-active">
                          <div className="flex flex-col" data-sentry-component="DateCell" data-sentry-source-file="DateCell.tsx">
                            <div className="text-labels-small text-content-secondary"><span className="font-bold">23:30</span> 24 thg 6</div>
                            <div><div className="text-labels-small text-content-tertiary">Đã hết hạn</div></div>
                          </div>
                        </div>
                      </td>
                      <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-medium text-content-primary">-</div></td>
                      <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}><div className="text-right text-labels-small text-content-primary">-</div></td>
                      <td style={{ width: '92px', minWidth: '64px', maxWidth: '92px' }}><div className="text-right text-labels-small text-content-primary">-</div></td>
                      <td style={{ width: 92, minWidth: 64, maxWidth: 92 }}>
                        <div className="flex h-full items-center justify-end">
                          <div role="button" className="h-6 w-6 cursor-pointer border-none p-0 text-content-tertiary hover:bg-transparent" data-state="closed" data-sentry-element="HoverCard.Trigger" data-sentry-source-file="Tooltip.tsx">
                            <svg width="16" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_6_2797)">
                                <path d="M8.31433 12.3436H5.79464V19.3374H8.31433V12.3436Z" fill="currentColor"></path>
                                <path d="M13.2527 14.7975H10.733V19.3374H13.2527V14.7975Z" fill="currentColor"></path>
                                <path d="M18.205 17.2515H15.6853V19.3374H18.205V17.2515Z" fill="currentColor"></path>
                                <path
                                  d="M20.2205 2.31902H19.2252V1.22699C19.2252 0.552147 18.6583 0 17.9654 0C17.2724 0 16.7055 0.552147 16.7055 1.22699V2.31902H7.2189V1.22699C7.2189 0.552147 6.65197 0 5.95905 0C5.26614 0 4.69921 0.552147 4.69921 1.22699V2.31902H3.77953C1.70079 2.31902 0 3.97546 0 6V20.319C0 22.3436 1.70079 24 3.77953 24H20.2205C22.2992 24 24 22.3436 24 20.319V6C24 3.97546 22.2992 2.31902 20.2205 2.31902ZM3.77953 4.77301H20.2205C20.9134 4.77301 21.4803 5.32515 21.4803 6V7.98773H2.51969V6C2.51969 5.32515 3.08661 4.77301 3.77953 4.77301ZM20.2205 21.546H3.77953C3.08661 21.546 2.51969 20.9939 2.51969 20.319V9.84049H21.4803V20.3313C21.4803 21.0061 20.9134 21.546 20.2205 21.546Z"
                                  fill="currentColor"
                                ></path>
                              </g>
                              <defs>
                                <clipPath id="clip0_6_2797"><rect width="24" height="24" fill="currentColor"></rect></clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="absolute left-0 top-0 w-full border-0 border-b border-solid border-separators-primary bg-background-secondary px-3 py-3 text-headings-h6 md:px-6 lg:rounded-t _dayHeaderLite_1hlel_13">
                  <span className="mr-1 text-content-primary">Thứ Ba</span><span className="text-content-tertiary">24/6</span>
                </div>
              </div>
              <div className="w-full border-0 !border-t border-solid border-separators-primary px-6 py-3">
                <a
                  data-sentry-element="Button"
                  data-sentry-source-file="DayCardLite.tsx"
                  rel="noopener noreferrer"
                  href="/economic-calendar"
                  target="_blank"
                  className="_button_rcmwj_3 _size-medium_rcmwj_254 _type-secondary_rcmwj_71 _kind-filled_rcmwj_31 text-center _fullWidth_rcmwj_278"
                >
                  Hiển thị lịch kinh tế tuần này
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="_portlet_pkebm_3 mt-6 p-6 text-center text-labels-medium uppercase text-content-tertiary">
          CÁC GIÁ TRỊ TRONG METRIX NÀY CHỈ MANG TÍNH CHẤT THÔNG TIN THAM KHẢO. CÁC GIÁ TRỊ GIAO DỊCH TÍNH THEO THỜI GIAN THỰC CÓ THỂ ĐƯỢC TÌM THẤY TRONG NỀN TẢNG GIAO DỊCH.
        </div>

        <div className="footer mb-5 mb-md-auto">
          <div className="row my-4 small">
            <div className="col-12 small text-center text-md-end mb-md-1 mb-2 fw-bold">
              <a href="#" id="ftmo-cookie-settings" className=""> Các cài đặt cookie </a>
              &nbsp;
              <a href="#" data-bs-toggle="modal" data-bs-target="#modal_privacy_policy"> Chính sách bảo mật </a>
              &nbsp;
              <a href="#" id="footer__link-terms-conditions"> Điều khoản và điều kiện </a>
            </div>

            <div className="col-12 small">
              <div className="col-12 small">
                <p className="text-justify">
                  Tất cả thông tin liên quan đến giao dịch trên các thị trường tài chính được cung cấp trên trang web này chỉ nhằm mục đích nghiên cứu và không mang tính chất như một khuyến nghị đầu tư, kinh doanh cụ thể. Nó cũng không đóng vai trò
                  như một phân tích cơ hội đầu tư hay một khuyến nghị chung có liên quan đến giao dịch của các công cụ đầu tư. FTMO chỉ cung cấp cho các nhà giao dịch những dịch vụ giao dịch được mô phỏng và công cụ mang tính giáo dục. Các thông
                  tin trên trang web này không dành cho các cư dân ở bất kỳ quốc gia hoặc khu vực tài phán nào, nơi mà việc chia sẻ hoặc sử dụng chúng sẽ trái với luật pháp hoặc quy định của địa phương. Các công ty của FTMO không hoạt động như một
                  nhà môi giới và không chấp nhận bất cứ khoản tiền gửi nào của các khách hàng. Giải pháp kỹ thuật cho các nền tảng giao dịch của FTMO và nguồn dữ liệu được cung cấp bởi các tổ chức cung cấp thanh khoản.
                </p>
              </div>
            </div>
            <div className="col-12 small text-left">2025 © Copyright - FTMO.com Made with <span className="text-danger">❤</span> for trading.</div>
            <div className="col-12">
              <small>Version: 720ddb17 </small>
            </div>
          </div>
        </div>
      </div>
    </Layout >
  )
}
export default AccountLiveMetriX