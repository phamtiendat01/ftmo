import { changeLanguage } from "i18next";
import React, { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from "react-router-dom";
import { mixPostV1 } from "services/mixin";

interface SidebarProps {
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: React.FC<SidebarProps> = ({ isSidebarCollapsed, setIsSidebarCollapsed }) => {
  const { t } = useTranslation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const lng = user.language || 'en';
  const location = useLocation();

   useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const htmlTag = document.documentElement;
    
    if (savedTheme === "dark") {
      htmlTag.classList.add("theme-dark");
    } else {
      htmlTag.classList.remove("theme-dark");
    }
  }, []);

  const toggleTheme = () => {
    const htmlTag = document.documentElement; // tương đương <html>
    htmlTag.classList.toggle("theme-dark");
    const newTheme = htmlTag.classList.contains("theme-dark") ? "dark" : "light";
    localStorage.setItem("theme", newTheme);
    window.dispatchEvent(new Event('themeChanged'));
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const [isOpen, setIsOpen] = useState(false);
  const [isOpenSP, setIsOpenSP] = useState(false);
  const [isOpenUD, setIsOpenUD] = useState(false);
  const [isOpenLang, setIsOpenLang] = useState(false);
  const [isOpenNum, setisOpenNum] = useState(false);

  const toggleCollapseLang = () => {
    setIsOpenLang((prev) => !prev);
  };
  const toggleCollapseNum = () => {
    setisOpenNum((prev) => !prev);
  };

  const changeLanguage = async (lng: string) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const res = await mixPostV1(`/api/v1/be/user/${user.id}`, { language: lng, _method: 'PUT' });
    if (res.status) {
      localStorage.setItem('user', JSON.stringify(res.data));
      window.location.reload();
    }
  }

  return (
    <div id="sidebar-main" className={`sidebar sidebar--expand-lg ${isSidebarCollapsed ? 'sidebar--collapsed' : ''}`}>
      <div className="sidebar__content">
        {/* Header với toggle button */}
        <div className="sidebar__header">
          <div className="sidebar__header-content">
            {!isSidebarCollapsed && (
              <div className="sidebar__heading">
                {t('Main menu')}
              </div>
            )}
            {/* Toggle button */}
            <button 
              className="sidebar__toggle-btn"
              onClick={toggleSidebar}
              title={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                {isSidebarCollapsed ? (
                  // Icon để mở rộng (chevron right)
                  <path d="m9 18 6-6-6-6"/>
                ) : (
                  // Icon để thu gọn (chevron left) 
                  <path d="m15 18-6-6 6-6"/>
                )}
              </svg>
            </button>
          </div>
        </div>
        
        <div className="sidebar__links-wrapper">
          <ul className="sidebar__links">
            {!isSidebarCollapsed && (
              <li className="sidebar__item">
                <div className="sidebar__separator ">
                </div>
              </li>
            )}
            <li className="sidebar__item">
              <a
                className={`sidebar__link${location.pathname === "/accounts-overview" ||
                  location.pathname.includes("mt5") ||
                  location.pathname.includes("ctrader")
                  ? " active"
                  : ""
                  }`}
                data-testid="navAccountsOverview"
                id="menuAccountsOverview"
                href="/accounts-overview"
              >
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--home"></i>
                  <span className="icon-link__text">{t('Accounts Overview')}</span>
                </div>
              </a>
            </li>

            {/* <li>
              <a className="sidebar__link " data-testid="navClientAnalysis" id="menuClientAnalysis" href="/accounts-overview/matrix-risk-reward">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--person-in-loupe"></i>
                  <span className="icon-link__text">MaxTrix Risk Reward</span>
                </div>
              </a>
            </li> */}

            {/* <li className="sidebar__item">
              <div
                className={`sidebar__link ${isOpenNum ? "" : "collapsed"}`}
                onClick={toggleCollapseNum}
                data-bs-toggle="collapse"
              >
                <div className="sidebar__collapse-heading">{t('Trader Identity Blueprint')}</div>
              </div>
              <div className={`sidebar__collapse ${isOpenNum ? "show" : ""}`}>
                <ul className="collapse__links">
                  
                </ul>
              </div>
            </li> */}




            {/* <li className="sidebar__item"><a className={`sidebar__link`} data-testid="navPremium" id="menuPremium" href="/numerologist">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--premium"></i>
                <span className="icon-link__text">Trader Identity Blueprint</span>
              </div>

            </a></li> */}
            {/* <li>
              <a className={`sidebar__link${useLocation().pathname === "/numerologist" ? " active" : ""}`} data-testid="navNumerologist" id="menuNumerologist" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="/numerologist">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--premium"></i>
                  <span className="icon-link__text">Trader Identity Blueprint</span>
                </div>
                <i className="link-tooltip link-tooltip--locked"></i>
              </a>
            </li> */}
            <li className="sidebar__item">
              <div className="sidebar__separator "></div>
            </li>
            <li>
              <Link className={`sidebar__link${useLocation().pathname === "/numerologist" ? " active" : ""}`} data-testid="navNumerologist" id="menuNumerologist" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" to="/numerologist">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--ecal"></i>
                  <span className="icon-link__text">{t('My Daily Readings')}</span>
                </div>
              </Link>
              <Link className={`sidebar__link${useLocation().pathname === "/TBI" ? " active" : ""}`} data-testid="navTicker" id="menuTicker" to="/TBI">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--ticker"></i>
                  <span className="icon-link__text">{t('Trader DNA Profile')}</span>
                </div>
              </Link>
              <Link className={`sidebar__link${useLocation().pathname === "/numerologist-products" ? " active" : ""}`} data-testid="navNumerologistproduct" id="menuNumerologistproduct" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" to="/numerologist-products">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--list-reload"></i>
                  <span className="icon-link__text">{t('Your Recommendations')}</span>
                </div>
              </Link>
            </li>
            <li>
              <a className={`sidebar__link${useLocation().pathname === "/equity-simulator" ? " active" : ""}`} data-testid="navEquitySimulator" id="menuEquitySimulator" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="/equity-simulator">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--stats-laptop"></i>
                  <span className="icon-link__text">{t('Equity Simulator')}</span>
                </div>
                <i className="link-tooltip link-tooltip--locked"></i>
              </a>
            </li>
            <li className="sidebar__item">
              <Link className={`sidebar__link${useLocation().pathname === "/profile" ? " active" : ""}`} data-testid="navProfile" data-notification-target="3" id="menuProfile" to="/profile">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--user"></i>
                  <span className="icon-link__text">{t('Profile')}</span>
                </div>
              </Link>
            </li>
            <li className="sidebar__item">
              <Link className={`sidebar__link${useLocation().pathname === "/academy" ? " active" : ""}`} data-testid="navTradingAcademy" id="menuTradingAcademy" to="/academy">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--tutor"></i>
                  <span className="icon-link__text">{t('LUMIR Academy')}</span>
                </div>
              </Link>
            </li>
            <li className="sidebar__item">
              <Link
                className={`sidebar__link${useLocation().pathname === "/stores" ? " active" : ""}`}
                data-testid="navStore"
                id="menuStore"
                to="/stores"
              >
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--premium" ></i>
                  <span className="icon-link__text">{t('Trading Bots Store')}</span>
                </div>
              </Link>
            </li>
            {/* <li className="sidebar__item !opacity-[15%] pointer-events-none">
              <a className="sidebar__link " data-testid="navFTMOTraders" data-notification-target="1" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--user-duo"></i>
                  <span className="icon-link__text">{t('LUMIR Traders')}</span>
                </div>
              </a>
            </li> */}
            {/* <li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navBilling" data-notification-target="4" id="menuBilling" href="#">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--price-tag"></i>
                <span className="icon-link__text">{t('Billing')}</span>
              </div>

              <span data-notification-badge="" className="badge badge--sm badge--primary badge--outlined">3</span></a></li><li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navLeaderboard" id="menuLeaderboard" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--trophy"></i>
                  <span className="icon-link__text">{t('Leaderboard')}</span>
                </div>

              </a></li><li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navCertificates" id="menuCertificates" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--achievement-filled"></i>
                  <span className="icon-link__text">{t('Certificates')}</span>
                </div>

              </a></li><li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navDownloads" id="menuDownloads" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--download"></i>
                  <span className="icon-link__text">{t('Downloads')}</span>
                </div>

              </a>
            </li>
            <li className="sidebar__item !opacity-[15%] pointer-events-none">
              <a className="sidebar__link " data-testid="navSocialMedia" id="menuSocialMedia" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--social-media"></i>
                  <span className="icon-link__text">{t('Social Media')}</span>
                </div>
              </a>
            </li> */}
            {/* <li className="sidebar__item">
              <div className="sidebar__separator "></div>
            </li>
            <li className="sidebar__item">
              <div
                className={`sidebar__link ${isOpen ? "" : "collapsed"}`}
                onClick={toggleCollapse}
                data-bs-toggle="collapse"
              >
                <div className="sidebar__collapse-heading">{t('Tools & Services')}</div>
              </div>
              <div className={`sidebar__collapse ${isOpen ? "show" : ""}`}>
                <ul className="collapse__links">
                  <li className="collapse__item">
                    <a className="sidebar__link !opacity-[15%] pointer-events-none" data-testid="navEconomicCalendar" id="menuEconomicCalendar" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--ecal"></i>
                        <span className="icon-link__text">{t('Economic Calendar')}</span>
                      </div>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navSymbolsUpdates" id="menuSymbolsUpdated" href="#" target="_blank">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--list-reload"></i>
                        <span className="icon-link__text">{t('Symbols & Updates')}</span>
                      </div>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navTicker" id="menuTicker" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--ticker"></i>
                        <span className="icon-link__text">Ticker</span>
                      </div>
                    </a>
                    <a className="sidebar__link locked" data-testid="navClientAnalysis" id="menuClientAnalysis" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--person-in-loupe"></i>
                        <span className="icon-link__text">{t("Trader's Analysis")}</span>
                      </div>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" id="menuTimezoneConverter" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--map-pointer"></i>
                        <span className="icon-link__text">{t('Timezone Converter')}</span>
                      </div>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navPartnershipDeals" id="menuPartnershipDeals" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--deal"></i>
                        <span className="icon-link__text">{t('Partnership Deals')}</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navStatisticalApp" id="menuStatisticalApp" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--stats-bordered"></i>
                        <span className="icon-link__text">{t('Statistical App')}</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navSizePositionCalculator" id="menuSizePositionCalculator" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--calc"></i>
                        <span className="icon-link__text">{t('Statistical App')}</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navMentorApp" id="menuMentorApp" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--presentation-checked"></i>
                        <span className="icon-link__text">{t('Mentor App')}</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navPerformanceCoach" id="menuPerformanceCoach" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--performance-coaching"></i>
                        <span className="icon-link__text">{t('Performance Coaching')}</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </li> */}
            {/* <li className="sidebar__item"><div className="sidebar__separator "></div></li><li className="sidebar__item">
              <div
                className={`sidebar__link ${isOpenSP ? "" : "collapsed"}`}
                onClick={toggleCollapseSP}
                data-bs-toggle="collapse"
              >
                <div className="sidebar__collapse-heading">{t('Support')}</div>

              </div>
              <div className={`sidebar__collapse ${isOpenSP ? "show" : ""}`}>
                <ul className="collapse__links">
                  <li className="collapse__item">
                    <a className="sidebar__link locked pointer-events-none" data-testid="navCustomerSupport" data-notification-target="2" id="menuCustomerSupport" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--message"></i>
                        <span className="icon-link__text">{t('Send message')}</span>
                      </div>

                    </a><a className="sidebar__link locked pointer-events-none" data-testid="navLiveChat" id="openLiveChat" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--chat"></i>
                        <span className="icon-link__text">{t('Live Chat')}</span>
                      </div>

                    </a><a className="sidebar__link locked pointer-events-none" data-testid="navDiscord" href="#" target="_blank">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--discord"></i>
                        <span className="icon-link__text">{t('Discord')}</span>
                      </div>

                    </a>
                  </li>
                </ul>
              </div>
            </li> */}
            {/* <li className="sidebar__item"><div className="sidebar__separator "></div></li><li className="sidebar__item">
              <div
                className={`sidebar__link ${isOpenUD ? "" : "collapsed"}`}
                onClick={toggleCollapseUD}
                data-bs-toggle="collapse"
              >

                <div className="sidebar__collapse-heading">{t('Mobile app')}</div>

              </div>
              <div className={`sidebar__collapse ${isOpenUD ? "show" : ""}`}>
                <ul className="collapse__links">
                  <li className="collapse__item">
                    <a className="sidebar__link locked pointer-events-none" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--apple"></i>
                        <span className="icon-link__text">{t('Download on App Store')}</span>
                      </div>

                    </a>
                    <a href="#" className="sidebar__link locked pointer-events-none">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--google-play"></i>
                        <span className="icon-link__text">{t('Download on Google Play')}</span>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li> */}
            <li className="sidebar__item">
              <div className="sidebar__separator "></div>
            </li>
            <li className="sidebar__item" onClick={toggleTheme}>
              <a className="sidebar__link" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon illustration illustration__daylight"></i>
                  <span className="icon-link__text dark-mode-text">{t('Dark mode')}</span>
                  <span className="icon-link__text light-mode-text">{t('Light mode')}</span>
                </div>
              </a>
            </li>
            <li className="sidebar__item">
              <a className="sidebar__link " data-testid="navBackToWebsite" id="menuBackToWebsite" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--exit"></i>
                  <span className="icon-link__text">{t('Back to website')}</span>
                </div>
              </a>
            </li>
            <li className="sidebar__item">
              <div
                className={`select select--animated select--lang-switcher ${isOpenLang ? "select--open" : ""}`} data-for="language-select"
                onClick={toggleCollapseLang}
              >
                <div className='select__input sidebar__link'>
                  <div className={`lang-switcher__icon lang-switcher__icon--${lng}`}></div>
                  <span className="lang-switcher__text">
                    {lng === 'en' ? 'English' : 'Tiếng Việt'}
                  </span>
                </div>
                <div className="select__options">
                  {/* <div className="select__option " data-value="de">
                      <div className="lang-switcher__icon lang-switcher__icon--de"></div>Deutsch
                    </div>
                    <div className="select__option " data-value="cs">
                      <div className="lang-switcher__icon lang-switcher__icon--cs"></div>Čeština
                    </div> */}
                  <div className="select__option" onClick={() => changeLanguage('vi')}>
                    <div className="lang-switcher__icon lang-switcher__icon--vi"></div>
                    <span className="lang-switcher__option-text">Tiếng Việt</span>
                  </div>
                  <div className="select__option" onClick={() => changeLanguage('en')}>
                    <div className="lang-switcher__icon lang-switcher__icon--en"></div>
                    <span className="lang-switcher__option-text">English</span>
                  </div>

                  {/* <div className="select__option " data-value="fr">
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
                    </div> */}
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div >
  );
};

export default Sidebar;
