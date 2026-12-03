import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Hexagon,
  Lock,
  X,
} from 'lucide-react';
import { MemberTier, NavActions } from '../types';
import coffeeImg from '../assets/images/member_perk_coffee_1796188961316.webp';
import didiOrangeImg from '../assets/images/member_perk_didi_orange_1796188962026.webp';
import amapBlueImg from '../assets/images/member_perk_amap_blue_1796188963874.webp';
import didiSilverImg from '../assets/images/member_perk_didi_silver_1796188964306.webp';
import taobaoRiderImg from '../assets/images/member_perk_taobao_rider_1796188964646.webp';
import monthlyReportImg from '../assets/images/member_task_monthly_report_1796188965622.webp';
import chinaAmcLogoReal from '../assets/images/chinaamc_logo_real.webp';

/* ============================================================================
 * Tier Data & Visual Theme Configuration (Gold / Platinum / Diamond)
 * ========================================================================== */
const TIER_ORDER: MemberTier[] = ['gold', 'platinum', 'diamond'];

interface PerkItem {
  id: string;
  name: string;
  sub?: string;
  thumbType: 'jd' | 'coffee' | 'taobao' | 'didi_express' | 'amap' | 'didi_premier';
}

interface PerkGroup {
  badge?: string;
  title: string;
  items: PerkItem[];
}

interface TierConfig {
  id: MemberTier;
  name: string;
  shortName: string;
  threshold: string;
  monthlyTitle: string;
  heroTopBg: string;
  heroGlowCss: string;
  headerTextColor: string;
  accentText: string;
  subAccentText: string;
  cardBorder: string;
  cardBgCss: string;
  cardShadow: string;
  cardLabelColor: string;
  cardValueColor: string;
  cardWatermarkGradient: string;
  lockPillClass: string;
  perksContainerBorder: string;
  groupBadgeBg: string;
  groupBadgeText: string;
  countBoxBg: string;
  countBoxText: string;
  stepperActiveNodeBg: string;
  stepperActiveNodeHalo: string;
  stepperLineGlow: string;
  actionBtnBorder: string;
  actionBtnText: string;
  tableHeaderColor: string;
  perkGroups: PerkGroup[];
}

const TIER_CONFIGS: Record<MemberTier, TierConfig> = {
  gold: {
    id: 'gold',
    name: '黄金会员',
    shortName: '黄金',
    threshold: '10万',
    monthlyTitle: '黄金会员，每月可领1项权益',
    heroTopBg: '#191309',
    heroGlowCss:
      'radial-gradient(ellipse 90% 62% at 50% 6%, rgba(168, 126, 52, 0.42) 0%, rgba(78, 56, 22, 0.24) 48%, rgba(15, 14, 13, 0.98) 88%)',
    headerTextColor: '#F7E6C4',
    accentText: '#F5DCAA',
    subAccentText: '#C9B591',
    cardBorder: 'rgba(255, 245, 218, 0.85)',
    cardBgCss:
      'linear-gradient(135deg, #FFF2D6 0%, #F9DE9F 44%, #E8B86A 100%)',
    cardShadow: '0 14px 32px -8px rgba(212, 162, 74, 0.35)',
    cardLabelColor: '#6E4A16',
    cardValueColor: '#4E2F09',
    cardWatermarkGradient:
      'linear-gradient(180deg, rgba(212, 152, 52, 0.72) 0%, rgba(196, 132, 34, 0.12) 100%)',
    lockPillClass: 'bg-[#E9C37C]/55 text-[#5D3B0D]',
    perksContainerBorder: 'rgba(130, 102, 54, 0.42)',
    groupBadgeBg: '#F4DA9F',
    groupBadgeText: '#2A1D0A',
    countBoxBg: '#F4DA9F',
    countBoxText: '#2A1D0A',
    stepperActiveNodeBg: '#F7DDA4',
    stepperActiveNodeHalo: '0 0 0 4px rgba(247, 221, 164, 0.22)',
    stepperLineGlow: 'linear-gradient(90deg, rgba(245, 212, 144, 0.65) 0%, rgba(255,255,255,0.14) 55%, rgba(255,255,255,0.08) 100%)',
    actionBtnBorder: 'rgba(186, 154, 96, 0.5)',
    actionBtnText: '#ECD5A5',
    tableHeaderColor: '#EBC886',
    perkGroups: [
      {
        title: '乐活轻享',
        items: [
          { id: 'g-jd10', name: '京东E卡10元', thumbType: 'jd' },
          { id: 'g-didi10', name: '滴滴快车10元代金券', thumbType: 'didi_express' },
          {
            id: 'g-amap10',
            name: '高德打车10元代金券',
            sub: '到账后有效期【7天】',
            thumbType: 'amap',
          },
        ],
      },
    ],
  },
  platinum: {
    id: 'platinum',
    name: '铂金会员',
    shortName: '铂金',
    threshold: '50万',
    monthlyTitle: '铂金会员，每月可领2项权益',
    heroTopBg: '#0C1225',
    heroGlowCss:
      'radial-gradient(ellipse 92% 65% at 50% 6%, rgba(44, 78, 174, 0.48) 0%, rgba(23, 38, 86, 0.34) 48%, rgba(13, 14, 18, 0.98) 88%)',
    headerTextColor: '#EDF2FF',
    accentText: '#DCE6FF',
    subAccentText: '#9DA9C5',
    cardBorder: 'rgba(138, 168, 245, 0.55)',
    cardBgCss:
      'linear-gradient(135deg, #213684 0%, #16245C 48%, #0E173D 100%)',
    cardShadow: '0 14px 34px -8px rgba(45, 86, 200, 0.42)',
    cardLabelColor: '#BCCBF2',
    cardValueColor: '#FFFFFF',
    cardWatermarkGradient:
      'linear-gradient(180deg, rgba(114, 146, 232, 0.6) 0%, rgba(46, 72, 152, 0.08) 100%)',
    lockPillClass: 'bg-white/15 text-[#DCE6FF]',
    perksContainerBorder: 'rgba(84, 108, 168, 0.4)',
    groupBadgeBg: '#C6D4F2',
    groupBadgeText: '#141B30',
    countBoxBg: '#C6D4F2',
    countBoxText: '#141B30',
    stepperActiveNodeBg: '#DCE6FF',
    stepperActiveNodeHalo: '0 0 0 4px rgba(170, 196, 255, 0.25)',
    stepperLineGlow: 'linear-gradient(90deg, rgba(164, 190, 255, 0.16) 0%, rgba(164, 190, 255, 0.65) 50%, rgba(255,255,255,0.12) 100%)',
    actionBtnBorder: 'rgba(176, 194, 235, 0.42)',
    actionBtnText: '#DCE4F7',
    tableHeaderColor: '#C0D1F6',
    perkGroups: [
      {
        badge: '权益一',
        title: '元气补给',
        items: [
          { id: 'p-jd30', name: '京东E卡30元', thumbType: 'jd' },
          { id: 'p-sbux30', name: '星巴克30元代金券', thumbType: 'coffee' },
          {
            id: 'p-tb30',
            name: '淘宝闪购30元红包',
            sub: '到账后有效期【14天】',
            thumbType: 'taobao',
          },
        ],
      },
      {
        badge: '权益二',
        title: '乐活轻享',
        items: [
          { id: 'p-jd10', name: '京东E卡10元', thumbType: 'jd' },
          { id: 'p-didi10', name: '滴滴快车10元代金券', thumbType: 'didi_express' },
          {
            id: 'p-amap10',
            name: '高德打车10元代金券',
            sub: '到账后有效期【7天】',
            thumbType: 'amap',
          },
        ],
      },
    ],
  },
  diamond: {
    id: 'diamond',
    name: '钻石会员',
    shortName: '钻石',
    threshold: '100万',
    monthlyTitle: '钻石会员，每月可领3项权益',
    heroTopBg: '#140C22',
    heroGlowCss:
      'radial-gradient(ellipse 92% 66% at 50% 6%, rgba(114, 58, 196, 0.48) 0%, rgba(54, 26, 98, 0.34) 48%, rgba(13, 13, 17, 0.98) 88%)',
    headerTextColor: '#F3EBFF',
    accentText: '#E9DCFF',
    subAccentText: '#B2A3CC',
    cardBorder: 'rgba(190, 158, 250, 0.52)',
    cardBgCss:
      'linear-gradient(135deg, #3D206E 0%, #27134C 48%, #180C32 100%)',
    cardShadow: '0 14px 34px -8px rgba(130, 74, 224, 0.42)',
    cardLabelColor: '#D6C4F7',
    cardValueColor: '#FFFFFF',
    cardWatermarkGradient:
      'linear-gradient(180deg, rgba(162, 128, 226, 0.62) 0%, rgba(84, 50, 146, 0.1) 100%)',
    lockPillClass: 'bg-white/15 text-[#E8DBFF]',
    perksContainerBorder: 'rgba(116, 86, 166, 0.42)',
    groupBadgeBg: '#D8C7F5',
    groupBadgeText: '#1F1233',
    countBoxBg: '#D8C7F5',
    countBoxText: '#1F1233',
    stepperActiveNodeBg: '#E6DAFF',
    stepperActiveNodeHalo: '0 0 0 4px rgba(196, 168, 255, 0.25)',
    stepperLineGlow: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(196, 166, 255, 0.28) 50%, rgba(206, 178, 255, 0.72) 100%)',
    actionBtnBorder: 'rgba(196, 174, 236, 0.42)',
    actionBtnText: '#E6DAF9',
    tableHeaderColor: '#D3BEF7',
    perkGroups: [
      {
        badge: '权益一',
        title: '品质生活',
        items: [
          { id: 'd-jd100', name: '京东E卡100元', thumbType: 'jd' },
          { id: 'd-didi100', name: '滴滴专车100元代金券', thumbType: 'didi_premier' },
          {
            id: 'd-tb100',
            name: '淘宝闪购100元红包',
            sub: '到账后有效期【14天】',
            thumbType: 'taobao',
          },
        ],
      },
      {
        badge: '权益二',
        title: '元气补给',
        items: [
          { id: 'd-jd30', name: '京东E卡30元', thumbType: 'jd' },
          { id: 'd-sbux30', name: '星巴克30元代金券', thumbType: 'coffee' },
          {
            id: 'd-tb30',
            name: '淘宝闪购30元红包',
            sub: '到账后有效期【14天】',
            thumbType: 'taobao',
          },
        ],
      },
      {
        badge: '权益三',
        title: '乐活轻享',
        items: [
          { id: 'd-jd10', name: '京东E卡10元', thumbType: 'jd' },
          { id: 'd-didi10', name: '滴滴快车10元代金券', thumbType: 'didi_express' },
          {
            id: 'd-amap10',
            name: '高德打车10元代金券',
            sub: '到账后有效期【7天】',
            thumbType: 'amap',
          },
        ],
      },
    ],
  },
};

export const getMemberStatusBarBg = (tier: MemberTier): string => {
  switch (tier) {
    case 'gold':
      return 'bg-[#191309] text-white';
    case 'platinum':
      return 'bg-[#0C1225] text-white';
    case 'diamond':
      return 'bg-[#140C22] text-white';
  }
};

/* ============================================================================
 * Custom 1:1 SVG Visual Components
 * ========================================================================== */

/** Pearl-Gold Circular User Crown Avatar (top-left of Images 2, 3, 4, 5) */
const MemberCrownAvatar: React.FC = () => (
  <div className="relative w-[44px] h-[44px] rounded-full shrink-0 overflow-hidden shadow-[0_4px_14px_rgba(245,196,105,0.28)] border border-white/40">
    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="avatarOrbBg" cx="35%" cy="25%" r="78%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#F5ECE0" />
          <stop offset="84%" stopColor="#E6D2B7" />
          <stop offset="100%" stopColor="#D3B48D" />
        </radialGradient>
        <linearGradient id="avatarCrownGrad" x1="14" y1="16" x2="50" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0C2" />
          <stop offset="40%" stopColor="#F7BA52" />
          <stop offset="85%" stopColor="#DC7C25" />
          <stop offset="100%" stopColor="#B85615" />
        </linearGradient>
        <linearGradient id="avatarCrownInner" x1="32" y1="18" x2="32" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE1A0" />
          <stop offset="100%" stopColor="#C96A1E" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill="url(#avatarOrbBg)" />
      {/* Subtle bottom warm shadow */}
      <ellipse cx="32" cy="50" rx="18" ry="4.5" fill="#C97C36" opacity="0.28" />
      {/* 3D Mini Crown */}
      <circle cx="15" cy="23.5" r="3.4" fill="url(#avatarCrownGrad)" />
      <circle cx="32" cy="18.5" r="4.2" fill="url(#avatarCrownGrad)" />
      <circle cx="49" cy="23.5" r="3.4" fill="url(#avatarCrownGrad)" />
      <path
        d="M15.5 26L23 33.5L32 21.5L41 33.5L48.5 26L45 45.5C44.7 47.2 43.3 48.2 41.4 48.5C35.2 49.4 28.8 49.4 22.6 48.5C20.7 48.2 19.3 47.2 19 45.5L15.5 26Z"
        fill="url(#avatarCrownGrad)"
      />
      {/* Highlight bevel */}
      <path
        d="M21 43.5C28 45.2 36 45.2 43 43.5"
        stroke="#FFE9B8"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Embossed V */}
      <path
        d="M27.4 33.5L32 42.5L36.6 33.5"
        stroke="#FFF6DF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M27.4 33.5L32 42.5L36.6 33.5"
        stroke="url(#avatarCrownInner)"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.45"
      />
    </svg>
  </div>
);

const CROWN_SOURCE_MAP: Record<MemberTier, string> = {
  gold: '/assets/ui/member-crown-gold.webp',
  platinum: '/assets/ui/member-crown-platinum.webp',
  diamond: '/assets/ui/member-crown-diamond.webp',
};

/** Photorealistic 3D Transparent Crown (Gold / Platinum / Diamond) */
const MemberCrown3D: React.FC<{ tier: MemberTier }> = ({ tier }) => {
  const src = CROWN_SOURCE_MAP[tier];

  const visualStyle: Record<
    MemberTier,
    { transform: string; filter: string; sizeClass: string }
  > = {
    gold: {
      transform: 'rotate(2deg)',
      filter: 'drop-shadow(0 10px 14px rgba(132, 82, 16, 0.36))',
      sizeClass: 'w-[116px] h-[106px]',
    },
    platinum: {
      transform: 'rotate(12deg)',
      filter: 'drop-shadow(0 10px 16px rgba(8, 16, 48, 0.52))',
      sizeClass: 'w-[114px] h-[106px]',
    },
    diamond: {
      transform: 'rotate(2deg)',
      filter: 'drop-shadow(0 10px 16px rgba(34, 12, 74, 0.56))',
      sizeClass: 'w-[118px] h-[108px]',
    },
  };

  const cfg = visualStyle[tier];

  return (
    <div
      className={`pointer-events-none select-none relative flex items-center justify-center ${cfg.sizeClass}`}
      style={{ transform: cfg.transform }}
    >
      <img
        src={src}
        alt={`${TIER_CONFIGS[tier].name} 3D皇冠`}
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
        style={{ filter: cfg.filter }}
      />
    </div>
  );
};

/** 1:1 JD Red Gift Card Thumbnail */
const JdCardThumb: React.FC = () => (
  <div className="relative w-[56px] h-[44px] rounded-[7px] overflow-hidden shrink-0 bg-gradient-to-br from-[#68090F] via-[#A9101A] to-[#4A060B] shadow-inner border border-white/10">
    {/* Glossy tilted inner card */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(circle at 24% 22%, rgba(255, 92, 92, 0.55) 0%, rgba(196, 18, 28, 0.9) 48%, rgba(82, 6, 12, 0.98) 100%)',
      }}
    />
    {/* Fine diagonal halftone dots */}
    <div
      className="absolute inset-0 opacity-25"
      style={{
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 0.7px, transparent 0.7px)',
        backgroundSize: '4.5px 4.5px',
      }}
    />
    {/* Top-left subtle 京东 mini mark */}
    <span className="absolute top-[5px] left-[6px] text-[6.5px] font-bold text-white/85 tracking-tight">
      京东E卡
    </span>
    {/* Bold JD emblem */}
    <span className="absolute bottom-[2px] right-[5px] text-[19px] font-black italic leading-none tracking-tighter text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]">
      JD
    </span>
  </div>
);

/** Perk Item Thumbnail with 1:1 Brand Overlay Tag */
const PerkThumbnail: React.FC<{ type: PerkItem['thumbType']; alt: string }> = ({ type, alt }) => {
  if (type === 'jd') {
    return <JdCardThumb />;
  }

  const map: Record<
    Exclude<PerkItem['thumbType'], 'jd'>,
    { src: string; tag?: string; tagBg?: string }
  > = {
    coffee: { src: coffeeImg },
    taobao: { src: taobaoRiderImg, tag: '淘宝闪购', tagBg: 'bg-[#FF5A00]/92 text-white' },
    didi_express: { src: didiOrangeImg, tag: '滴滴', tagBg: 'bg-black/65 text-[#FF7D24]' },
    amap: { src: amapBlueImg, tag: '高德打车', tagBg: 'bg-white/90 text-[#1E6BFF]' },
    didi_premier: { src: didiSilverImg, tag: '滴滴专车', tagBg: 'bg-black/68 text-[#E8ECF4]' },
  };

  const cfg = map[type];
  return (
    <div className="relative w-[56px] h-[44px] rounded-[7px] overflow-hidden shrink-0 bg-[#1B1D24] border border-white/10">
      <img
        src={cfg.src}
        alt={alt}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
      {cfg.tag && (
        <span
          className={`absolute bottom-[2px] left-1/2 -translate-x-1/2 px-1 py-[1px] rounded-[3px] text-[7px] font-semibold leading-none whitespace-nowrap ${cfg.tagBg}`}
        >
          {cfg.tag}
        </span>
      )}
    </div>
  );
};

/** 3D Glossy Golden-Coral Notification Bell + Mini Speech Bubble (1:1 Image 2) */
const PushBell3D: React.FC = () => (
  <svg
    width="44"
    height="44"
    viewBox="0 0 54 54"
    fill="none"
    aria-hidden="true"
    className="shrink-0 member-bell-wiggle drop-shadow-[0_6px_10px_rgba(232,102,42,0.3)]"
  >
    <defs>
      <linearGradient id="bellBodyRef" x1="16" y1="10" x2="36" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFE586" />
        <stop offset="38%" stopColor="#FFB04C" />
        <stop offset="78%" stopColor="#FF7240" />
        <stop offset="100%" stopColor="#E44626" />
      </linearGradient>
      <linearGradient id="bellLipRef" x1="10" y1="34" x2="40" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF8E4D" />
        <stop offset="50%" stopColor="#F5562E" />
        <stop offset="100%" stopColor="#C82F18" />
      </linearGradient>
      <radialGradient id="bellClapperRef" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#FFF2B6" />
        <stop offset="55%" stopColor="#F8AE45" />
        <stop offset="100%" stopColor="#CE651B" />
      </radialGradient>
      <linearGradient id="bellBubbleRef" x1="34" y1="7" x2="48" y2="19" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFD2A1" />
        <stop offset="100%" stopColor="#FF8A52" />
      </linearGradient>
    </defs>

    {/* Warm soft ground contact shadow */}
    <ellipse cx="24" cy="48.5" rx="13" ry="2.6" fill="#E39758" opacity="0.28" />

    {/* Floating Mini Speech Bubble (upper-right) */}
    <g transform="translate(33 6)">
      <rect x="0" y="0" width="14" height="10" rx="4.5" fill="url(#bellBubbleRef)" stroke="#FFF5E2" strokeWidth="0.9" />
      <path d="M3 9.2L1.5 12L5.5 9.8Z" fill="#FF9860" />
      <circle cx="4.2" cy="5" r="1" fill="#FFFFFF" />
      <circle cx="7" cy="5" r="1" fill="#FFFFFF" />
      <circle cx="9.8" cy="5" r="1" fill="#FFFFFF" />
    </g>

    {/* Tilted 3D Bell Assembly */}
    <g transform="rotate(14 25 27)">
      {/* Top Loop */}
      <circle cx="25" cy="10.5" r="3.4" stroke="#FF8D47" strokeWidth="2.4" fill="none" />
      {/* Clapper */}
      <circle cx="25" cy="41.5" r="4.4" fill="url(#bellClapperRef)" />
      {/* Dome */}
      <path
        d="M25 12.2C17.2 12.2 13.2 18.6 12.6 26.4L9.8 33.4C8.9 35.4 10.2 37.6 12.4 37.9C20.6 39.2 29.4 39.2 37.6 37.9C39.8 37.6 41.1 35.4 40.2 33.4L37.4 26.4C36.8 18.6 32.8 12.2 25 12.2Z"
        fill="url(#bellBodyRef)"
      />
      {/* Left Glossy Specular Arc */}
      <path
        d="M17.8 18.2C16.2 21.2 15.2 25.4 14.6 29.4"
        stroke="#FFF8E2"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Thick Rounded Bottom Rim */}
      <path
        d="M10.2 35.4C18.5 39.8 31.5 39.8 39.8 35.4C40.5 37.2 39.4 39.2 37.2 39.7C29.2 41.6 20.8 41.6 12.8 39.7C10.6 39.2 9.5 37.2 10.2 35.4Z"
        fill="url(#bellLipRef)"
      />
    </g>
  </svg>
);

/* ============================================================================
 * Image 1 — 1:1 Authorization Bottom Sheet Modal (Portal Mounted)
 * ========================================================================== */
const MemberAuthModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onViewAgreement: () => void;
}> = ({ open, onClose, onConfirm, onViewAgreement }) => {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const raf1 = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      return () => cancelAnimationFrame(raf1);
    } else {
      setVisible(false);
      const t = window.setTimeout(() => setMounted(false), 300);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  if (!mounted) return null;

  const portalRoot =
    typeof document !== 'undefined'
      ? document.getElementById('app-viewport-portal')
      : null;

  const handleActivateClick = () => {
    if (!agreed) {
      setAgreed(true);
      window.setTimeout(() => {
        onConfirm();
      }, 150);
    } else {
      onConfirm();
    }
  };

  const modalContent = (
    <div
      className="pointer-events-auto absolute inset-0 z-50 flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="开启华夏基金会员专属权益"
    >
      {/* Dimmed Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/72 transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Bottom Sheet Panel */}
      <div
        className={`relative z-10 w-full rounded-t-[20px] overflow-hidden transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          visible ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{
          backgroundColor: '#0F0E0D',
          backgroundImage: [
            'radial-gradient(ellipse 42% 30% at 50% 0%, rgba(196, 158, 94, 0.44) 0%, rgba(126, 98, 56, 0.22) 48%, rgba(15, 14, 13, 0) 100%)',
            'radial-gradient(ellipse 96% 54% at 50% 0%, rgba(120, 96, 60, 0.48) 0%, rgba(62, 50, 34, 0.30) 46%, rgba(22, 19, 16, 0.88) 80%, #0F0E0D 100%)',
            'linear-gradient(180deg, #2C2419 0%, #1C1813 38%, #11100E 72%, #0F0E0D 100%)',
          ].join(', '),
        }}
      >
        {/* Top Luminous Champagne Rim Highlight (fades smoothly to edges) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] z-20"
          style={{
            background:
              'linear-gradient(90deg, rgba(196,162,104,0.06) 0%, rgba(212,176,112,0.34) 22%, rgba(255,235,186,0.84) 50%, rgba(212,176,112,0.34) 78%, rgba(196,162,104,0.06) 100%)',
          }}
        />

        {/* Soft Side Rim Fade for Top Rounded Corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[140px] rounded-t-[20px] border-t border-x border-[#C9A66B]/18 z-10"
          style={{
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0) 100%)',
          }}
        />

        {/* 1:1 Gradient-Fading Geometric V / Diamond Beam & Hairlines */}
        <svg
          viewBox="0 0 375 270"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 w-full h-[270px]"
        >
          <defs>
            {/* Radial + vertical fade mask so every background beam & line dissolves smoothly */}
            <radialGradient id="modalAmbientMaskGrad" cx="50%" cy="44%" r="48%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="56%" stopColor="#FFFFFF" stopOpacity="0.68" />
              <stop offset="84%" stopColor="#FFFFFF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <mask id="modalSoftFadeMask">
              <rect x="0" y="0" width="375" height="270" fill="url(#modalAmbientMaskGrad)" />
            </mask>

            {/* Soft luminous V-cone interior haze fading downward */}
            <linearGradient id="modalVBeamFill" x1="187.5" y1="22" x2="187.5" y2="255" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E6C27F" stopOpacity="0" />
              <stop offset="28%" stopColor="#D6AE66" stopOpacity="0.14" />
              <stop offset="62%" stopColor="#B88E49" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#8A6932" stopOpacity="0" />
            </linearGradient>

            {/* Diagonal line gradients fading cleanly to 0 at both ends */}
            <linearGradient id="modalDiagLineA" x1="78" y1="112" x2="220" y2="262" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5DBA2" stopOpacity="0" />
              <stop offset="38%" stopColor="#E8C47E" stopOpacity="0.42" />
              <stop offset="76%" stopColor="#C89E55" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#8E6C34" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="modalDiagLineB" x1="297" y1="112" x2="155" y2="262" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5DBA2" stopOpacity="0" />
              <stop offset="38%" stopColor="#E8C47E" stopOpacity="0.42" />
              <stop offset="76%" stopColor="#C89E55" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#8E6C34" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="modalUpperRayA" x1="126" y1="30" x2="248" y2="162" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2D497" stopOpacity="0" />
              <stop offset="48%" stopColor="#DFBA74" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#C69D54" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="modalUpperRayB" x1="249" y1="30" x2="127" y2="162" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2D497" stopOpacity="0" />
              <stop offset="48%" stopColor="#DFBA74" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#C69D54" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g mask="url(#modalSoftFadeMask)">
            {/* Soft dissolving central diamond light veil */}
            <polygon
              points="187.5,24 298,136 187.5,256 77,136"
              fill="url(#modalVBeamFill)"
            />
            {/* Delicate crossing upper facet hairlines */}
            <line x1="126" y1="30" x2="248" y2="162" stroke="url(#modalUpperRayA)" strokeWidth="0.75" />
            <line x1="249" y1="30" x2="127" y2="162" stroke="url(#modalUpperRayB)" strokeWidth="0.75" />
            {/* Lower V-shaped converging champagne hairlines fading smoothly */}
            <line x1="78" y1="112" x2="216" y2="258" stroke="url(#modalDiagLineA)" strokeWidth="0.85" />
            <line x1="297" y1="112" x2="159" y2="258" stroke="url(#modalDiagLineB)" strokeWidth="0.85" />
          </g>
        </svg>

        {/* Top-Right Close Action */}
        <div className="relative z-10 flex justify-end px-4 pt-3.5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 py-1 px-1.5 text-[13px] text-[#E8D2A9] active:opacity-70 cursor-pointer"
          >
            <X className="w-[15px] h-[15px]" strokeWidth={1.7} />
            <span>关闭</span>
          </button>
        </div>

        {/* Centered Real Brand Lockup — Logo & 官方出品 strictly aligned on the same horizontal midline */}
        <div className="relative z-10 mt-2.5 flex items-center justify-center gap-[8px]">
          <img
            src={chinaAmcLogoReal}
            alt="华夏基金 CHINA ASSET MANAGEMENT"
            className="h-[32px] w-auto object-contain select-none shrink-0"
          />
          <span className="inline-flex items-center justify-center h-[21px] px-[6.5px] rounded-[4px] bg-[#F2D9A3] text-[#1C1408] text-[12px] font-bold leading-none tracking-[0.02em] shrink-0">
            官方出品
          </span>
        </div>

        {/* Italic Metallic Gold Hero Headline with Luminous Horizontal Flare Streak Above */}
        <div className="relative z-10 mt-3 text-center px-4">
          {/* Center-bright horizontal golden flare fading smoothly to 0% left & right */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative mx-auto mb-[2px] w-[70%] h-[8px] flex items-center justify-center"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 52% 100% at 50% 50%, rgba(255, 232, 174, 0.42) 0%, rgba(226, 186, 112, 0.14) 55%, rgba(226, 186, 112, 0) 100%)',
              }}
            />
            <div
              className="w-full h-[1.2px]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,232,178,0) 0%, rgba(246,214,146,0.38) 28%, rgba(255,244,210,0.92) 50%, rgba(246,214,146,0.38) 72%, rgba(255,232,178,0) 100%)',
              }}
            />
          </div>
          <h2
            className="inline-block text-[23px] font-bold tracking-[0.06em] leading-tight -skew-x-[10deg] bg-clip-text text-transparent"
            style={{
              fontFamily: '"AlimamaShuHeiTi", "Noto Sans SC", "PingFang SC", sans-serif',
              backgroundImage:
                'linear-gradient(180deg, #FFF3D6 0%, #E9C682 54%, #C6984C 100%)',
              filter: 'drop-shadow(0 2px 10px rgba(212, 166, 86, 0.28))',
            }}
          >
            开启您的专属权益之旅
          </h2>
        </div>

        {/* Greeting & Asset Data Authorization Copy */}
        <div className="relative z-10 mt-6 px-[18px] text-[#E5D1AE]">
          <div className="text-[11.5px] leading-[1.65] tracking-[-0.01em]">
            尊敬的用户，
          </div>
          <p className="mt-0.5 indent-[2em] text-[11.5px] leading-[1.68] tracking-[-0.015em]">
            为计算您的会员等级，会员权益服务需查询您的基金资产数据。查询结果仅供参考，具体资产请以实际交易账户及法律文件为准。
          </p>
        </div>

        {/* Agreement Checkbox Row */}
        <div className="relative z-10 mt-5 px-[18px] flex items-start gap-2">
          <button
            type="button"
            role="checkbox"
            aria-checked={agreed}
            aria-label="同意会员中心用户服务协议"
            onClick={() => setAgreed((v) => !v)}
            className={`mt-[2px] w-[15px] h-[15px] rounded-full border-[1.3px] flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              agreed
                ? 'bg-[#F6C86E] border-[#F6C86E]'
                : 'border-[#E6C68C] bg-transparent'
            }`}
          >
            {agreed && <Check className="w-[10px] h-[10px] text-[#251806]" strokeWidth={3} />}
          </button>
          <p className="text-[10.5px] leading-[1.58] tracking-[-0.01em] text-[#D7C6A9]">
            我已阅读并同意
            <button
              type="button"
              onClick={onViewAgreement}
              className="text-[#F1C778] hover:underline cursor-pointer"
            >
              《会员中心用户服务协议》
            </button>
            ，授权会员中心处理我的基金资产信息用于计算会员等级及匹配相关权益。
          </p>
        </div>

        {/* Primary CTA Button with Shimmer Sweep Effect (扫光效果) */}
        <div className="relative z-10 mt-6 px-4">
          <button
            type="button"
            onClick={handleActivateClick}
            className="relative w-full h-[46px] rounded-[9px] overflow-hidden flex items-center justify-center shadow-[0_6px_20px_rgba(246,184,82,0.28)] active:scale-[0.985] transition-transform cursor-pointer"
            style={{
              backgroundImage:
                'linear-gradient(90deg, #FDE2A5 0%, #FBC972 50%, #F6B14A 100%)',
            }}
          >
            {/* Primary wide luminous sweep light */}
            <span
              aria-hidden="true"
              className="member-btn-sheen pointer-events-none absolute -inset-y-2 left-0 w-[44%]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,250,235,0.22) 28%, rgba(255,255,255,0.78) 50%, rgba(255,250,235,0.22) 72%, rgba(255,255,255,0) 100%)',
              }}
            />
            <span className="relative z-10 text-[16px] font-semibold tracking-[0.03em] text-[#1D1405]">
              立即开启
            </span>
          </button>
        </div>

        {/* Cancel Action */}
        <div className="relative z-10 mt-3 pb-4 text-center">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-1.5 text-[15px] text-[#E4CC9D] active:opacity-65 cursor-pointer"
          >
            取消
          </button>
        </div>

        {/* Seamless Desktop iOS Home Indicator */}
        <div
          aria-hidden="true"
          className="hidden lg:flex h-[30px] items-end justify-center pb-[8px] bg-[#11100E]"
        >
          <div className="w-[134px] h-[5px] rounded-full bg-white/90" />
        </div>
      </div>
    </div>
  );

  return portalRoot ? createPortal(modalContent, portalRoot) : modalContent;
};

/* ============================================================================
 * P0011 华夏基金会员中心 (Images 1–5)
 * ========================================================================== */
export interface MemberCenterProps {
  nav: NavActions;
  activeTier: MemberTier;
  setActiveTier: (tier: MemberTier) => void;
  isCertified: boolean;
  onCertify: () => void;
  popupDismissed: boolean;
  setPopupDismissed: (v: boolean) => void;
  pushBannerDismissed: boolean;
  setPushBannerDismissed: (v: boolean) => void;
  viewportWidth?: 375 | 390;
}

export const P0011MemberCenter: React.FC<MemberCenterProps> = ({
  nav,
  activeTier,
  setActiveTier,
  isCertified,
  onCertify,
  popupDismissed,
  setPopupDismissed,
  pushBannerDismissed,
  setPushBannerDismissed,
  viewportWidth = 375,
}) => {
  const [authModalOpen, setAuthModalOpen] = useState(!isCertified && !popupDismissed);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const stickyHeaderBgRef = useRef<HTMLDivElement | null>(null);
  const carouselTrackRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    lockedAxis: 'none' | 'x' | 'y';
    startX: number;
    startY: number;
    startTime: number;
    lastDx: number;
    pointerId: number | null;
    didSwipe: boolean;
  }>({
    active: false,
    lockedAxis: 'none',
    startX: 0,
    startY: 0,
    startTime: 0,
    lastDx: 0,
    pointerId: null,
    didSwipe: false,
  });
  const wheelLockUntilRef = useRef(0);

  const tierCfg = TIER_CONFIGS[activeTier];
  const activeIdx = TIER_ORDER.indexOf(activeTier);

  const maskedUserName = nav.userName
    ? `${nav.userName.charAt(0)}**`
    : '邹**';

  const getTrackTransform = (idx: number, extraPx = 0) =>
    `translate3d(calc(20px - ${idx} * (100% - 30px) + ${extraPx}px), 0, 0)`;

  // Keep track smoothly synced when activeTier changes via stepper, click, or swipe
  useEffect(() => {
    const track = carouselTrackRef.current;
    if (!track) return;
    track.style.transition = 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)';
    track.style.transform = getTrackTransform(activeIdx, 0);
  }, [activeIdx]);

  const handleCloseModal = () => {
    setAuthModalOpen(false);
    setPopupDismissed(true);
  };

  const handleCertifyConfirm = () => {
    setAuthModalOpen(false);
    setPopupDismissed(true);
    onCertify();
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* Zero-rerender, axis-locked 60fps pointer drag ONLY for cards above the concave arc */
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragRef.current = {
      active: true,
      lockedAxis: 'none',
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      lastDx: 0,
      pointerId: e.pointerId,
      didSwipe: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st.active) return;

    const rawDx = e.clientX - st.startX;
    const rawDy = e.clientY - st.startY;

    if (st.lockedAxis === 'none') {
      if (Math.abs(rawDx) < 6 && Math.abs(rawDy) < 6) return;
      if (Math.abs(rawDx) > Math.abs(rawDy) * 1.15) {
        st.lockedAxis = 'x';
        st.didSwipe = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore synthetic pointer events
        }
      } else {
        st.lockedAxis = 'y';
        st.active = false;
        return;
      }
    }

    if (st.lockedAxis !== 'x') return;

    // Gentle rubber-band resistance at first & last tier
    const atStartEdge = activeIdx === 0 && rawDx > 0;
    const atEndEdge = activeIdx === TIER_ORDER.length - 1 && rawDx < 0;
    const clampedDx =
      atStartEdge || atEndEdge
        ? Math.sign(rawDx) * Math.min(48, Math.abs(rawDx) * 0.28)
        : Math.max(-220, Math.min(220, rawDx));

    st.lastDx = clampedDx;
    const track = carouselTrackRef.current;
    if (track) {
      track.style.transition = 'none';
      track.style.transform = getTrackTransform(activeIdx, clampedDx);
    }
  };

  const finishPointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st.active && st.lockedAxis !== 'x') return;

    if (st.pointerId !== null) {
      try {
        if (e.currentTarget.hasPointerCapture(st.pointerId)) {
          e.currentTarget.releasePointerCapture(st.pointerId);
        }
      } catch {
        // Ignore
      }
    }

    const dx = st.lastDx;
    const elapsed = Math.max(16, performance.now() - st.startTime);
    const velocity = Math.abs(dx) / elapsed;
    const shouldAdvance = Math.abs(dx) > 36 || (Math.abs(dx) > 16 && velocity > 0.28);

    let nextIdx = activeIdx;
    if (st.lockedAxis === 'x' && shouldAdvance) {
      if (dx < 0 && activeIdx < TIER_ORDER.length - 1) {
        nextIdx = activeIdx + 1;
      } else if (dx > 0 && activeIdx > 0) {
        nextIdx = activeIdx - 1;
      }
    }

    st.active = false;
    st.lockedAxis = 'none';
    st.lastDx = 0;
    st.pointerId = null;

    const track = carouselTrackRef.current;
    if (track) {
      track.style.transition = 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)';
      track.style.transform = getTrackTransform(nextIdx, 0);
    }

    if (nextIdx !== activeIdx) {
      setActiveTier(TIER_ORDER[nextIdx]);
    }
  };

  const handleCardWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 18) return;
    const now = performance.now();
    if (now < wheelLockUntilRef.current) return;
    if (e.deltaX > 0 && activeIdx < TIER_ORDER.length - 1) {
      wheelLockUntilRef.current = now + 320;
      setActiveTier(TIER_ORDER[activeIdx + 1]);
    } else if (e.deltaX < 0 && activeIdx > 0) {
      wheelLockUntilRef.current = now + 320;
      setActiveTier(TIER_ORDER[activeIdx - 1]);
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const bgEl = stickyHeaderBgRef.current;
    if (!bgEl) return;
    const top = e.currentTarget.scrollTop;
    const alpha = Math.max(0, Math.min(1, top / 32));
    bgEl.style.opacity = String(alpha);
  };

  const statusBarSpacerClass = viewportWidth === 390 ? 'h-0 lg:h-[47px]' : 'h-0 lg:h-[44px]';
  const heroTopPaddingClass = viewportWidth === 390 ? 'pt-[44px] lg:pt-[91px]' : 'pt-[44px] lg:pt-[88px]';

  return (
    <div className="relative h-full w-full flex flex-col bg-[#0E0F12] text-white overflow-hidden select-none">
      {/* ================= FROZEN TOP HEADER (Transparent at top -> Solid Black on scroll, Ref Fig 2) ================= */}
      <div className="absolute top-0 left-0 right-0 z-[35] pointer-events-none">
        {/* Solid obsidian black layer fading in smoothly on scroll (covers both status bar + title row) */}
        <div
          ref={stickyHeaderBgRef}
          aria-hidden="true"
          className="absolute inset-0 bg-[#0E0F12]"
          style={{ opacity: 0 }}
        />
        {/* Safe-area spacer matching overlaid iOS status bar */}
        <div className={statusBarSpacerClass} />
        {/* Pinned Navigation Title Row */}
        <header className="relative z-10 h-[44px] px-2 flex items-center justify-between pointer-events-auto">
          <button
            type="button"
            onClick={nav.goBack}
            aria-label="返回"
            className="w-10 h-10 flex items-center justify-center active:opacity-60 cursor-pointer"
            style={{ color: tierCfg.headerTextColor }}
          >
            <ChevronLeft className="w-[23px] h-[23px]" strokeWidth={1.7} />
          </button>
          <h1
            className="text-[16.5px] font-medium tracking-[0.02em] transition-colors duration-300"
            style={{ color: tierCfg.headerTextColor }}
          >
            华夏基金会员中心
          </h1>
          <div className="w-10" />
        </header>
      </div>

      {/* Main Scrollable Viewport */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className={`flex-1 overflow-y-auto overscroll-y-contain no-scrollbar ${
          isCertified && !pushBannerDismissed ? 'pb-[108px]' : 'pb-[86px]'
        }`}
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {/* ================= FULL-BLEED DYNAMIC TIER HERO SECTION (SEAMLESS BEHIND STATUS BAR) ================= */}
        <div
          className={`relative transition-colors duration-500 ${heroTopPaddingClass}`}
          style={{ backgroundColor: tierCfg.heroTopBg }}
        >
          {/* GPU-friendly Multi-Layered Diffused Mesh Glow extending seamlessly behind status bar */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Gold Ambient Diffused Mesh */}
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                activeTier === 'gold' ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: [
                  'radial-gradient(ellipse 88% 66% at 52% 0%, rgba(202, 148, 56, 0.46) 0%, rgba(132, 94, 34, 0.24) 46%, rgba(14, 15, 18, 0) 80%)',
                  'radial-gradient(ellipse 60% 54% at 88% 22%, rgba(242, 198, 108, 0.28) 0%, rgba(164, 118, 44, 0.09) 52%, rgba(14, 15, 18, 0) 82%)',
                  'radial-gradient(ellipse 56% 50% at 10% 30%, rgba(148, 104, 34, 0.24) 0%, rgba(14, 15, 18, 0) 76%)',
                  'linear-gradient(180deg, rgba(14, 15, 18, 0) 0%, rgba(14, 15, 18, 0.24) 64%, #0E0F12 100%)',
                ].join(', '),
              }}
            />
            {/* Platinum Ambient Diffused Mesh */}
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                activeTier === 'platinum' ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: [
                  'radial-gradient(ellipse 88% 66% at 52% 0%, rgba(46, 86, 214, 0.52) 0%, rgba(24, 48, 134, 0.26) 46%, rgba(14, 15, 18, 0) 80%)',
                  'radial-gradient(ellipse 60% 54% at 88% 22%, rgba(110, 152, 255, 0.30) 0%, rgba(42, 74, 184, 0.10) 52%, rgba(14, 15, 18, 0) 82%)',
                  'radial-gradient(ellipse 56% 50% at 10% 30%, rgba(30, 58, 154, 0.28) 0%, rgba(14, 15, 18, 0) 76%)',
                  'linear-gradient(180deg, rgba(14, 15, 18, 0) 0%, rgba(14, 15, 18, 0.24) 64%, #0E0F12 100%)',
                ].join(', '),
              }}
            />
            {/* Diamond Ambient Diffused Mesh */}
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                activeTier === 'diamond' ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: [
                  'radial-gradient(ellipse 88% 66% at 52% 0%, rgba(122, 54, 218, 0.54) 0%, rgba(68, 28, 140, 0.26) 46%, rgba(14, 15, 18, 0) 80%)',
                  'radial-gradient(ellipse 60% 54% at 88% 22%, rgba(176, 88, 245, 0.32) 0%, rgba(102, 42, 188, 0.10) 52%, rgba(14, 15, 18, 0) 82%)',
                  'radial-gradient(ellipse 56% 50% at 10% 30%, rgba(84, 32, 168, 0.28) 0%, rgba(14, 15, 18, 0) 76%)',
                  'linear-gradient(180deg, rgba(14, 15, 18, 0) 0%, rgba(14, 15, 18, 0.24) 64%, #0E0F12 100%)',
                ].join(', '),
              }}
            />
          </div>

          {/* User Profile Identity Row */}
          <div className="relative z-20 px-4 pt-1 pb-4 flex items-center gap-3">
            <MemberCrownAvatar />

            {isCertified ? (
              <div className="min-w-0 flex-1">
                <div
                  className="text-[17px] font-bold leading-snug"
                  style={{ color: tierCfg.accentText }}
                >
                  {maskedUserName}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    nav.showToast('查看华夏基金会员中心权益细则', 'default')
                  }
                  className="mt-0.5 inline-flex items-center gap-0.5 text-[12px] active:opacity-75 cursor-pointer"
                  style={{ color: tierCfg.subAccentText }}
                >
                  <span>权益细则</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="min-w-0 flex-1 text-left active:opacity-80 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[17px] font-bold text-white leading-snug">
                    立即认证
                  </span>
                  <span className="px-1.5 py-[2px] rounded-[4px] bg-white/15 text-[10.5px] text-white/80 leading-none">
                    未实名
                  </span>
                </div>
                <div className="mt-0.5 flex items-center gap-0.5 text-[11.5px] text-white/68 truncate">
                  <span className="truncate">
                    亲爱的华夏基金用户，会员中心期待你的加入
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/60" />
                </div>
              </button>
            )}
          </div>

          {/* ================= CARD CAROUSEL STAGE ABOVE FIXED CONCAVE HORIZON ARC ================= */}
          <div
            className="relative z-20 -mt-[16px] pt-[30px] pb-[4px] overflow-x-clip touch-pan-y cursor-grab active:cursor-grabbing"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={finishPointerDrag}
            onWheel={handleCardWheel}
          >
            {/* Horizontally Sliding Track — ONLY cards above the concave arc move */}
            <div
              ref={carouselTrackRef}
              className="flex items-end will-change-transform"
              style={{
                transform: getTrackTransform(activeIdx, 0),
                transition: 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {TIER_ORDER.map((tId) => {
                const cfg = TIER_CONFIGS[tId];
                const isSelected = tId === activeTier;
                const isLightCard = tId === 'gold';

                return (
                  <div
                    key={tId}
                    onClick={() => {
                      if (dragRef.current.didSwipe) {
                        dragRef.current.didSwipe = false;
                        return;
                      }
                      if (!isSelected) setActiveTier(tId);
                    }}
                    className={`shrink-0 mr-[10px] relative transition-opacity duration-300 ${
                      isSelected ? 'opacity-100' : 'opacity-80 cursor-pointer'
                    }`}
                    style={{ width: 'calc(100% - 40px)' }}
                  >
                    {/* Card Surface — 1:1 compact 128px height & sweeping top-right elliptical arch */}
                    <div
                      className="relative h-[128px] overflow-hidden"
                      style={{
                        borderTopLeftRadius: '18px',
                        borderTopRightRadius: '82px 72px',
                        borderBottomLeftRadius: '14px',
                        borderBottomRightRadius: '14px',
                        background: cfg.cardBgCss,
                        boxShadow: isSelected ? cfg.cardShadow : 'none',
                        border: `1px solid ${cfg.cardBorder}`,
                      }}
                    >
                      {/* Glossy Top Rim Highlight */}
                      <div
                        className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
                        style={{
                          background: isLightCard
                            ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.95) 38%, transparent 82%)'
                            : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.65) 38%, transparent 82%)',
                        }}
                      />

                      {/* Smooth Diffused Internal Satin Glow (pure radial gradient, zero filter lag) */}
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background: isLightCard
                            ? 'radial-gradient(ellipse 68% 72% at 80% 82%, rgba(255, 250, 232, 0.56) 0%, rgba(255, 250, 232, 0) 75%)'
                            : tId === 'platinum'
                            ? 'radial-gradient(ellipse 68% 72% at 80% 82%, rgba(72, 114, 242, 0.38) 0%, rgba(72, 114, 242, 0) 75%)'
                            : 'radial-gradient(ellipse 68% 72% at 80% 82%, rgba(176, 102, 255, 0.34) 0%, rgba(176, 102, 255, 0) 75%)',
                        }}
                      />

                      {/* Animated Metallic Card Sheen on Active Card */}
                      {isSelected && (
                        <div
                          aria-hidden="true"
                          className="member-card-sheen pointer-events-none absolute -inset-y-6 left-0 w-[34%]"
                          style={{
                            background: isLightCard
                              ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.52), transparent)'
                              : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                          }}
                        />
                      )}

                      {/* Certified State Top-Left Integrated Status Tab: 待解锁 */}
                      {isCertified && (
                        <div
                          className={`inline-flex items-center gap-1 px-3 py-[5px] rounded-br-[13px] text-[11.5px] font-medium leading-none ${cfg.lockPillClass}`}
                        >
                          <Lock className="w-[11.5px] h-[11.5px]" strokeWidth={2.2} />
                          <span>待解锁</span>
                        </div>
                      )}

                      {/* Left Metric Block: 会员等级分 + *** / 0.00 > */}
                      <div
                        className={`relative z-10 px-4 ${
                          isCertified ? 'pt-2.5' : 'pt-6'
                        }`}
                      >
                        <div
                          className="text-[11.5px] font-normal"
                          style={{ color: cfg.cardLabelColor }}
                        >
                          会员等级分
                        </div>
                        {isCertified ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              nav.showToast(
                                '当前会员等级分 0.00，持有华夏基金资产或完成月报任务可提升等级分'
                              );
                            }}
                            className="mt-1 inline-flex items-center gap-0.5 font-num text-[26px] font-bold leading-none tracking-tight cursor-pointer active:opacity-75"
                            style={{ color: cfg.cardValueColor }}
                          >
                            <span>0.00</span>
                            <ChevronRight className="w-[17px] h-[17px] mt-0.5 opacity-80" strokeWidth={2} />
                          </button>
                        ) : (
                          <div
                            className="mt-1.5 font-num text-[22px] font-bold tracking-[0.14em] leading-none"
                            style={{ color: cfg.cardValueColor }}
                          >
                            ***
                          </div>
                        )}
                      </div>

                      {/* Bottom-Right Slanted Display Tier Title (1:1 AlimamaShuHeiTi italic) */}
                      <div
                        className="pointer-events-none absolute right-[14px] bottom-[25px] text-[26px] font-bold tracking-[0.04em] leading-none -skew-x-[10deg] bg-clip-text text-transparent"
                        style={{
                          fontFamily: '"AlimamaShuHeiTi", "Noto Sans SC", "PingFang SC", sans-serif',
                          backgroundImage: cfg.cardWatermarkGradient,
                        }}
                      >
                        {cfg.name}
                      </div>
                    </div>

                    {/* Protruding Unclipped Photorealistic 3D Crown */}
                    <div className="pointer-events-none absolute -top-[28px] right-[4px] z-20">
                      <MemberCrown3D tier={tId} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Fixed Concave U-Shaped Dark Foreground Horizon Curve Anchored Over Bottom of Sliding Cards */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-[28px] overflow-hidden">
              <svg
                viewBox="0 0 375 28"
                preserveAspectRatio="none"
                className="w-full h-full block"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="horizonArcLine" x1="0" y1="0" x2="375" y2="0" gradientUnits="userSpaceOnUse">
                    <stop
                      offset="0%"
                      stopColor={
                        activeTier === 'gold'
                          ? '#D9B166'
                          : activeTier === 'platinum'
                          ? '#8BA8F2'
                          : '#B89BF2'
                      }
                      stopOpacity="0.06"
                    />
                    <stop
                      offset="22%"
                      stopColor={
                        activeTier === 'gold'
                          ? '#EED091'
                          : activeTier === 'platinum'
                          ? '#B9CEFF'
                          : '#D5C2FA'
                      }
                      stopOpacity="0.52"
                    />
                    <stop
                      offset="50%"
                      stopColor={
                        activeTier === 'gold'
                          ? '#FFF2CF'
                          : activeTier === 'platinum'
                          ? '#E2ECFF'
                          : '#EFE6FF'
                      }
                      stopOpacity="0.72"
                    />
                    <stop
                      offset="78%"
                      stopColor={
                        activeTier === 'gold'
                          ? '#EED091'
                          : activeTier === 'platinum'
                          ? '#B9CEFF'
                          : '#D5C2FA'
                      }
                      stopOpacity="0.52"
                    />
                    <stop
                      offset="100%"
                      stopColor={
                        activeTier === 'gold'
                          ? '#D9B166'
                          : activeTier === 'platinum'
                          ? '#8BA8F2'
                          : '#B89BF2'
                      }
                      stopOpacity="0.06"
                    />
                  </linearGradient>
                </defs>
                {/* Sleek concave foreground bowl clipping ONLY the lower corners of sliding cards */}
                <path
                  d="M0 1 Q187.5 27 375 1 L375 28 L0 28 Z"
                  fill="#0E0F12"
                />
                {/* Crisp luminous metallic hairline tracing the concave bowl */}
                <path
                  d="M0 1 Q187.5 27 375 1"
                  fill="none"
                  stroke="url(#horizonArcLine)"
                  strokeWidth="1.25"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* ================= TIER STEPPER (我的华夏基金会员等级) ================= */}
        <section className="px-4 pt-1 pb-4 bg-[#0E0F12]">
          <h2
            className="text-center text-[14.5px] font-semibold tracking-[0.02em] transition-colors duration-300"
            style={{ color: tierCfg.accentText }}
          >
            我的华夏基金会员等级
          </h2>

          <div className="mt-4 relative grid grid-cols-3 text-center">
            {/* Horizontal connecting bar */}
            <div
              className="absolute top-[11px] left-[28px] right-[28px] h-[3px] rounded-full transition-all duration-300"
              style={{ background: tierCfg.stepperLineGlow }}
            />

            {TIER_ORDER.map((tId) => {
              const cfg = TIER_CONFIGS[tId];
              const isSelected = tId === activeTier;
              return (
                <button
                  key={tId}
                  type="button"
                  onClick={() => setActiveTier(tId)}
                  className="relative z-10 flex flex-col items-center cursor-pointer group"
                >
                  <div
                    className="w-[24px] h-[24px] rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      backgroundColor: isSelected
                        ? cfg.stepperActiveNodeBg
                        : tId === 'gold'
                        ? '#E5CF9E'
                        : tId === 'platinum'
                        ? '#D5DEF2'
                        : '#DFD5F2',
                      boxShadow: isSelected ? cfg.stepperActiveNodeHalo : 'none',
                      transform: isSelected ? 'scale(1.08)' : 'scale(0.95)',
                    }}
                  >
                    <Lock className="w-[12px] h-[12px] text-[#171820]" strokeWidth={2.4} />
                  </div>
                  <span
                    className={`mt-2 text-[11.5px] font-num transition-colors ${
                      isSelected ? 'font-semibold' : 'opacity-72'
                    }`}
                    style={{
                      color: isSelected ? cfg.accentText : '#B9BDC9',
                    }}
                  >
                    {cfg.shortName} {cfg.threshold}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ================= MONTHLY PERKS CARD ================= */}
        <section className="px-3.5">
          <div
            className="rounded-[15px] bg-[#15161B] p-3.5 transition-colors duration-300"
            style={{ border: `1px solid ${tierCfg.perksContainerBorder}` }}
          >
            {/* Card Header */}
            <div className="flex items-center justify-between gap-2 pb-3">
              <h3
                className="text-[15px] font-bold tracking-[0.01em] transition-colors duration-300"
                style={{ color: tierCfg.accentText }}
              >
                {tierCfg.monthlyTitle}
              </h3>
              <button
                type="button"
                onClick={() =>
                  isCertified
                    ? nav.showToast('当前暂无权益领取记录')
                    : setAuthModalOpen(true)
                }
                className="text-[12px] text-[#9FA4B2] active:opacity-70 cursor-pointer shrink-0"
              >
                领取记录
              </button>
            </div>

            {/* Perk Groups */}
            <div className="space-y-3">
              {tierCfg.perkGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-[12px] bg-[#1A1B21] border border-white/[0.06] px-3 py-3"
                >
                  {/* Group Heading */}
                  <div>
                    <div className="flex items-center gap-1.5">
                      {group.badge && (
                        <span
                          className="px-1.5 py-[2px] rounded-[4px] text-[10.5px] font-bold leading-none"
                          style={{
                            backgroundColor: tierCfg.groupBadgeBg,
                            color: tierCfg.groupBadgeText,
                          }}
                        >
                          {group.badge}
                        </span>
                      )}
                      <span className="text-[14.5px] font-semibold text-white">
                        {group.title}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1 text-[11px] text-[#A2A7B5]">
                      <span>每月任选</span>
                      <span
                        className="inline-flex items-center justify-center w-[15px] h-[15px] rounded-[3px] text-[10.5px] font-bold font-num leading-none"
                        style={{
                          backgroundColor: tierCfg.countBoxBg,
                          color: tierCfg.countBoxText,
                        }}
                      >
                        1
                      </span>
                      <span>件</span>
                    </div>
                  </div>

                  {/* Group Items */}
                  <div className="mt-3 space-y-3">
                    {group.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <PerkThumbnail type={item.thumbType} alt={item.name} />
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-medium text-[#F2F4F8] truncate">
                              {item.name}
                            </div>
                            {item.sub && (
                              <div className="mt-0.5 text-[10.5px] text-[#8E93A2] truncate">
                                {item.sub}
                              </div>
                            )}
                          </div>
                        </div>

                        {isCertified ? (
                          <button
                            type="button"
                            onClick={() =>
                              nav.showToast(
                                `达到${tierCfg.name}（${tierCfg.threshold}分）即可解锁「${item.name}」`
                              )
                            }
                            className="h-[28px] px-3 rounded-full inline-flex items-center gap-1 text-[11.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer active:opacity-75"
                            style={{
                              border: `1px solid ${tierCfg.actionBtnBorder}`,
                              color: tierCfg.actionBtnText,
                            }}
                          >
                            <Lock className="w-[10.5px] h-[10.5px]" strokeWidth={2.2} />
                            <span>待解锁</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              nav.showToast(
                                `查看「${item.name}」权益详情（完成身份认证后可领取）`
                              )
                            }
                            className="h-[28px] px-3.5 rounded-full text-[11.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer active:bg-white/10"
                            style={{
                              border: `1px solid ${tierCfg.actionBtnBorder}`,
                              color: tierCfg.actionBtnText,
                            }}
                          >
                            立即查看
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= TASKS SECTION (做任务 提升会员等级分) ================= */}
        <section className="px-3.5 mt-3.5">
          <div className="rounded-[15px] bg-[#16171C] border border-white/[0.06] p-3.5">
            <h3
              className="text-[15px] font-bold transition-colors duration-300"
              style={{ color: tierCfg.accentText }}
            >
              做任务 提升会员等级分
            </h3>

            <div className="mt-3.5 flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-[56px] h-[42px] rounded-[7px] overflow-hidden shrink-0 bg-[#232630] border border-white/10">
                  <img
                    src={monthlyReportImg}
                    alt="指数投资月报"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-medium text-[#F2F4F8] truncate">
                    指数投资月报
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#9A9FAD] font-num truncate">
                    读月报得智慧分 +1000
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  nav.navigate('ARTICLE_DETAIL', {
                    articleTitle: '华夏基金指数投资月报 · 读月报得智慧分 +1000',
                    articleAuthor: '华夏基金量化投资研究部',
                  })
                }
                className="h-[28px] px-4 rounded-full text-[11.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer active:bg-white/10"
                style={{
                  border: `1px solid ${tierCfg.actionBtnBorder}`,
                  color: tierCfg.actionBtnText,
                }}
              >
                去完成
              </button>
            </div>
          </div>
        </section>

        {/* ================= BENEFITS MATRIX TABLE (一图看懂会员权益) ================= */}
        <section className="px-3.5 mt-3.5">
          <div className="rounded-[15px] bg-[#16171C] border border-white/[0.06] p-3.5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3
                className="text-[15px] font-bold transition-colors duration-300"
                style={{ color: tierCfg.accentText }}
              >
                一图看懂会员权益
              </h3>
              <button
                type="button"
                onClick={() =>
                  nav.navigate('P0030', {
                    agreementTitle: '华夏基金管理有限公司会员中心用户服务协议',
                  })
                }
                className="text-[11.5px] text-[#989DAA] active:opacity-70 cursor-pointer"
              >
                点击查看权益细则
              </button>
            </div>

            {/* 5-Column Comparison Table */}
            <div className="rounded-[10px] overflow-hidden border border-white/[0.08] bg-[#1B1C22]">
              <table className="w-full border-collapse text-center table-fixed">
                <thead>
                  <tr className="bg-[#23252D] text-[10.5px] font-medium border-b border-white/[0.07]">
                    <th className="w-[17%] py-2.5 px-1 text-[#A4A8B4] font-medium">类别</th>
                    <th className="w-[26%] py-2.5 px-1 text-[#A4A8B4] font-medium">权益项</th>
                    <th className="w-[19%] py-2.5 px-1 text-[#EBC886] font-semibold">黄金会员</th>
                    <th className="w-[19%] py-2.5 px-1 text-[#C0D1F6] font-semibold">铂金会员</th>
                    <th className="w-[19%] py-2.5 px-1 text-[#D3BEF7] font-semibold">钻石会员</th>
                  </tr>
                </thead>
                <tbody className="text-[10px] text-[#AEB3BF] leading-[1.45]">
                  {/* Row 1: Tier Score */}
                  <tr className="border-b border-white/[0.06]">
                    <td className="py-2.5 px-1 border-r border-white/[0.06] text-[#B8BCC8]">
                      会员等级分
                    </td>
                    <td className="py-2.5 px-1 border-r border-white/[0.06]" />
                    <td className="py-2.5 px-1 border-r border-white/[0.06] font-num">
                      10万分(含)-50万分
                    </td>
                    <td className="py-2.5 px-1 border-r border-white/[0.06] font-num">
                      50万分(含)-100万分
                    </td>
                    <td className="py-2.5 px-1 font-num">
                      100万分及以上
                    </td>
                  </tr>

                  {/* Row 2: Wealth Service */}
                  <tr className="border-b border-white/[0.06]">
                    <td className="py-2.5 px-1 border-r border-white/[0.06] text-[#B8BCC8]">
                      理财服务
                    </td>
                    <td className="py-2.5 px-1 border-r border-white/[0.06] text-[#C8CDD8]">
                      指数投资月报
                    </td>
                    <td className="py-2.5 px-1 border-r border-white/[0.06]">
                      <Check className="w-3.5 h-3.5 mx-auto text-[#F0D39A]" strokeWidth={2.5} />
                    </td>
                    <td className="py-2.5 px-1 border-r border-white/[0.06]">
                      <Check className="w-3.5 h-3.5 mx-auto text-[#C0D1F6]" strokeWidth={2.5} />
                    </td>
                    <td className="py-2.5 px-1">
                      <Check className="w-3.5 h-3.5 mx-auto text-[#D3BEF7]" strokeWidth={2.5} />
                    </td>
                  </tr>

                  {/* Row 3: Exclusive Perks - 乐活轻享 */}
                  <tr className="border-b border-white/[0.06]">
                    <td
                      rowSpan={3}
                      className="py-2.5 px-1 border-r border-white/[0.06] text-[#B8BCC8] align-middle"
                    >
                      专属权益
                    </td>
                    <td className="py-2.5 px-1.5 border-r border-white/[0.06]">
                      <div className="text-[#D2D6E0] font-medium">乐活轻享</div>
                      <div className="mt-0.5 text-[9.5px] text-[#8E93A1]">
                        滴滴快车代金券、京东E卡、高德打车券任选一
                      </div>
                    </td>
                    <td className="py-2.5 px-1 border-r border-white/[0.06]">
                      <Check className="w-3.5 h-3.5 mx-auto text-[#F0D39A]" strokeWidth={2.5} />
                    </td>
                    <td className="py-2.5 px-1 border-r border-white/[0.06]">
                      <Check className="w-3.5 h-3.5 mx-auto text-[#C0D1F6]" strokeWidth={2.5} />
                    </td>
                    <td className="py-2.5 px-1">
                      <Check className="w-3.5 h-3.5 mx-auto text-[#D3BEF7]" strokeWidth={2.5} />
                    </td>
                  </tr>

                  {/* Row 4: Exclusive Perks - 元气补给 */}
                  <tr className="border-b border-white/[0.06]">
                    <td className="py-2.5 px-1.5 border-r border-white/[0.06]">
                      <div className="text-[#D2D6E0] font-medium">元气补给</div>
                      <div className="mt-0.5 text-[9.5px] text-[#8E93A1]">
                        星巴克代金券、京东E卡、淘宝闪购红包任选一
                      </div>
                    </td>
                    <td className="py-2.5 px-1 border-r border-white/[0.06]" />
                    <td className="py-2.5 px-1 border-r border-white/[0.06]">
                      <Check className="w-3.5 h-3.5 mx-auto text-[#C0D1F6]" strokeWidth={2.5} />
                    </td>
                    <td className="py-2.5 px-1">
                      <Check className="w-3.5 h-3.5 mx-auto text-[#D3BEF7]" strokeWidth={2.5} />
                    </td>
                  </tr>

                  {/* Row 5: Exclusive Perks - 品质生活 */}
                  <tr>
                    <td className="py-2.5 px-1.5 border-r border-white/[0.06]">
                      <div className="text-[#D2D6E0] font-medium">品质生活</div>
                      <div className="mt-0.5 text-[9.5px] text-[#8E93A1]">
                        滴滴专车代金券、京东E卡、淘宝闪购红包任选一
                      </div>
                    </td>
                    <td className="py-2.5 px-1 border-r border-white/[0.06]" />
                    <td className="py-2.5 px-1 border-r border-white/[0.06]" />
                    <td className="py-2.5 px-1">
                      <Check className="w-3.5 h-3.5 mx-auto text-[#D3BEF7]" strokeWidth={2.5} />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Legal Footnote */}
            <p className="mt-3 text-[10.5px] leading-[1.68] text-[#7F8492]">
              注：以上3类权益
              <strong className="font-semibold text-[#E8ECF5]">每自然月</strong>
              领取次数上限为1次，专属权益按等级解锁（黄金会员可领1项、铂金会员可领2项、钻石会员可领3项对应等级的专属权益）。对应会员等级内权益商品仅可选取1项，用户确认选择后，不得更换、调整。权益内容将每月不定期更新，请以页面显示的最新内容为准，以上商标权利归其所属公司所有。
            </p>
          </div>
        </section>

        {/* ================= FOOTER & GENERAL SETTINGS ================= */}
        <footer className="px-4 pt-4 pb-6">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => nav.navigate('MEMBER_PUSH_SETTINGS')}
              className="inline-flex items-center gap-1.5 text-[12px] text-[#C8CDD8] active:opacity-70 cursor-pointer"
            >
              <Hexagon className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>通用设置</span>
            </button>
          </div>

          <div className="mt-4 flex flex-col items-center text-center">
            <img
              src={chinaAmcLogoReal}
              alt="华夏基金 CHINA ASSET MANAGEMENT"
              className="h-[22px] w-auto object-contain select-none brightness-[1.06] saturate-0 opacity-85"
            />
            <div className="mt-3 text-[12.5px] text-[#9EA3B0] font-num">
              客服热线 400-813-0666
            </div>
            <div className="mt-1 text-[11px] text-[#838894]">
              周一至周五 8:30-17:00 (法定节假日除外)
            </div>
            <div className="mt-3 text-[11px] text-[#696E7A]">
              市场有风险 投资需谨慎
            </div>
          </div>
        </footer>
      </div>

      {/* ================= BOTTOM FIXED ACTION BAR ================= */}
      {!isCertified ? (
        /* Uncertified State (Images 2, 3, 4): Gold CTA Button with Shimmer */
        <div className="absolute bottom-0 left-0 right-0 z-30 px-3.5 pt-3 pb-3 bg-gradient-to-t from-[#0E0F12] via-[#0E0F12]/96 to-transparent">
          <button
            type="button"
            onClick={handleCertifyConfirm}
            className="relative w-full h-[46px] rounded-[9px] overflow-hidden flex items-center justify-center shadow-[0_6px_22px_rgba(244,185,84,0.24)] active:scale-[0.985] transition-transform cursor-pointer"
            style={{
              backgroundImage:
                'linear-gradient(90deg, #FDE8BC 0%, #FAD083 52%, #F4B554 100%)',
            }}
          >
            <span
              aria-hidden="true"
              className="member-btn-sheen pointer-events-none absolute -inset-y-2 left-0 w-[40%]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.68) 50%, rgba(255,255,255,0) 100%)',
              }}
            />
            <span className="relative z-10 text-[15.5px] font-semibold tracking-[0.02em] text-[#241706]">
              授权验证身份，享权益福利
            </span>
          </button>
        </div>
      ) : (
        /* Certified State (Image 5 / Ref Image 2): Refined Floating Push Settings Banner */
        !pushBannerDismissed && (
          <div className="absolute bottom-2.5 left-3 right-3 z-40">
            <div
              onClick={() => nav.navigate('MEMBER_PUSH_SETTINGS')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') nav.navigate('MEMBER_PUSH_SETTINGS');
              }}
              className="relative rounded-[14px] pl-3 pr-5 py-3 flex items-center gap-2.5 border border-[#F5DFB0] cursor-pointer active:scale-[0.99] transition-transform"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, #FFF8EC 0%, #FEEEC9 58%, #FDE3AC 100%)',
                boxShadow:
                  'inset 0 1px 0 rgba(255,255,255,0.92), 0 10px 26px rgba(0,0,0,0.48)',
              }}
            >
              {/* Top-right Dismiss Button — Cleanly Separated from 去设置 */}
              <button
                type="button"
                aria-label="关闭推送设置提示"
                onClick={(e) => {
                  e.stopPropagation();
                  setPushBannerDismissed(true);
                }}
                className="absolute top-[5px] right-[6px] w-[18px] h-[18px] flex items-center justify-center text-[#2B2012] active:opacity-55 cursor-pointer"
              >
                <X className="w-[12.5px] h-[12.5px]" strokeWidth={2} />
              </button>

              {/* 3D Glossy Bell + Floating Chat Bubble */}
              <PushBell3D />

              {/* Title + Subtitle */}
              <div className="min-w-0 flex-1 pr-1">
                <div className="flex items-center gap-1">
                  <span className="text-[14px] font-bold tracking-[0.01em] text-[#22180C] truncate">
                    会员中心服务推送设置
                  </span>
                  <span
                    className="inline-flex items-center justify-center w-[13.5px] h-[13.5px] rounded-full bg-[#22180C] text-[#FFF4DC] text-[9px] font-bold shrink-0"
                    aria-hidden="true"
                  >
                    i
                  </span>
                </div>
                <div className="mt-1 text-[10.5px] text-[#8E7754] leading-none truncate">
                  及时提醒不遗漏，尊享福利一键直达
                </div>
              </div>

              {/* 1:1 White-Bordered Golden Apricot CTA Button -> Image 6 */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nav.navigate('MEMBER_PUSH_SETTINGS');
                }}
                className="mt-1.5 mr-1 h-[30px] px-3.5 rounded-[8px] border-[1.2px] border-white/90 text-[12px] font-medium text-[#754A12] whitespace-nowrap shrink-0 cursor-pointer active:opacity-85"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, #FFE6A8 0%, #FFCE6E 54%, #FBB344 100%)',
                  boxShadow:
                    '0 2px 8px rgba(242, 174, 58, 0.34), inset 0 1px 1px rgba(255,255,255,0.68)',
                }}
              >
                去设置
              </button>
            </div>
          </div>
        )
      )}

      {/* Image 1: Initial Authorization Bottom Sheet Modal */}
      <MemberAuthModal
        open={authModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleCertifyConfirm}
        onViewAgreement={() =>
          nav.navigate('P0030', {
            agreementTitle: '华夏基金管理有限公司会员中心用户服务协议',
          })
        }
      />
    </div>
  );
};

/* ============================================================================
 * Image 6 — 会员中心推送设置 (MEMBER_PUSH_SETTINGS)
 * ========================================================================== */
export const MemberPushSettingsPage: React.FC<{
  nav: NavActions;
  enabled: boolean;
  setEnabled: (v: boolean) => void;
}> = ({ nav, enabled, setEnabled }) => {
  return (
    <div className="h-full w-full flex flex-col bg-[#F7F8FA] text-[#16171C] overflow-hidden">
      {/* Crisp White Header */}
      <header className="h-12 bg-white border-b border-[#F2F3F5] px-2 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={nav.goBack}
          aria-label="返回"
          className="w-10 h-10 flex items-center justify-center text-[#1C1D22] active:opacity-60 cursor-pointer"
        >
          <ChevronLeft className="w-[23px] h-[23px]" strokeWidth={1.7} />
        </button>
        <h1 className="text-[16.5px] font-medium text-[#16171C]">
          会员中心推送设置
        </h1>
        <div className="w-10" />
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* White Switch Row */}
        <div className="mt-2.5 bg-white px-4 h-[58px] flex items-center justify-between">
          <span className="text-[15.5px] font-normal text-[#16171C]">
            会员中心推送
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label="切换会员中心推送"
            onClick={() => {
              const next = !enabled;
              setEnabled(next);
              nav.showToast(next ? '已开启会员中心推送通知' : '已关闭会员中心推送通知');
            }}
            className={`w-[50px] h-[30px] rounded-full p-[2px] transition-colors duration-200 shrink-0 cursor-pointer ${
              enabled ? 'bg-[#E31B23]' : 'bg-[#D3D5DB]'
            }`}
          >
            <div
              className={`w-[26px] h-[26px] rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition-transform duration-200 ${
                enabled ? 'translate-x-[20px]' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Service Explanation & Tip Copy (1:1 exact copy from Image 6) */}
        <div className="px-4 pt-4 space-y-4 text-[12.5px] leading-[1.78] text-[#8E929B]">
          <div>
            <div>服务说明</div>
            <p className="mt-0.5">
              开启会员中心推送开关后，即开启该业务手机推送通知。该业务包含但不限于会员等级提升、会员每月权益领取、权益过期提醒等通知推送。服务推送时间频次可能受外界因素影响，请以具体的服务时间频次为准。
            </p>
          </div>

          <div>
            <div>提示</div>
            <p className="mt-0.5">
              若您在开启本功能的同时，在APP的"设置"菜单中关闭了"消息推送/个性化相关设置-个性化推送"服务，或在手机系统设置中限制了"华夏基金管家"的应用通知权限，将导致您无法正常接收上述会员中心的服务通知推送。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
