import React, { useMemo } from 'react';
import { ChevronLeft } from 'lucide-react';
import { NavActions, PageId } from '../types';
import liveAvatar1 from '../assets/images/manager_live_avatar_1_1796020411248.jpg';
import liveAvatar2 from '../assets/images/manager_live_avatar_2_1796020411698.jpg';
import liveAvatar3 from '../assets/images/manager_live_avatar_3_1796020413849.jpg';

const LIVE_MANAGER_AVATARS = [liveAvatar1, liveAvatar2, liveAvatar3];

/**
 * Apple iOS Human Interface Guidelines Official Status Bar Component
 * - 375pt viewport (iPhone X/XS/11 Pro/13 mini): 44pt safe-area height
 * - 390pt viewport (iPhone 12/13/14): 47pt safe-area height
 * - Canonical 9:41 time + SF Symbols Cellular / Wi-Fi / Battery geometry
 */
export const IosStatusBar: React.FC<{
  darkContent?: boolean;
  bgClassName: string;
  viewportWidth: 375 | 390;
}> = ({ darkContent = false, bgClassName, viewportWidth }) => {
  const heightClass = viewportWidth === 375 ? 'h-[44px]' : 'h-[47px]';
  const fillColor = darkContent ? '#000000' : '#FFFFFF';

  return (
    <div
      aria-label="iOS 系统状态栏"
      className={`hidden lg:flex ${heightClass} w-full px-[24px] items-center justify-between shrink-0 select-none transition-[height] duration-200 ${bgClassName}`}
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", sans-serif',
      }}
    >
      {/* Left: Apple Official 9:41 Time */}
      <div
        className="w-[54px] text-center text-[15px] font-semibold leading-none tracking-[-0.02em] tabular-nums"
        style={{ color: fillColor }}
      >
        9:41
      </div>

      {/* Right: Apple SF Symbols Cellular + Wi-Fi + Battery */}
      <div className="flex items-center gap-[6px]">
        {/* Cellular Signal (4 ascending bars, 17x11) */}
        <svg width="17" height="11" viewBox="0 0 17 11" fill="none" aria-hidden="true">
          <rect x="0" y="6.8" width="3" height="4.2" rx="1" fill={fillColor} />
          <rect x="4.6" y="4.8" width="3" height="6.2" rx="1" fill={fillColor} />
          <rect x="9.2" y="2.4" width="3" height="8.6" rx="1" fill={fillColor} />
          <rect x="13.8" y="0" width="3" height="11" rx="1" fill={fillColor} />
        </svg>

        {/* Wi-Fi Signal (3 concentric arcs, 16x11.5) */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
          <path
            d="M8 9.2C8.72 9.2 9.3 9.78 9.3 10.5C9.3 11.22 8.72 11.8 8 11.8C7.28 11.8 6.7 11.22 6.7 10.5C6.7 9.78 7.28 9.2 8 9.2Z"
            fill={fillColor}
          />
          <path
            d="M4.85 7.45C5.7 6.62 6.8 6.15 8 6.15C9.2 6.15 10.3 6.62 11.15 7.45"
            stroke={fillColor}
            strokeWidth="1.55"
            strokeLinecap="round"
          />
          <path
            d="M2.55 5.05C4.02 3.65 5.92 2.85 8 2.85C10.08 2.85 11.98 3.65 13.45 5.05"
            stroke={fillColor}
            strokeWidth="1.55"
            strokeLinecap="round"
          />
          <path
            d="M0.75 2.75C2.72 0.9 5.25 -0.1 8 -0.1C10.75 -0.1 13.28 0.9 15.25 2.75"
            stroke={fillColor}
            strokeWidth="1.55"
            strokeLinecap="round"
            transform="translate(0 1)"
          />
        </svg>

        {/* Battery (Apple HIG 27x12.5 geometry) */}
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none" aria-hidden="true">
          <rect
            x="0.5"
            y="0.75"
            width="23"
            height="11.5"
            rx="3.4"
            stroke={fillColor}
            strokeOpacity="0.38"
            strokeWidth="1"
          />
          <rect x="2.2" y="2.45" width="19.6" height="8.1" rx="1.9" fill={fillColor} />
          <path
            d="M24.8 4.4V8.6C25.65 8.24 26.2 7.43 26.2 6.5C26.2 5.57 25.65 4.76 24.8 4.4Z"
            fill={fillColor}
            fillOpacity="0.42"
          />
        </svg>
      </div>
    </div>
  );
};

/**
 * Apple iOS HIG Home Indicator Bar (34pt bottom safe area, 134×5pt pill, 8pt from bottom)
 */
export const IosHomeIndicator: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <div
    aria-hidden="true"
    className={`hidden lg:flex h-[34px] items-end justify-center pb-[8px] shrink-0 select-none ${
      dark ? 'bg-[#12141E]' : 'bg-white'
    }`}
  >
    <div
      className={`w-[134px] h-[5px] rounded-full ${
        dark ? 'bg-white/90' : 'bg-black'
      }`}
    />
  </div>
);

export const ChinaAmcLogo: React.FC<{ size?: number; inverted?: boolean }> = ({
  size = 28,
  inverted = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    aria-label="华夏基金标志"
    className="shrink-0"
  >
    <circle
      cx="20"
      cy="20"
      r="16.5"
      stroke={inverted ? '#FFFFFF' : '#B11214'}
      strokeWidth="3.2"
      strokeDasharray="86 14"
      strokeLinecap="round"
    />
    <path
      d="M20 9.5L29.5 27H10.5L20 9.5Z"
      fill={inverted ? '#FFFFFF' : '#B11214'}
    />
    <line x1="14.5" y1="21.5" x2="25.5" y2="21.5" stroke={inverted ? '#1A1C26' : '#FFFFFF'} strokeWidth="1.6" />
    <line x1="12.5" y1="24.6" x2="27.5" y2="24.6" stroke={inverted ? '#1A1C26' : '#FFFFFF'} strokeWidth="1.6" />
  </svg>
);

export const TopHeader: React.FC<{
  title: string;
  onBack?: () => void;
  variant?: 'white' | 'red' | 'dark' | 'pink';
  rightSlot?: React.ReactNode;
  subtitleTag?: string;
}> = ({ title, onBack, variant = 'white', rightSlot, subtitleTag }) => {
  const styles = {
    white: 'bg-white text-[#16171C] border-b border-[#F0F1F3]',
    red: 'bg-[#E31B23] text-white',
    dark: 'bg-[#12141E] text-white',
    pink: 'bg-[#FDECEF] text-[#16171C]',
  }[variant];

  return (
    <header className={`sticky top-0 z-30 h-12 px-2 flex items-center justify-between shrink-0 ${styles}`}>
      <div className="w-11 flex items-center justify-start">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="返回上一页"
            className="w-11 h-11 flex items-center justify-center rounded-full active:opacity-60 transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
          </button>
        )}
      </div>
      <div className="flex-1 min-w-0 flex items-center justify-center gap-1.5 px-1">
        <h1 className="text-[16px] font-medium truncate">{title}</h1>
        {subtitleTag && (
          <span className="text-[10px] opacity-75 whitespace-nowrap shrink-0">
            {subtitleTag}
          </span>
        )}
      </div>
      <div className="min-w-[44px] flex items-center justify-end pr-1">
        {rightSlot}
      </div>
    </header>
  );
};

/* Unified 17x17 (~15% smaller than 20px) Bottom Nav Icons for exact visual consistency */
const HomeInactiveIcon: React.FC = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <path
      d="M4.2 10.2L12 3.8L19.8 10.2V19.2C19.8 19.9 19.25 20.4 18.6 20.4H5.4C4.75 20.4 4.2 19.9 4.2 19.2V10.2Z"
      stroke="#7E828A"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.6 20.4V15.4C9.6 14.07 10.67 13 12 13C13.33 13 14.4 14.07 14.4 15.4V20.4"
      stroke="#7E828A"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const HomeActiveIcon: React.FC = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <path
      d="M3.6 10.1L12 3.2L20.4 10.1V19.5C20.4 20.25 19.8 20.8 19.1 20.8H4.9C4.2 20.8 3.6 20.25 3.6 19.5V10.1Z"
      fill="#E62020"
    />
    <path
      d="M9.4 20.8V15.2C9.4 13.76 10.56 12.6 12 12.6C13.44 12.6 14.6 13.76 14.6 15.2V20.8"
      fill="#FFFFFF"
    />
  </svg>
);

const ValuationInactiveIcon: React.FC = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <rect
      x="3.2"
      y="3.2"
      width="17.6"
      height="17.6"
      rx="3.4"
      stroke="#7E828A"
      strokeWidth="1.85"
    />
    <path
      d="M7.2 14.4L10.4 10.6L13.5 13.7L16.9 9.8"
      stroke="#7E828A"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ValuationActiveIcon: React.FC = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <rect x="2.6" y="2.6" width="18.8" height="18.8" rx="3.8" fill="#E62020" />
    <path
      d="M6.8 14.5L10.3 10.3L13.5 13.7L17.3 9.5"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const AssetsInactiveIcon: React.FC = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <rect
      x="3.2"
      y="4.2"
      width="17.6"
      height="15.6"
      rx="3"
      stroke="#7E828A"
      strokeWidth="1.85"
    />
    <path
      d="M20.8 9.6H15.8C14.48 9.6 13.4 10.68 13.4 12C13.4 13.32 14.48 14.4 15.8 14.4H20.8"
      stroke="#7E828A"
      strokeWidth="1.85"
      strokeLinecap="round"
    />
    <circle cx="16" cy="12" r="1.05" fill="#7E828A" />
  </svg>
);

const AssetsActiveIcon: React.FC = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <rect x="2.6" y="3.8" width="18.8" height="16.4" rx="3.4" fill="#E62020" />
    <path
      d="M21.4 9.5H16C14.62 9.5 13.5 10.62 13.5 12C13.5 13.38 14.62 14.5 16 14.5H21.4"
      fill="#FFFFFF"
      fillOpacity="0.22"
    />
    <path
      d="M15.8 9.5H21.4V14.5H15.8C14.42 14.5 13.3 13.38 13.3 12C13.3 10.62 14.42 9.5 15.8 9.5Z"
      fill="#FFFFFF"
    />
    <circle cx="16.2" cy="12" r="1.25" fill="#E62020" />
  </svg>
);

const ManagerTalkActiveIcon: React.FC = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <path
      d="M4.2 3.2H19.8C20.9 3.2 21.8 4.1 21.8 5.2V16.6C21.8 17.7 20.9 18.6 19.8 18.6H14.4L12 21.4L9.6 18.6H4.2C3.1 18.6 2.2 17.7 2.2 16.6V5.2C2.2 4.1 3.1 3.2 4.2 3.2Z"
      fill="#E62020"
    />
    <line x1="7.4" y1="8.8" x2="16.6" y2="8.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    <line x1="7.4" y1="13" x2="13.8" y2="13" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ProfileInactiveIcon: React.FC = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <circle cx="12" cy="7.6" r="3.9" stroke="#7E828A" strokeWidth="1.85" />
    <path
      d="M4.2 19.8C4.8 16.1 7.8 14 12 14C16.2 14 19.2 16.1 19.8 19.8"
      stroke="#7E828A"
      strokeWidth="1.85"
      strokeLinecap="round"
    />
  </svg>
);

const ProfileActiveIcon: React.FC = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <circle cx="12" cy="7.4" r="4.4" fill="#E62020" />
    <path
      d="M3.4 19.4C3.4 15.9 6.3 13.6 10.2 13.6H13.8C17.7 13.6 20.6 15.9 20.6 19.4V20.2C20.6 20.86 20.06 21.4 19.4 21.4H4.6C3.94 21.4 3.4 20.86 3.4 20.2V19.4Z"
      fill="#E62020"
    />
  </svg>
);

export const BottomNavBar: React.FC<{
  activePage: 'P0002' | 'P0003' | 'ASSETS' | 'MANAGER_TALK' | 'P0005';
  nav: NavActions;
}> = ({ activePage, nav }) => {
  // Randomly select a recent live-streaming fund manager portrait per tab view
  const liveManagerPhoto = useMemo(() => {
    const idx = Math.floor(Math.random() * LIVE_MANAGER_AVATARS.length);
    return LIVE_MANAGER_AVATARS[idx];
  }, [activePage]);

  return (
    <nav
      aria-label="主底部导航"
      className="sticky bottom-0 z-30 bg-white border-t border-[#F0F0F0] h-[52px] grid grid-cols-5 items-center shrink-0 select-none"
    >
      {/* 1. 首页 */}
      <button
        type="button"
        onClick={() => nav.replace('P0002')}
        className={`h-full flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
          activePage === 'P0002' ? 'text-[#E62020]' : 'text-[#757575]'
        }`}
      >
        {activePage === 'P0002' ? <HomeActiveIcon /> : <HomeInactiveIcon />}
        <span className="text-[10px] font-medium leading-none whitespace-nowrap">首页</span>
      </button>

      {/* 2. 实时行情 */}
      <button
        type="button"
        onClick={() => nav.replace('P0003')}
        className={`h-full flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
          activePage === 'P0003' ? 'text-[#E62020]' : 'text-[#757575]'
        }`}
      >
        {activePage === 'P0003' ? <ValuationActiveIcon /> : <ValuationInactiveIcon />}
        <span className="text-[10px] font-medium leading-none whitespace-nowrap">实时行情</span>
      </button>

      {/* 3. 资产 */}
      <button
        type="button"
        onClick={() => nav.replace('ASSETS')}
        className={`h-full flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
          activePage === 'ASSETS' ? 'text-[#E62020]' : 'text-[#757575]'
        }`}
      >
        {activePage === 'ASSETS' ? <AssetsActiveIcon /> : <AssetsInactiveIcon />}
        <span className="text-[10px] font-medium leading-none whitespace-nowrap">资产</span>
      </button>

      {/* 4. 基金经理说 (Unselected: Circular live manager photo scaled down ~15% to 30px + red dot; Selected: Solid red bubble + label) */}
      <button
        type="button"
        onClick={() => nav.replace('MANAGER_TALK')}
        aria-label="基金经理说"
        className={`h-full flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
          activePage === 'MANAGER_TALK' ? 'text-[#E62020]' : 'text-[#757575]'
        }`}
      >
        {activePage === 'MANAGER_TALK' ? (
          <>
            <ManagerTalkActiveIcon />
            <span className="text-[10px] font-medium leading-none whitespace-nowrap">
              基金经理说
            </span>
          </>
        ) : (
          <div className="relative w-[30px] h-[30px] shrink-0">
            <img
              src={liveManagerPhoto}
              alt="基金经理直播"
              referrerPolicy="no-referrer"
              className="w-[30px] h-[30px] rounded-full object-cover ring-1 ring-black/5"
            />
            <span
              aria-hidden="true"
              className="absolute -top-[1px] -right-[1px] w-[7.5px] h-[7.5px] rounded-full bg-[#E52831] ring-[1.5px] ring-white"
            />
          </div>
        )}
      </button>

      {/* 5. 我的 */}
      <button
        type="button"
        onClick={() => nav.replace('P0005')}
        className={`h-full flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
          activePage === 'P0005' ? 'text-[#E62020]' : 'text-[#757575]'
        }`}
      >
        {activePage === 'P0005' ? <ProfileActiveIcon /> : <ProfileInactiveIcon />}
        <span className="text-[10px] font-medium leading-none whitespace-nowrap">我的</span>
      </button>
    </nav>
  );
};

export const SparklineSvg: React.FC<{
  data: number[];
  up: boolean;
  width?: number;
  height?: number;
}> = ({ data, up, width = 56, height = 26 }) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - 2 - ((v - min) / range) * (height - 4);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const stroke = up ? '#EE3F33' : '#24AB27';
  const fillId = `spark-${up ? 'up' : 'down'}-${data[0]}-${data[data.length - 1]}`;
  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.22" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.01" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#${fillId})`} />
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
};

export const H5ContainerNotice: React.FC<{ label?: string }> = ({ label = 'WebView (H5) 容器页面' }) => (
  <div className="bg-[#FAFBFD] border-b border-[#EFEFEF] px-3 py-1 flex items-center justify-between text-[10px] text-[#8A8F99]">
    <span>{label}</span>
    <span>华夏基金官方通道</span>
  </div>
);

export const FlagSecureBanner: React.FC<{ pageId: PageId }> = ({ pageId }) => (
  <div className="mx-4 mt-3 px-3 py-2 rounded-lg bg-[#FFF8F6] border border-[#F5D6D2] text-[11px] text-[#9E352B] leading-relaxed">
    安全提示：{pageId} 原窗口带 FLAG_SECURE 保护（无可见截图，依据 UI 层级还原，视觉未验证）。涉及真实账号、验证码与身份提交均停留在模拟拦截层。
  </div>
);
