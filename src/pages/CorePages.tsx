import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Crown,
  Settings,
  Headphones,
  Bell,
  FileText,
  RefreshCw,
  Award,
  Repeat,
  ShieldCheck,
  Eye,
  X,
} from 'lucide-react';
import { NavActions } from '../types';
import {
  BottomNavBar,
  ChinaAmcLogo,
  SparklineSvg,
} from '../components/AppChrome';
import {
  HEATMAP_ITEMS,
  INDEX_ROWS,
  MAJOR_INDICES,
  MARKET_CATEGORIES,
} from '../data/appData';
import coreDividendInfographic from '../assets/images/core_dividend_infographic_1796007834815.jpg';
import coreA500Infographic from '../assets/images/core_a500_infographic_1796007833800.jpg';
import mineWelfareBanner from '../assets/images/mine_member_welfare_banner_1796017446796.jpg';

/* ============================================================================
 * P0001 启动与隐私协议
 * ========================================================================== */
export const P0001SplashAgreement: React.FC<{ nav: NavActions }> = ({ nav }) => {
  return (
    <div className="relative h-full w-full bg-[#686868] flex flex-col justify-between overflow-hidden">
      {/* Top Splash Skip Button (P0001-I004 verified) */}
      <div className="pt-4 px-4 flex justify-end">
        <button
          type="button"
          onClick={() => nav.replace('P0002')}
          className="px-4 py-1.5 rounded-full bg-black/55 text-white text-[13px] font-medium active:opacity-80 cursor-pointer"
        >
          跳过
        </button>
      </div>

      {/* Center Privacy Policy & User Service Agreement Modal */}
      <div className="px-5 flex-1 flex items-center justify-center">
        <div className="w-full bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[74%]">
          <div className="pt-5 pb-3 px-5 text-center">
            <h2 className="text-[17px] font-semibold text-[#16171C]">
              用户服务协议和隐私权政策
            </h2>
          </div>

          <div className="px-5 pb-4 overflow-y-auto text-[13.5px] leading-[1.7] text-[#33363F] space-y-2.5">
            <p>
              感谢您使用华夏基金管家App。华夏基金深知个人信息和隐私保护的重要性，我们将全力保证您的信息安全和享受相关服务的权利。在您使用本产品或服务之前，请您认真、完整阅读以下文件，了解具体内容。
            </p>
            <p>
              根据《常见类型移动互联网应用程序必要个人信息范围规定》和基金开户、反洗钱及投资者适当性管理等法定要求，华夏基金管家App类型为投资理财类，基本业务功能为基金相关投资理财服务。必要个人信息范围包括：
            </p>
            <p className="text-[#8A8F99] text-[12.5px]">1. 用户移动电话号码；</p>
            <p>
              我们将严格保护您的个人信息，敬请查阅{' '}
              <button
                type="button"
                onClick={() => nav.navigate('P0029')}
                className="text-[#2366D1] underline-offset-2 hover:underline text-left inline cursor-pointer"
              >
                《华夏基金管理有限公司电子交易服务协议》、《华夏基金管理有限公司隐私权政策》、《华夏基金管理有限公司用户协议》、《华夏基金管理有限公司声明》、《网上交易风险揭示》
              </button>{' '}
              全文
            </p>
          </div>

          <div className="grid grid-cols-2 border-t border-[#ECEEF1] shrink-0">
            <button
              type="button"
              onClick={() => {
                nav.showToast('以仅浏览模式进入首页（P0001-I002 未验证分支）', 'unverified');
                nav.replace('P0002');
              }}
              className="h-[48px] text-[14px] text-[#33363F] border-r border-[#ECEEF1] active:bg-[#F6F7F8] cursor-pointer"
            >
              不同意，仅浏览
            </button>
            <button
              type="button"
              onClick={() => nav.replace('P0002')}
              className="h-[48px] text-[15px] font-medium text-[#E31B23] active:bg-[#FFF5F5] cursor-pointer"
            >
              同意
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Brand Footer */}
      <div className="pb-6 pt-3 flex flex-col items-center gap-1.5 text-[#1E1E1E]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <ChinaAmcLogo size={26} />
            <div className="leading-tight">
              <div className="text-[14px] font-bold tracking-wider">华夏基金</div>
              <div className="text-[7px] tracking-widest opacity-80">CHINA ASSET MANAGEMENT</div>
            </div>
          </div>
          <div className="w-[1px] h-5 bg-black/25" />
          <div className="leading-tight">
            <div className="text-[13px] font-semibold tracking-wider">为信任奉献回报</div>
            <div className="text-[8px] opacity-80">Our Performance Your Trust</div>
          </div>
        </div>
        <div className="text-[10px] text-black/60">
          ©2013–2024 ChinaAMC.com All rights reserved.
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * P0002 首页（按 Figma P0002-home 750×3540 视觉稿高保真还原）
 * ========================================================================== */
interface FigmaThemeTab {
  id: string;
  name: string;
  change: string;
  isUp: boolean;
  headline: string;
  callout: string;
  fundName: string;
  tags: [string, string];
  returnRate: string;
  spark: number[];
}

const FIGMA_HOME_THEMES: FigmaThemeTab[] = [
  {
    id: 'game',
    name: '游戏',
    change: '+2.21%',
    isUp: true,
    headline: '5月30日ChatGPT峰会正式召开，6月19日游戏版号重新启动下发，动漫游戏迎来全面爆发！',
    callout:
      '游理游据研究院发布《2023年3月游戏行业观察报告》，国内游戏行业投融资案例数对比2月份增长明显，占总数近60%',
    fundName: '华夏中证动漫游戏ETF发起式链接C',
    tags: ['政策利好', '版好发放'],
    returnRate: '+48.23%',
    spark: [22, 20, 26, 24, 29, 28, 36, 35, 45, 44, 54, 46, 56, 55, 62, 56, 58, 52, 60, 56, 68, 59, 66, 72],
  },
  {
    id: 'coal',
    name: '煤炭',
    change: '–2.21%',
    isUp: false,
    headline: '迎峰度夏动力煤需求边际回升，高股息红利资产现金流支撑凸显！',
    callout:
      '行业研究跟踪显示，主要港口库存回落叠加长协煤稳价机制，头部煤企分红率仍具较高配置吸引力',
    fundName: '华夏中证煤炭ETF发起式联接C',
    tags: ['高股息', '低估值'],
    returnRate: '+19.45%',
    spark: [34, 37, 36, 40, 43, 41, 45, 48, 46, 51, 50, 54, 52, 56, 55, 58],
  },
  {
    id: 'pharma',
    name: '医药生物',
    change: '–2.21%',
    isUp: false,
    headline: '创新药出海授权交易持续活跃，医保谈判规则优化带动板块情绪修复！',
    callout:
      '医药生物指数估值处于近五年较低分位，院内诊疗复苏与创新管线落地共同推动基本面企稳',
    fundName: '华夏中证生物科技主题ETF联接C',
    tags: ['估值低位', '创新出海'],
    returnRate: '+12.86%',
    spark: [28, 31, 30, 34, 32, 36, 39, 37, 41, 40, 44, 43, 47, 49, 48, 52],
  },
  {
    id: 'computer',
    name: '计算机',
    change: '–2.21%',
    isUp: false,
    headline: 'AI大模型多模态应用加速落地，算力基础设施与行业软件订单景气上行！',
    callout:
      '机构调研指出，国产算力生态与企业级AI办公产品进入商业化兑现期，板块弹性特征明显',
    fundName: '华夏中证人工智能主题ETF联接C',
    tags: ['AI算力', '国产替代'],
    returnRate: '+31.64%',
    spark: [25, 29, 27, 35, 33, 42, 40, 47, 45, 53, 50, 57, 54, 61, 60, 65],
  },
];

const FIGMA_POPULAR_RANKS = [
  {
    badge: '热销榜TOP.1',
    badgeSrc: '/assets/ui/icons/ranking/ranking-bestseller@1.5x.png',
    fundName: '华夏惠利货币A',
    metricLabel: '最高七日年化',
    metricValue: '+126.03%',
  },
  {
    badge: '收益榜TOP.1',
    badgeSrc: '/assets/ui/icons/ranking/ranking-returns@1.5x.png',
    fundName: '华夏中证动漫游戏ETF发起式联...',
    metricLabel: '最高七日年化',
    metricValue: '+126.03%',
  },
  {
    badge: '定投榜TOP.1',
    badgeSrc: '/assets/ui/icons/ranking/ranking-investment@1.5x.png',
    fundName: '华夏回报混合A',
    metricLabel: '最高七日年化',
    metricValue: '+126.03%',
  },
];

const CORE_FEE_DISCLAIMER =
  '注：2026年1月1日之后发行的公募基金，投资者通过华夏基金直销平台认(申)购A类份额不收取认(申)购费。其余产品在直销平台申购费折扣为0。具体折扣如有调整，请以交易页面展示为准，敬请关注。市场有风险，投资需谨慎。';

interface CoreAllocationSlide {
  id: string;
  fundName: string;
  fundMeta: string;
  imageSrc: string;
  imageAlt: string;
  imageClassName: string;
  containerBgClass: string;
  hasAiNote?: boolean;
  footnote: string;
  fullFootnote: string;
}

const CORE_ALLOCATION_SLIDES: CoreAllocationSlide[] = [
  {
    id: 'dividend-lowvol',
    fundName: '华夏中证红利低波动ETF联接A',
    fundMeta: '指数型 | 中高风险',
    imageSrc: coreDividendInfographic,
    imageAlt: '红利因子与低波因子及各指数基日以来年化涨跌幅对比',
    imageClassName: 'w-full h-full object-cover object-[50%_52%] scale-[1.09] select-none block',
    containerBgClass: 'bg-[#FFF5F4]',
    footnote: '注:数据来自iFinD,截至2026.10.30。指数近5个年度(2021-2025)涨跌幅:10年国债(基日为2008.1...',
    fullFootnote:
      '数据来自 iFinD，截至 2026.10.30。红利低波全收益、沪深300全收益、上证10年期国债历史表现不预示未来收益，市场有风险，投资需谨慎。',
  },
  {
    id: 'csi-a500',
    fundName: '华夏中证A500ETF联接A',
    fundMeta: '指数型 | 中高风险',
    imageSrc: coreA500Infographic,
    imageAlt: '均衡布局A股核心资产：广纳行业龙头、覆盖大中小盘、关注战略新兴',
    imageClassName: 'w-full h-full object-cover object-center scale-[1.02] select-none block',
    containerBgClass: 'bg-[#FFF6F5]',
    hasAiNote: true,
    footnote: '注:数据来自iFinD,截至2026.10.30。行业分类标准为中证二级行业。根据中证指数公司中证A500指...',
    fullFootnote:
      '数据来自 iFinD，截至 2026.10.30。行业分类标准为中证二级行业，成分股权重随市场波动变化，市场有风险，投资需谨慎。',
  },
];

interface HomeCampaignBanner {
  id: string;
  src: string;
  alt: string;
  targetPage: 'P0037' | 'P0007' | 'P0013';
}

const HOME_CAMPAIGN_BANNERS: HomeCampaignBanner[] = [
  {
    id: 'sip-ai',
    src: '/assets/home/campaign-banner-new.png',
    alt: '精选定投基金 AI+量化策略加持，优化长期持有体验',
    targetPage: 'P0037',
  },
  {
    id: 'new-launch',
    src: '/assets/aistudio/image_4262d8cb.png',
    alt: '新发优选 聚焦优质新发产品 洞察策略亮点，把握配置机会',
    targetPage: 'P0007',
  },
  {
    id: 'pension-tax',
    src: '/assets/aistudio/image_ca7546c1.png',
    alt: '参与个人养老金 享税收优惠',
    targetPage: 'P0013',
  },
];

const MembershipAnimatedIcon: React.FC = () => (
  <div className="relative w-[35px] h-[35px] rounded-[9.5px] overflow-hidden bg-gradient-to-br from-[#F4363A] via-[#DF1820] to-[#C20E15] shadow-[0_2px_6px_rgba(181,14,21,0.16)] select-none pointer-events-none">
    {/* State 1: Original 多重权益 red icon */}
    <img
      src="/assets/ui/icons/shortcuts/membership-benefits@4x.png"
      alt="会员中心"
      draggable={false}
      className="member-anim-s1 absolute inset-0 w-full h-full object-cover"
    />

    {/* Radial White Fill Expanding Inside-Out (从内而外铺满背景为白色) */}
    <div
      className="member-anim-white absolute inset-0 rounded-full"
      style={{
        background:
          'radial-gradient(circle at 38% 30%, #FFFFFF 0%, #FFFDFC 68%, #FFF2F1 100%)',
      }}
    />

    {/* State 2: 重磅刷新 textured crimson gradient typography + sweeping sheen */}
    <div className="member-anim-s2 absolute inset-0 flex flex-col items-center justify-center">
      <div
        className="text-[11.5px] font-black leading-[1.06] tracking-[0.03em] text-center"
        style={{
          backgroundImage:
            'linear-gradient(155deg, #FF6A5B 0%, #EA2229 42%, #C90E16 74%, #9E0A10 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          filter: 'drop-shadow(0 0.6px 0.6px rgba(185, 16, 24, 0.22))',
        }}
      >
        <div>重磅</div>
        <div>刷新</div>
      </div>
      {/* Sweeping Specular Light (扫光) */}
      <div
        className="member-anim-s2-sheen absolute -inset-y-2 w-[15px] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,248,242,0.92) 48%, rgba(255,255,255,0.98) 54%, rgba(255,255,255,0) 100%)',
        }}
      />
    </div>

    {/* State 3: Luxury Red-Gradient Crown with V emblem (holds steadily then loops) */}
    <div className="member-anim-s3 absolute inset-0 flex items-center justify-center">
      <svg
        width="27"
        height="24"
        viewBox="0 0 28 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_1.5px_2px_rgba(195,18,24,0.22)]"
      >
        <defs>
          <linearGradient id="memberCrownFill" x1="4" y1="3" x2="24" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B5A" />
            <stop offset="48%" stopColor="#E51C23" />
            <stop offset="100%" stopColor="#B00B13" />
          </linearGradient>
          <linearGradient id="memberCrownEdge" x1="14" y1="3" x2="14" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE7D6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#E51C23" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* 3 Peak Crown Gems */}
        <circle cx="4.2" cy="6.8" r="1.75" fill="url(#memberCrownFill)" />
        <circle cx="14" cy="4" r="2.1" fill="url(#memberCrownFill)" />
        <circle cx="23.8" cy="6.8" r="1.75" fill="url(#memberCrownFill)" />
        {/* Crown Main Body */}
        <path
          d="M4.6 8.3L8.9 12.2L14 5.9L19.1 12.2L23.4 8.3L21.5 18.2C21.35 19.05 20.62 19.65 19.75 19.65H8.25C7.38 19.65 6.65 19.05 6.5 18.2L4.6 8.3Z"
          fill="url(#memberCrownFill)"
          stroke="url(#memberCrownEdge)"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
        {/* Bottom Band Accent */}
        <rect x="7.4" y="20.6" width="13.2" height="1.7" rx="0.85" fill="url(#memberCrownFill)" opacity="0.88" />
        {/* Crisp Vector "V" Emblem on Crown */}
        <path
          d="M11.15 11.45L14 17.15L16.85 11.45"
          stroke="#FFFFFF"
          strokeWidth="2.05"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {/* Subtle Glint Across Crown */}
      <div
        className="member-anim-s3-sheen absolute -inset-y-2 w-[13px] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 100%)',
        }}
      />
    </div>
  </div>
);

export const P0002Home: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [bannerIdx, setBannerIdx] = useState(0);
  const [bannerDragOffsetPx, setBannerDragOffsetPx] = useState(0);
  const [isDraggingBanner, setIsDraggingBanner] = useState(false);
  const [coreSlide, setCoreSlide] = useState(0);
  const [coreDragOffsetPx, setCoreDragOffsetPx] = useState(0);
  const [isDraggingCore, setIsDraggingCore] = useState(false);
  const [activeThemeIdx, setActiveThemeIdx] = useState(0);
  const [shortcutPage, setShortcutPage] = useState(0);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDraggingShortcuts, setIsDraggingShortcuts] = useState(false);
  const [showCoreFormulaModal, setShowCoreFormulaModal] = useState(false);

  const bannerViewportRef = useRef<HTMLDivElement>(null);
  const bannerWheelCooldownRef = useRef(0);
  const bannerDragRef = useRef({
    pointerId: -1,
    active: false,
    axis: null as 'x' | 'y' | null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    moved: false,
    offset: 0,
  });

  const totalBanners = HOME_CAMPAIGN_BANNERS.length;

  useEffect(() => {
    if (isDraggingBanner) return;
    const timer = window.setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % totalBanners);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isDraggingBanner, totalBanners]);

  const handleBannerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const now = performance.now();
    bannerDragRef.current = {
      pointerId: e.pointerId,
      active: true,
      axis: null,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: now,
      velocityX: 0,
      moved: false,
      offset: 0,
    };
  };

  const handleBannerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = bannerDragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.axis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        drag.axis = 'x';
        drag.moved = true;
        setIsDraggingBanner(true);
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } else {
        drag.axis = 'y';
        drag.active = false;
        return;
      }
    }

    if (drag.axis !== 'x') return;

    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    const instantVelocity = (e.clientX - drag.lastX) / dt;
    drag.velocityX = drag.velocityX * 0.4 + instantVelocity * 0.6;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    const atLeftEdge = bannerIdx === 0 && dx > 0;
    const atRightEdge = bannerIdx === totalBanners - 1 && dx < 0;
    const dampedDx = atLeftEdge || atRightEdge ? dx * 0.28 : dx;

    drag.offset = dampedDx;
    setBannerDragOffsetPx(dampedDx);
  };

  const finishBannerPointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = bannerDragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    drag.active = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (drag.axis === 'x') {
      const width = bannerViewportRef.current?.clientWidth || 350;
      const offset = drag.offset;
      const velocity = drag.velocityX;
      let nextIdx = bannerIdx;

      if (offset < -width * 0.18 || (velocity < -0.3 && offset < -16)) {
        nextIdx = Math.min(totalBanners - 1, bannerIdx + 1);
      } else if (offset > width * 0.18 || (velocity > 0.3 && offset > 16)) {
        nextIdx = Math.max(0, bannerIdx - 1);
      }

      setBannerIdx(nextIdx);
      setIsDraggingBanner(false);
      setBannerDragOffsetPx(0);

      window.setTimeout(() => {
        bannerDragRef.current.moved = false;
      }, 60);
    } else {
      setIsDraggingBanner(false);
      setBannerDragOffsetPx(0);
    }
  };

  const handleBannerWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 16) return;
    const now = performance.now();
    if (now - bannerWheelCooldownRef.current < 360) return;
    bannerWheelCooldownRef.current = now;
    if (e.deltaX > 0) {
      setBannerIdx((i) => Math.min(totalBanners - 1, i + 1));
    } else {
      setBannerIdx((i) => Math.max(0, i - 1));
    }
  };

  const shortcutViewportRef = useRef<HTMLDivElement>(null);
  const wheelCooldownRef = useRef(0);
  const dragRef = useRef({
    pointerId: -1,
    active: false,
    axis: null as 'x' | 'y' | null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    moved: false,
    offset: 0,
  });

  const coreViewportRef = useRef<HTMLDivElement>(null);
  const coreWheelCooldownRef = useRef(0);
  const coreDragRef = useRef({
    pointerId: -1,
    active: false,
    axis: null as 'x' | 'y' | null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    moved: false,
    offset: 0,
  });

  const totalCoreSlides = CORE_ALLOCATION_SLIDES.length;

  const handleCorePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const now = performance.now();
    coreDragRef.current = {
      pointerId: e.pointerId,
      active: true,
      axis: null,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: now,
      velocityX: 0,
      moved: false,
      offset: 0,
    };
  };

  const handleCorePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = coreDragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.axis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        drag.axis = 'x';
        drag.moved = true;
        setIsDraggingCore(true);
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } else {
        drag.axis = 'y';
        drag.active = false;
        return;
      }
    }

    if (drag.axis !== 'x') return;

    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    const instantVelocity = (e.clientX - drag.lastX) / dt;
    drag.velocityX = drag.velocityX * 0.4 + instantVelocity * 0.6;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    // Soft iOS-style rubber-band resistance at first & last slide edges
    const atLeftEdge = coreSlide === 0 && dx > 0;
    const atRightEdge = coreSlide === totalCoreSlides - 1 && dx < 0;
    const dampedDx = atLeftEdge || atRightEdge ? dx * 0.28 : dx;

    drag.offset = dampedDx;
    setCoreDragOffsetPx(dampedDx);
  };

  const finishCorePointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = coreDragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    drag.active = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (drag.axis === 'x') {
      const width = coreViewportRef.current?.clientWidth || 350;
      const offset = drag.offset;
      const velocity = drag.velocityX;
      let nextSlide = coreSlide;

      if (offset < -width * 0.18 || (velocity < -0.3 && offset < -16)) {
        nextSlide = Math.min(totalCoreSlides - 1, coreSlide + 1);
      } else if (offset > width * 0.18 || (velocity > 0.3 && offset > 16)) {
        nextSlide = Math.max(0, coreSlide - 1);
      }

      setCoreSlide(nextSlide);
      setIsDraggingCore(false);
      setCoreDragOffsetPx(0);

      window.setTimeout(() => {
        coreDragRef.current.moved = false;
      }, 60);
    } else {
      setIsDraggingCore(false);
      setCoreDragOffsetPx(0);
    }
  };

  const handleCoreWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 16) return;
    const now = performance.now();
    if (now - coreWheelCooldownRef.current < 360) return;
    coreWheelCooldownRef.current = now;
    if (e.deltaX > 0) {
      setCoreSlide((s) => Math.min(totalCoreSlides - 1, s + 1));
    } else {
      setCoreSlide((s) => Math.max(0, s - 1));
    }
  };

  const currentTheme = FIGMA_HOME_THEMES[activeThemeIdx];

  const shortcutPages: Array<
    Array<{
      label: string;
      src: string;
      customIcon?: React.ReactNode;
      hasHotBadge?: boolean;
      onClick: () => void;
    }>
  > = [
    // Page 1 (default: 5 entries)
    [
      {
        label: '全部基金',
        src: '/assets/ui/icons/shortcuts/all-funds@4x.png',
        onClick: () => nav.navigate('P0007'),
      },
      {
        label: '我的自选',
        src: '/assets/ui/icons/shortcuts/watchlist@4x.png',
        onClick: () => nav.navigate('MY_WATCHLIST'),
      },
      {
        label: '会员中心',
        src: '/assets/ui/icons/shortcuts/membership-benefits@4x.png',
        customIcon: <MembershipAnimatedIcon />,
        hasHotBadge: true,
        onClick: () => nav.navigate('P0011'),
      },
      {
        label: '目标投',
        src: '/assets/ui/icons/shortcuts/target-invest@4x.png',
        hasHotBadge: true,
        onClick: () => nav.navigate('P0012'),
      },
      {
        label: '养老专区',
        src: '/assets/ui/icons/shortcuts/retirement@4x.png',
        onClick: () => nav.navigate('P0013'),
      },
    ],
    // Page 2 (carousel_middle: 5 entries)
    [
      {
        label: '活期通',
        src: '/assets/ui/icons/shortcuts/cash-management-current@4x.png',
        onClick: () => nav.navigate('P0037'),
      },
      {
        label: '追求稳健',
        src: '/assets/ui/icons/shortcuts/stable-investing@4x.png',
        onClick: () => nav.navigate('P0037'),
      },
      {
        label: '积分中心',
        src: '/assets/ui/icons/shortcuts/points-center@4x.png',
        onClick: () => nav.navigate('POINTS_CENTER'),
      },
      {
        label: '定投团专区',
        src: '/assets/ui/icons/shortcuts/sip-club@4x.png',
        onClick: () => nav.navigate('P0037'),
      },
      {
        label: '定投专区',
        src: '/assets/ui/icons/shortcuts/sip-zone@4x.png',
        onClick: () => nav.navigate('P0012'),
      },
    ],
    // Page 3 (visible_carousel_end: 2 entries, left-aligned with 3 empty slots)
    [
      {
        label: '亲子账户',
        src: '/assets/ui/icons/shortcuts/family-account@4x.png',
        onClick: () => nav.triggerLoginGate('查看亲子账户需先登录账号（模拟安全拦截）'),
      },
      {
        label: '基金投顾',
        src: '/assets/ui/icons/shortcuts/fund-advisory@4x.png',
        onClick: () => nav.showToast('基金投顾专区（未验证交互）', 'unverified'),
      },
    ],
  ];

  const totalShortcutPages = shortcutPages.length;

  const handleShortcutPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const now = performance.now();
    dragRef.current = {
      pointerId: e.pointerId,
      active: true,
      axis: null,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: now,
      velocityX: 0,
      moved: false,
      offset: 0,
    };
  };

  const handleShortcutPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.axis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        drag.axis = 'x';
        drag.moved = true;
        setIsDraggingShortcuts(true);
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } else {
        drag.axis = 'y';
        drag.active = false;
        return;
      }
    }

    if (drag.axis !== 'x') return;

    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    const instantVelocity = (e.clientX - drag.lastX) / dt;
    drag.velocityX = drag.velocityX * 0.4 + instantVelocity * 0.6;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    // Soft iOS-style rubber-band resistance at first & last page edges
    const atLeftEdge = shortcutPage === 0 && dx > 0;
    const atRightEdge = shortcutPage === totalShortcutPages - 1 && dx < 0;
    const dampedDx = atLeftEdge || atRightEdge ? dx * 0.28 : dx;

    drag.offset = dampedDx;
    setDragOffsetPx(dampedDx);
  };

  const finishShortcutPointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    drag.active = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (drag.axis === 'x') {
      const width = shortcutViewportRef.current?.clientWidth || 375;
      const offset = drag.offset;
      const velocity = drag.velocityX;
      let nextPage = shortcutPage;

      // Flick velocity or distance > 20% smoothly advances page
      if (offset < -width * 0.2 || (velocity < -0.32 && offset < -18)) {
        nextPage = Math.min(totalShortcutPages - 1, shortcutPage + 1);
      } else if (offset > width * 0.2 || (velocity > 0.32 && offset > 18)) {
        nextPage = Math.max(0, shortcutPage - 1);
      }

      setShortcutPage(nextPage);
      setIsDraggingShortcuts(false);
      setDragOffsetPx(0);

      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 60);
    } else {
      setIsDraggingShortcuts(false);
      setDragOffsetPx(0);
    }
  };

  const handleShortcutWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 16) return;
    const now = performance.now();
    if (now - wheelCooldownRef.current < 360) return;
    wheelCooldownRef.current = now;
    if (e.deltaX > 0) {
      setShortcutPage((p) => Math.min(totalShortcutPages - 1, p + 1));
    } else {
      setShortcutPage((p) => Math.max(0, p - 1));
    }
  };

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F8F8F8] overflow-hidden">
      {/* Main Vertical Scroll Viewport */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-3">
        {/* 1. Top Coral-Red Gradient Hero Zone (Header + Scrollable Quick Entries + Butler Card) */}
        <div
          className="pt-2.5 pb-1"
          style={{
            background:
              'linear-gradient(180deg, #FF4D42 0%, #FF6B5D 36%, #FFA99F 68%, #FFE7E4 87%, #F8F8F8 100%)',
          }}
        >
          {/* Top Bar: Official Message Button PNG (30x30) + Pill Search Box with Search Glyph PNG (15x15) */}
          <div className="px-3 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => nav.navigate('MESSAGE_CENTER')}
              aria-label="消息通知"
              className="w-[30px] h-[30px] flex items-center justify-center shrink-0 active:opacity-80 cursor-pointer"
            >
              <img
                src="/assets/ui/icons/header/message-button@4x.png"
                alt="消息"
                className="w-[30px] h-[30px] object-contain"
              />
            </button>

            <button
              type="button"
              onClick={() => nav.navigate('P0020')}
              className="flex-1 h-[32px] rounded-full bg-white/28 px-3.5 flex items-center justify-between text-white/95 active:bg-white/35 transition-colors cursor-pointer"
            >
              <span className="text-[13px] font-normal tracking-wide truncate">北证50</span>
              <img
                src="/assets/ui/icons/header/search-glyph@4x.png"
                alt=""
                aria-hidden="true"
                className="w-[15px] h-[15px] object-contain shrink-0"
              />
            </button>
          </div>

          {/* 3-Page 12-Icon Quick Entries Carousel with iOS-style rubber-band & velocity-flick drag */}
          <div
            ref={shortcutViewportRef}
            onPointerDown={handleShortcutPointerDown}
            onPointerMove={handleShortcutPointerMove}
            onPointerUp={finishShortcutPointerDrag}
            onPointerCancel={finishShortcutPointerDrag}
            onWheel={handleShortcutWheel}
            className="mt-1.5 overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
          >
            <div
              className="flex will-change-transform"
              style={{
                transform: `translate3d(calc(${-shortcutPage * 100}% + ${dragOffsetPx}px), 0, 0)`,
                transition: isDraggingShortcuts
                  ? 'none'
                  : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {shortcutPages.map((pageEntries, pageIdx) => (
                <div
                  key={pageIdx}
                  className="w-full shrink-0 px-2.5 pt-[11px] pb-0.5 grid grid-cols-5 gap-1 text-center"
                >
                  {pageEntries.map((entry) => (
                    <button
                      key={entry.label}
                      type="button"
                      onClick={() => {
                        if (dragRef.current.moved) return;
                        entry.onClick();
                      }}
                      className="flex flex-col items-center justify-start gap-1.5 active:scale-95 transition-transform cursor-pointer"
                    >
                      <div className="relative w-[35px] h-[35px] shrink-0">
                        {entry.customIcon ? (
                          entry.customIcon
                        ) : (
                          <img
                            src={entry.src}
                            alt={entry.label}
                            draggable={false}
                            className="w-[35px] h-[35px] object-contain block"
                          />
                        )}
                        {entry.hasHotBadge && (
                          <img
                            src="/assets/ui/icons/shortcuts/hot-badge@4x.png"
                            alt="Hot"
                            draggable={false}
                            className="absolute left-[17.5px] -top-[8.75px] w-[26.25px] h-[13.125px] object-contain pointer-events-none select-none z-10"
                          />
                        )}
                      </div>
                      <span className="text-[11.5px] font-medium text-white whitespace-nowrap leading-none">
                        {entry.label}
                      </span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* 3-Page Interactive Carousel Indicator */}
          <div className="mt-2 flex items-center justify-center gap-1.5">
            {shortcutPages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`快捷入口第 ${idx + 1} 页`}
                onClick={() => setShortcutPage(idx)}
                className={`h-[2.5px] rounded-full transition-all duration-300 ease-out cursor-pointer ${
                  shortcutPage === idx ? 'w-[12px] bg-white' : 'w-[7px] bg-white/45'
                }`}
              />
            ))}
          </div>

          {/* 2. Butler Featured Info Card (管家信息精选) */}
          <div className="mx-3 mt-4 relative">
            {/* Overlapping Manager Character PNG (37.62 x 52.3 CSS px at 375px viewport) */}
            <img
              src="/assets/ui/characters/manager-home@4x.png"
              alt="华夏基金管家经理形象"
              className="absolute -top-[18px] left-[22px] z-10 w-[37.62px] h-[52.3px] object-contain pointer-events-none select-none"
            />

            <div className="relative rounded-[14px] bg-gradient-to-b from-[#FFF6F6] via-[#FFEBEB] to-[#FFDADB] border border-white/85 shadow-[0_4px_14px_rgba(225,85,85,0.08)] overflow-hidden">
              {/* Top-Right Recessed Tab: Featured Flame PNG (7.33 x 9.78 CSS px) + 信息精选 >> */}
              <button
                type="button"
                onClick={() => nav.showToast('管家信息精选（待后续轮次展开）', 'unverified')}
                className="absolute top-0 right-0 z-10 h-[26px] pl-3 pr-2.5 bg-gradient-to-r from-[#FFDFDE] to-[#FFD3D2] rounded-bl-[12px] flex items-center gap-1 text-[11px] font-medium text-[#E4403A] cursor-pointer active:opacity-80"
              >
                <img
                  src="/assets/ui/icons/header/featured-flame@4x.png"
                  alt=""
                  aria-hidden="true"
                  className="w-[7.33px] h-[9.78px] object-contain shrink-0"
                />
                <span>信息精选</span>
                <span className="text-[9px] ml-0.5 opacity-75">&gt;&gt;</span>
              </button>

              {/* Greeting Header */}
              <div className="pl-[62px] pr-[86px] pt-2.5 pb-2">
                <div className="text-[12px] font-medium text-[#2A2A2A] whitespace-nowrap">
                  {nav.isLoggedIn
                    ? `您好，${nav.userName}！华夏管家为您服务`
                    : '您好！华夏管家为您服务'}
                </div>
              </div>

              {/* 2 White Rounded Notice Rows */}
              <div className="px-2 pb-2.5 space-y-1.5">
                <button
                  type="button"
                  onClick={() => nav.replace('P0003')}
                  className="w-full flex items-center gap-1.5 text-left cursor-pointer active:opacity-85"
                >
                  <img
                    src="/assets/ui/icons/header/notice-pointer@4x.png"
                    alt=""
                    aria-hidden="true"
                    className="w-[4.64px] h-[9.29px] object-contain shrink-0"
                  />
                  <div className="flex-1 min-w-0 bg-white rounded-[7px] px-2 py-[7px] flex items-center gap-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
                    <span className="bg-[#E82928] text-white text-[10px] font-medium px-1.5 py-[1px] rounded-[3px] shrink-0 leading-tight">
                      指数行情
                    </span>
                    <span className="text-[11.5px] text-[#333333] truncate">
                      AI算力基建加码 半导体设备主题基金周涨7.2%!
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => nav.replace('P0003')}
                  className="w-full flex items-center gap-1.5 text-left cursor-pointer active:opacity-85"
                >
                  <span className="w-[4.64px] shrink-0" />
                  <div className="flex-1 min-w-0 bg-white rounded-[7px] px-2 py-[7px] flex items-center gap-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
                    <span className="bg-[#F5AB35] text-white text-[10px] font-medium px-1.5 py-[1px] rounded-[3px] shrink-0 leading-tight">
                      估值
                    </span>
                    <span className="text-[11.5px] text-[#333333] truncate">
                      今日估值表已更新！快来看看你的持仓/自选变化吧！
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Campaign Banner Carousel (3 Banners with Auto-Play & Fluid iOS Drag Physics) */}
        <div className="mx-3 mt-2.5">
          <div
            ref={bannerViewportRef}
            onPointerDown={handleBannerPointerDown}
            onPointerMove={handleBannerPointerMove}
            onPointerUp={finishBannerPointerDrag}
            onPointerCancel={finishBannerPointerDrag}
            onWheel={handleBannerWheel}
            className="relative rounded-[10px] overflow-hidden shadow-[0_2px_10px_rgba(16,28,68,0.12)] touch-pan-y select-none cursor-grab active:cursor-grabbing"
          >
            <div
              className="flex will-change-transform"
              style={{
                transform: `translate3d(calc(${-bannerIdx * 100}% + ${bannerDragOffsetPx}px), 0, 0)`,
                transition: isDraggingBanner
                  ? 'none'
                  : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {HOME_CAMPAIGN_BANNERS.map((banner) => (
                <button
                  key={banner.id}
                  type="button"
                  onClick={() => {
                    if (bannerDragRef.current.moved) return;
                    nav.navigate(banner.targetPage);
                  }}
                  className="w-full shrink-0 aspect-[2.95/1] block cursor-pointer active:opacity-95"
                >
                  <img
                    src={banner.src}
                    alt={banner.alt}
                    draggable={false}
                    className="w-full h-full object-cover object-center block select-none"
                  />
                </button>
              ))}
            </div>

            {/* Bottom Carousel Indicator Dots */}
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/20 backdrop-blur-[2px]">
              {HOME_CAMPAIGN_BANNERS.map((banner, idx) => (
                <button
                  key={banner.id}
                  type="button"
                  aria-label={`切换至第 ${idx + 1} 张活动横幅`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setBannerIdx(idx);
                  }}
                  className={`h-[3px] rounded-full transition-all duration-300 ease-out cursor-pointer ${
                    bannerIdx === idx ? 'w-[12px] bg-white' : 'w-[5px] bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 4. 核心配置 Card (2-Slide Fluid Drag Carousel with 1:1 Replicated Infographics, P0002-I008 -> Login Gate) */}
        <section className="mx-3 mt-3 rounded-[12px] bg-white overflow-hidden">
          {/* Card Header with Info Icon + Hairline Divider */}
          <div className="px-3.5 pt-3 pb-2.5 border-b border-[#F2F2F2] flex items-center gap-1.5">
            <h2 className="text-[17px] font-semibold text-[#1A1A1A] tracking-tight leading-none">
              核心配置
            </h2>
            <button
              type="button"
              aria-label="核心配置说明"
              onClick={() => setShowCoreFormulaModal(true)}
              className="w-[15px] h-[15px] rounded-full border border-[#B8BBC2] text-[#9EA2AA] text-[10px] font-semibold flex items-center justify-center leading-none cursor-pointer active:opacity-75"
            >
              !
            </button>
          </div>

          {/* Draggable 2-Slide Horizontal Viewport */}
          <div
            ref={coreViewportRef}
            onPointerDown={handleCorePointerDown}
            onPointerMove={handleCorePointerMove}
            onPointerUp={finishCorePointerDrag}
            onPointerCancel={finishCorePointerDrag}
            onWheel={handleCoreWheel}
            className="overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
          >
            <div
              className="flex will-change-transform"
              style={{
                transform: `translate3d(calc(${-coreSlide * 100}% + ${coreDragOffsetPx}px), 0, 0)`,
                transition: isDraggingCore
                  ? 'none'
                  : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {CORE_ALLOCATION_SLIDES.map((slide) => (
                <div key={slide.id} className="w-full shrink-0 px-3.5 pt-3 pb-1">
                  {/* Slide Main Interactive Area -> Fund Detail Page */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      if (coreDragRef.current.moved) return;
                      nav.navigate('FUND_DETAIL', {
                        fundCode: slide.id === 'dividend-lowvol' ? '021482' : '022430',
                        fundName:
                          slide.id === 'dividend-lowvol'
                            ? '华夏中证红利低波动ETF发起式联接A'
                            : slide.fundName,
                      });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        nav.navigate('FUND_DETAIL', {
                          fundCode: slide.id === 'dividend-lowvol' ? '021482' : '022430',
                          fundName:
                            slide.id === 'dividend-lowvol'
                              ? '华夏中证红利低波动ETF发起式联接A'
                              : slide.fundName,
                        });
                      }
                    }}
                    className="cursor-pointer active:opacity-95"
                  >
                    {/* Fund Title + Category & Risk Meta */}
                    <div className="flex items-center justify-between gap-1.5">
                      <h3 className="text-[15.5px] font-bold text-[#1A1A1A] tracking-tight truncate">
                        {slide.fundName}
                      </h3>
                      <div className="flex items-center gap-0.5 text-[10.5px] text-[#7D7F85] shrink-0 whitespace-nowrap">
                        <span>{slide.fundMeta}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#888A90]" />
                      </div>
                    </div>

                    {/* 0申购费 Two-Tone Badge + Regulatory Disclaimer */}
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <div className="inline-flex items-stretch rounded-[3px] overflow-hidden border border-[#E5332A] shrink-0">
                        <span className="bg-[#E5332A] text-white text-[9.5px] font-medium px-1.5 py-[2.5px] leading-none flex items-center whitespace-nowrap">
                          直销平台所有产品
                        </span>
                        <span className="bg-[#FFF2DE] text-[#9A2312] text-[10px] font-bold px-1.5 py-[2.5px] leading-none flex items-center whitespace-nowrap">
                          0申购费
                        </span>
                      </div>
                      <p className="text-[7px] leading-[1.28] text-[#B0B2B8] line-clamp-3 flex-1 min-w-0">
                        {CORE_FEE_DISCLAIMER}
                      </p>
                    </div>

                    {/* 1:1 Replicated Infographic Visual */}
                    <div
                      className={`relative mt-2.5 rounded-[10px] overflow-hidden aspect-[1.68/1] ${slide.containerBgClass}`}
                    >
                      <img
                        src={slide.imageSrc}
                        alt={slide.imageAlt}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        className={slide.imageClassName}
                      />
                      {slide.hasAiNote && (
                        <span className="absolute right-1.5 bottom-1 text-[7.5px] text-[#9E9595] bg-white/70 px-1 py-[1px] rounded-[2px] leading-none pointer-events-none">
                          配图含AI合成
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footnote Row */}
                  <button
                    type="button"
                    onClick={() => {
                      if (coreDragRef.current.moved) return;
                      nav.showToast(slide.fullFootnote, 'default');
                    }}
                    className="mt-2 w-full flex items-center justify-between gap-1 text-left cursor-pointer active:opacity-75"
                  >
                    <span className="text-[9px] text-[#9A9CA2] truncate leading-tight">
                      {slide.footnote}
                    </span>
                    <ChevronRight className="w-3 h-3 text-[#B5B7BD] shrink-0" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 2-Dash Interactive Carousel Indicator */}
          <div className="pt-2 pb-3 flex items-center justify-center gap-1.5">
            {CORE_ALLOCATION_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`核心配置第 ${idx + 1} 页：${slide.fundName}`}
                onClick={() => setCoreSlide(idx)}
                className={`h-[3px] rounded-full transition-all duration-300 ease-out cursor-pointer ${
                  coreSlide === idx ? 'w-[12px] bg-[#E31B23]' : 'w-[8px] bg-[#E3E4E6]'
                }`}
              />
            ))}
          </div>
        </section>

        {/* 5. 主题配置 Card (02-theme.png) */}
        <section className="mx-3 mt-3 rounded-[12px] bg-white px-3.5 py-4">
          <div className="flex items-baseline gap-2">
            <h2 className="text-[18px] font-normal text-[#1F1F1F] tracking-tight">主题配置</h2>
            <span className="text-[11.5px] text-[#999999]">捕捉行业机会 把握周期动向</span>
          </div>

          {/* 4 Interactive Theme Tabs with Active Orange Border & Downward Pointer */}
          <div className="mt-3 grid grid-cols-4 gap-2">
            {FIGMA_HOME_THEMES.map((tab, idx) => {
              const isActive = idx === activeThemeIdx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveThemeIdx(idx)}
                  className={`relative rounded-[6px] py-2.5 px-1 text-center transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white border border-[#FF6605] text-[#FF6605]'
                      : 'bg-[#F5F5F5] border border-transparent text-[#333333]'
                  }`}
                >
                  <div className="text-[13.5px] font-medium leading-tight truncate">{tab.name}</div>
                  <div
                    className={`mt-1 font-num text-[12px] leading-tight ${
                      isActive ? 'text-[#FF6605]' : 'text-[#666666]'
                    }`}
                  >
                    {tab.change}
                  </div>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] bg-white border-r border-b border-[#FF6605] rotate-45"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* 热点事件 */}
          <div className="mt-5">
            <div className="inline-block relative">
              <span className="relative z-10 text-[15px] font-semibold text-[#1A1A1A] leading-none">
                热点事件
              </span>
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-[0px] h-[4.5px] bg-[#FF6605]"
              />
            </div>

            <p className="mt-2.5 text-[14px] font-medium text-[#222222] leading-[1.52]">
              {currentTheme.headline}
            </p>

            <div className="mt-2.5 rounded-[8px] bg-[#FFF9EE] px-3 py-2.5 text-[12px] text-[#8E6528] leading-[1.6]">
              {currentTheme.callout}
            </div>
          </div>

          {/* 相关产品 */}
          <div className="mt-4">
            <div className="inline-block relative">
              <span className="relative z-10 text-[15px] font-semibold text-[#1A1A1A] leading-none">
                相关产品
              </span>
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-[0px] h-[4.5px] bg-[#FF6605]"
              />
            </div>

            <div className="mt-2.5 rounded-[10px] bg-[#FFF7F2] px-3 py-3">
              {/* Fund Title + [+] Add Watchlist Button */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    nav.navigate('FUND_DETAIL', {
                      fundCode: '012769',
                      fundName: currentTheme.fundName,
                    })
                  }
                  className="text-[14.5px] font-medium text-[#222222] truncate text-left cursor-pointer active:opacity-80"
                >
                  {currentTheme.fundName}
                </button>
                <button
                  type="button"
                  onClick={() => nav.triggerLoginGate('加入自选需先登录账号（F002 登录拦截）')}
                  aria-label="添加自选"
                  className="w-[15px] h-[15px] rounded-[2.5px] border border-[#666666] text-[#666666] text-[11px] leading-none flex items-center justify-center shrink-0 cursor-pointer active:opacity-70"
                >
                  +
                </button>
              </div>

              {/* Tags + Return + Sparkline + Buy CTA */}
              <div className="mt-2 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {currentTheme.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10.5px] text-[#FF6605] border border-[#FF6605] rounded-[3px] px-1.5 py-[1px] bg-white/70 leading-tight whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-1 whitespace-nowrap">
                    <span className="text-[11.5px] text-[#666666]">近1年收益</span>
                    <span className="font-num text-[14.5px] font-semibold text-[#EE3F33]">
                      {currentTheme.returnRate}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 pb-0.5">
                  <SparklineSvg
                    data={currentTheme.spark}
                    up
                    width={86}
                    height={38}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => nav.triggerLoginGate('购买基金需先登录账号（模拟安全拦截）')}
                  className="px-3.5 py-1.5 rounded-[5px] bg-[#FF6605] text-white text-[12.5px] font-medium shrink-0 active:opacity-85 cursor-pointer"
                >
                  购买
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 人气榜单 Card (03-bottom.png + Official 68x68 Ranking Badge PNGs) */}
        <section className="mx-3 mt-3 rounded-[12px] bg-white px-3.5 pt-4 pb-1.5">
          <h2 className="text-[18px] font-normal text-[#1F1F1F] tracking-tight mb-1">人气榜单</h2>

          <div className="divide-y divide-[#F3F3F3]">
            {FIGMA_POPULAR_RANKS.map((item) => (
              <button
                key={item.badge}
                type="button"
                onClick={() =>
                  nav.navigate('FUND_DETAIL', {
                    fundCode: '002891',
                    fundName: item.fundName,
                  })
                }
                className="w-full py-2.5 flex items-center gap-3 text-left cursor-pointer active:opacity-80"
              >
                <img
                  src={item.badgeSrc}
                  alt={item.badge}
                  className="w-[68px] h-[68px] object-contain shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] font-normal text-[#222222] truncate">
                    {item.fundName}
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-1.5 whitespace-nowrap">
                    <span className="text-[12px] text-[#999999]">{item.metricLabel}</span>
                    <span className="font-num text-[13px] font-medium text-[#EE3F33]">
                      {item.metricValue}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 7. 品牌数据区 Card (03-bottom.png + Official footer-brand.png) */}
        <section className="mx-3 mt-3 mb-2 rounded-[12px] bg-white px-3.5 py-5 text-center">
          <img
            src="/assets/home/footer-brand.png"
            alt="华夏基金 CHINA ASSET MANAGEMENT"
            className="h-[34px] w-auto mx-auto object-contain"
          />

          <div className="mt-4 grid grid-cols-3 gap-1 text-center">
            <div>
              <div className="text-[11.5px] text-[#999999] whitespace-nowrap">资管规模</div>
              <div className="mt-1 font-num text-[13.5px] text-[#888888] whitespace-nowrap">
                1.6万亿元+
              </div>
            </div>
            <div>
              <div className="text-[11.5px] text-[#999999] whitespace-nowrap">公众持有人</div>
              <div className="mt-1 font-num text-[13.5px] text-[#888888] whitespace-nowrap">
                1.89亿+
              </div>
            </div>
            <div>
              <div className="text-[11.5px] text-[#999999] whitespace-nowrap">累计为持有人盈利</div>
              <div className="mt-1 font-num text-[13.5px] text-[#888888] whitespace-nowrap">
                3400亿元+
              </div>
            </div>
          </div>

          <p className="mt-4 text-[10.5px] text-[#B8B8B8]">
            数据来源：华夏基金 2021.09.30
          </p>
        </section>
      </div>

      {/* 1:1 核心配置 感叹号 说明 Bottom Sheet Modal (Reference Image 1) */}
      {showCoreFormulaModal && (
        <div
          className="absolute inset-0 z-50 bg-black/48 flex flex-col justify-end"
          onClick={() => setShowCoreFormulaModal(false)}
        >
          <div
            className="w-full rounded-t-[16px] bg-white max-h-[82%] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative h-[48px] px-4 flex items-center justify-center border-b border-[#F2F3F5] shrink-0">
              <h3 className="text-[16px] font-medium text-[#1A1B1E]">说明</h3>
              <button
                type="button"
                onClick={() => setShowCoreFormulaModal(false)}
                aria-label="关闭说明弹窗"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#555964] active:opacity-70 cursor-pointer"
              >
                <X className="w-[18px] h-[18px]" strokeWidth={1.7} />
              </button>
            </div>

            {/* Formula Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-7 text-[13.5px] text-[#222429] leading-[1.7]">
              <div className="font-semibold text-[14.5px] text-[#16171C]">
                区间净值增长率计算公式为：
              </div>

              <div className="mt-3 pl-3 font-serif text-[14px] tracking-wide text-[#1A1B1E]">
                R<sub className="text-[10px] font-sans">区间</sub> = (R<sub className="text-[10px]">1</sub> + 1)(R<sub className="text-[10px]">2</sub> + 1)···(R<sub className="text-[10px]">t</sub> + 1) − 1
              </div>

              <div className="mt-3 pl-3 space-y-2 text-[13px] text-[#33363F]">
                <div>其中：</div>
                <div>
                  <span className="italic font-serif">R</span>
                  <sub className="text-[10px]">区间</sub>：区间复权净值增长率
                </div>
                <div>
                  <span className="italic font-serif">
                    R<sub className="text-[10px]">1</sub>, R<sub className="text-[10px]">2</sub>, ....., R<sub className="text-[10px]">t</sub>
                  </span>
                  ：区间内第 1 日，第 2 日，...，第 t 日复权净值增长率
                </div>
              </div>

              <div className="mt-4 text-[14px] text-[#1A1B1E]">
                其中<span className="font-semibold">当日净值增长率</span>为：
              </div>

              {/* Mathematical Fraction Equation */}
              <div className="mt-3 pl-4 flex items-center gap-1.5 font-serif text-[13.5px] text-[#1A1B1E]">
                <span className="italic">
                  R<sub className="text-[10px] not-italic">t</sub>
                </span>
                <span>=</span>
                <div className="inline-flex flex-col items-center leading-tight">
                  <div className="px-1.5 pb-1 border-b border-[#1A1B1E] italic">
                    NAV<sub className="text-[9.5px] not-italic">t</sub> * C
                    <sub className="text-[9.5px] not-italic">t</sub> * (1 + S
                    <sub className="text-[9.5px] not-italic">t</sub>)
                  </div>
                  <div className="px-1.5 pt-1 italic">
                    NAV<sub className="text-[9.5px] not-italic">t−1</sub> − D
                    <sub className="text-[9.5px] not-italic">t</sub> + S
                    <sub className="text-[9.5px] not-italic">t</sub> * K
                    <sub className="text-[9.5px] not-italic">t</sub>
                  </div>
                </div>
                <span>− 1</span>
              </div>

              <div className="mt-3.5 pl-4 space-y-1.5 text-[13px] text-[#2C2E33]">
                <div>其中：</div>
                <div>
                  <span className="italic font-serif">
                    R<sub className="text-[10px] not-italic">t</sub>
                  </span>
                  ：t 日复权后净值增长率
                </div>
                <div>
                  <span className="italic font-serif">
                    NAV<sub className="text-[10px] not-italic">t</sub>
                  </span>
                  ：t 日单位净值
                </div>
                <div>
                  <span className="italic font-serif">
                    NAV<sub className="text-[10px] not-italic">t−1</sub>
                  </span>
                  ：t-1 日单位净值
                </div>
                <div>
                  <span className="italic font-serif">
                    D<sub className="text-[10px] not-italic">t</sub>
                  </span>
                  ：t 日单位基金分红
                </div>
                <div>
                  <span className="italic font-serif">
                    C<sub className="text-[10px] not-italic">t</sub>
                  </span>
                  ：t 日每份基金拆细数或 ETF 折算比例
                </div>
                <div>
                  <span className="italic font-serif">
                    S<sub className="text-[10px] not-italic">t</sub>
                  </span>
                  ：t 日每份扩募比例
                </div>
                <div>
                  <span className="italic font-serif">
                    K<sub className="text-[10px] not-italic">t</sub>
                  </span>
                  ：t 日每份扩募价格
                </div>
                <div className="pt-0.5 text-[#1A1B1E]">
                  注：没有拆细或折算时，
                  <span className="italic font-serif">
                    C<sub className="text-[10px] not-italic">t</sub>
                  </span>
                  取 1；没有扩募时，
                  <span className="italic font-serif">
                    S<sub className="text-[10px] not-italic">t</sub>
                  </span>
                  和
                  <span className="italic font-serif">
                    K<sub className="text-[10px] not-italic">t</sub>
                  </span>
                  取 0
                </div>
              </div>

              <div className="mt-5 text-[13.5px] text-[#222429]">
                数据及计算公式来源<span className="font-semibold text-[#16171C]">大智慧财汇数据</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <BottomNavBar activePage="P0002" nav={nav} />
    </div>
  );
};

/* ============================================================================
 * P0003 指数行情（按真机 iOS 实时行情截图 1:1 精细还原）
 * ========================================================================== */
const formatMarketUpdateTime = (date: Date): string => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(
    date.getMinutes()
  )}:${pad(date.getSeconds())}`;
};

const IntradayCardSparkline: React.FC<{ data: number[]; up: boolean; idKey: string }> = ({
  data,
  up,
  idKey,
}) => {
  const width = 96;
  const height = 28;
  const padX = 8;
  const plotWidth = width - padX * 2;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((v, i) => {
      const x = padX + (i / (data.length - 1)) * plotWidth;
      const y = height - 3 - ((v - min) / range) * (height - 6);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const stroke = up ? '#E53A2E' : '#24AB27';
  const baselineY = height * 0.68;
  const gradId = `intraday-${idKey.replace(/[^a-zA-Z0-9]/g, '')}`;
  const areaPoints = `${padX},${height} ${points} ${(width - padX).toFixed(1)},${height}`;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="block mx-auto">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.18" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Centered subtle dashed reference baseline */}
      <line
        x1={padX}
        y1={baselineY}
        x2={width - padX}
        y2={baselineY}
        stroke="#E6E6E8"
        strokeWidth="0.7"
        strokeDasharray="1.8 1.8"
      />
      <polygon points={areaPoints} fill={`url(#${gradId})`} />
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
};

const RowMiniSparkline: React.FC<{ data: number[]; up: boolean; idKey: string }> = ({
  data,
  up,
  idKey,
}) => {
  const width = 24;
  const height = 24;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const startX = 1.5;
  const endX = width - 1.5;
  const points = data
    .map((v, i) => {
      const x = startX + (i / (data.length - 1)) * (endX - startX);
      const y = height - 3 - ((v - min) / range) * (height - 5.5);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const stroke = up ? '#E53A2E' : '#24AB27';
  const gradId = `row-spark-${idKey.replace(/[^a-zA-Z0-9]/g, '')}`;
  const areaPoints = `${startX},${height} ${points} ${endX},${height}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="shrink-0">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#${gradId})`} />
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
};

const SortTriangles: React.FC<{ active?: 'asc' | 'desc' | 'none' }> = ({ active = 'none' }) => (
  <span className="inline-flex flex-col items-center justify-center gap-[2px] ml-1 shrink-0" aria-hidden="true">
    <svg width="6" height="4" viewBox="0 0 6 4" fill="none">
      <path d="M3 0L6 4H0L3 0Z" fill={active === 'asc' ? '#E3262A' : '#C8CACF'} />
    </svg>
    <svg width="6" height="4" viewBox="0 0 6 4" fill="none">
      <path d="M3 4L0 0H6L3 4Z" fill={active === 'desc' ? '#E3262A' : '#C8CACF'} />
    </svg>
  </span>
);

const POPULAR_WATCHLIST_CANDIDATES = [
  {
    code: '018064',
    name: '华夏标普500ETF发起式联接(QDII)A(人民币)',
    navVal: '1.5120',
    dayChange: '+0.93%',
    isUp: true,
  },
  {
    code: '015299',
    name: '华夏纳斯达克100ETF发起式联接(QDII)A(人民币)',
    navVal: '1.8642',
    dayChange: '+1.24%',
    isUp: true,
  },
  {
    code: '024417',
    name: '华夏上证科创板半导体材料设备主题ETF发起式联接A',
    navVal: '1.3850',
    dayChange: '+7.12%',
    isUp: true,
  },
  {
    code: '021482',
    name: '华夏中证红利低波动ETF发起式联接A',
    navVal: '1.1468',
    dayChange: '+0.48%',
    isUp: true,
  },
  {
    code: '018066',
    name: '华夏标普500ETF发起式联接(QDII)A(美元)',
    navVal: '0.2145',
    dayChange: '+0.89%',
    isUp: true,
  },
];

const HELD_FUNDS_DATA = [
  {
    name: '华夏国证疫苗与生物科技指...',
    code: '016356',
    navVal: '0.5535',
    navNum: 0.5535,
    dayPct: '5.31%',
    profit: '-0.89',
    profitNum: -0.89,
    profitPct: '-44.50%',
  },
  {
    name: '华夏国证半导体芯片ETF联接C',
    code: '008888',
    navVal: '1.5205',
    navNum: 1.5205,
    dayPct: '14.47%',
    profit: '0.73',
    profitNum: 0.73,
    profitPct: '+73.00%',
  },
  {
    name: '华夏中证基建ETF发起式联接C',
    code: '017684',
    navVal: '0.7252',
    navNum: 0.7252,
    dayPct: '2.46%',
    profit: '-0.27',
    profitNum: -0.27,
    profitPct: '-27.00%',
  },
  {
    name: '华夏中证机器人ETF发起式...',
    code: '018345',
    navVal: '1.0048',
    navNum: 1.0048,
    dayPct: '8.43%',
    profit: '0.00',
    profitNum: 0.0,
    profitPct: '0.00%',
  },
  {
    name: '华夏磐泰混合（LOF）A',
    code: '160323',
    navVal: '1.6606',
    navNum: 1.6606,
    dayPct: '1.86%',
    profit: '0.18',
    profitNum: 0.18,
    profitPct: '+18.00%',
  },
  {
    name: '华夏能源革新股票A',
    code: '003834',
    navVal: '2.2330',
    navNum: 2.233,
    dayPct: '5.93%',
    profit: '-0.46',
    profitNum: -0.46,
    profitPct: '-46.00%',
  },
];

export const P0003Market: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [activeSubTab, setActiveSubTab] = useState<'指数' | '自选' | '持有'>('指数');
  const [activeCategory, setActiveCategory] = useState('全部');
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [sortField, setSortField] = useState<'change' | 'pe' | 'pb'>('change');
  const [sortDesc, setSortDesc] = useState(true);
  const [updateTimeText, setUpdateTimeText] = useState<string>(() =>
    formatMarketUpdateTime(new Date())
  );
  const [showUpdateStrip, setShowUpdateStrip] = useState(true);

  // 图3 自选 state
  const [watchlistType, setWatchlistType] = useState<'基金' | '指数'>('基金');
  const [showPopularModal, setShowPopularModal] = useState(false);
  const [selectedCandidateCodes, setSelectedCandidateCodes] = useState<string[]>(
    POPULAR_WATCHLIST_CANDIDATES.map((c) => c.code)
  );
  const [savedWatchlistFunds, setSavedWatchlistFunds] = useState<
    typeof POPULAR_WATCHLIST_CANDIDATES
  >([]);

  // 图4 持有 sort state
  const [heldSortField, setHeldSortField] = useState<'nav' | 'profit' | 'none'>('none');
  const [heldSortDesc, setHeldSortDesc] = useState(true);

  useEffect(() => {
    let hideTimer: number | undefined;

    const triggerRefreshNotice = () => {
      setUpdateTimeText(formatMarketUpdateTime(new Date()));
      setShowUpdateStrip(true);
      if (hideTimer) window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        setShowUpdateStrip(false);
      }, 3000);
    };

    hideTimer = window.setTimeout(() => {
      setShowUpdateStrip(false);
    }, 3000);

    const intervalId = window.setInterval(triggerRefreshNotice, 30000);

    return () => {
      window.clearInterval(intervalId);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  const toggleSort = (field: 'change' | 'pe' | 'pb') => {
    if (sortField === field) {
      setSortDesc((v) => !v);
    } else {
      setSortField(field);
      setSortDesc(true);
    }
  };

  const toggleHeldSort = (field: 'nav' | 'profit') => {
    if (heldSortField === field) {
      setHeldSortDesc((v) => !v);
    } else {
      setHeldSortField(field);
      setHeldSortDesc(true);
    }
  };

  const baseRows = INDEX_ROWS.filter((row) =>
    activeCategory === '全部' ? true : row.category === activeCategory
  );

  const filteredRows = [...baseRows].sort((a, b) => {
    const valA =
      sortField === 'change' ? a.changeNum : sortField === 'pe' ? parseFloat(a.pe) : parseFloat(a.pb);
    const valB =
      sortField === 'change' ? b.changeNum : sortField === 'pe' ? parseFloat(b.pe) : parseFloat(b.pb);
    return sortDesc ? valB - valA : valA - valB;
  });

  const sortedHeldFunds =
    heldSortField === 'none'
      ? HELD_FUNDS_DATA
      : [...HELD_FUNDS_DATA].sort((a, b) => {
          const va = heldSortField === 'nav' ? a.navNum : a.profitNum;
          const vb = heldSortField === 'nav' ? b.navNum : b.profitNum;
          return heldSortDesc ? vb - va : va - vb;
        });

  const handleSubTabClick = (tab: '指数' | '自选' | '持有') => {
    setActiveSubTab(tab);
    if (tab === '自选' && savedWatchlistFunds.length === 0) {
      setShowPopularModal(true);
    }
  };

  const renderTopSubTabs = () => (
    <div className="px-3 h-[42px] flex items-center bg-white shrink-0">
      {(['指数', '自选', '持有'] as const).map((tab, idx) => {
        const active = activeSubTab === tab;
        return (
          <React.Fragment key={tab}>
            {idx > 0 && <span className="w-[1px] h-[14px] bg-[#EBECEF] shrink-0" />}
            <button
              type="button"
              onClick={() => handleSubTabClick(tab)}
              className={`flex-1 h-full flex items-center justify-center text-[15.5px] transition-colors cursor-pointer ${
                active ? 'text-[#E3262A] font-medium' : 'text-[#4C4E54] font-normal'
              }`}
            >
              {tab}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );

  return (
    <div className="relative h-full w-full flex flex-col bg-white overflow-hidden">
      {/* When on 指数 tab: show Search Pill + Major Indices + Heatmap + Sub-Tabs */}
      {activeSubTab === '指数' ? (
        <>
          <div className="px-3 pt-2 pb-2 bg-white shrink-0">
            <button
              type="button"
              onClick={() => nav.navigate('P0020')}
              className="w-full h-[34px] rounded-full bg-[#F3F4F6] px-3.5 flex items-center justify-between text-[13px] font-normal text-[#8E9096] cursor-pointer active:bg-[#ECEEF1]"
            >
              <span>半导体</span>
              <Search className="w-[15px] h-[15px] text-[#9A9CA2]" strokeWidth={1.6} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar">
            {/* Horizontal Major Indices Strip */}
            <div className="px-3 pt-1 pb-3 flex gap-[6px] overflow-x-auto no-scrollbar">
              {MAJOR_INDICES.map((idx) => {
                const isUp = idx.direction === 'up';
                return (
                  <button
                    key={idx.name}
                    type="button"
                    onClick={() => nav.navigate('P0022', { indexCode: idx.code })}
                    style={{
                      background: isUp
                        ? 'linear-gradient(180deg, #FFF7F6 0%, #FFFDFC 55%, #FAFAFA 100%)'
                        : 'linear-gradient(180deg, #F3FBF5 0%, #FBFDFB 55%, #FAFAFA 100%)',
                    }}
                    className="w-[111px] shrink-0 rounded-[6px] px-[7px] pt-2 pb-1.5 flex flex-col items-center cursor-pointer active:scale-[0.98] transition-transform"
                  >
                    <div className="w-full flex items-baseline justify-between gap-1">
                      <span className="text-[11px] font-normal text-[#1E1F23] whitespace-nowrap leading-none">
                        {idx.name}
                      </span>
                      <span
                        className={`font-num text-[10.5px] font-normal whitespace-nowrap shrink-0 leading-none ${
                          isUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                        }`}
                      >
                        {idx.changePercent}
                      </span>
                    </div>
                    <div
                      className={`mt-1.5 w-full text-center font-num text-[15.5px] font-normal tracking-tight leading-none ${
                        isUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                      }`}
                    >
                      {idx.lastPrice}
                    </div>
                    <div className="mt-1.5 w-full flex items-center justify-center">
                      <IntradayCardSparkline data={idx.spark} up={isUp} idKey={idx.code} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Index Heatmap Section */}
            <div className="px-3 pt-0.5 pb-2">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[15.5px] font-normal text-[#1B1C20] tracking-tight">指数热力图</h2>
                <button
                  type="button"
                  onClick={() => toggleSort('change')}
                  className="flex items-center text-[12.5px] font-normal text-[#33363F] cursor-pointer active:opacity-75"
                >
                  <span>涨跌幅</span>
                  <SortTriangles active={sortField === 'change' ? (sortDesc ? 'desc' : 'asc') : 'none'} />
                </button>
              </div>

              <div className="rounded-[4px] overflow-hidden space-y-[1.5px] bg-white">
                <div className="grid grid-cols-[1.3fr_1.02fr_0.86fr_0.82fr] gap-[1.5px]">
                  {HEATMAP_ITEMS.slice(0, 4).map((block, idx) => (
                    <button
                      key={block.code}
                      type="button"
                      onClick={() => nav.navigate('P0022', { indexCode: block.code })}
                      style={{ backgroundColor: block.color }}
                      className="h-[68px] px-1 flex flex-col items-center justify-center text-white text-center cursor-pointer active:opacity-90"
                    >
                      <span
                        className={`text-[11.5px] font-normal leading-tight ${
                          idx === 0 ? 'whitespace-nowrap' : 'truncate max-w-full'
                        }`}
                      >
                        {block.name}
                      </span>
                      <span className="font-num text-[12px] font-normal mt-2 leading-none">
                        {block.changePercent}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-5 gap-[1.5px]">
                  {HEATMAP_ITEMS.slice(4, 9).map((block) => (
                    <button
                      key={block.code}
                      type="button"
                      onClick={() => nav.navigate('P0022', { indexCode: block.code })}
                      style={{ backgroundColor: block.color }}
                      className="h-[64px] px-1 flex flex-col items-center justify-center text-white text-center cursor-pointer active:opacity-90"
                    >
                      <span className="text-[11px] font-normal leading-tight truncate max-w-full">
                        {block.name}
                      </span>
                      <span className="font-num text-[11.5px] font-normal mt-2 leading-none">
                        {block.changePercent}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sub-Tabs Strip: 指数 | 自选 | 持有 */}
            <div className="mt-1">{renderTopSubTabs()}</div>

            {/* Category Filter Pills Row */}
            <div className="px-3 pt-1 pb-2">
              <div className="flex items-center gap-1.5">
                <div className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {MARKET_CATEGORIES.map((cat) => {
                    const active = activeCategory === cat.key;
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => setActiveCategory(cat.key)}
                        className={`px-3 py-[4.5px] rounded-full text-[12px] font-normal whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FDEEEF] text-[#E3262A]'
                            : 'bg-[#F4F5F7] text-[#4C4E54]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  aria-label="展开全部分类"
                  onClick={() => setShowAllCategories((v) => !v)}
                  className="w-[24px] h-[24px] rounded-full bg-[#F4F5F7] flex items-center justify-center text-[#66686E] shrink-0 active:bg-[#E9EBEE] cursor-pointer"
                >
                  {showAllCategories ? (
                    <ChevronUp className="w-3.5 h-3.5" strokeWidth={1.6} />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.6} />
                  )}
                </button>
              </div>

              {showAllCategories && (
                <div className="mt-2 pt-2 border-t border-[#F4F5F7] flex flex-wrap gap-1.5">
                  {MARKET_CATEGORIES.map((cat) => {
                    const active = activeCategory === cat.key;
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => {
                          setActiveCategory(cat.key);
                          setShowAllCategories(false);
                        }}
                        className={`px-2.5 py-1 rounded-full text-[11.5px] font-normal cursor-pointer ${
                          active ? 'bg-[#FDEEEF] text-[#E3262A]' : 'bg-[#F4F5F7] text-[#4C4E54]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Table Header Row */}
            <div className="px-3 py-2 grid grid-cols-[1.5fr_28px_0.82fr_0.72fr_0.66fr] items-center border-b border-[#F2F3F5]">
              <div>
                <div className="flex items-center gap-1 text-[12px] font-normal text-[#5C5F66] leading-tight">
                  <span>指数行情</span>
                  <button
                    type="button"
                    aria-label="指数估值说明"
                    onClick={() => nav.showToast('估值标签依据近五年PE/PB历史百分位综合计算')}
                    className="w-[12px] h-[12px] rounded-full bg-[#D0D2D7] text-white text-[8.5px] font-normal flex items-center justify-center leading-none cursor-pointer"
                  >
                    i
                  </button>
                </div>
                <div className="text-[10.5px] font-normal text-[#A4A7AE] mt-0.5 leading-tight">估值</div>
              </div>

              <div />

              <button
                type="button"
                onClick={() => toggleSort('change')}
                className="flex items-center justify-end pr-1.5 text-right cursor-pointer"
              >
                <div>
                  <div className="text-[12px] font-normal text-[#5C5F66] leading-tight">涨跌幅</div>
                  <div className="font-num text-[10.5px] font-normal text-[#A4A7AE] mt-0.5 leading-tight">
                    {updateTimeText.slice(0, 5)}
                  </div>
                </div>
                <SortTriangles active={sortField === 'change' ? (sortDesc ? 'desc' : 'asc') : 'none'} />
              </button>

              <button
                type="button"
                onClick={() => toggleSort('pe')}
                className="flex items-center justify-end pr-1 text-right cursor-pointer"
              >
                <div>
                  <div className="text-[12px] font-normal text-[#5C5F66] leading-tight">PE</div>
                  <div className="text-[10.5px] font-normal text-[#A4A7AE] mt-0.5 leading-tight">
                    百分位
                  </div>
                </div>
                <SortTriangles active={sortField === 'pe' ? (sortDesc ? 'desc' : 'asc') : 'none'} />
              </button>

              <button
                type="button"
                onClick={() => toggleSort('pb')}
                className="flex items-center justify-end text-right cursor-pointer"
              >
                <div>
                  <div className="text-[12px] font-normal text-[#5C5F66] leading-tight">PB</div>
                  <div className="text-[10.5px] font-normal text-[#A4A7AE] mt-0.5 leading-tight">
                    百分位
                  </div>
                </div>
                <SortTriangles active={sortField === 'pb' ? (sortDesc ? 'desc' : 'asc') : 'none'} />
              </button>
            </div>

            {/* Index Rows */}
            <div className="divide-y divide-[#F4F5F7]">
              {filteredRows.length === 0 ? (
                <div className="py-12 text-center text-[13px] font-normal text-[#8A8F99]">
                  当前分类暂无本地采集样本，可切换「全部」或「科技 / 宽基 / 制造」查看
                </div>
              ) : (
                filteredRows.map((row) => {
                  const isUp = row.changeNum >= 0;
                  const valColors =
                    row.valuationLabel === '偏高'
                      ? 'bg-[#FDEEEE] text-[#DF4E4A]'
                      : row.valuationLabel === '适中'
                      ? 'bg-[#FFF3E6] text-[#E68A35]'
                      : 'bg-[#EBF7EC] text-[#28A845]';

                  return (
                    <button
                      key={row.code}
                      type="button"
                      onClick={() => nav.navigate('P0022', { indexCode: row.code })}
                      className="w-full px-3 py-3 grid grid-cols-[1.5fr_28px_0.82fr_0.72fr_0.66fr] items-center text-left hover:bg-[#FAFAFB] active:bg-[#F5F6F8] cursor-pointer"
                    >
                      <div className="min-w-0 pr-1">
                        <div className="text-[14.5px] font-normal text-[#1B1C20] truncate leading-snug">
                          {row.name}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5">
                          <span
                            className={`px-1.5 py-[1px] rounded-[2px] text-[10px] font-normal leading-tight shrink-0 ${valColors}`}
                          >
                            {row.valuationLabel}
                          </span>
                          <span className="font-num text-[11px] font-normal text-[#9FA2A9] truncate leading-tight">
                            {row.code}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-center">
                        <RowMiniSparkline data={row.sparkline} up={isUp} idKey={row.code} />
                      </div>

                      <div className="text-right pr-2">
                        <span
                          className={`font-num text-[14.5px] font-normal ${
                            isUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                          }`}
                        >
                          {row.changePercent}
                        </span>
                      </div>

                      <div className="text-right pr-2 font-num">
                        <div className="text-[14.5px] font-normal text-[#1B1C20] leading-snug">
                          {row.pe}
                        </div>
                        <div className="text-[10.5px] font-normal text-[#8E9198] mt-0.5 leading-tight">
                          {row.pePercentile}
                        </div>
                      </div>

                      <div className="text-right font-num">
                        <div className="text-[14.5px] font-normal text-[#1B1C20] leading-snug">
                          {row.pb}
                        </div>
                        <div className="text-[10.5px] font-normal text-[#8E9198] mt-0.5 leading-tight">
                          {row.pbPercentile}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </>
      ) : activeSubTab === '自选' ? (
        /* ==============================================================
         * 图3: 自选 Tab (Top 指数|自选|持有 + 基金|指数 Segmented Bar + 大家都在选 Modal)
         * ============================================================ */
        <>
          <div className="pt-1 border-b border-[#F4F5F7]">{renderTopSubTabs()}</div>

          {/* Segmented Toggle: 基金 | 指数 */}
          <div className="px-3 pt-2.5 pb-2 bg-white shrink-0">
            <div className="grid grid-cols-2 bg-[#F4F5F7] p-[3px] rounded-[6px] text-[13px]">
              {(['基金', '指数'] as const).map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => setWatchlistType(seg)}
                  className={`py-[6px] rounded-[5px] transition-all cursor-pointer ${
                    watchlistType === seg
                      ? 'bg-white text-[#1A1B1E] font-medium shadow-[0_1px_3px_rgba(0,0,0,0.06)]'
                      : 'text-[#666970] font-normal'
                  }`}
                >
                  {seg}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar bg-white">
            {watchlistType === '基金' ? (
              savedWatchlistFunds.length === 0 ? (
                <div className="py-16 px-6 text-center">
                  <div className="text-[14px] text-[#7A7E86]">暂无自选基金</div>
                  <button
                    type="button"
                    onClick={() => setShowPopularModal(true)}
                    className="mt-4 px-6 py-2 rounded-full bg-[#E52831] text-white text-[13.5px] cursor-pointer active:opacity-85"
                  >
                    看看大家都在选
                  </button>
                </div>
              ) : (
                <div>
                  <div className="px-3.5 py-2 flex items-center justify-between text-[12px] text-[#8E9198] border-b border-[#F2F3F5]">
                    <span>基金名称</span>
                    <div className="flex items-center gap-8">
                      <span>最新净值</span>
                      <span>日涨跌幅</span>
                    </div>
                  </div>
                  <div className="divide-y divide-[#F4F5F7]">
                    {savedWatchlistFunds.map((f) => (
                      <button
                        key={f.code}
                        type="button"
                        onClick={() =>
                          nav.navigate('FUND_DETAIL', {
                            fundCode: f.code,
                            fundName: f.name,
                          })
                        }
                        className="w-full px-3.5 py-3 flex items-center justify-between text-left active:bg-[#F8F9FB] cursor-pointer"
                      >
                        <div className="min-w-0 pr-3">
                          <div className="text-[14.5px] text-[#1A1B1E] truncate">{f.name}</div>
                          <div className="mt-1 font-num text-[11.5px] text-[#9FA2A9]">{f.code}</div>
                        </div>
                        <div className="flex items-center gap-6 shrink-0 font-num text-right">
                          <span className="text-[14.5px] text-[#1A1B1E]">{f.navVal}</span>
                          <span
                            className={`text-[14px] w-[54px] ${
                              f.isUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                            }`}
                          >
                            {f.dayChange}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="py-5 text-center">
                    <button
                      type="button"
                      onClick={() => setShowPopularModal(true)}
                      className="px-5 py-1.5 rounded-full border border-[#E52831] text-[#E52831] text-[12.5px] cursor-pointer active:bg-[#FFF5F5]"
                    >
                      + 添加更多自选
                    </button>
                  </div>
                </div>
              )
            ) : (
              <div className="divide-y divide-[#F4F5F7]">
                {INDEX_ROWS.slice(0, 4).map((row) => (
                  <button
                    key={row.code}
                    type="button"
                    onClick={() => nav.navigate('P0022', { indexCode: row.code })}
                    className="w-full px-3.5 py-3 flex items-center justify-between text-left active:bg-[#F8F9FB] cursor-pointer"
                  >
                    <div className="min-w-0 pr-3">
                      <div className="text-[14.5px] text-[#1A1B1E] truncate">{row.name}</div>
                      <div className="mt-1 font-num text-[11.5px] text-[#9FA2A9]">{row.code}</div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0 font-num">
                      <RowMiniSparkline data={row.sparkline} up={row.changeNum >= 0} idKey={`wl-${row.code}`} />
                      <span
                        className={`text-[14.5px] w-[60px] text-right ${
                          row.changeNum >= 0 ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                        }`}
                      >
                        {row.changePercent}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      ) : (
        /* ==============================================================
         * 图4: 持有 Tab (Top 指数|自选|持有 + 基金名称 / 最新净值 11-27 / 持有收益 收益率)
         * ============================================================ */
        <>
          <div className="pt-1 border-b border-[#F4F5F7]">{renderTopSubTabs()}</div>

          {/* Table Header */}
          <div className="px-3.5 py-2.5 grid grid-cols-[1.55fr_0.8fr_0.85fr] items-center border-b border-[#F2F3F5] bg-white shrink-0">
            <span className="text-[12.5px] text-[#5C5F66]">基金名称</span>

            <button
              type="button"
              onClick={() => toggleHeldSort('nav')}
              className="flex items-center justify-end pr-2 text-right cursor-pointer"
            >
              <div>
                <div className="text-[12.5px] text-[#5C5F66] leading-tight">最新净值</div>
                <div className="font-num text-[11px] text-[#A4A7AE] mt-0.5 leading-tight">11-27</div>
              </div>
              <SortTriangles
                active={heldSortField === 'nav' ? (heldSortDesc ? 'desc' : 'asc') : 'none'}
              />
            </button>

            <button
              type="button"
              onClick={() => toggleHeldSort('profit')}
              className="flex items-center justify-end text-right cursor-pointer"
            >
              <div>
                <div className="text-[12.5px] text-[#5C5F66] leading-tight">持有收益</div>
                <div className="text-[11px] text-[#A4A7AE] mt-0.5 leading-tight">收益率</div>
              </div>
              <SortTriangles
                active={heldSortField === 'profit' ? (heldSortDesc ? 'desc' : 'asc') : 'none'}
              />
            </button>
          </div>

          {/* 6 Held Fund Rows matching 图4 1:1 */}
          <div className="flex-1 overflow-y-auto no-scrollbar divide-y divide-[#F4F5F7] bg-white">
            {sortedHeldFunds.map((fund) => {
              const isPos = fund.profitNum > 0;
              const isNeg = fund.profitNum < 0;
              return (
                <button
                  key={fund.code}
                  type="button"
                  onClick={() =>
                    nav.navigate('FUND_DETAIL', {
                      fundCode: fund.code,
                      fundName: fund.name,
                    })
                  }
                  className="w-full px-3.5 py-3.5 grid grid-cols-[1.55fr_0.8fr_0.85fr] items-center text-left hover:bg-[#FAFAFB] active:bg-[#F5F6F8] cursor-pointer"
                >
                  <div className="min-w-0 pr-2">
                    <div className="text-[14.5px] font-normal text-[#1B1C20] truncate leading-snug">
                      {fund.name}
                    </div>
                    <div className="mt-1.5 font-num text-[12px] font-normal text-[#9FA2A9] leading-none">
                      {fund.code}
                    </div>
                  </div>

                  {/* 最新净值 + Soft Pink % Tag */}
                  <div className="text-right pr-3 font-num">
                    <div className="text-[15px] font-normal text-[#1B1C20] leading-snug">
                      {fund.navVal}
                    </div>
                    <div className="mt-1 inline-block px-1.5 py-[1.5px] rounded-[2px] bg-[#FEF0F0] text-[#E54D45] text-[11px] leading-none">
                      {fund.dayPct}
                    </div>
                  </div>

                  {/* 持有收益 + Colored Pill */}
                  <div className="text-right font-num">
                    <div
                      className={`text-[15px] font-normal leading-snug ${
                        isPos ? 'text-[#E53A2E]' : isNeg ? 'text-[#28A845]' : 'text-[#8E9198]'
                      }`}
                    >
                      {fund.profit}
                    </div>
                    <div className="mt-1">
                      <span
                        className={`inline-block px-1.5 py-[1.5px] rounded-[2px] text-[11px] leading-none ${
                          isPos
                            ? 'bg-[#FEF0F0] text-[#E54D45]'
                            : isNeg
                            ? 'bg-[#ECF8EE] text-[#28A845]'
                            : 'text-[#8E9198]'
                        }`}
                      >
                        {fund.profitPct}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* 图3 Modal: 大家都在选 */}
      {showPopularModal && (
        <div className="absolute inset-0 z-40 bg-black/55 flex items-center justify-center px-6">
          <div className="w-full rounded-[14px] bg-white overflow-hidden shadow-2xl">
            <div className="pt-5 pb-3 px-4">
              <h3 className="text-center text-[17px] font-medium text-[#1A1B1E]">大家都在选</h3>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {POPULAR_WATCHLIST_CANDIDATES.map((cand) => {
                  const checked = selectedCandidateCodes.includes(cand.code);
                  return (
                    <button
                      key={cand.code}
                      type="button"
                      onClick={() =>
                        setSelectedCandidateCodes((prev) =>
                          prev.includes(cand.code)
                            ? prev.filter((c) => c !== cand.code)
                            : [...prev, cand.code]
                        )
                      }
                      className="relative rounded-[8px] bg-[#F7F8FA] pt-5 pb-3 px-2.5 text-center cursor-pointer active:opacity-85 transition-opacity"
                    >
                      {/* Top-center soft pink/gray semicircle check badge */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-0 left-1/2 -translate-x-1/2 w-[36px] h-[16px] rounded-b-full flex items-center justify-center text-[10px] font-bold ${
                          checked
                            ? 'bg-[#FDE2E4] text-[#E53A2E]'
                            : 'bg-[#E9EBEE] text-[#B4B7BE]'
                        }`}
                      >
                        ✓
                      </span>
                      <div className="text-[12.5px] font-normal text-[#1D1E22] leading-[1.45]">
                        {cand.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-2 border-t border-[#F0F1F4] grid grid-cols-2 divide-x divide-[#F0F1F4]">
              <button
                type="button"
                onClick={() => setShowPopularModal(false)}
                className="py-3.5 text-[15px] font-normal text-[#1D1E22] active:bg-[#F7F8FA] cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => {
                  const picked = POPULAR_WATCHLIST_CANDIDATES.filter((c) =>
                    selectedCandidateCodes.includes(c.code)
                  );
                  setSavedWatchlistFunds(picked);
                  setShowPopularModal(false);
                  nav.showToast(`已将 ${picked.length} 只热门基金加入我的自选`, 'default');
                }}
                className="py-3.5 text-[15px] font-medium text-[#E52831] active:bg-[#FFF5F5] cursor-pointer"
              >
                加入我的自选
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auto-Refreshing Real-Time Data Update Strip (refreshes every 30s, displays for 3s then fades out) */}
      <div
        aria-live="polite"
        className={`absolute bottom-[54px] left-0 right-0 z-20 pointer-events-none bg-[#FDF8E6] text-[#DF463C] text-[11px] font-normal text-center py-[5px] font-num transition-all duration-300 ${
          showUpdateStrip ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
        }`}
      >
        数据更新成功 {updateTimeText}
      </div>

      <BottomNavBar activePage="P0003" nav={nav} />
    </div>
  );
};

/* ============================================================================
 * P0005 我的（按真机 iOS 截图 1:1 精细还原 · 已移除全局右侧财富广场）
 * ========================================================================== */
const MineHexSettingsIcon: React.FC = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2.8L19.8 7.3V16.7L12 21.2L4.2 16.7V7.3L12 2.8Z"
      stroke="#1D1E22"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="3" stroke="#1D1E22" strokeWidth="1.65" />
  </svg>
);

const ClosedEyeLashesIcon: React.FC = () => (
  <svg width="16" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
    <path
      d="M2.2 5.2C4 8.2 6.4 9.5 9 9.5C11.6 9.5 14 8.2 15.8 5.2"
      stroke="#1D1E22"
      strokeWidth="1.45"
      strokeLinecap="round"
    />
    <path d="M9 9.5V12.2" stroke="#1D1E22" strokeWidth="1.35" strokeLinecap="round" />
    <path d="M5.2 8.4L3.8 10.6" stroke="#1D1E22" strokeWidth="1.35" strokeLinecap="round" />
    <path d="M12.8 8.4L14.2 10.6" stroke="#1D1E22" strokeWidth="1.35" strokeLinecap="round" />
  </svg>
);

const MinePointsCoinIcon: React.FC = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <circle cx="18" cy="18" r="18" fill="#FFF7E2" />
    <circle cx="18" cy="18" r="11" fill="url(#mine-coin-outer)" />
    <circle cx="18" cy="18" r="8.2" fill="url(#mine-coin-inner)" />
    <path
      d="M18 13L22.6 21.4H13.4L18 13Z"
      fill="#FFF5D6"
      fillOpacity="0.92"
    />
    <line x1="15.3" y1="18.6" x2="20.7" y2="18.6" stroke="#F0A51A" strokeWidth="1" />
    <line x1="14.4" y1="20.2" x2="21.6" y2="20.2" stroke="#F0A51A" strokeWidth="1" />
    <defs>
      <linearGradient id="mine-coin-outer" x1="9" y1="7" x2="27" y2="29" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFD86B" />
        <stop offset="1" stopColor="#F19E18" />
      </linearGradient>
      <linearGradient id="mine-coin-inner" x1="11" y1="10" x2="25" y2="26" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F5B429" />
        <stop offset="1" stopColor="#E68B10" />
      </linearGradient>
    </defs>
  </svg>
);

const MineWeeklyReportIcon: React.FC = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <circle cx="18" cy="18" r="18" fill="#EFF5FF" />
    <g transform="rotate(10 18 18)">
      <rect x="9.5" y="10.5" width="17" height="16" rx="3" fill="url(#mine-report-bg)" />
      <rect x="12.5" y="8.2" width="2.4" height="4.2" rx="1.2" fill="#7D96FF" />
      <rect x="21.1" y="8.2" width="2.4" height="4.2" rx="1.2" fill="#7D96FF" />
      <path
        d="M13 21.2L16.1 17.8L18.7 19.8L22.8 15.2"
        stroke="white"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <linearGradient id="mine-report-bg" x1="10" y1="10" x2="27" y2="27" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9AB5FF" />
        <stop offset="1" stopColor="#5C7BFF" />
      </linearGradient>
    </defs>
  </svg>
);

const MineFnBusinessIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 13.5V7.5C5 6.4 5.9 5.5 7 5.5H17C18.1 5.5 19 6.4 19 7.5V13.5"
      stroke="#1D1E22"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    <path
      d="M3.5 13.5H8.5L9.8 15.5H14.2L15.5 13.5H20.5V17.5C20.5 18.6 19.6 19.5 18.5 19.5H5.5C4.4 19.5 3.5 18.6 3.5 17.5V13.5Z"
      stroke="#1D1E22"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <line x1="9" y1="9.2" x2="15" y2="9.2" stroke="#E52831" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="9" y1="11.8" x2="13" y2="11.8" stroke="#1D1E22" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const MineFnRiskIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="3.2" stroke="#1D1E22" strokeWidth="1.65" />
    <path
      d="M8.5 12.2L11 14.7L15.8 9.6"
      stroke="#E52831"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MineFnBillIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4.5" y="4" width="15" height="16" rx="3" stroke="#1D1E22" strokeWidth="1.65" />
    <line x1="8.5" y1="9" x2="15.5" y2="9" stroke="#E52831" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="8.5" y1="12.5" x2="15.5" y2="12.5" stroke="#E52831" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="8.5" y1="16" x2="12.5" y2="16" stroke="#1D1E22" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const MineFnConsolidateIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M18.8 10.5C18.1 7.2 15.3 4.8 12 4.8C8.9 4.8 6.3 6.8 5.4 9.6"
      stroke="#1D1E22"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M5.2 13.5C5.9 16.8 8.7 19.2 12 19.2C15.1 19.2 17.7 17.2 18.6 14.4"
      stroke="#1D1E22"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path d="M16.8 9.5L19 10.9L20.1 8.6" stroke="#1D1E22" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7.2 14.5L5 13.1L3.9 15.4" stroke="#1D1E22" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M9.7 9.4L12 12.1L14.3 9.4M12 12.1V15.5M9.8 13H14.2"
      stroke="#E52831"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const P0005Mine: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [expanded, setExpanded] = useState(false);
  const [showAssets, setShowAssets] = useState(false);
  const [dismissedExpiry, setDismissedExpiry] = useState(false);

  const maskedUserName =
    nav.userName === '邹志伟'
      ? '邹*伟'
      : nav.userName && nav.userName.length >= 2
      ? `${nav.userName[0]}*${nav.userName[nav.userName.length - 1]}`
      : nav.userName || '登录/注册';

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F5F6F8] overflow-hidden">
      <div className="flex-1 overflow-y-auto no-scrollbar pb-5">
        {/* Top White-to-Light-Gray Profile + Member + Assets Surface */}
        <div className="bg-gradient-to-b from-white via-white to-[#F5F6F8] pb-1">
          {/* Top-Right Utility Icons Row (Settings / Customer Service / Bell with red dot) */}
          <div className="px-4 pt-2 pb-1 flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => nav.navigate('P0023')}
              aria-label="设置"
              className="w-7 h-7 flex items-center justify-center active:opacity-60 cursor-pointer"
            >
              <MineHexSettingsIcon />
            </button>
            <button
              type="button"
              onClick={() => nav.showToast('客服中心入口（P0005-I003 未验证）', 'unverified')}
              aria-label="客服"
              className="w-7 h-7 flex items-center justify-center text-[#1D1E22] active:opacity-60 cursor-pointer"
            >
              <Headphones className="w-[20px] h-[20px]" strokeWidth={1.65} />
            </button>
            <button
              type="button"
              onClick={() => nav.navigate('MESSAGE_CENTER')}
              aria-label="消息通知"
              className="relative w-7 h-7 flex items-center justify-center text-[#1D1E22] active:opacity-60 cursor-pointer"
            >
              <Bell className="w-[20px] h-[20px]" strokeWidth={1.65} />
              <span className="absolute top-1 right-1 w-[5px] h-[5px] rounded-full bg-[#E52831]" />
            </button>
          </div>

          {/* User Avatar + Masked Name + Status Pills */}
          <div className="px-4 pt-1 pb-3.5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => (nav.isLoggedIn ? nav.navigate('P0023') : nav.navigate('P0004'))}
              className="w-[50px] h-[50px] rounded-full bg-[#FBEAE9] flex items-center justify-center shrink-0 cursor-pointer active:opacity-80"
            >
              <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <circle cx="18" cy="13.2" r="5.6" stroke="#D57A76" strokeWidth="2" />
                <path
                  d="M15.4 13.7C16.1 15 17 15.5 18 15.5C19 15.5 19.9 15 20.6 13.7"
                  stroke="#D57A76"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <path
                  d="M8.8 26.8C9.7 22.6 13.4 20.2 18 20.2C22.6 20.2 26.3 22.6 27.2 26.8"
                  stroke="#D57A76"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div className="min-w-0 flex-1">
              <button
                type="button"
                onClick={() => (nav.isLoggedIn ? nav.navigate('P0023') : nav.navigate('P0004'))}
                className="text-left block cursor-pointer active:opacity-75"
              >
                <div className="text-[19px] font-medium text-[#1A1B1F] leading-tight">
                  {nav.isLoggedIn ? maskedUserName : '登录/注册'}
                </div>
              </button>

              {nav.isLoggedIn ? (
                <div className="mt-1.5 flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => nav.showToast('风险测评页（B004 安全边界）', 'safety')}
                    className="px-2.5 py-[3px] rounded-full bg-[#F3F4F6] text-[11px] font-normal text-[#6B6E75] active:opacity-75 cursor-pointer"
                  >
                    风险测评过期
                  </button>
                  <button
                    type="button"
                    onClick={() => nav.showToast('微信绑定入口（未验证交互）', 'unverified')}
                    className="px-2.5 py-[3px] rounded-full bg-[#F3F4F6] text-[11px] font-normal text-[#6B6E75] inline-flex items-center gap-1 active:opacity-75 cursor-pointer"
                  >
                    <svg width="13" height="11" viewBox="0 0 24 20" fill="none" aria-hidden="true">
                      <path
                        d="M9.2 1.5C5.2 1.5 2 4.2 2 7.5C2 9.4 3.1 11.1 4.8 12.2L4.1 14.3L6.6 13.1C7.4 13.3 8.3 13.4 9.2 13.4C9.5 13.4 9.9 13.4 10.2 13.3C10 12.7 9.9 12 9.9 11.3C9.9 8.1 12.8 5.6 16.4 5.6C16.7 5.6 16.9 5.6 17.2 5.7C16.4 3.3 13.1 1.5 9.2 1.5Z"
                        fill="#BFC2C9"
                      />
                      <path
                        d="M16.4 6.8C13.2 6.8 10.7 8.9 10.7 11.6C10.7 14.3 13.2 16.4 16.4 16.4C17.2 16.4 17.9 16.3 18.6 16.1L20.5 17L20 15.3C21.3 14.4 22.1 13.1 22.1 11.6C22.1 8.9 19.6 6.8 16.4 6.8Z"
                        fill="#BFC2C9"
                      />
                      <circle cx="14.5" cy="10.9" r="0.9" fill="white" />
                      <circle cx="18.3" cy="10.9" r="0.9" fill="white" />
                    </svg>
                    <span>未绑定</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => nav.navigate('P0004')}
                  className="mt-1 text-[12px] text-[#8E9198] block cursor-pointer active:opacity-75"
                >
                  欢迎来到华夏基金 · 点击立即登录
                </button>
              )}
            </div>
          </div>

          {/* Dark Navy Member Header + Assets Card */}
          <div className="mx-3 rounded-[12px] overflow-hidden bg-white shadow-[0_2px_10px_rgba(18,22,33,0.04)]">
            {/* Dark Charcoal-Navy Member Bar */}
            <button
              type="button"
              onClick={() => nav.navigate('P0011')}
              className="w-full bg-gradient-to-r from-[#252A36] via-[#2D3342] to-[#343B4D] px-3.5 pt-2.5 pb-2.5 text-left cursor-pointer active:opacity-95"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {/* Warm gold faceted V-diamond badge */}
                  <svg width="15" height="13" viewBox="0 0 16 14" fill="none" aria-hidden="true">
                    <path d="M3.2 1.5H12.8L15 5.2L8 12.8L1 5.2L3.2 1.5Z" fill="url(#lv-gold)" />
                    <path d="M5.2 1.5L8 12.8L10.8 1.5H5.2Z" fill="#FFF3D6" fillOpacity="0.35" />
                    <defs>
                      <linearGradient id="lv-gold" x1="1" y1="1" x2="15" y2="13" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#F4D7A3" />
                        <stop offset="1" stopColor="#C49354" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="font-num text-[13px] font-medium text-[#E8C894] leading-none">
                    {nav.isLoggedIn ? 'Lv.3' : '加入会员'}
                  </span>
                </div>

                <div className="flex items-center gap-0.5 text-[12px] leading-none">
                  {nav.isLoggedIn ? (
                    <>
                      <span className="text-white/85 font-normal">成长值：</span>
                      <span className="font-num text-white font-normal">10979</span>
                      <span className="font-num text-white/55 font-normal">/50000</span>
                    </>
                  ) : (
                    <span className="text-[#E8C894] font-normal">尊享会员权益</span>
                  )}
                  <ChevronRight className="w-3.5 h-3.5 text-white/65 ml-0.5" />
                </div>
              </div>

              {/* Thin Gold Growth Progress Track */}
              <div className="mt-2 h-[2.5px] w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#C89C62] to-[#F3D8A8] transition-all duration-300"
                  style={{ width: nav.isLoggedIn ? '22%' : '12%' }}
                />
              </div>
            </button>

            {/* Assets Section + Flush Right Dark-Navy 买基金 Half-Pill Button */}
            <div className="bg-white pt-4 pb-3.5">
              <div className="pl-3.5 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[15px] font-normal text-[#1E1F24] leading-none">
                      总资产
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (!nav.isLoggedIn) {
                          nav.triggerLoginGate('查看总资产需先登录账号');
                          return;
                        }
                        setShowAssets((v) => !v);
                      }}
                      aria-label={showAssets ? '隐藏总资产' : '显示总资产'}
                      className="flex items-center justify-center text-[#1D1E22] active:opacity-65 cursor-pointer"
                    >
                      {showAssets && nav.isLoggedIn ? (
                        <Eye className="w-4 h-4 text-[#55575D]" strokeWidth={1.6} />
                      ) : (
                        <ClosedEyeLashesIcon />
                      )}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => nav.replace('ASSETS')}
                    className="mt-2.5 font-num text-[19px] font-semibold tracking-[0.12em] text-[#1A1B1F] leading-none cursor-pointer active:opacity-75 block"
                  >
                    {nav.isLoggedIn && showAssets ? '7.36' : '******'}
                  </button>
                </div>

                {/* Flush-right half-pill dark navy button matching screenshot 1:1 */}
                <button
                  type="button"
                  onClick={() =>
                    nav.isLoggedIn
                      ? nav.navigate('P0007')
                      : nav.triggerLoginGate('买基金需先登录账号（P0005-I004）')
                  }
                  className="h-[34px] pl-4 pr-5 rounded-l-full bg-gradient-to-r from-[#323A4E] to-[#3E475F] flex items-center gap-1.5 cursor-pointer active:opacity-90"
                >
                  <span className="text-[13.5px] font-normal text-[#E8C894] leading-none">
                    买基金
                  </span>
                  <span className="w-[14px] h-[14px] rounded-full bg-[#E8C894] text-[#323A4E] flex items-center justify-center">
                    <ChevronRight className="w-2.5 h-2.5" strokeWidth={2.6} />
                  </span>
                </button>
              </div>

              {/* Bottom 3-Column Divider Row: 交易记录 | 银行卡 | 定投管理 */}
              <div className="mt-4 pt-3 border-t border-[#F4F5F7] flex items-center">
                <button
                  type="button"
                  onClick={() => nav.triggerLoginGate('查看交易记录需先登录账号（P0005-I005）')}
                  className="flex-1 text-center text-[13.5px] font-normal text-[#2D2F36] py-0.5 active:text-[#E52831] cursor-pointer"
                >
                  交易记录
                </button>
                <span className="w-[1px] h-[13px] bg-[#ECEEF1] shrink-0" />
                <button
                  type="button"
                  onClick={() => nav.triggerLoginGate('管理银行卡需登录并实名（B005 安全边界）')}
                  className="flex-1 text-center text-[13.5px] font-normal text-[#2D2F36] py-0.5 active:text-[#E52831] cursor-pointer"
                >
                  银行卡
                </button>
                <span className="w-[1px] h-[13px] bg-[#ECEEF1] shrink-0" />
                <button
                  type="button"
                  onClick={() => nav.triggerLoginGate('查看定投管理需先登录账号')}
                  className="flex-1 text-center text-[13.5px] font-normal text-[#2D2F36] py-0.5 active:text-[#E52831] cursor-pointer"
                >
                  定投管理
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Points & Weekly Report Card + Dismissible Speech-Bubble Expiry Notice */}
        <div className="mx-3 mt-2.5 rounded-[12px] bg-white p-3.5">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => nav.navigate('POINTS_CENTER')}
              className="flex items-center gap-2.5 text-left cursor-pointer active:opacity-80"
            >
              <MinePointsCoinIcon />
              <div>
                <div className="text-[14.5px] font-medium text-[#1D1E22] leading-tight">
                  我的积分
                </div>
                <div className="font-num text-[12px] font-normal text-[#8E9198] mt-1 tracking-wider leading-none">
                  {nav.isLoggedIn && showAssets ? '269' : '****'}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => nav.triggerLoginGate('查看理财周报需先登录账号')}
              className="flex items-center gap-2.5 text-left cursor-pointer active:opacity-80"
            >
              <MineWeeklyReportIcon />
              <div>
                <div className="text-[14.5px] font-medium text-[#1D1E22] leading-tight">
                  理财周报
                </div>
                <div className="font-num text-[12px] font-normal text-[#8E9198] mt-1 tracking-wider leading-none">
                  {nav.isLoggedIn && showAssets ? '本周已更新' : '****'}
                </div>
              </div>
            </button>
          </div>

          {/* Speech-Bubble Expiry Notice under 我的积分 */}
          {!dismissedExpiry && (
            <div className="relative mt-3.5 rounded-[8px] bg-[#F6F7F9] px-3.5 py-3 pr-3 flex items-center justify-between gap-2">
              {/* Upward speech-bubble pointer aligned under 我的积分 coin */}
              <span
                aria-hidden="true"
                className="absolute -top-[5px] left-[13px] w-[10px] h-[10px] bg-[#F6F7F9] rotate-45"
              />
              {/* Close button */}
              <button
                type="button"
                aria-label="关闭积分提醒"
                onClick={() => setDismissedExpiry(true)}
                className="absolute top-1.5 right-2 text-[#B4B7BE] hover:text-[#66686E] p-0.5 cursor-pointer"
              >
                <X className="w-3 h-3" strokeWidth={1.7} />
              </button>

              <div className="min-w-0 pr-1">
                <div className="text-[13.5px] font-normal text-[#1D1E22] leading-snug">
                  积分即将过期提醒
                </div>
                <div className="mt-1 text-[11px] font-normal text-[#8E9198] leading-snug truncate">
                  您有<span className="font-num text-[#F24830]">159</span>积分将于2027年1月1日0点过期
                </div>
              </div>

              <button
                type="button"
                onClick={() => nav.navigate('POINTS_CENTER')}
                className="mt-1.5 px-3.5 py-1.5 rounded-full bg-[#F34730] text-white text-[12px] font-normal shrink-0 active:opacity-85 cursor-pointer"
              >
                去使用
              </button>
            </div>
          )}
        </div>

        {/* Common Functions Card (常用功能: 业务办理 / 风险测评 / 月度账单 / 资产归集 NEW) */}
        <div className="mx-3 mt-2.5 rounded-[12px] bg-white px-3.5 pt-3.5 pb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15.5px] font-medium text-[#1A1B1F] leading-none">常用功能</h2>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="px-2.5 py-[3.5px] rounded-full bg-[#F4F5F7] text-[11.5px] font-normal text-[#8A8D94] flex items-center gap-0.5 cursor-pointer active:bg-[#EAECEF]"
            >
              <span>{expanded ? '收起' : '展开'}</span>
              {expanded ? (
                <ChevronUp className="w-3 h-3" strokeWidth={1.7} />
              ) : (
                <ChevronDown className="w-3 h-3" strokeWidth={1.7} />
              )}
            </button>
          </div>

          <div className="grid grid-cols-4 gap-y-4 text-center">
            {[
              {
                label: '业务办理',
                icon: <MineFnBusinessIcon />,
                onClick: () => nav.triggerLoginGate('办理账户业务需先登录账号'),
              },
              {
                label: '风险测评',
                icon: <MineFnRiskIcon />,
                onClick: () => nav.triggerLoginGate('进行风险测评需先登录账号（B004 安全边界）'),
              },
              {
                label: '月度账单',
                icon: <MineFnBillIcon />,
                onClick: () => nav.triggerLoginGate('查看月度账单需先登录账号'),
              },
              {
                label: '资产归集',
                badge: 'NEW',
                icon: <MineFnConsolidateIcon />,
                onClick: () => nav.triggerLoginGate('使用资产归集需先登录账号'),
              },
              ...(expanded
                ? [
                    {
                      label: '会员中心',
                      icon: <Crown className="w-[22px] h-[22px] text-[#1D1E22]" strokeWidth={1.6} />,
                      onClick: () => nav.navigate('P0011'),
                    },
                    {
                      label: '高端理财认证',
                      icon: (
                        <ShieldCheck className="w-[22px] h-[22px] text-[#1D1E22]" strokeWidth={1.6} />
                      ),
                      onClick: () => nav.triggerLoginGate('高端理财认证需先登录账号'),
                    },
                    {
                      label: '定期转换',
                      icon: <Repeat className="w-[22px] h-[22px] text-[#E52831]" strokeWidth={1.6} />,
                      onClick: () => nav.triggerLoginGate('设置定期转换需先登录账号'),
                    },
                  ]
                : []),
            ].map((fn) => (
              <button
                key={fn.label}
                type="button"
                onClick={fn.onClick}
                className="relative flex flex-col items-center gap-2 cursor-pointer active:opacity-75"
              >
                {fn.badge && (
                  <span className="absolute -top-1.5 right-2 bg-[#E52831] text-white text-[8px] font-semibold px-1.5 py-[1px] rounded-full leading-tight">
                    {fn.badge}
                  </span>
                )}
                <div className="w-7 h-7 flex items-center justify-center">{fn.icon}</div>
                <span className="text-[12px] font-normal text-[#2D2F36] whitespace-nowrap leading-none">
                  {fn.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Welfare Activity Card (福利活动) */}
        <div className="mx-3 mt-2.5 rounded-[12px] bg-white px-3.5 pt-3.5 pb-3.5">
          <h2 className="text-[15.5px] font-medium text-[#1A1B1F] leading-none mb-3">福利活动</h2>
          <button
            type="button"
            onClick={() => nav.navigate('P0011')}
            className="relative w-full block rounded-[8px] overflow-hidden aspect-[2.65/1] cursor-pointer active:opacity-95"
          >
            <img
              src={mineWelfareBanner}
              alt="华夏基金会员中心重磅上新！会员每月可领专属权益"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_46%] block"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#7A0A06]/95 via-[#7A0A06]/65 to-transparent px-2 pt-3 pb-1 text-left pointer-events-none">
              <p className="text-[6px] leading-[1.3] text-white/85 line-clamp-2">
                注：会员等级划分、权益具体规则、适用周期等信息详见会员中心规则介绍页。会员权益内容可能会有变化，请以会员中心实际页面展示为准。图示商标权利归属各公司所有，以上不作为个股推荐，亦不构成任何投资建议。市场有风险，投资需谨慎。
              </p>
            </div>
          </button>
        </div>

        {/* Feedback & Secondary Menu List */}
        <div className="mx-3 mt-2.5 rounded-[12px] bg-white divide-y divide-[#F4F5F7] overflow-hidden">
          {[
            {
              label: '意见反馈',
              onClick: () => nav.triggerLoginGate('提交意见反馈需先登录账号（P0005-I008）'),
            },
            {
              label: '常见问题',
              onClick: () => nav.showToast('常见问题页（P0016 pending，未采集）', 'unverified'),
            },
            {
              label: '投顾解约',
              onClick: () => nav.showToast('投顾解约页（P0017 pending，未采集）', 'unverified'),
            },
            {
              label: '相关协议',
              onClick: () => nav.navigate('P0029'),
            },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="w-full h-[50px] px-3.5 flex items-center justify-between text-[15px] font-normal text-[#1D1E22] active:bg-[#F8F9FA] cursor-pointer"
            >
              <span>{item.label}</span>
              <ChevronRight className="w-4 h-4 text-[#B6BCC2]" strokeWidth={1.6} />
            </button>
          ))}
        </div>

        {/* Security Tip Footer */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => nav.navigate('P0029')}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[12px] text-[#555964] cursor-pointer active:opacity-80"
          >
            <ChinaAmcLogo size={16} />
            <span>华夏基金 · 守护信息安全</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#8A8F99]" />
          </button>
        </div>
      </div>

      <BottomNavBar activePage="P0005" nav={nav} />
    </div>
  );
};
