import React, { useState, useEffect } from "react";
import { Layout, Menu, Tooltip } from "antd";
import { Link, useLocation } from "react-router-dom";

const { Sider } = Layout;

const Sidebar: React.FC = () => {
  const location = useLocation();

  const toggleTheme = () => {
    const htmlTag = document.documentElement; // tương đương <html>
    htmlTag.classList.toggle("theme-dark");
  };

  const [isOpen, setIsOpen] = useState(false);
  const [isOpenSP, setIsOpenSP] = useState(false);
  const [isOpenUD, setIsOpenUD] = useState(false);
  const [isOpenLang, setIsOpenLang] = useState(false);
  const [isOpenNum, setisOpenNum] = useState(false);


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
  const toggleCollapseNum = () => {
    setisOpenNum((prev) => !prev);
  };

  return (
    <div id="sidebar-main" className="sidebar sidebar--expand-lg">
      <div className="sidebar__content">
        {/* <div className="sidebar__header">
          <div className="sidebar__button-group">
            <button className="btn--fluid btn btn-primary" id="sidebar-button-menuNewChallenge">
              New LUMIRs Challenge
            </button>
          </div>
        </div> */}
        <div className="sidebar__links-wrapper">
          <ul className="sidebar__links">
            <li className="sidebar__item">
              <div className="sidebar__heading ">
                Main menu
              </div>
            </li>
            <li className="sidebar__item">
              <div className="sidebar__separator ">
              </div>
            </li>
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
                  <span className="icon-link__text">Accounts Overview</span>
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

            <li className="sidebar__item">
              <div
                className={`sidebar__link ${isOpenNum ? "" : "collapsed"}`}
                onClick={toggleCollapseNum}
                data-bs-toggle="collapse"
              >
                <div className="sidebar__collapse-heading">Trader Identity Blueprint</div>
              </div>
              <div className={`sidebar__collapse ${isOpenNum ? "show" : ""}`}>
                <ul className="collapse__links">
                  <li className="collapse__item">
                    <Link className={`sidebar__link${useLocation().pathname === "/numerologist" ? " active" : ""}`} data-testid="navNumerologist" id="menuNumerologist" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" to="/numerologist">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--ecal"></i>
                        <span className="icon-link__text">My Daily Readings </span>
                      </div>
                    </Link>
                    <Link className={`sidebar__link${useLocation().pathname === "/numerology" ? " active" : ""}`} data-testid="navTicker" id="menuTicker" to="/numerology">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--ticker"></i>
                        <span className="icon-link__text">Trader DNA Profile</span>
                      </div>
                    </Link>
                    <Link className={`sidebar__link${useLocation().pathname === "/numerologist-products" ? " active" : ""}`} data-testid="navNumerologistproduct" id="menuNumerologistproduct" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" to="/numerologist-products">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--list-reload"></i>
                        <span className="icon-link__text">Your Recommendations</span>
                      </div>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>

            


            {/* <li className="sidebar__item"><a className={`sidebar__link`} data-testid="navPremium" id="menuPremium" href="/numerologist">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--premium"></i>
                <span className="icon-link__text">Trader Identity Blueprint</span>
              </div>

            </a></li> */}
            <li>
              {/* <a className={`sidebar__link${useLocation().pathname === "/numerologist" ? " active" : ""}`} data-testid="navNumerologist" id="menuNumerologist" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="/numerologist">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--premium"></i>
                  <span className="icon-link__text">Trader Identity Blueprint</span>
                </div>
                <i className="link-tooltip link-tooltip--locked"></i>
              </a> */}
            </li>
            <li className="sidebar__item">
              <div className="sidebar__separator "></div>
            </li>
            <li>
              <a className={`sidebar__link${useLocation().pathname === "/equity-simulator" ? " active" : ""}`} data-testid="navEquitySimulator" id="menuEquitySimulator" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="/equity-simulator">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--stats-laptop"></i>
                  <span className="icon-link__text">Equity Simulator</span>
                </div>
                <i className="link-tooltip link-tooltip--locked"></i>
              </a>
            </li>
            <li className="sidebar__item">
              <Link className="sidebar__link " data-testid="navProfile" data-notification-target="3" id="menuProfile" to="/profile">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--user"></i>
                  <span className="icon-link__text">Profile</span>
                </div>
              </Link>
            </li>
            <li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navFTMOTraders" data-notification-target="1" href="#">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--user-duo"></i>
                <span className="icon-link__text">LUMIR Traders</span>
              </div>

            </a></li><li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navTradingAcademy" id="menuTradingAcademy" href="#">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--tutor"></i>
                <span className="icon-link__text">LUMIR Academy</span>
              </div>

            </a></li><li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navBilling" data-notification-target="4" id="menuBilling" href="#">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--price-tag"></i>
                <span className="icon-link__text">Billing</span>
              </div>

              <span data-notification-badge="" className="badge badge--sm badge--primary badge--outlined">3</span></a></li><li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navLeaderboard" id="menuLeaderboard" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--trophy"></i>
                  <span className="icon-link__text">Leaderboard</span>
                </div>

              </a></li><li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navCertificates" id="menuCertificates" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--achievement-filled"></i>
                  <span className="icon-link__text">Certificates</span>
                </div>

              </a></li><li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navDownloads" id="menuDownloads" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--download"></i>
                  <span className="icon-link__text">Downloads</span>
                </div>

              </a></li><li className="sidebar__item !opacity-[15%] pointer-events-none"><a className="sidebar__link " data-testid="navSocialMedia" id="menuSocialMedia" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon fi fi--social-media"></i>
                  <span className="icon-link__text">Social Media</span>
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
                <div className="sidebar__collapse-heading">Tools & Services</div>
              </div>
              <div className={`sidebar__collapse ${isOpen ? "show" : ""}`}>
                <ul className="collapse__links">
                  <li className="collapse__item">
                    <a className="sidebar__link !opacity-[15%] pointer-events-none" data-testid="navEconomicCalendar" id="menuEconomicCalendar" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--ecal"></i>
                        <span className="icon-link__text">Economic Calendar</span>
                      </div>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navSymbolsUpdates" id="menuSymbolsUpdated" href="#" target="_blank">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--list-reload"></i>
                        <span className="icon-link__text">Symbols & Updates</span>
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
                        <span className="icon-link__text">Trader's Analysis</span>
                      </div>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" id="menuTimezoneConverter" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--map-pointer"></i>
                        <span className="icon-link__text">Timezone Converter</span>
                      </div>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navPartnershipDeals" id="menuPartnershipDeals" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--deal"></i>
                        <span className="icon-link__text">Partnership Deals</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navStatisticalApp" id="menuStatisticalApp" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--stats-bordered"></i>
                        <span className="icon-link__text">Statistical App</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navSizePositionCalculator" id="menuSizePositionCalculator" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--calc"></i>
                        <span className="icon-link__text">Calculators</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navMentorApp" id="menuMentorApp" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--presentation-checked"></i>
                        <span className="icon-link__text">Mentor App</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                    <a className="sidebar__link locked pointer-events-none" data-testid="navPerformanceCoach" id="menuPerformanceCoach" data-bs-toggle="tooltip" data-bs-custom-class="tooltip--sidebar-item" data-bs-placement="right" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--performance-coaching"></i>
                        <span className="icon-link__text">Performance Coaching</span>
                      </div>
                      <i className="link-tooltip link-tooltip--locked"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="sidebar__item"><div className="sidebar__separator "></div></li><li className="sidebar__item">
              <div
                className={`sidebar__link ${isOpenSP ? "" : "collapsed"}`}
                onClick={toggleCollapseSP}
                data-bs-toggle="collapse"
              >
                <div className="sidebar__collapse-heading">Support</div>

              </div>
              <div className={`sidebar__collapse ${isOpenSP ? "show" : ""}`}>
                <ul className="collapse__links">
                  <li className="collapse__item">
                    <a className="sidebar__link locked pointer-events-none" data-testid="navCustomerSupport" data-notification-target="2" id="menuCustomerSupport" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--message"></i>
                        <span className="icon-link__text">Send message</span>
                      </div>

                    </a><a className="sidebar__link locked pointer-events-none" data-testid="navLiveChat" id="openLiveChat" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--chat"></i>
                        <span className="icon-link__text">Live Chat </span>
                      </div>

                    </a><a className="sidebar__link locked pointer-events-none" data-testid="navDiscord" href="#" target="_blank">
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

                <div className="sidebar__collapse-heading">Mobile app</div>

              </div>
              <div className={`sidebar__collapse ${isOpenUD ? "show" : ""}`}>
                <ul className="collapse__links">
                  <li className="collapse__item">
                    <a className="sidebar__link locked pointer-events-none" href="#">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--apple"></i>
                        <span className="icon-link__text">Download on App Store</span>
                      </div>

                    </a>
                    <a href="#" className="sidebar__link locked pointer-events-none">
                      <div className="icon-link">
                        <i className="icon-link__icon fi fi--google-play"></i>
                        <span className="icon-link__text">Download on Google Play</span>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </li>
            <li className="sidebar__item">
              <div className="sidebar__separator "></div>
            </li>
            <li className="sidebar__item" onClick={toggleTheme}>
              <a className="sidebar__link" href="#">
                <div className="icon-link">
                  <i className="icon-link__icon illustration illustration__daylight"></i>
                  <span className="icon-link__text dark-mode-text">Dark mode</span>
                  <span className="icon-link__text light-mode-text">Light mode</span>
                </div>
              </a>
            </li>
            <li className="sidebar__item"><a className="sidebar__link " data-testid="navBackToWebsite" id="menuBackToWebsite" href="#">
              <div className="icon-link">
                <i className="icon-link__icon fi fi--exit"></i>
                <span className="icon-link__text">Back to website</span>
              </div>

            </a>
            </li>
            <li className="sidebar__item !opacity-[15%] pointer-events-none">
              <form className="" method="post" action="/profile/change_language">
                <input type="hidden" id="language-select" name="language" value="" className="" />
                <div
                  className={`select select--animated select--lang-switcher ${isOpenLang ? "select--open" : ""}`} data-for="language-select"
                  onClick={toggleCollapseLang}
                >
                  <div className='select__input sidebar__link'>
                    <div className="lang-switcher__icon lang-switcher__icon--en"></div>English
                  </div>
                  <div className="select__options">
                    {/* <div className="select__option " data-value="de">
                      <div className="lang-switcher__icon lang-switcher__icon--de"></div>Deutsch
                    </div>
                    <div className="select__option " data-value="cs">
                      <div className="lang-switcher__icon lang-switcher__icon--cs"></div>Čeština
                    </div> */}
                    <div className="select__option select__option--disabled select__option--selected" data-value="vi">
                      <div className="lang-switcher__icon lang-switcher__icon--vi"></div>Tiếng Việt
                    </div>
                    <div className="select__option " data-value="en">
                      <div className="lang-switcher__icon lang-switcher__icon--en"></div>English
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
              </form></li>
          </ul>
        </div>
      </div>
    </div >
  );
};

export default Sidebar;
