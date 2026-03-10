import Navigator from "@/extra/Navigator";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useRouter as nextUseRouter } from "next/router";
import $ from "jquery";
import CommonDialog from "@/utils/CommonDialog";
import { toast } from "react-toastify";
import Agency from "@/assets/images/Agency";
import Host from "@/assets/images/host";
import HostRequest from "@/assets/images/hostRequest";
import Impression from "@/assets/images/impression";
import GiftCategory from "@/assets/images/giftCategory";
import Gift from "@/assets/images/gift";
import DailyCheckInReward from "@/assets/images/dailyCheckInReward";
import Plan from "@/assets/images/plan";
import Vipplan_benefits from "@/assets/images/vipplan_benefits";
import WithdrawRequest from "@/assets/images/withdrawRequest";
import User from "@/assets/images/user";
import { useSelector } from "react-redux";
import { RootStore } from "@/store/store";

const DashIcon = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
    <path d="M0 0h16v16H0zm1 1v6.5h6.5V1zm7.5 0v6.5H15V1zM15 8.5H8.5V15H15zM7.5 15V8.5H1V15z" />
  </svg>
);
const GearIcon = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
    <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492A3.246 3.246 0 0 0 8 4.754M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0" />
    <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52z" />
  </svg>
);
const PersonIcon = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
  </svg>
);

const Sidebar = () => {
  const router = useRouter();
  const nextRouter = nextUseRouter();
  const [showDialog, setShowDialog] = useState(false);

  const { currentRole: roleFromStore } = useSelector((state: RootStore) => state?.admin);
  const role =
    roleFromStore ??
    (typeof window !== "undefined" ? sessionStorage.getItem("currentRole") : null);

  const handleLogout  = () => setShowDialog(true);
  const handleOnClick = () => window && localStorage.removeItem("dialog");

  const confirmLogout = async () => {
    ["token", "admin", "key", "isAuth", "isManager", "currentRole", "admin_"].forEach(k =>
      sessionStorage.removeItem(k)
    );
    localStorage.removeItem("persist:admin");
    sessionStorage.setItem("isAgency", "false");
    toast.success("Logout successful");
    setTimeout(() => router.push("/"), 1000);
  };

  const isAdminRoute = (p: string) =>
    ["/Agency", "/Host", "/Banner", "/HostRequest", "/Impression"].includes(p);

  useEffect(() => {
    if (role === "admin" && !isAdminRoute(nextRouter.pathname)) router.push("/Agency");
  }, [nextRouter.pathname, role]);

  const genralMenu = [
    { name: "Dashboard", path: "/dashboard", navSVG: <DashIcon /> },
    { name: "User",     path: "/User/User",     path4: "/User/UserInfoPage", path2: "/User/CoinPlanHistoryPage", path3: "/PurchaseCoinPlanHistory", navSVG: <User />, onClick: handleOnClick },
    { name: "Manager",  path: "/User/Manager",  path4: "/User/UserInfoPage", path2: "/User/CoinPlanHistoryPage", path3: "/PurchaseCoinPlanHistory", navSVG: <User />, onClick: handleOnClick },
    { name: "Admin",    path: "/User/Admin",    path4: "/User/UserInfoPage", path2: "/User/CoinPlanHistoryPage", path3: "/PurchaseCoinPlanHistory", navSVG: <User />, onClick: handleOnClick },
    { name: "Reseller", path: "/User/Reseller", path4: "/User/UserInfoPage", path2: "/User/CoinPlanHistoryPage", path3: "/PurchaseCoinPlanHistory", navSVG: <User />, onClick: handleOnClick },
  ];

  const managerMenu = [
    { name: "Dashboard", path: "/dashboard",  navSVG: <DashIcon /> },
    { name: "Admin",     path: "/User/Admin", path4: "/User/UserInfoPage", path2: "/User/CoinPlanHistoryPage", path3: "/PurchaseCoinPlanHistory", navSVG: <User />, onClick: handleOnClick },
  ];

  const hostAndAgency = [
    { name: "Agency",       path: "/Agency",     path2: "/Host/AgencyWiseHost", navSVG: <Agency />,      onClick: handleOnClick },
    { name: "Host",         path: "/Host",        path2: "/Host/HostInfoPage",  path3: "/Host/HostHistoryPage", navSVG: <Host />, onClick: handleOnClick },
    { name: "Host Request", path: "/HostRequest", path2: "/HostProfile",        navSVG: <HostRequest /> },
    { name: "Host Tags",    path: "/Impression",  navSVG: <Impression />,       onClick: handleOnClick },
  ];

  const giftAndRewards = [
    { name: "Gift Category", path: "/GiftCategory",      navSVG: <GiftCategory />,       onClick: handleOnClick },
    { name: "Gift",          path: "/GiftPage",           navSVG: <Gift />,               onClick: handleOnClick },
    { name: "Daily CheckIn", path: "/DailyCheckInReward", navSVG: <DailyCheckInReward />, onClick: handleOnClick },
    { name: "Banner", path: "/Banner", onClick: handleOnClick, navSVG: <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/><path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1z"/></svg> },
    { name: "Frame", path: "/Frame", onClick: handleOnClick, navSVG: <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M0 1a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm1 0v14h14V1zm1 1h12v12H2zm1 1v10h10V3z"/></svg> },
    { name: "Entry", path: "/Entry", onClick: handleOnClick, navSVG: <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4.5v-5h4v5H15a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354zM2.5 14V7.707l5.5-5.5 5.5 5.5V14H11v-5H5v5z"/></svg> },
    { name: "Tag",   path: "/Tag",   onClick: handleOnClick, navSVG: <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M2 1a1 1 0 0 0-1 1v4.586a1 1 0 0 0 .293.707l7 7a1 1 0 0 0 1.414 0l4.586-4.586a1 1 0 0 0 0-1.414l-7-7A1 1 0 0 0 6.586 1zm4 3.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/></svg> },
  ];

  const packages = [
    { name: "Plan",              path: "/Plan",             navSVG: <Plan />,             onClick: handleOnClick },
    { name: "Vip Plan Benefits", path: "/VipPlanPrevilage", navSVG: <Vipplan_benefits />, onClick: handleOnClick },
  ];

  const finance = [
    { name: "Withdrawal", path: "/WithdrawRequest", navSVG: <WithdrawRequest />, onClick: handleOnClick },
  ];

  const setting = [
    { name: "Setting", path: "/Setting",      navSVG: <GearIcon />,   onClick: handleOnClick },
    { name: "Profile", path: "/adminProfile", navSVG: <PersonIcon />, onClick: handleOnClick },
  ];

  const renderMenuItems = (items: any[]) =>
    items.map((res: any, i: number) => (
      <React.Fragment key={i}>
        <Navigator
          name={res?.name}   path={res?.path}
          path2={res?.path2} path3={res?.path3} path4={res?.path4}
          navIcon={res?.navIcon} navSVG={res?.navSVG}
          onClick={res?.onClick}
        >
          {res?.subMenu && (
            <ul className="subMenu">
              <span className="subhead">{res?.name}</span>
              {res?.subMenu?.map((sub: any) => (
                <Navigator name={sub.subName} path={sub.subPath} onClick={sub.onClick} key={sub.subPath} />
              ))}
            </ul>
          )}
        </Navigator>
      </React.Fragment>
    ));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Outfit:wght@400;500;600;700&display=swap');

        /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
           WHITE THEME — colour token system
           All raw values defined once as CSS vars.
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
        .wpc-sidebar {
          /* palette */
          --sb-bg:          #ffffff;
          --sb-page:        #f4f5fb;
          --sb-border:      #e8eaf2;
          --sb-accent:      #6366f1;
          --sb-purple:      #a855f7;
          --sb-accent-soft: rgba(99,102,241,0.08);
          --sb-accent-mid:  rgba(99,102,241,0.13);
          --sb-accent-glow: rgba(99,102,241,0.20);
          --sb-text:        #64748b;
          --sb-text-bright: #1e2235;
          --sb-text-dim:    #a0a8c0;
          --sb-danger:      #f43f5e;
          --sb-dsof:        rgba(244,63,94,0.07);
          --sb-dbdr:        rgba(244,63,94,0.18);

          /* layout */
          width: 280px;
          min-width: 280px;
          height: 100vh;
          background: var(--sb-bg);
          border-right: 1px solid var(--sb-border);
          display: flex;
          flex-direction: column;
          font-family: 'Outfit', sans-serif;
          box-shadow: 2px 0 20px rgba(99,102,241,0.07);
          position: relative;
        }

        /* ── Brand header ──────────────────────── */
        .wpc-sidebar .sb-header {
          padding: 18px 20px 15px;
          border-bottom: 1px solid var(--sb-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-shrink: 0;
          background: linear-gradient(135deg,
            rgba(99,102,241,0.05) 0%,
            rgba(168,85,247,0.02) 100%);
        }

        .wpc-sidebar .sb-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .wpc-sidebar .sb-logo {
          width: 44px; height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--sb-accent), var(--sb-purple));
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 16px var(--sb-accent-glow);
          flex-shrink: 0;
        }

        .wpc-sidebar .sb-logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }

        .wpc-sidebar .sb-name {
          font-family: 'Rajdhani', sans-serif;
          font-weight: 700;
          font-size: 21px;
          letter-spacing: .3px;
          background: linear-gradient(90deg, var(--sb-accent), var(--sb-purple));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .wpc-sidebar .sb-tagline {
          font-size: 9.5px;
          font-weight: 600;
          color: var(--sb-text-dim);
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin-top: 4px;
        }

        .wpc-sidebar .sb-close {
          width: 32px; height: 32px;
          border-radius: 9px;
          background: var(--sb-page);
          border: 1px solid var(--sb-border);
          color: var(--sb-text-dim);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          font-size: 14px;
          transition: background .18s, color .18s, border-color .18s;
          flex-shrink: 0;
        }
        .wpc-sidebar .sb-close:hover {
          background: var(--sb-accent-soft);
          border-color: var(--sb-accent);
          color: var(--sb-accent);
        }

        /* ── Scroll area ───────────────────────── */
        .wpc-sidebar .sb-scroll {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 10px 12px 0;
        }
        .wpc-sidebar .sb-scroll::-webkit-scrollbar { width: 3px; }
        .wpc-sidebar .sb-scroll::-webkit-scrollbar-track { background: transparent; }
        .wpc-sidebar .sb-scroll::-webkit-scrollbar-thumb {
          background: rgba(99,102,241,0.18);
          border-radius: 10px;
        }

        /* ── Section labels ────────────────────── */
        .wpc-sidebar .sb-label {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 18px 8px 6px;
          list-style: none;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 1.3px;
          text-transform: uppercase;
          color: var(--sb-text-dim);
        }
        .wpc-sidebar .sb-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--sb-border);
        }

        /* ── Nav links ─────────────────────────── */
        .wpc-sidebar .mainMenu {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .wpc-sidebar .mainMenu > li > a {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 13px;
          border-radius: 10px;
          border: 1px solid transparent;
          color: var(--sb-text);
          text-decoration: none;
          font-family: 'Outfit', sans-serif;
          font-size: 15.5px;
          font-weight: 600;
          margin-bottom: 2px;
          transition: background .15s, color .15s, border-color .15s, box-shadow .15s;
          position: relative;
          cursor: pointer;
        }

        /* icons inside links */
        .wpc-sidebar .mainMenu > li > a svg,
        .wpc-sidebar .mainMenu > li > a > div svg {
          width: 18px; height: 18px;
          flex-shrink: 0;
          opacity: .45;
          transition: opacity .15s;
        }

        /* hover state */
        .wpc-sidebar .mainMenu > li > a:hover {
          background: var(--sb-accent-soft);
          color: var(--sb-accent);
        }
        .wpc-sidebar .mainMenu > li > a:hover svg,
        .wpc-sidebar .mainMenu > li > a:hover > div svg {
          opacity: .9;
        }

        /* active state */
        .wpc-sidebar .mainMenu > li > a.activeMenu {
          background: linear-gradient(135deg,
            rgba(99,102,241,0.12) 0%,
            rgba(168,85,247,0.06) 100%);
          color: var(--sb-accent);
          border-color: rgba(99,102,241,0.20);
          box-shadow: 0 2px 12px rgba(99,102,241,0.09);
          font-weight: 700;
        }
        .wpc-sidebar .mainMenu > li > a.activeMenu svg,
        .wpc-sidebar .mainMenu > li > a.activeMenu > div svg {
          opacity: 1;
        }

        /* active left pill */
        .wpc-sidebar .mainMenu > li > a.activeMenu::before {
          content: '';
          position: absolute;
          left: 0; top: 50%;
          transform: translateY(-50%);
          width: 3px; height: 55%;
          background: linear-gradient(180deg, var(--sb-accent), var(--sb-purple));
          border-radius: 0 3px 3px 0;
        }

        /* ── Logout footer ─────────────────────── */
        .wpc-sidebar .sb-footer {
          flex-shrink: 0;
          padding: 12px;
          border-top: 1px solid var(--sb-border);
          background: linear-gradient(0deg,
            rgba(244,63,94,0.025) 0%,
            transparent 100%);
        }

        .wpc-sidebar .sb-logout {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 11px 16px;
          border-radius: 10px;
          background: var(--sb-dsof);
          border: 1px solid var(--sb-dbdr);
          color: var(--sb-danger);
          font-family: 'Outfit', sans-serif;
          font-size: 15.5px;
          font-weight: 600;
          cursor: pointer;
          text-align: left;
          transition: background .18s, border-color .18s, box-shadow .18s;
        }
        .wpc-sidebar .sb-logout:hover {
          background: rgba(244,63,94,0.12);
          border-color: rgba(244,63,94,0.32);
          box-shadow: 0 2px 14px rgba(244,63,94,0.11);
        }
        .wpc-sidebar .sb-logout svg {
          opacity: .65;
          flex-shrink: 0;
          transition: opacity .18s;
        }
        .wpc-sidebar .sb-logout:hover svg { opacity: 1; }

        /* hide jQuery overlay */
        .wpc-sidebar .blackBox { display: none !important; }
      `}</style>

      <CommonDialog
        open={showDialog}
        onCancel={() => setShowDialog(false)}
        onConfirm={confirmLogout}
        text="LogOut"
      />

      <div className="mainSidebar">
        <SideMenuJS />

        <div className="sideBar wpc-sidebar">

          {/* ── Brand Header ── */}
          <div className="sb-header sideBarLogo">
            <div className="sb-brand">
              <div className="sb-logo">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  <polygon points="10,9 10,15 15,12" fill="white" stroke="none" />
                </svg>
              </div>
              <div className="sb-logo-text">
                <span className="sb-name">WePlayChat</span>
                <span className="sb-tagline">Admin Panel</span>
              </div>
            </div>
            <div className="sb-close navToggle">
              <i className="ri-close-line" />
            </div>
            <div className="blackBox navToggle" />
          </div>

          {/* ── Scrollable Nav ── */}
          <div className="sb-scroll">
            <nav>
              <ul className="mainMenu webMenu">

                {role !== "admin" && role !== "manager" && renderMenuItems(genralMenu)}
                {role === "manager" && renderMenuItems(managerMenu)}

                <li className="sb-label">Host &amp; Agency</li>
                {renderMenuItems(hostAndAgency)}

                {role !== "admin" && role !== "manager" && (
                  <>
                    <li className="sb-label">Gifts &amp; Rewards</li>
                    {renderMenuItems(giftAndRewards)}

                    <li className="sb-label">Packages</li>
                    {renderMenuItems(packages)}

                    <li className="sb-label">Finance</li>
                    {renderMenuItems(finance)}

                    <li className="sb-label">Settings</li>
                    {renderMenuItems(setting)}
                  </>
                )}

                <li style={{ height: "16px", listStyle: "none" }} />
              </ul>
            </nav>
          </div>

          {/* ── Logout Footer ── */}
          <div className="sb-footer">
            <button className="sb-logout" onClick={handleLogout}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              LogOut
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default Sidebar;

export const SideMenuJS = () => {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    $(".subMenu").hide();
    const handleNav = (event: any) => {
      const t = event.currentTarget;
      $(".subMenu").not($(t).next(".subMenu")).slideUp();
      $(".mainMenu i").not($(t).children("i")).removeClass("rotate90");
      $(t).next(".subMenu").slideToggle();
      $(t).children("i").toggleClass("rotate90");
    };
    $(".mainMenu.webMenu > li > a").on("click", handleNav);
    const handleSidebar = () => {
      $(".subMenu").slideUp();
      $(".mainMenu i").removeClass("rotate90");
      $(".mainAdminGrid").toggleClass("webAdminGrid");
      $(".mainMenu").toggleClass("mobMenu webMenu");
      setMenu(prev => !prev);
    };
    $(".navToggle").on("click", handleSidebar);
    return () => {
      $(".mainMenu > li > a").off("click", handleNav);
      $(".navToggle").off("click", handleSidebar);
    };
  }, [menu]);
  return null;
};