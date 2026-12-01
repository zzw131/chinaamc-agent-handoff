import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Plus,
} from 'lucide-react';
import { NavActions } from '../types';
import { ALL_FUNDS_LIST } from '../data/appData';
import yangSiqiAvatar from '../assets/images/manager_avatar_female_studio_1796021861995.jpg';

interface FundDetailProps {
  nav: NavActions;
  fundCode?: string;
  fundName?: string;
}

interface FundProfileData {
  code: string;
  name: string;
  linkedFundCode: string;
  linkedFundName: string;
  category: string;
  dayChange: string;
  dayChangeUp: boolean;
  navDate: string;
  unitNav: string;
  accNav: string;
  holderCountText: string;
  scale: string;
  foundedDate: string;
  managerName: string;
  managerTenure: string;
  managerReturn: string;
  managerBio: string;
}

const REFERENCE_FUND_PROFILE: FundProfileData = {
  code: '588170',
  name: '华夏上证科创板半导体材料设备主题ETF',
  linkedFundCode: '024419',
  linkedFundName: '华夏上证科创板半导体材料设备主题ETF发起式联接A',
  category: '指数型',
  dayChange: '+10.21%',
  dayChangeUp: true,
  navDate: '11-30',
  unitNav: '0.8105',
  accNav: '2.4315',
  holderCountText: '超10万人持有',
  scale: '38.62亿',
  foundedDate: '2025-03-24',
  managerName: '杨斯琪',
  managerTenure: '2025-03-24-至今',
  managerReturn: '+143.15%',
  managerBio:
    '杨斯琪女士，硕士。2018年7月加入华夏基金管理有限公司，历任数量投资部研究员、基金经理助理，现管理多只科技与红利主题ETF产品。',
};

type ChartMode = '业绩走势' | '单位净值' | '累计净值';
type PeriodKey = '近1月' | '近3月' | '近6月' | '近1年' | '成立来';

interface PerfPoint {
  date: string;
  fund: number;
  bench: number;
  hs300: number;
  unitNav: number;
  accNav: number;
}

interface PeriodConfig {
  fundLabel: string;
  benchLabel: string;
  hs300Label: string;
  startDate: string;
  midDate: string;
  endDate: string;
  seed: number;
  endFund: number;
  endBench: number;
  endHs300: number;
  yTicks: string[];
  yMin: number;
  yMax: number;
  peakLabel?: string;
  troughLabel?: string;
}

const PERIOD_SERIES_CONFIG: Record<PeriodKey, PeriodConfig> = {
  '近1月': {
    fundLabel: '+ 18.42%',
    benchLabel: '+ 17.65%',
    hs300Label: '+ 2.18%',
    startDate: '2026-10-30',
    midDate: '2026-11-15',
    endDate: '2026-11-30',
    seed: 13,
    endFund: 18.42,
    endBench: 17.65,
    endHs300: 2.18,
    yTicks: ['28.00%', '20.00%', '12.00%', '4.00%', '-4.00%', '-12.00%'],
    yMin: -12,
    yMax: 28,
  },
  '近3月': {
    fundLabel: '+ 42.16%',
    benchLabel: '+ 39.88%',
    hs300Label: '+ 6.45%',
    startDate: '2026-08-30',
    midDate: '2026-10-15',
    endDate: '2026-11-30',
    seed: 29,
    endFund: 42.16,
    endBench: 39.88,
    endHs300: 6.45,
    yTicks: ['68.00%', '50.00%', '32.00%', '14.00%', '-4.00%', '-22.00%'],
    yMin: -22,
    yMax: 68,
  },
  '近6月': {
    fundLabel: '+ 86.40%',
    benchLabel: '+ 82.12%',
    hs300Label: '+ 8.92%',
    startDate: '2026-05-30',
    midDate: '2026-08-30',
    endDate: '2026-11-30',
    seed: 41,
    endFund: 86.4,
    endBench: 82.12,
    endHs300: 8.92,
    yTicks: ['160.00%', '122.00%', '84.00%', '46.00%', '8.00%', '-30.00%'],
    yMin: -30,
    yMax: 160,
  },
  '近1年': {
    fundLabel: '+ 118.65%',
    benchLabel: '+ 112.90%',
    hs300Label: '+ 5.14%',
    startDate: '2025-11-30',
    midDate: '2026-05-30',
    endDate: '2026-11-30',
    seed: 57,
    endFund: 118.65,
    endBench: 112.9,
    endHs300: 5.14,
    yTicks: ['280.00%', '216.00%', '152.00%', '88.00%', '24.00%', '-40.00%'],
    yMin: -40,
    yMax: 280,
  },
  '成立来': {
    fundLabel: '+ 143.15%',
    benchLabel: '+ 136.78%',
    hs300Label: '+ 4.56%',
    startDate: '2025-03-24',
    midDate: '2026-01-22',
    endDate: '2026-11-30',
    seed: 83,
    endFund: 143.15,
    endBench: 136.78,
    endHs300: 4.56,
    yTicks: ['339.33%', '261.28%', '183.23%', '105.18%', '27.13%', '-50.92%'],
    yMin: -50.92,
    yMax: 339.33,
    peakLabel: '308.48%',
    troughLabel: '-7.74%',
  },
};

function buildSeries(period: PeriodKey): PerfPoint[] {
  const cfg = PERIOD_SERIES_CONFIG[period];
  const count = 132;
  const pts: PerfPoint[] = [];

  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    let fund = 0;
    let bench = 0;
    let hs300 = 0;

    if (period === '成立来') {
      const microNoise =
        Math.sin(t * 72) * 5.2 +
        Math.cos(t * 138) * 3.8 +
        Math.sin(t * 214) * 2.1;
      if (t < 0.11) {
        const u = t / 0.11;
        fund = -7.74 * Math.sin(u * Math.PI * 0.5) + microNoise * 0.28;
      } else if (t < 0.26) {
        const u = (t - 0.11) / 0.15;
        fund = -7.74 + u * 28 + Math.sin(u * 10) * 6 + microNoise * 0.35;
      } else if (t < 0.34) {
        const u = (t - 0.26) / 0.08;
        fund = 20 + u * 36 + Math.sin(u * 7) * 9 + microNoise * 0.5;
      } else if (t < 0.44) {
        const u = (t - 0.34) / 0.1;
        fund = 54 - Math.sin(u * Math.PI) * 16 + u * 6 + microNoise * 0.55;
      } else if (t < 0.54) {
        const u = (t - 0.44) / 0.1;
        fund = 58 + Math.sin(u * Math.PI * 0.9) * 34 + u * 18 + microNoise * 0.7;
      } else if (t < 0.62) {
        const u = (t - 0.54) / 0.08;
        fund = 74 - Math.sin(u * Math.PI) * 18 + u * 24 + microNoise * 0.75;
      } else if (t < 0.69) {
        const u = (t - 0.62) / 0.07;
        fund = 96 + u * 84 - Math.exp(-Math.pow((u - 0.55) / 0.22, 2)) * 38 + microNoise * 0.9;
      } else if (t < 0.755) {
        const u = (t - 0.69) / 0.065;
        fund = 152 + Math.pow(u, 1.15) * 156.48 + Math.sin(u * 12) * 14;
      } else if (t < 0.80) {
        const u = (t - 0.755) / 0.045;
        const twin = Math.exp(-Math.pow((u - 0.26) / 0.12, 2)) * 88;
        fund = 308.48 - u * 145 + twin + microNoise * 1.1;
      } else if (t < 0.92) {
        const u = (t - 0.80) / 0.12;
        const bounce = Math.sin(u * Math.PI * 2.2) * 38;
        fund = 205 - u * 68 + bounce + microNoise * 1.2;
      } else if (t < 0.965) {
        const u = (t - 0.92) / 0.045;
        fund = 128 - Math.sin(u * Math.PI) * 56 - u * 22 + microNoise * 0.85;
      } else {
        const u = (t - 0.965) / 0.035;
        fund = 88 + u * (143.15 - 88) + Math.sin(u * 6) * 8;
      }
      bench = fund * 0.955 - 2.1 + Math.sin(t * 26) * 1.4;
      hs300 =
        Math.sin(t * 3.4) * 21 +
        Math.exp(-Math.pow((t - 0.72) / 0.22, 2)) * 10 +
        Math.sin(t * 42) * 2.4 -
        3;
    } else {
      const wave =
        Math.sin(t * 18 + cfg.seed * 0.2) * (cfg.yMax - cfg.yMin) * 0.06 +
        Math.cos(t * 41) * (cfg.yMax - cfg.yMin) * 0.03;
      const midPeak = Math.exp(-Math.pow((t - 0.68) / 0.16, 2)) * (cfg.yMax - cfg.yMin) * 0.28;
      fund = t * cfg.endFund + midPeak + wave;
      bench = fund * 0.95 + Math.sin(t * 14) * 1.4;
      hs300 = t * cfg.endHs300 + Math.sin(t * 12) * 2.4;
    }

    const unitNav = Math.max(0.35, 0.8105 * (0.55 + 0.45 * (1 + fund / 260)));
    const accNav = Math.max(0.5, 2.4315 * (0.55 + 0.45 * (1 + fund / 260)));

    const baseMs = new Date(cfg.startDate).getTime();
    const endMs = new Date(cfg.endDate).getTime();
    const d = new Date(baseMs + (endMs - baseMs) * t);
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;

    pts.push({
      date,
      fund: Number(fund.toFixed(2)),
      bench: Number(bench.toFixed(2)),
      hs300: Number(hs300.toFixed(2)),
      unitNav: Number(unitNav.toFixed(4)),
      accNav: Number(accNav.toFixed(4)),
    });
  }

  if (period === '成立来') {
    const peakIdx = Math.round(0.755 * (count - 1));
    pts[peakIdx] = {
      ...pts[peakIdx],
      fund: 308.48,
      bench: 296.12,
    };
    const inspectIdx = Math.round(0.785 * (count - 1));
    pts[inspectIdx] = {
      ...pts[inspectIdx],
      date: '2026-07-22',
      fund: 206.75,
      bench: 197.09,
      hs300: 19.88,
    };
    const troughIdx = Math.round(0.11 * (count - 1));
    pts[troughIdx] = {
      ...pts[troughIdx],
      fund: -7.74,
      bench: -8.12,
    };
  }

  pts[pts.length - 1] = {
    ...pts[pts.length - 1],
    date: cfg.endDate,
    fund: cfg.endFund,
    bench: cfg.endBench,
    hs300: cfg.endHs300,
    unitNav: 0.8105,
    accNav: 2.4315,
  };
  return pts;
}

const HISTORY_PERF_ROWS = [
  { period: '今年以来', fund: '+94.26%', peer: '-12.24%', fundUp: true, peerUp: false },
  { period: '近1月', fund: '+18.42%', peer: '+3.15%', fundUp: true, peerUp: true },
  { period: '近1年', fund: '+118.65%', peer: '+24.80%', fundUp: true, peerUp: true },
  { period: '成立以来', fund: '+143.15%', peer: '+31.60%', fundUp: true, peerUp: true },
];

const EXTRA_HISTORY_PERF_ROWS = [
  { period: '近3月', fund: '+42.16%', peer: '+6.45%', fundUp: true, peerUp: true },
  { period: '近6月', fund: '+86.40%', peer: '+8.92%', fundUp: true, peerUp: true },
];

const HISTORY_NAV_ROWS = [
  { date: '2026-11-30', unit: '0.8105', acc: '2.4315', change: '+10.21%', up: true },
  { date: '2026-11-27', unit: '0.7354', acc: '2.2062', change: '+1.85%', up: true },
  { date: '2026-11-26', unit: '0.7220', acc: '2.1660', change: '-0.64%', up: false },
  { date: '2026-11-25', unit: '0.7267', acc: '2.1801', change: '+2.12%', up: true },
];

const HOLDINGS_ROWS = [
  { name: '中微公司', industry: '半导体设备', change: '8.42%', up: true, weight: '10.64%', delta: '0.45%', deltaDir: 'up' as const },
  { name: '拓荆科技', industry: '半导体设备', change: '11.28%', up: true, weight: '9.85%', delta: '0.32%', deltaDir: 'up' as const },
  { name: '沪硅产业', industry: '半导体材料', change: '6.15%', up: true, weight: '8.92%', delta: '0.18%', deltaDir: 'up' as const },
  { name: '华海清科', industry: '半导体设备', change: '9.74%', up: true, weight: '8.41%', delta: '新增', deltaDir: 'new' as const },
  { name: '安集科技', industry: '半导体材料', change: '7.62%', up: true, weight: '6.88%', delta: '-0.09%', deltaDir: 'down' as const },
  { name: '芯源微', industry: '半导体设备', change: '10.05%', up: true, weight: '5.92%', delta: '0.24%', deltaDir: 'up' as const },
];

function formatSignedPercent(val: number): string {
  return `${val >= 0 ? '+ ' : '- '}${Math.abs(val).toFixed(2)}%`;
}

const SolidInfoDot: React.FC = () => (
  <span className="inline-flex items-center justify-center w-[13px] h-[13px] rounded-full bg-[#D8DBE1] text-white text-[9px] font-bold leading-none shrink-0">
    i
  </span>
);

const SolidHoldersIcon: React.FC = () => (
  <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0">
    <circle cx="8" cy="6.6" r="2.7" fill="#CC3731" />
    <path d="M3.2 15.2C3.2 12.6 5.3 10.7 8 10.7C10.7 10.7 12.8 12.6 12.8 15.2V16H3.2V15.2Z" fill="#CC3731" />
    <circle cx="13.4" cy="7.6" r="2.1" fill="#CC3731" />
    <path d="M12.1 11.4C14.3 11.4 16.4 12.9 16.4 15.1V16H13.5V15.1C13.5 13.5 13 12.3 12.1 11.4Z" fill="#CC3731" />
  </svg>
);

/** Top-right Share Button SVG matching Reference Screenshot 1:1 (open circle with curved out-arrow) */
const ShareCircleIcon: React.FC = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M19.5 12.2C19.5 16.3421 16.1421 19.7 12 19.7C7.85786 19.7 4.5 16.3421 4.5 12.2C4.5 8.05786 7.85786 4.7 12 4.7C12.78 4.7 13.53 4.82 14.24 5.04"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    <path
      d="M12.2 12.4C12.9 9.5 15.2 7.5 18.8 7.2"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    <path
      d="M16.2 4.8L19.1 7.1L16.4 9.7"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FundDetailPage: React.FC<FundDetailProps> = ({ nav, fundCode, fundName }) => {
  const [chartMode, setChartMode] = useState<ChartMode>('业绩走势');
  const [period, setPeriod] = useState<PeriodKey>('成立来');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [historyTab, setHistoryTab] = useState<'业绩' | '净值'>('业绩');
  const [showMoreHistory, setShowMoreHistory] = useState(false);
  const [showMoreHoldings, setShowMoreHoldings] = useState(false);

  const chartSvgRef = useRef<SVGSVGElement>(null);
  const isDraggingRef = useRef(false);
  const movedRef = useRef(false);
  const prevPinnedIdxRef = useRef<number | null>(null);

  const profile: FundProfileData = useMemo(() => {
    const incomingCode = fundCode || REFERENCE_FUND_PROFILE.code;
    const incomingName = fundName || REFERENCE_FUND_PROFILE.name;
    const matched = ALL_FUNDS_LIST.find((f) => f.code === incomingCode);
    const category = matched?.type || REFERENCE_FUND_PROFILE.category;

    return {
      ...REFERENCE_FUND_PROFILE,
      code: incomingCode,
      name: incomingName,
      category,
      linkedFundCode: incomingCode === '588170' ? '024419' : '021482',
      linkedFundName: incomingName.includes('联接')
        ? incomingName
        : `${incomingName}发起式联接A`,
    };
  }, [fundCode, fundName]);

  const inWatchlist = nav.isInWatchlist(profile.code);
  const series = useMemo(() => buildSeries(period), [period]);
  const cfg = PERIOD_SERIES_CONFIG[period];

  const chartW = 300;
  const chartH = 188;

  const {
    fundPath,
    fundAreaPath,
    benchPath,
    hs300Path,
    minVal,
    maxVal,
    peakPoint,
    troughPoint,
  } = useMemo(() => {
    let minV = cfg.yMin;
    let maxV = cfg.yMax;
    if (chartMode !== '业绩走势') {
      const vals = series.map((p) => (chartMode === '单位净值' ? p.unitNav : p.accNav));
      const rawMin = Math.min(...vals);
      const rawMax = Math.max(...vals);
      const pad = (rawMax - rawMin || 0.2) * 0.16;
      minV = rawMin - pad;
      maxV = rawMax + pad;
    }

    const range = maxV - minV || 1;
    const toX = (i: number) => (i / (series.length - 1)) * chartW;
    const toY = (v: number) => chartH - 8 - ((v - minV) / range) * (chartH - 16);

    const fPts = series.map((p, i) => {
      const val =
        chartMode === '业绩走势' ? p.fund : chartMode === '单位净值' ? p.unitNav : p.accNav;
      return `${toX(i).toFixed(1)},${toY(val).toFixed(1)}`;
    });

    const bPts = series.map((p, i) => `${toX(i).toFixed(1)},${toY(p.bench).toFixed(1)}`);
    const hPts = series.map((p, i) => `${toX(i).toFixed(1)},${toY(p.hs300).toFixed(1)}`);

    let pIdx = 0;
    let tIdx = 0;
    series.forEach((p, idx) => {
      if (p.fund > series[pIdx].fund) pIdx = idx;
      if (p.fund < series[tIdx].fund) tIdx = idx;
    });

    return {
      fundPath: `M ${fPts.join(' L ')}`,
      fundAreaPath: `M 0,${chartH} L ${fPts.join(' L ')} L ${chartW},${chartH} Z`,
      benchPath: `M ${bPts.join(' L ')}`,
      hs300Path: `M ${hPts.join(' L ')}`,
      minVal: minV,
      maxVal: maxV,
      peakPoint: {
        x: toX(pIdx),
        y: toY(series[pIdx].fund),
      },
      troughPoint: {
        x: toX(tIdx),
        y: toY(series[tIdx].fund),
      },
    };
  }, [series, chartMode, cfg.yMin, cfg.yMax]);

  const computeIdxFromClientX = (clientX: number): number => {
    const svg = chartSvgRef.current;
    if (!svg) return 0;
    const rect = svg.getBoundingClientRect();
    const rel = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return Math.round(rel * (series.length - 1));
  };

  const activePoint = hoverIdx !== null ? series[hoverIdx] : null;
  const hoverX = hoverIdx !== null ? (hoverIdx / (series.length - 1)) * chartW : 0;
  const hoverYVal = activePoint
    ? chartMode === '业绩走势'
      ? activePoint.fund
      : chartMode === '单位净值'
      ? activePoint.unitNav
      : activePoint.accNav
    : 0;
  const hoverY =
    chartH - 8 - ((hoverYVal - minVal) / (maxVal - minVal || 1)) * (chartH - 16);

  const yAxisTicksDisplay = useMemo(() => {
    if (chartMode === '业绩走势') return cfg.yTicks;
    const steps = 5;
    return Array.from({ length: steps + 1 }, (_, i) => {
      const v = maxVal - ((maxVal - minVal) * i) / steps;
      return v.toFixed(4);
    });
  }, [chartMode, cfg.yTicks, minVal, maxVal]);

  const visibleHistoryRows = showMoreHistory
    ? [...HISTORY_PERF_ROWS, ...EXTRA_HISTORY_PERF_ROWS]
    : HISTORY_PERF_ROWS;
  const visibleHoldings = showMoreHoldings ? HOLDINGS_ROWS : HOLDINGS_ROWS.slice(0, 5);

  const handleToggleWatchlist = () => {
    const added = nav.toggleWatchlist({
      code: profile.code,
      name: profile.name,
      unitNav: profile.unitNav,
      dayChange: profile.dayChange,
      dayChangeUp: profile.dayChangeUp,
      category: profile.category,
    });
    nav.showToast(added ? '已加入我的自选' : '已移出自选', 'default');
  };

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F6F7F7] overflow-hidden">
      {/* Top Official Crimson Header (#CC3731) with Back Left & Share Right (1:1 Reference) */}
      <header className="sticky top-0 z-30 h-[44px] bg-[#CC3731] px-2 flex items-center justify-between text-white shrink-0">
        <button
          type="button"
          onClick={() => nav.goBack()}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center active:opacity-70 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={1.6} />
        </button>
        <h1 className="text-[17px] font-medium tracking-tight">基金详情</h1>
        <button
          type="button"
          onClick={() => nav.showToast(`已复制「${profile.name}」分享链接`, 'default')}
          aria-label="分享基金"
          className="w-10 h-10 flex items-center justify-center active:opacity-70 cursor-pointer"
        >
          <ShareCircleIcon />
        </button>
      </header>

      {/* Main Scroll Viewport */}
      <div
        className="flex-1 overflow-y-auto no-scrollbar pb-4"
        onClick={() => {
          if (hoverIdx !== null) setHoverIdx(null);
        }}
      >
        {/* Top Crimson Hero Banner with Smooth Gradient Fade Behind Floating Card */}
        <div className="relative">
          <div
            className="px-3.5 pt-2 pb-[76px] text-white"
            style={{
              background:
                'linear-gradient(180deg, #CC3731 0%, #CB3631 54%, #D77B7D 76%, #E6C4C6 90%, #F6F7F7 100%)',
            }}
          >
            <div className="text-[13px] text-white/95 flex items-center gap-2 font-num">
              <span>{profile.code}</span>
              <span className="inline-block w-[1px] h-[10px] bg-white/55" />
              <span>{profile.category}</span>
            </div>
            <h2 className="mt-1.5 text-[19.5px] font-medium leading-[1.35] tracking-[-0.01em]">
              {profile.name}
            </h2>
          </div>

          {/* Floating White Key Metrics Card (1:1 Reference Layout) */}
          <div className="mx-3 -mt-[62px] relative z-10 rounded-[12px] bg-white px-4 pt-4 pb-3 shadow-[0_2px_12px_rgba(0,0,0,0.035)]">
            <div className="grid grid-cols-[1.22fr_1fr_1fr] items-baseline">
              <div className="text-left">
                <div
                  className={`font-num text-[26px] font-semibold leading-none tracking-[-0.015em] ${
                    profile.dayChangeUp ? 'text-[#D63932]' : 'text-[#28A86B]'
                  }`}
                >
                  {profile.dayChange}
                </div>
                <div className="mt-1.5 text-[12px] text-[#8E929B]">
                  日涨跌幅 <span className="font-num">{profile.navDate}</span>
                </div>
              </div>

              <div className="text-left pl-2">
                <div className="font-num text-[21.5px] font-semibold text-[#16171C] leading-none">
                  {profile.unitNav}
                </div>
                <div className="mt-1.5 text-[12px] text-[#8E929B]">单位净值</div>
              </div>

              <div className="text-left pl-2">
                <div className="font-num text-[21.5px] font-semibold text-[#16171C] leading-none">
                  {profile.accNav}
                </div>
                <div className="mt-1.5 text-[12px] text-[#8E929B]">累计净值</div>
              </div>
            </div>

            <div className="mt-3.5 pt-2.5 border-t border-[#F1F2F4] flex items-center gap-1.5 text-[12.5px] text-[#7D818A]">
              <SolidHoldersIcon />
              <span>{profile.holderCountText}</span>
            </div>
          </div>
        </div>

        {/* Section 1: 业绩走势 / 单位净值 / 累计净值 Interactive Chart Card */}
        <section
          className="mx-3 mt-3 rounded-[12px] bg-white px-3.5 pt-4 pb-3.5 shadow-[0_1px_8px_rgba(0,0,0,0.02)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Chart Mode Tabs */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-5">
              {(['业绩走势', '单位净值', '累计净值'] as const).map((tab) => {
                const active = chartMode === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setChartMode(tab);
                      setHoverIdx(null);
                    }}
                    className={`relative pb-2 cursor-pointer transition-colors leading-none ${
                      active
                        ? 'text-[18px] text-[#16171C] font-semibold'
                        : 'text-[15px] text-[#3C3F46] font-normal'
                    }`}
                  >
                    {tab}
                    {active && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[24px] h-[2.5px] rounded-full bg-[#DA3131]" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => nav.showToast('横屏走势图（原型展示当前竖屏交互）', 'default')}
              aria-label="横屏查看走势"
              className="text-[#C8CBD2] active:opacity-70 cursor-pointer pb-1"
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="8.5" width="9" height="12" rx="1.8" stroke="currentColor" strokeWidth="1.5" />
                <rect x="13" y="11" width="7.5" height="9.5" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
                <path d="M12.5 5.2C14.8 5.2 16.5 6.8 16.8 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M11 3.7L12.6 5.2L11 6.7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Series Legend Row — Morphs into Blush Pink Card (#FDF5F5) with Date on Click/Scrub */}
          <div
            className={`mt-2.5 rounded-[8px] transition-colors duration-150 ${
              activePoint ? 'bg-[#FDF5F5] px-2.5 py-2.5' : 'bg-transparent px-0.5 py-1.5'
            }`}
          >
            {activePoint && (
              <div className="mb-2 font-num text-[13.5px] text-[#7D818A] leading-none">
                {activePoint.date}
              </div>
            )}

            <div className="grid grid-cols-3 text-center">
              <div>
                <div className="flex items-center justify-center gap-1 text-[13px] text-[#222429]">
                  <span className="w-[6px] h-[6px] rounded-[1px] bg-[#CC3731] shrink-0" />
                  <span>本基金</span>
                  <SolidInfoDot />
                </div>
                <div className="mt-1 font-num text-[14.5px] font-medium text-[#D63932] leading-tight">
                  {activePoint
                    ? chartMode === '业绩走势'
                      ? formatSignedPercent(activePoint.fund)
                      : chartMode === '单位净值'
                      ? activePoint.unitNav.toFixed(4)
                      : activePoint.accNav.toFixed(4)
                    : cfg.fundLabel}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-center gap-1 text-[13px] text-[#222429]">
                  <span className="w-[6px] h-[6px] rounded-[1px] bg-[#799DE9] shrink-0" />
                  <span>业绩基准</span>
                  <SolidInfoDot />
                </div>
                <div className="mt-1 font-num text-[14.5px] font-medium text-[#D63932] leading-tight">
                  {activePoint ? formatSignedPercent(activePoint.bench) : cfg.benchLabel}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-center gap-1 text-[13px] text-[#222429]">
                  <span className="w-[6px] h-[6px] rounded-[1px] bg-[#B9BEC8] shrink-0" />
                  <span>沪深300</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#9FA4AE]" strokeWidth={1.8} />
                </div>
                <div className="mt-1 font-num text-[14.5px] font-medium text-[#D63932] leading-tight">
                  {activePoint ? formatSignedPercent(activePoint.hs300) : cfg.hs300Label}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive SVG Chart */}
          <div className="mt-3 relative select-none">
            <div className="flex items-stretch">
              {/* Left Y-Axis Labels + Active Crimson Pill Tag */}
              <div className="relative w-[44px] flex flex-col justify-between py-0.5 text-[10px] font-num text-[#B0B4BC] shrink-0">
                {yAxisTicksDisplay.map((tick) => (
                  <span key={tick} className="leading-none">
                    {tick}
                  </span>
                ))}

                {activePoint && (
                  <div
                    className="absolute left-0 z-20 -translate-y-1/2 pointer-events-none"
                    style={{
                      top: `${Math.max(4, Math.min(96, (hoverY / chartH) * 100))}%`,
                    }}
                  >
                    <span className="inline-block rounded-[3px] bg-[#CC3731] px-1 py-[2px] font-num text-[9.5px] font-medium text-white leading-none whitespace-nowrap">
                      {chartMode === '业绩走势'
                        ? `${hoverYVal.toFixed(2)}%`
                        : hoverYVal.toFixed(4)}
                    </span>
                  </div>
                )}
              </div>

              {/* Plot SVG */}
              <div className="flex-1 relative">
                <svg
                  ref={chartSvgRef}
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-[188px] touch-none cursor-crosshair overflow-visible"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture?.(e.pointerId);
                    isDraggingRef.current = true;
                    movedRef.current = false;
                    prevPinnedIdxRef.current = hoverIdx;
                    const idx = computeIdxFromClientX(e.clientX);
                    setHoverIdx(idx);
                  }}
                  onPointerMove={(e) => {
                    if (!isDraggingRef.current) return;
                    movedRef.current = true;
                    const idx = computeIdxFromClientX(e.clientX);
                    setHoverIdx(idx);
                  }}
                  onPointerUp={(e) => {
                    const idx = computeIdxFromClientX(e.clientX);
                    if (
                      !movedRef.current &&
                      prevPinnedIdxRef.current !== null &&
                      Math.abs(idx - prevPinnedIdxRef.current) <= 2
                    ) {
                      setHoverIdx(null);
                    }
                    isDraggingRef.current = false;
                  }}
                  onPointerCancel={() => {
                    isDraggingRef.current = false;
                  }}
                >
                  <defs>
                    <linearGradient id="fundRedAreaExact" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D63932" stopOpacity="0.22" />
                      <stop offset="72%" stopColor="#D63932" stopOpacity="0.05" />
                      <stop offset="100%" stopColor="#D63932" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {[0.03, 0.22, 0.41, 0.6, 0.79, 0.97].map((ratio) => (
                    <line
                      key={ratio}
                      x1="0"
                      y1={chartH * ratio}
                      x2={chartW}
                      y2={chartH * ratio}
                      stroke="#ECEEF2"
                      strokeWidth="0.85"
                      strokeDasharray="2.5 2.5"
                    />
                  ))}

                  {chartMode === '业绩走势' && (
                    <>
                      <path
                        d={hs300Path}
                        fill="none"
                        stroke="#C8CDD6"
                        strokeWidth="0.95"
                        opacity="0.9"
                      />
                      <path
                        d={benchPath}
                        fill="none"
                        stroke="#7C9FEA"
                        strokeWidth="1.05"
                        opacity="0.9"
                      />
                    </>
                  )}

                  <path d={fundAreaPath} fill="url(#fundRedAreaExact)" />
                  <path
                    d={fundPath}
                    fill="none"
                    stroke="#D63932"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />

                  {chartMode === '业绩走势' && period === '成立来' && cfg.peakLabel && cfg.troughLabel && (
                    <>
                      <line
                        x1={peakPoint.x - 10}
                        y1={peakPoint.y}
                        x2={peakPoint.x}
                        y2={peakPoint.y}
                        stroke="#A8ADB6"
                        strokeWidth="0.8"
                      />
                      <text
                        x={peakPoint.x - 13}
                        y={peakPoint.y + 3}
                        textAnchor="end"
                        fontSize="9.5"
                        fill="#26282E"
                        fontFamily="Barlow, sans-serif"
                      >
                        {cfg.peakLabel}
                      </text>
                      <text
                        x={Math.max(22, troughPoint.x + 2)}
                        y={Math.min(chartH - 5, troughPoint.y + 7)}
                        fontSize="9.5"
                        fill="#26282E"
                        fontFamily="Barlow, sans-serif"
                      >
                        {cfg.troughLabel}
                      </text>
                    </>
                  )}

                  {hoverIdx !== null && (
                    <>
                      <line
                        x1={hoverX}
                        y1="0"
                        x2={hoverX}
                        y2={chartH}
                        stroke="#CC3731"
                        strokeWidth="0.95"
                        strokeDasharray="3 2.5"
                      />
                      <line
                        x1="0"
                        y1={hoverY}
                        x2={chartW}
                        y2={hoverY}
                        stroke="#CC3731"
                        strokeWidth="0.95"
                        strokeDasharray="3 2.5"
                      />
                      <circle cx={hoverX} cy={hoverY} r="6.5" fill="#CC3731" fillOpacity="0.22" />
                      <circle cx={hoverX} cy={hoverY} r="2.8" fill="#CC3731" />
                    </>
                  )}
                </svg>

                {/* X-Axis Dates + Active Crimson Date Pill */}
                <div className="relative mt-2 h-[16px] flex items-center justify-between text-[10px] font-num text-[#B0B4BC]">
                  <span>{cfg.startDate}</span>
                  <span>{cfg.midDate}</span>
                  <span>{cfg.endDate}</span>

                  {activePoint && (
                    <div
                      className="absolute top-1/2 z-20 -translate-y-1/2 -translate-x-1/2 pointer-events-none"
                      style={{
                        left: `${Math.max(15, Math.min(85, (hoverX / chartW) * 100))}%`,
                      }}
                    >
                      <span className="inline-block rounded-[3px] bg-[#CC3731] px-1.5 py-[2px] font-num text-[9.5px] font-medium text-white leading-none whitespace-nowrap">
                        {activePoint.date}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 5 Period Selector Buttons */}
          <div className="mt-3.5 grid grid-cols-5 gap-1.5">
            {(['近1月', '近3月', '近6月', '近1年', '成立来'] as const).map((p) => {
              const active = period === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setPeriod(p);
                    setHoverIdx(null);
                  }}
                  className={`h-[34px] rounded-[4px] text-[13px] flex items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#FBF3F4] text-[#CC3731] font-medium'
                      : 'bg-[#F6F7F8] text-[#33363F] font-normal'
                  }`}
                >
                  <span>{p}</span>
                  {p === '成立来' && <span className="text-[9px] leading-none">▾</span>}
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 2: 基金历史业绩 | 基金历史净值 */}
        <section className="mx-3 mt-3 rounded-[12px] bg-white px-4 pt-4 pb-3 shadow-[0_1px_8px_rgba(0,0,0,0.02)]">
          <div className="flex items-baseline gap-6">
            {(['业绩', '净值'] as const).map((tab) => {
              const active = historyTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setHistoryTab(tab)}
                  className={`relative pb-2 cursor-pointer leading-none ${
                    active
                      ? 'text-[17.5px] text-[#16171C] font-semibold'
                      : 'text-[15px] text-[#4A4E57] font-normal'
                  }`}
                >
                  {tab === '业绩' ? '基金历史业绩' : '基金历史净值'}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[26px] h-[2.5px] rounded-full bg-[#DA3131]" />
                  )}
                </button>
              );
            })}
          </div>

          {historyTab === '业绩' ? (
            <div className="mt-4">
              <div className="grid grid-cols-3 text-[13px] text-[#8E929B] pb-2">
                <span>时间区间</span>
                <span className="text-center">净值增长率</span>
                <span className="text-right">同类平均</span>
              </div>
              <div className="divide-y divide-[#F5F6F8]">
                {visibleHistoryRows.map((row) => (
                  <div key={row.period} className="grid grid-cols-3 py-2.5 text-[14px]">
                    <span className="text-[#26282E]">{row.period}</span>
                    <span
                      className={`text-center font-num font-medium ${
                        row.fund === '--'
                          ? 'text-[#8E9198]'
                          : row.fundUp
                          ? 'text-[#D63932]'
                          : 'text-[#24A462]'
                      }`}
                    >
                      {row.fund}
                    </span>
                    <span
                      className={`text-right font-num font-medium ${
                        row.peer === '--'
                          ? 'text-[#8E9198]'
                          : row.peerUp
                          ? 'text-[#D63932]'
                          : 'text-[#24A462]'
                      }`}
                    >
                      {row.peer}
                    </span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowMoreHistory((v) => !v)}
                className="mt-2 w-full pt-1 text-center text-[12px] text-[#5C5F66] flex items-center justify-center gap-1 cursor-pointer active:opacity-70"
              >
                <span>{showMoreHistory ? '收起更多' : '查看更多'}</span>
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    showMoreHistory ? '-rotate-90' : ''
                  }`}
                />
              </button>
            </div>
          ) : (
            <div className="mt-4">
              <div className="grid grid-cols-4 text-[12px] text-[#8E929B] pb-2">
                <span>净值日期</span>
                <span className="text-right">单位净值</span>
                <span className="text-right">累计净值</span>
                <span className="text-right">日涨跌幅</span>
              </div>
              <div className="divide-y divide-[#F5F6F8]">
                {HISTORY_NAV_ROWS.map((row) => (
                  <div key={row.date} className="grid grid-cols-4 py-2.5 text-[13px] font-num">
                    <span className="text-[#555964]">{row.date}</span>
                    <span className="text-right text-[#1A1B1E]">{row.unit}</span>
                    <span className="text-right text-[#1A1B1E]">{row.acc}</span>
                    <span
                      className={`text-right font-medium ${
                        row.up ? 'text-[#D63932]' : 'text-[#24A462]'
                      }`}
                    >
                      {row.change}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Section 3: 基金持仓 */}
        <section className="mx-3 mt-3 rounded-[12px] bg-white px-4 py-3.5 shadow-[0_1px_8px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-1.5">
            <h3 className="text-[16px] font-semibold text-[#16171C]">基金持仓</h3>
            <SolidInfoDot />
          </div>

          <div className="mt-3 flex items-center justify-between text-[13px]">
            <span className="font-medium text-[#16171C]">资产分布</span>
            <span className="font-num text-[11.5px] text-[#8E929B]">2026.09.30</span>
          </div>
          <div className="mt-2 rounded-[8px] bg-[#F7F8FA] px-3 py-2.5 grid grid-cols-4 gap-1 text-left">
            {[
              { label: '股票', val: '98.42%' },
              { label: '现金', val: '1.31%' },
              { label: '其他', val: '0.27%' },
              { label: '债券', val: '0.00%' },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-[11.5px] text-[#7A7E86]">{item.label}</div>
                <div className="mt-1 font-num text-[13px] font-medium text-[#16171C]">
                  {item.val}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-[8px] bg-[#FAFAFB] overflow-hidden border border-[#F3F4F6]">
            <div className="px-2.5 pt-2.5 pb-1.5 text-[11.5px] text-[#7A7E86]">重仓股票</div>
            <div className="px-2.5 pb-2 grid grid-cols-4 text-[11px] text-[#9FA2A9]">
              <span>股票简称</span>
              <span className="text-center">涨跌幅</span>
              <span className="text-center">净值占比</span>
              <span className="text-right">较上期</span>
            </div>

            <div className="divide-y divide-white">
              {visibleHoldings.map((stock) => (
                <div
                  key={stock.name}
                  className="px-2.5 py-2.5 grid grid-cols-4 items-center"
                  style={{
                    background: stock.up
                      ? 'linear-gradient(90deg, #FFF5F5 0%, #FFF9F9 52%, #FFFFFF 100%)'
                      : 'linear-gradient(90deg, #F2FBF6 0%, #F7FDF9 52%, #FFFFFF 100%)',
                  }}
                >
                  <div className="min-w-0 pr-1">
                    <div className="text-[13px] font-medium text-[#16171C] truncate">
                      {stock.name}
                    </div>
                    <span className="mt-0.5 inline-block text-[9.5px] text-[#7A7E86] border border-[#DCDEE3] rounded-[2px] px-1 py-[0.5px] leading-tight">
                      {stock.industry}
                    </span>
                  </div>
                  <div
                    className={`text-center font-num text-[13px] font-medium ${
                      stock.up ? 'text-[#D63932]' : 'text-[#24A462]'
                    }`}
                  >
                    {stock.change}
                  </div>
                  <div className="text-center font-num text-[13px] text-[#16171C]">
                    {stock.weight}
                  </div>
                  <div className="text-right font-num text-[13px] text-[#16171C] flex items-center justify-end gap-0.5">
                    {stock.deltaDir === 'up' && (
                      <ArrowUp className="w-3 h-3 text-[#D63932] shrink-0" />
                    )}
                    {stock.deltaDir === 'down' && (
                      <ArrowDown className="w-3 h-3 text-[#24A462] shrink-0" />
                    )}
                    <span>{stock.delta}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowMoreHoldings((v) => !v)}
              className="w-full py-2.5 bg-white text-[12px] text-[#7A7E86] flex items-center justify-center gap-1 cursor-pointer active:opacity-70"
            >
              <span>{showMoreHoldings ? '收起重仓股' : '展开更多'}</span>
              {showMoreHoldings ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </section>

        {/* Section 4: 交易信息 */}
        <section className="mx-3 mt-3 rounded-[12px] bg-white px-4 py-3.5 shadow-[0_1px_8px_rgba(0,0,0,0.02)]">
          <button
            type="button"
            onClick={() => nav.navigate('FUND_TRADING_RULES', { fundName: profile.name })}
            className="w-full flex items-center justify-between cursor-pointer"
          >
            <h3 className="text-[16px] font-semibold text-[#16171C]">交易信息</h3>
            <span className="flex items-center gap-0.5 text-[12px] text-[#8E929B]">
              <span>费率、买入卖出规则</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <div className="mt-4">
            <div className="grid grid-cols-3 text-[12.5px] text-[#16171C] font-medium">
              <span className="text-left">买入</span>
              <span className="text-center">确认份额</span>
              <span className="text-right">查看盈亏</span>
            </div>
            <div className="mt-2.5 relative flex items-center justify-between px-1">
              <div className="absolute left-2 right-2 top-1/2 -translate-y-1/2 h-[1.5px] bg-[#F3C8C8]" />
              <span className="relative z-10 w-[7px] h-[7px] rounded-full bg-[#CC3731]" />
              <span className="relative z-10 w-[7px] h-[7px] rounded-full bg-[#CC3731]" />
              <span className="relative z-10 w-[7px] h-[7px] rounded-full bg-[#CC3731]" />
            </div>
            <div className="mt-2 grid grid-cols-3 text-[11px] text-[#8E929B] font-num">
              <span className="text-left">今日15点前</span>
              <span className="text-center">12-01(周二)</span>
              <span className="text-right">12-02(周三)晚</span>
            </div>
          </div>
        </section>

        {/* Section 5: 基金档案 */}
        <section className="mx-3 mt-3 rounded-[12px] bg-white px-4 py-3.5 shadow-[0_1px_8px_rgba(0,0,0,0.02)]">
          <button
            type="button"
            onClick={() =>
              nav.navigate('FUND_ARCHIVE', {
                archiveTab: 'overview',
                fundCode: profile.code,
                fundName: profile.name,
              })
            }
            className="w-full flex items-center justify-between cursor-pointer"
          >
            <h3 className="text-[16px] font-semibold text-[#16171C]">基金档案</h3>
            <span className="flex items-center gap-0.5 text-[12px] text-[#8E929B]">
              <span>基金概况、公告、分红</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <div className="mt-3.5 grid grid-cols-2">
            <div>
              <div className="font-num text-[15.5px] font-semibold text-[#16171C]">
                {profile.scale}
              </div>
              <div className="mt-0.5 text-[11.5px] text-[#8E929B]">最新规模</div>
            </div>
            <div>
              <div className="font-num text-[15.5px] font-semibold text-[#16171C]">
                {profile.foundedDate}
              </div>
              <div className="mt-0.5 text-[11.5px] text-[#8E929B]">成立日期</div>
            </div>
          </div>
        </section>

        {/* Section 6: 基金经理 */}
        <section className="mx-3 mt-3 rounded-[12px] bg-white px-4 py-3.5 shadow-[0_1px_8px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-semibold text-[#16171C]">基金经理</h3>
            <button
              type="button"
              onClick={() => nav.navigate('MANAGER_PROFILE', { managerName: profile.managerName })}
              className="flex items-center gap-0.5 text-[12px] text-[#8E929B] cursor-pointer active:opacity-70"
            >
              <span>历任基金经理</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div
            onClick={() => nav.navigate('MANAGER_PROFILE', { managerName: profile.managerName })}
            className="mt-3 flex items-center gap-3 cursor-pointer"
          >
            <img
              src={yangSiqiAvatar}
              alt={profile.managerName}
              referrerPolicy="no-referrer"
              className="w-[46px] h-[46px] rounded-full object-cover border border-[#ECEEF2] shrink-0"
            />
            <span className="text-[15.5px] font-semibold text-[#16171C]">
              {profile.managerName}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2">
            <div>
              <div className="font-num text-[14px] font-medium text-[#16171C]">
                {profile.managerTenure}
              </div>
              <div className="mt-0.5 text-[11px] text-[#8E929B]">本基金任期</div>
            </div>
            <div>
              <div className="font-num text-[14px] font-medium text-[#D63932]">
                {profile.managerReturn}
              </div>
              <div className="mt-0.5 text-[11px] text-[#8E929B]">任期基金净值增长率</div>
            </div>
          </div>

          <div className="mt-3 rounded-[8px] bg-[#F7F8FA] p-2.5 text-[11.5px] text-[#666A73] leading-[1.6]">
            {profile.managerBio}
          </div>
        </section>

        {/* Section 7: 基金公告 / 分红记录 / 产品资料概要 */}
        <section className="mx-3 mt-3 rounded-[12px] bg-white divide-y divide-[#F3F4F6] shadow-[0_1px_8px_rgba(0,0,0,0.02)] overflow-hidden">
          {[
            { label: '基金公告', meta: '2026-11-30' },
            { label: '分红记录', meta: '每份分红0.0120 (2026-09-09)' },
            { label: '产品资料概要', meta: '' },
          ].map((row) => (
            <button
              key={row.label}
              type="button"
              onClick={() =>
                nav.navigate('FUND_ARCHIVE', {
                  archiveTab: row.label === '分红记录' ? 'dividend' : 'notice',
                  fundCode: profile.code,
                  fundName: profile.name,
                })
              }
              className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer active:bg-[#FAFAFB]"
            >
              <span className="text-[14px] text-[#16171C] font-medium">{row.label}</span>
              <span className="flex items-center gap-1 text-[12px] text-[#8E929B] font-num">
                {row.meta && <span>{row.meta}</span>}
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </section>
      </div>

      {/* Sticky Bottom Action Bar: ALWAYS 1:1 Reference Screenshot (Left: 加入自选 | Right: 查看联接基金) */}
      <div className="sticky bottom-0 z-30 shrink-0 bg-white shadow-[0_-1px_6px_rgba(0,0,0,0.03)] h-[64px] px-3.5 flex items-center gap-3.5">
        <button
          type="button"
          onClick={handleToggleWatchlist}
          className={`w-[58px] flex flex-col items-center justify-center gap-1.5 cursor-pointer active:opacity-70 shrink-0 ${
            inWatchlist ? 'text-[#CC3731]' : 'text-[#16171C]'
          }`}
        >
          <span className="w-[20px] h-[20px] rounded-[4px] border-[1.6px] border-current flex items-center justify-center">
            {inWatchlist ? (
              <Check className="w-3 h-3" strokeWidth={2.4} />
            ) : (
              <Plus className="w-3 h-3" strokeWidth={2.4} />
            )}
          </span>
          <span className="text-[12px] leading-none">
            {inWatchlist ? '已加自选' : '加入自选'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (profile.name.includes('联接')) {
              nav.showToast(`当前已在联接基金「${profile.name}」详情页`, 'default');
              return;
            }
            nav.navigate('FUND_DETAIL', {
              fundCode: profile.linkedFundCode,
              fundName: profile.linkedFundName,
            });
          }}
          className="flex-1 h-[46px] rounded-[8px] bg-[#CC3731] text-white text-[17px] font-medium active:opacity-90 cursor-pointer"
        >
          查看联接基金
        </button>
      </div>
    </div>
  );
};
