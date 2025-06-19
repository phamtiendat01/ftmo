import React, { useState, useEffect } from "react";
import { Layout, Menu, Tooltip } from "antd";
import { Link, useLocation } from "react-router-dom";

const { Sider } = Layout;

const Sidebar: React.FC = () => {
  const toggleTheme = () => {
    const htmlTag = document.documentElement; // tương đương <html>
    htmlTag.classList.toggle("theme-dark");
  };

  const [isOpen, setIsOpen] = useState(false);
  const [isOpenSP, setIsOpenSP] = useState(false);
  const [isOpenUD, setIsOpenUD] = useState(false);
  const [isOpenLang, setIsOpenLang] = useState(false);

  const toggleCollapse = () => {
    setIsOpen((prev) => !prev);
  };

  const toggleCollapseSP = () => {
    setIsOpenSP((prev) => !prev);
  };

  const toggleCollapseUD = () => {
    setIsOpenUD((prev) => !prev);
  };

  const toggleCollapseLang = () => {
    setIsOpenLang((prev) => !prev);
  };

  return (
    <div id="sidebar-main" className="sidebar sidebar--expand-lg" style={{ top: 80 }}>
      <div className="sidebar__content">
        <div className="sidebar__header">
          <div className="sidebar__button-group">
            <a href="/start-challenge" target="_self" className="btn--fluid btn btn-primary" id="sidebar-button-menuNewChallenge">
              Thử Thách FTMO mới
            </a>
          </div>
        </div>
        <div className="sidebar__links-wrapper">
          <ul className="sidebar__links">
            <li className="sidebar__item">
              <div className="sidebar__heading ">
                Menu chính
              </div>
            </li><li className="sidebar__item"><div className="sidebar__separator "></div></li><li className="sidebar__item"><a className="sidebar__link " data-testid="navAccountsOverview" id="menuAccountsOverview" href="/accounts-overview">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--home"></i>
                <span className="icon-link__text">Tổng quan về các tài khoản</span>
              </div>

            </a></li><li className="sidebar__item"><a className="sidebar__link " data-testid="navPremium" id="menuPremium" href="/premium">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--premium"></i>
                <span className="icon-link__text">Premium</span>
              </div>

            </a></li><li className="sidebar__item"><a className="sidebar__link active" data-testid="navProfile" data-notification-target="3" id="menuProfile" href="/profile">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--user"></i>
                <span className="icon-link__text">Hồ sơ</span>
              </div>

            </a></li><li className="sidebar__item"><a className="sidebar__link " data-testid="navFTMOTraders" data-notification-target="1" href="/traders/">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--user-duo"></i>
                <span className="icon-link__text">Nhà giao dịch FTMO</span>
              </div>

            </a></li><li className="sidebar__item"><a className="sidebar__link " data-testid="navTradingAcademy" id="menuTradingAcademy" href="/trading-academy">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--tutor"></i>
                <span className="icon-link__text">Học viện FTMO</span>
              </div>

            </a></li><li className="sidebar__item"><a className="sidebar__link " data-testid="navBilling" data-notification-target="4" id="menuBilling" href="/billing">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--price-tag"></i>
                <span className="icon-link__text">Hóa đơn</span>
              </div>

              <span data-notification-badge="" className="badge badge--sm badge--primary badge--outlined">3</span></a></li><li className="sidebar__item"><a className="sidebar__link " data-testid="navLeaderboard" id="menuLeaderboard" href="/leaderboard">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--trophy"></i>
                  <span className="icon-link__text">Bảng xếp hạng</span>
                </div>

              </a></li><li className="sidebar__item"><a className="sidebar__link " data-testid="navCertificates" id="menuCertificates" href="/certificates">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--achievement-filled"></i>
                  <span className="icon-link__text">Chứng chỉ</span>
                </div>

              </a></li><li className="sidebar__item"><a className="sidebar__link " data-testid="navDownloads" id="menuDownloads" href="/downloads">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--download"></i>
                  <span className="icon-link__text">Tải xuống</span>
                </div>

              </a></li><li className="sidebar__item"><a className="sidebar__link " data-testid="navSocialMedia" id="menuSocialMedia" href="/social-media">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--social-media"></i>
                  <span className="icon-link__text">Truyền thông mạng xã hội</span>
                </div>

              </a></li>
            <li className="sidebar__item">
              <div className="sidebar__separator "></div>
            </li>
            <li className="sidebar__item">
              <div
                className={`sidebar__link ${isOpen ? "" : "collapsed"}`}
                onClick={toggleCollapse}
                data-bs-toggle="collapse"
              >
                <div className="sidebar__collapse-heading">Các công cụ & dịch vụ</div>
              </div>
              <div className={`sidebar__collapse ${isOpen ? "show" : ""}`}>
                <ul className="collapse__links">
                  <li className="collapse__item">
                    <a className="sidebar__link " data-testid="navEconomicCalendar" id="menuEconomicCalendar" href="/economic-calendar">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--ecal"></i>
                        <span className="icon-link__text">Lịch kinh tế</span>
                      </div>
                    </a>
                    <a className="sidebar__link " data-testid="navSymbolsUpdates" id="menuSymbolsUpdated" href="https://ftmo.com/vi/symbols/" target="_blank">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--list-reload"></i>
                        <span className="icon-link__text">Các mã giao dịch & Cập nhật </span>
                      </div>
                    </a>
                    <a className="sidebar__link " data-testid="navTicker" id="menuTicker" href="/ticker">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--ticker"></i>
                        <span className="icon-link__text">Ticker</span>
                      </div>
                    </a>
                    <a className="sidebar__link " data-testid="navClientAnalysis" id="menuClientAnalysis" href="/trader-analysis">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--person-in-loupe"></i>
                        <span className="icon-link__text">Phân tích khách hàng</span>
                      </div>
                    </a>
                    <a className="sidebar__link" id="menuTimezoneConverter">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--map-pointer"></i>
                        <span className="icon-link__text">Công cụ chuyển đổi múi giờ</span>
                      </div>

                    </a>
                    <a className="sidebar__link locked" data-testid="navPartnershipDeals" id="menuPartnershipDeals" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" data-bs-title="Cần phải mua một Thử thách FTMO để có quyền truy cập vào tính năng này.">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--deal"></i>
                        <span className="icon-link__text">Các thỏa thuận hợp tác</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked" data-testid="navEquitySimulator" id="menuEquitySimulator" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" data-bs-title="Cần phải mua một Thử thách FTMO để có quyền truy cập vào tính năng này.">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--stats-laptop"></i>
                        <span className="icon-link__text">Mô phỏng vốn chủ sở hữu</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked" data-testid="navStatisticalApp" id="menuStatisticalApp" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" data-bs-title="Cần phải mua một Thử thách FTMO để có quyền truy cập vào tính năng này.">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--stats-bordered"></i>
                        <span className="icon-link__text">Ứng dụng thống kê</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked" data-testid="navSizePositionCalculator" id="menuSizePositionCalculator" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" data-bs-title="Cần phải mua một Thử thách FTMO để có quyền truy cập vào tính năng này.">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--calc"></i>
                        <span className="icon-link__text">Máy tính</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked" data-testid="navMentorApp" id="menuMentorApp" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" data-bs-title="Cần phải mua một Thử thách FTMO để có quyền truy cập vào tính năng này.">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--presentation-checked"></i>
                        <span className="icon-link__text">Ứng dụng cố vấn</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked" data-testid="navPerformanceCoach" id="menuPerformanceCoach" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" data-bs-title="Cần phải là Nhà giao dịch FTMO để có quyền truy cập vào tính năng này.">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--performance-coaching"></i>
                        <span className="icon-link__text">Performance Coaching</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </li><li className="sidebar__item"><div className="sidebar__separator "></div></li><li className="sidebar__item">
              <div
                className={`sidebar__link ${isOpenSP ? "" : "collapsed"}`}
                onClick={toggleCollapseSP}
                data-bs-toggle="collapse"
              >
                <div className="sidebar__collapse-heading">Hỗ trợ</div>

              </div>
              <div className={`sidebar__collapse ${isOpenSP ? "show" : ""}`}>
                <ul className="collapse__links">
                  <li className="collapse__item">
                    <a className="sidebar__link " data-testid="navCustomerSupport" data-notification-target="2" id="menuCustomerSupport" href="/customer-support">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--message"></i>
                        <span className="icon-link__text">Gửi tin nhắn</span>
                      </div>

                    </a><a className="sidebar__link " data-testid="navLiveChat" id="openLiveChat">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--chat"></i>
                        <span className="icon-link__text">Live Chat </span>
                      </div>

                    </a><a className="sidebar__link " data-testid="navDiscord" href="https://discord.com/invite/8j7r5XaaW6" target="_blank">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--discord"></i>
                        <span className="icon-link__text">Discord</span>
                      </div>

                    </a>
                  </li>
                </ul>
              </div>
            </li><li className="sidebar__item"><div className="sidebar__separator "></div></li><li className="sidebar__item">
              <div
                className={`sidebar__link ${isOpenUD ? "" : "collapsed"}`}
                onClick={toggleCollapseUD}
                data-bs-toggle="collapse"
              >

                <div className="sidebar__collapse-heading">Ứng dụng di động</div>

              </div>
              <div className={`sidebar__collapse ${isOpenUD ? "show" : ""}`}>
                <ul className="collapse__links">
                  <li className="collapse__item">
                    <a className="sidebar__link " data-testid="navDownloadApple" id="menuDownloadApple">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--apple"></i>
                        <span className="icon-link__text">Tải xuống từ App Store</span>
                      </div>

                    </a><button type="button" className="sidebar__link">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--google-play"></i>
                        <span className="icon-link__text">Tải xuống từ Google Play</span>
                      </div>
                    </button>
                  </li>
                </ul>
              </div>
            </li>
            <li className="sidebar__item">
              <div className="sidebar__separator "></div>
            </li>
            <li className="sidebar__item" onClick={toggleTheme}>
              <a className="sidebar__link">
                <div className="icon-link">
                  <i className="icon-link__icon illustration illustration__daylight"></i>
                  <span className="icon-link__text">Chế độ tối</span>
                </div>
              </a>
            </li>
            <li className="sidebar__item"><a className="sidebar__link " data-testid="navBackToWebsite" id="menuBackToWebsite" href="https://ftmo.com/vi/">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--exit"></i>
                <span className="icon-link__text">Quay lại trang web</span>
              </div>

            </a>
            </li>
            <li className="sidebar__item">
              <form className="" method="post" action="/profile/change_language">
                <input type="hidden" id="language-select" name="language" value="" className="" />
                <div
                  className={`select select--animated select--lang-switcher ${isOpenLang ? "select--open" : ""}`} data-for="language-select"
                  onClick={toggleCollapseLang}
                >
                  <div className='select__input sidebar__link'>
                    <div className="lang-switcher__icon lang-switcher__icon--vi"></div>
                    Tiếng Việt
                  </div>
                  <div className="select__options">
                    <div className="select__option " data-value="cs">
                      <div className="lang-switcher__icon lang-switcher__icon--cs"></div>Čeština
                    </div>
                    <div className="select__option " data-value="en">
                      <div className="lang-switcher__icon lang-switcher__icon--en"></div>English
                    </div>
                    <div className="select__option " data-value="de">
                      <div className="lang-switcher__icon lang-switcher__icon--de"></div>Deutsch
                    </div>
                    <div className="select__option select__option--disabled select__option--selected" data-value="vi">
                      <div className="lang-switcher__icon lang-switcher__icon--vi"></div>Tiếng Việt
                    </div>
                    <div className="select__option " data-value="fr">
                      <div className="lang-switcher__icon lang-switcher__icon--fr"></div>Français
                    </div>
                    <div className="select__option " data-value="es">
                      <div className="lang-switcher__icon lang-switcher__icon--es"></div>Español
                    </div>
                    <div className="select__option " data-value="it">
                      <div className="lang-switcher__icon lang-switcher__icon--it"></div>Italiano
                    </div>
                    <div className="select__option " data-value="pt">
                      <div className="lang-switcher__icon lang-switcher__icon--pt"></div>Português
                    </div>
                  </div>
                </div>
              </form></li>
          </ul>
        </div>
      </div>
    </div >
  );
};

export default Sidebar;
