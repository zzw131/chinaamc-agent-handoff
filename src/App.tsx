import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Compass,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { MemberTier, NavActions, PageId, RouteEntry, WatchlistFundItem } from './types';
import { BUSINESS_FLOWS, PAGES_META } from './data/appData';
import {
  P0001SplashAgreement,
  P0002Home,
  P0003Market,
  P0005Mine,
} from './pages/CorePages';
import {
  P0007AllFunds,
  P0020Search,
  P0021SearchResult,
  P0022IndexDetail,
} from './pages/FundAndMarketPages';
import {
  P0012TargetInvest,
  P0013PensionZone,
  P0037SteadyWealthH5,
} from './pages/ActivityPages';
import {
  MemberPushSettingsPage,
  P0011MemberCenter,
  getMemberStatusBarBg,
} from './pages/MemberCenterPage';
import {
  P0004Login,
  P0033Register,
  P0035ForgotPassword,
} from './pages/AuthPages';
import {
  P0023Settings,
  P0024About,
  P0029Agreements,
  P0030AgreementDetailH5,
  P0031ElderMode,
  P0032PushSettings,
} from './pages/SettingsPages';
import { ChinaAmcLogo, IosHomeIndicator, IosStatusBar } from './components/AppChrome';
import { PointsCenterPage } from './pages/PointsCenterPage';
import { ManagerTalkPage } from './pages/ManagerTalkPage';
import { AssetsPage } from './pages/AssetsPage';
import { FundDetailPage } from './pages/FundDetailPage';
import {
  ArticleDetailPage,
  FundArchivePage,
  FundFilterPage,
  FundTradingRulesPage,
  ManagerProfilePage,
  MessageCenterPage,
  QaDetailPage,
} from './pages/SecondaryPages';
import { MyWatchlistPage } from './pages/MyWatchlistPage';
import { FundAdvisoryPage } from './pages/FundAdvisoryPage';
import { WatchlistFundPickerPage } from './pages/WatchlistFundPickerPage';

interface ToastState {
  message: string;
  variant: 'default' | 'unverified' | 'safety';
}

export function App() {
  const [stack, setStack] = useState<RouteEntry[]>([{ pageId: 'P0002' }]);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [moduleFilter, setModuleFilter] = useState<string>('全部');
  const [viewportWidth, setViewportWidth] = useState<375 | 390>(375);
  const [userName, setUserName] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem('chinaamc_demo_user');
    } catch {
      return null;
    }
  });
  const [watchlist, setWatchlist] = useState<WatchlistFundItem[]>([]);
  const [memberTier, setMemberTier] = useState<MemberTier>('platinum');
  const [memberCertified, setMemberCertified] = useState(false);
  const [memberPopupDismissed, setMemberPopupDismissed] = useState(false);
  const [memberPushBannerDismissed, setMemberPushBannerDismissed] = useState(false);
  const [memberPushEnabled, setMemberPushEnabled] = useState(false);

  const handleMemberCertify = useCallback(() => {
    setMemberCertified(true);
    setMemberTier('gold');
    setMemberPopupDismissed(true);
    setMemberPushBannerDismissed(false);
    setToast({ message: '身份认证成功，欢迎加入华夏基金会员中心', variant: 'default' });
  }, []);

  const isLoggedIn = userName !== null;
  const currentRoute = stack[stack.length - 1];
  const currentMeta =
    PAGES_META.find((p) => p.id === currentRoute.pageId) ||
    (currentRoute.pageId === 'POINTS_CENTER'
      ? {
          id: 'POINTS_CENTER' as const,
          name: '积分中心',
          module: '我的',
          level: 2,
          type: 'WebView (H5)',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 0,
          unverifiedCount: 2,
        }
      : currentRoute.pageId === 'ASSETS'
      ? {
          id: 'ASSETS' as const,
          name: '资产',
          module: '资产',
          level: 1,
          type: '原生 Fragment',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 0,
          unverifiedCount: 4,
        }
      : currentRoute.pageId === 'FUND_DETAIL'
      ? {
          id: 'FUND_DETAIL' as const,
          name: '基金详情',
          module: '基金',
          level: 2,
          type: '原生 Activity',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 0,
          unverifiedCount: 4,
        }
      : currentRoute.pageId === 'FUND_TRADING_RULES'
      ? {
          id: 'FUND_TRADING_RULES' as const,
          name: '交易信息',
          module: '基金',
          level: 3,
          type: 'WebView (H5)',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 2,
          unverifiedCount: 0,
        }
      : currentRoute.pageId === 'FUND_ARCHIVE'
      ? {
          id: 'FUND_ARCHIVE' as const,
          name: '基金档案',
          module: '基金',
          level: 3,
          type: 'WebView (H5)',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 3,
          unverifiedCount: 0,
        }
      : currentRoute.pageId === 'MANAGER_PROFILE'
      ? {
          id: 'MANAGER_PROFILE' as const,
          name: '基金经理主页',
          module: '基金',
          level: 3,
          type: '原生 Activity',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 3,
          unverifiedCount: 0,
        }
      : currentRoute.pageId === 'FUND_FILTER'
      ? {
          id: 'FUND_FILTER' as const,
          name: '基金筛选',
          module: '基金',
          level: 3,
          type: '原生 Activity',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 3,
          unverifiedCount: 0,
        }
      : currentRoute.pageId === 'ARTICLE_DETAIL'
      ? {
          id: 'ARTICLE_DETAIL' as const,
          name: '资讯详情',
          module: '资讯',
          level: 3,
          type: 'WebView (H5)',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 2,
          unverifiedCount: 0,
        }
      : currentRoute.pageId === 'MESSAGE_CENTER'
      ? {
          id: 'MESSAGE_CENTER' as const,
          name: '消息中心',
          module: '首页',
          level: 2,
          type: '原生 Activity',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 2,
          unverifiedCount: 0,
        }
      : currentRoute.pageId === 'QA_DETAIL'
      ? {
          id: 'QA_DETAIL' as const,
          name: '问答详情',
          module: '资讯',
          level: 3,
          type: '原生 Activity',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 2,
          unverifiedCount: 0,
        }
      : currentRoute.pageId === 'MY_WATCHLIST'
      ? {
          id: 'MY_WATCHLIST' as const,
          name: '我的自选',
          module: '基金',
          level: 2,
          type: '原生 Activity',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 2,
          unverifiedCount: 0,
        }
      : currentRoute.pageId === 'WATCHLIST_ADD_FUND'
      ? {
          id: 'WATCHLIST_ADD_FUND' as const,
          name: '添加自选基金',
          module: '基金',
          level: 3,
          type: '原生 Activity',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 3,
          unverifiedCount: 0,
        }
      : currentRoute.pageId === 'MEMBER_PUSH_SETTINGS'
      ? {
          id: 'MEMBER_PUSH_SETTINGS' as const,
          name: '会员中心推送设置',
          module: '会员',
          level: 3,
          type: '原生 Activity',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 1,
          unverifiedCount: 0,
        }
      : currentRoute.pageId === 'FUND_ADVISORY'
      ? {
          id: 'FUND_ADVISORY' as const,
          name: '基金投顾',
          module: '基金',
          level: 2,
          type: 'WebView (H5)',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 1,
          unverifiedCount: 0,
        }
      : {
          id: 'MANAGER_TALK' as const,
          name: '基金经理说',
          module: '资讯',
          level: 1,
          type: '原生 Fragment',
          status: 'captured' as const,
          loginRequired: false,
          verifiedCount: 0,
          unverifiedCount: 2,
        });

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = useCallback(
    (message: string, variant: 'default' | 'unverified' | 'safety' = 'default') => {
      setToast({ message, variant });
    },
    []
  );

  const navigate = useCallback((pageId: PageId, params?: RouteEntry['params']) => {
    setStack((prev) => [...prev, { pageId, params }]);
  }, []);

  const replace = useCallback((pageId: PageId, params?: RouteEntry['params']) => {
    setStack([{ pageId, params }]);
  }, []);

  const goBack = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{ pageId: 'P0002' }]));
  }, []);

  const loginSuccess = useCallback(
    (name = '邹志伟') => {
      setUserName(name);
      try {
        window.localStorage.setItem('chinaamc_demo_user', name);
      } catch {
        // ignore storage errors in restricted frames
      }
      setStack((prev) => {
        if (prev.length > 1) {
          return prev.slice(0, -1);
        }
        return [{ pageId: 'P0002' }];
      });
      setToast({ message: `登录成功，欢迎回来 ${name}`, variant: 'default' });
    },
    []
  );

  const logout = useCallback(() => {
    setUserName(null);
    try {
      window.localStorage.removeItem('chinaamc_demo_user');
    } catch {
      // ignore storage errors in restricted frames
    }
    setToast({ message: '已退出登录', variant: 'default' });
  }, []);

  const triggerLoginGate = useCallback(
    (reason: string) => {
      if (userName !== null) {
        setToast({
          message: `已登录（${userName}）· 该金融交易/未采集页面仅作原型展示`,
          variant: 'safety',
        });
        return;
      }
      setStack((prev) => [...prev, { pageId: 'P0004', params: { loginReason: reason } }]);
    },
    [userName]
  );

  const isInWatchlist = useCallback(
    (code: string) => watchlist.some((item) => item.code === code),
    [watchlist]
  );

  const toggleWatchlist = useCallback(
    (item: WatchlistFundItem): boolean => {
      const exists = watchlist.some((f) => f.code === item.code);
      setWatchlist((prev) =>
        prev.some((f) => f.code === item.code)
          ? prev.filter((f) => f.code !== item.code)
          : [item, ...prev]
      );
      return !exists;
    },
    [watchlist]
  );

  const importHoldingsToWatchlist = useCallback(() => {
    const demoHoldings: WatchlistFundItem[] = [
      {
        code: '588170',
        name: '华夏上证科创板半导体材料设备主题ETF',
        unitNav: '0.8105',
        dayChange: '+10.21%',
        dayChangeUp: true,
        category: '指数型',
      },
      {
        code: '021482',
        name: '华夏中证红利低波动ETF发起式联接A',
        unitNav: '1.1219',
        dayChange: '-0.92%',
        dayChangeUp: false,
        category: '指数型',
      },
    ];
    setWatchlist((prev) => {
      const existing = new Set(prev.map((f) => f.code));
      const next = [...prev];
      demoHoldings.forEach((h) => {
        if (!existing.has(h.code)) next.push(h);
      });
      return next;
    });
    setToast({ message: '已导入 2 只演示持仓基金至我的自选', variant: 'default' });
  }, []);

  const nav: NavActions = {
    navigate,
    replace,
    goBack,
    triggerLoginGate,
    showToast,
    isLoggedIn,
    userName,
    loginSuccess,
    logout,
    watchlist,
    isInWatchlist,
    toggleWatchlist,
    importHoldingsToWatchlist,
  };

  const renderPage = () => {
    const { pageId, params } = currentRoute;
    switch (pageId) {
      case 'P0001':
        return <P0001SplashAgreement nav={nav} />;
      case 'P0002':
        return <P0002Home nav={nav} />;
      case 'P0003':
        return <P0003Market nav={nav} />;
      case 'P0004':
        return <P0004Login nav={nav} loginReason={params?.loginReason} />;
      case 'P0005':
        return <P0005Mine nav={nav} />;
      case 'P0007':
        return <P0007AllFunds nav={nav} />;
      case 'P0011':
        return (
          <P0011MemberCenter
            nav={nav}
            activeTier={memberTier}
            setActiveTier={setMemberTier}
            isCertified={memberCertified}
            onCertify={handleMemberCertify}
            popupDismissed={memberPopupDismissed}
            setPopupDismissed={setMemberPopupDismissed}
            pushBannerDismissed={memberPushBannerDismissed}
            setPushBannerDismissed={setMemberPushBannerDismissed}
            viewportWidth={viewportWidth}
          />
        );
      case 'P0012':
        return <P0012TargetInvest nav={nav} />;
      case 'P0013':
        return <P0013PensionZone nav={nav} viewportWidth={viewportWidth} />;
      case 'P0020':
        return <P0020Search nav={nav} />;
      case 'P0021':
        return <P0021SearchResult nav={nav} keyword={params?.keyword} />;
      case 'P0022':
        return <P0022IndexDetail nav={nav} indexCode={params?.indexCode} />;
      case 'P0023':
        return <P0023Settings nav={nav} />;
      case 'P0024':
        return <P0024About nav={nav} />;
      case 'P0029':
        return <P0029Agreements nav={nav} />;
      case 'P0030':
        return <P0030AgreementDetailH5 nav={nav} agreementTitle={params?.agreementTitle} />;
      case 'P0031':
        return <P0031ElderMode nav={nav} />;
      case 'P0032':
        return <P0032PushSettings nav={nav} />;
      case 'P0033':
        return <P0033Register nav={nav} />;
      case 'P0035':
        return <P0035ForgotPassword nav={nav} />;
      case 'P0037':
        return <P0037SteadyWealthH5 nav={nav} />;
      case 'POINTS_CENTER':
        return <PointsCenterPage nav={nav} />;
      case 'MANAGER_TALK':
        return <ManagerTalkPage nav={nav} />;
      case 'ASSETS':
        return <AssetsPage nav={nav} />;
      case 'FUND_DETAIL':
        return (
          <FundDetailPage
            nav={nav}
            fundCode={params?.fundCode}
            fundName={params?.fundName}
          />
        );
      case 'FUND_TRADING_RULES':
        return <FundTradingRulesPage nav={nav} fundName={params?.fundName} />;
      case 'FUND_ARCHIVE':
        return (
          <FundArchivePage
            nav={nav}
            initialTab={params?.archiveTab}
            fundCode={params?.fundCode}
            fundName={params?.fundName}
          />
        );
      case 'MANAGER_PROFILE':
        return <ManagerProfilePage nav={nav} managerName={params?.managerName} />;
      case 'FUND_FILTER':
        return <FundFilterPage nav={nav} />;
      case 'ARTICLE_DETAIL':
        return (
          <ArticleDetailPage
            nav={nav}
            articleTitle={params?.articleTitle}
            articleAuthor={params?.articleAuthor}
          />
        );
      case 'MESSAGE_CENTER':
        return <MessageCenterPage nav={nav} />;
      case 'QA_DETAIL':
        return (
          <QaDetailPage
            nav={nav}
            qaQuestion={params?.qaQuestion}
            qaManager={params?.qaManager}
          />
        );
      case 'MY_WATCHLIST':
        return <MyWatchlistPage nav={nav} />;
      case 'WATCHLIST_ADD_FUND':
        return <WatchlistFundPickerPage nav={nav} />;
      case 'MEMBER_PUSH_SETTINGS':
        return (
          <MemberPushSettingsPage
            nav={nav}
            enabled={memberPushEnabled}
            setEnabled={setMemberPushEnabled}
          />
        );
      case 'FUND_ADVISORY':
        return <FundAdvisoryPage nav={nav} />;
    }
  };

  const statusBarDark =
    currentRoute.pageId === 'P0002' ||
    currentRoute.pageId === 'P0011' ||
    currentRoute.pageId === 'P0024' ||
    currentRoute.pageId === 'P0029' ||
    currentRoute.pageId === 'P0030' ||
    currentRoute.pageId === 'P0001' ||
    currentRoute.pageId === 'POINTS_CENTER' ||
    currentRoute.pageId === 'ASSETS' ||
    currentRoute.pageId === 'FUND_DETAIL' ||
    currentRoute.pageId === 'ARTICLE_DETAIL' ||
    currentRoute.pageId === 'MESSAGE_CENTER' ||
    currentRoute.pageId === 'FUND_ADVISORY';

  const statusBarBg =
    currentRoute.pageId === 'P0002'
      ? 'bg-[#FF4D42] text-white'
      : currentRoute.pageId === 'POINTS_CENTER'
      ? 'bg-[#E31C23] text-white'
      : currentRoute.pageId === 'FUND_ADVISORY'
      ? 'bg-[#E01E26] text-white'
      : currentRoute.pageId === 'ASSETS'
      ? 'bg-[#DE1920] text-white'
      : currentRoute.pageId === 'FUND_DETAIL'
      ? 'bg-[#DC1D26] text-white'
      : currentRoute.pageId === 'ARTICLE_DETAIL'
      ? 'bg-[#E1252C] text-white'
      : currentRoute.pageId === 'MESSAGE_CENTER'
      ? 'bg-[#DE3142] text-white'
      : currentRoute.pageId === 'P0011'
      ? getMemberStatusBarBg(memberTier)
      : currentRoute.pageId === 'P0013'
      ? 'bg-[#DF401C] text-white'
      : currentRoute.pageId === 'P0001'
      ? 'bg-[#686868] text-white'
      : currentRoute.pageId === 'P0024' ||
        currentRoute.pageId === 'P0029' ||
        currentRoute.pageId === 'P0030'
      ? 'bg-[#C9161D] text-white'
      : currentRoute.pageId === 'P0037'
      ? 'bg-[#FDECEF] text-[#16171C]'
      : 'bg-white text-[#16171C]';

  const modules = ['全部', '首页', '行情', '基金', '搜索', '活动', '会员', '养老', '账户', '我的', '公共'];
  const visiblePages = PAGES_META.filter(
    (p) => moduleFilter === '全部' || p.module === moduleFilter
  );

  return (
    <div className="min-h-[100dvh] w-full bg-[#F2F3F5] text-[#16171C]">
      {/* Mobile-first full-screen experience (< lg) & Dual-pane desktop showcase (>= lg) */}
      <div className="lg:max-w-[1320px] lg:mx-auto lg:px-8 lg:py-7 lg:flex lg:gap-10 lg:items-start">
        {/* Live App Viewport (iPhone 375×812 / 390×844 logical HIG sizing) */}
        <div
          className={`h-[100dvh] w-full lg:max-h-[calc(100dvh-56px)] lg:shrink-0 lg:sticky lg:top-7 bg-white lg:rounded-[44px] lg:shadow-[0_24px_64px_-20px_rgba(22,23,28,0.22)] lg:border lg:border-[#E3E5EA] flex flex-col overflow-hidden relative transition-[width,height] duration-200 ${
            viewportWidth === 375 ? 'lg:w-[375px] lg:h-[812px]' : 'lg:w-[390px] lg:h-[844px]'
          }`}
        >
          {/* Apple iOS HIG Official Status Bar (44px @ 375px, 47px @ 390px) */}
          <IosStatusBar
            darkContent={!statusBarDark}
            bgClassName={statusBarBg}
            viewportWidth={viewportWidth}
            overlay={currentRoute.pageId === 'P0011' || currentRoute.pageId === 'P0013'}
          />

          {/* Active Page Surface */}
          <main className="flex-1 min-h-0 relative overflow-hidden">
            {renderPage()}

            {/* In-App Toast Notification */}
            {toast && (
              <div
                role="status"
                className={`absolute left-4 right-4 z-50 px-3.5 py-2.5 rounded-xl text-[12px] leading-snug shadow-lg text-center ${
                  currentRoute.pageId === 'P0011' ? 'top-14 lg:top-[96px]' : 'bottom-16'
                } ${
                  toast.variant === 'safety'
                    ? 'bg-[#2B1617]/95 text-[#FFE7E7] border border-[#E31B23]/40'
                    : toast.variant === 'unverified'
                    ? 'bg-[#1D2029]/92 text-white'
                    : 'bg-[#16171C]/90 text-white'
                }`}
              >
                {toast.message}
              </div>
            )}
          </main>

          {/* Apple iOS HIG Home Indicator (34px bottom safe area) */}
          <IosHomeIndicator dark={currentRoute.pageId === 'P0011'} />

          {/* Full-frame Portal Mount for Seamless Bottom Sheets & Overlays */}
          <div
            id="app-viewport-portal"
            className="pointer-events-none absolute inset-0 z-50 overflow-hidden"
          />
        </div>

        {/* Desktop Companion Directory & Flow Explorer (hidden on mobile screens) */}
        <aside className="hidden lg:flex flex-col gap-6 pt-1">
          {/* Header Section */}
          <div className="bg-white rounded-2xl border border-[#E6E8EC] p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <ChinaAmcLogo size={38} />
                <div>
                  <h1 className="text-[22px] font-bold text-[#16171C] tracking-tight">
                    华夏基金管家交互还原
                  </h1>
                  <p className="text-[13.5px] text-[#666666] mt-0.5">
                    v7.0.2 · 21 个实采页面 · F001–F007 核心流程 · 金融安全边界模拟
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="inline-flex items-center rounded-lg border border-[#E2E4E8] p-0.5 bg-[#F6F7F8] text-[12px] font-num">
                  {([375, 390] as const).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setViewportWidth(w)}
                      className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                        viewportWidth === w
                          ? 'bg-white text-[#16171C] font-semibold shadow-2xs'
                          : 'text-[#666666] hover:text-[#16171C]'
                      }`}
                    >
                      {w}px
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={goBack}
                  disabled={stack.length <= 1}
                  className="px-3 py-2 rounded-lg border border-[#E2E4E8] text-[13px] font-medium text-[#33363F] hover:bg-[#F6F7F8] disabled:opacity-40 flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>返回上页</span>
                </button>
                <button
                  type="button"
                  onClick={() => replace('P0001')}
                  className="px-3.5 py-2 rounded-lg bg-[#E31B23] text-white text-[13px] font-medium hover:bg-[#C8161D] flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>冷启动演示 (P0001)</span>
                </button>
              </div>
            </div>

            {/* Current Page Summary Strip */}
            <div className="mt-5 pt-4 border-t border-[#F0F1F3] grid grid-cols-4 gap-4 text-[13px]">
              <div>
                <div className="text-[#8A8F99] text-[12px]">当前页面</div>
                <div className="font-semibold text-[#16171C] mt-0.5 font-num">
                  {currentMeta.id} · {currentMeta.name}
                </div>
              </div>
              <div>
                <div className="text-[#8A8F99] text-[12px]">登录状态</div>
                <div className="mt-0.5 flex items-center gap-2">
                  <span
                    className={`font-medium ${
                      isLoggedIn ? 'text-[#189E4A]' : 'text-[#666666]'
                    }`}
                  >
                    {isLoggedIn ? `已登录（${userName}）` : '未登录'}
                  </span>
                  {isLoggedIn && (
                    <button
                      type="button"
                      onClick={logout}
                      className="text-[11.5px] text-[#E31B23] hover:underline cursor-pointer"
                    >
                      退出
                    </button>
                  )}
                </div>
              </div>
              <div>
                <div className="text-[#8A8F99] text-[12px]">实测 / 未验证交互</div>
                <div className="font-medium text-[#33363F] mt-0.5 font-num">
                  {currentMeta.verifiedCount} 已验证 / {currentMeta.unverifiedCount} 未验证
                </div>
              </div>
              <div>
                <div className="text-[#8A8F99] text-[12px]">导航栈深度</div>
                <div className="font-medium text-[#33363F] mt-0.5 font-num">
                  {stack.map((s) => s.pageId).join(' → ')}
                </div>
              </div>
            </div>
          </div>

          {/* F001-F007 Business Flows */}
          <section className="bg-white rounded-2xl border border-[#E6E8EC] p-6">
            <div className="flex items-center gap-2 mb-4">
              <Compass className="w-4 h-4 text-[#E31B23]" />
              <h2 className="text-[16px] font-bold text-[#16171C]">已观察核心流程（F001–F007）</h2>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {BUSINESS_FLOWS.map((flow) => (
                <button
                  key={flow.id}
                  type="button"
                  onClick={() => replace(flow.startPage)}
                  className="p-3 rounded-xl border border-[#ECEEF1] hover:border-[#E31B23]/40 hover:bg-[#FFF9F9] text-left transition-colors flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold text-[#16171C] truncate">
                      <span className="font-num text-[#E31B23] mr-1.5">{flow.id}</span>
                      {flow.name}
                    </div>
                    <div className="text-[11.5px] text-[#7A7D82] mt-0.5 truncate">
                      {flow.summary}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#B6BCC2] shrink-0" />
                </button>
              ))}
            </div>
          </section>

          {/* All 21 Pages Direct Directory */}
          <section className="bg-white rounded-2xl border border-[#E6E8EC] p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="text-[16px] font-bold text-[#16171C]">全部 21 个已采集页面目录</h2>
              <span className="text-[12px] text-[#8A8F99] font-num">
                共 {visiblePages.length} 页
              </span>
            </div>

            {/* Module Filter Buttons */}
            <div className="flex items-center gap-1.5 flex-wrap mb-4">
              {modules.map((mod) => (
                <button
                  key={mod}
                  type="button"
                  onClick={() => setModuleFilter(mod)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer ${
                    moduleFilter === mod
                      ? 'bg-[#16171C] text-white'
                      : 'bg-[#F4F5F7] text-[#555964] hover:text-[#16171C]'
                  }`}
                >
                  {mod}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {visiblePages.map((p) => {
                const isActive = p.id === currentRoute.pageId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => replace(p.id)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#E31B23] bg-[#FFF5F5]'
                        : 'border-[#ECEEF1] hover:border-[#D0D4DC] hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`font-num text-[11.5px] font-semibold ${
                          isActive ? 'text-[#E31B23]' : 'text-[#8A8F99]'
                        }`}
                      >
                        {p.id}
                      </span>
                      <span className="text-[10.5px] text-[#8A8F99]">
                        {p.isSecure ? 'FLAG_SECURE' : p.isH5 ? 'H5' : p.module}
                      </span>
                    </div>
                    <div className="text-[13.5px] font-semibold text-[#16171C] mt-1 truncate">
                      {p.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Compliance Note */}
            <div className="mt-5 pt-4 border-t border-[#F0F1F3] flex items-start gap-2.5 text-[12px] text-[#666666] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#24AB27] shrink-0 mt-0.5" />
              <p>
                安全与采集边界声明：所有交易买入、加自选、资产查看及阻塞页（P0008 基金详情等）均严格触发 P0004 登录拦截；P0004 / P0033 / P0035 为 FLAG_SECURE 页面，依据 UI 层级还原且视觉标记为未验证；未接真实资金、身份与短信服务。
              </p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default App;
