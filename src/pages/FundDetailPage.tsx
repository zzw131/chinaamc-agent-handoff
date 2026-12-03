import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Plus,
} from 'lucide-react';
import { NavActions } from '../types';
import { ALL_FUNDS_LIST } from '../data/appData';
import { WATCHLIST_PICKER_FUNDS } from './WatchlistFundPickerPage';
import yangSiqiAvatar from '../assets/images/manager_avatar_female_studio_1796021861995.webp';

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
  riskLevel: string;
  isEtf: boolean;
  dayChange: string;
  dayChangeUp: boolean;
  navDate: string;
  unitNav: string;
  accNav: string;
  holderCountText?: string;
  scale: string;
  foundedDate: string;
  managerName: string;
  managerTenure: string;
  managerReturn: string;
  managerBio: string;
  sinceInceptionReturn: number;
  hs300Return: number;
  ytdReturn: string;
  ytdUp: boolean;
  purchaseFeeOriginal: string;
  purchaseFeeDiscount: string;
}

const REFERENCE_ETF_PROFILE: FundProfileData = {
  code: '588170',
  name: '华夏上证科创板半导体材料设备主题ETF',
  linkedFundCode: '024419',
  linkedFundName: '华夏上证科创板半导体材料设备主题ETF发起式联接A',
  category: '指数型',
  riskLevel: '高风险R5',
  isEtf: true,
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
  sinceInceptionReturn: 143.15,
  hs300Return: 4.56,
  ytdReturn: '+94.26%',
  ytdUp: true,
  purchaseFeeOriginal: '1.20%',
  purchaseFeeDiscount: '0.00%',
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
  fundVal: number;
  benchVal: number;
  hs300Val: number;
  startDate: string;
  midDate: string;
  endDate: string;
  seed: number;
  yTicks: string[];
  yMin: number;
  yMax: number;
  peakLabel?: string;
  troughLabel?: string;
  curveStyle: 'etf' | 'qdii012924' | 'standard';
}

function getPeriodConfig(profile: FundProfileData, period: PeriodKey): PeriodConfig {
  if (profile.isEtf) {
    const etfConfigs: Record<PeriodKey, PeriodConfig> = {
      '近1月': {
        fundVal: 18.42,
        benchVal: 17.65,
        hs300Val: 2.18,
        startDate: '2026-10-30',
        midDate: '2026-11-15',
        endDate: '2026-11-30',
        seed: 13,
        yTicks: ['28.00%', '20.00%', '12.00%', '4.00%', '-4.00%', '-12.00%'],
        yMin: -12,
        yMax: 28,
        curveStyle: 'etf',
      },
      '近3月': {
        fundVal: 42.16,
        benchVal: 39.88,
        hs300Val: 6.45,
        startDate: '2026-08-30',
        midDate: '2026-10-15',
        endDate: '2026-11-30',
        seed: 29,
        yTicks: ['68.00%', '50.00%', '32.00%', '14.00%', '-4.00%', '-22.00%'],
        yMin: -22,
        yMax: 68,
        curveStyle: 'etf',
      },
      '近6月': {
        fundVal: 86.4,
        benchVal: 82.12,
        hs300Val: 8.92,
        startDate: '2026-05-30',
        midDate: '2026-08-30',
        endDate: '2026-11-30',
        seed: 41,
        yTicks: ['160.00%', '122.00%', '84.00%', '46.00%', '8.00%', '-30.00%'],
        yMin: -30,
        yMax: 160,
        curveStyle: 'etf',
      },
      '近1年': {
        fundVal: 118.65,
        benchVal: 112.9,
        hs300Val: 5.14,
        startDate: '2025-11-30',
        midDate: '2026-05-30',
        endDate: '2026-11-30',
        seed: 57,
        yTicks: ['280.00%', '216.00%', '152.00%', '88.00%', '24.00%', '-40.00%'],
        yMin: -40,
        yMax: 280,
        curveStyle: 'etf',
      },
      '成立来': {
        fundVal: 143.15,
        benchVal: 136.78,
        hs300Val: 4.56,
        startDate: '2025-03-24',
        midDate: '2026-01-22',
        endDate: '2026-11-30',
        seed: 83,
        yTicks: ['339.33%', '261.28%', '183.23%', '105.18%', '27.13%', '-50.92%'],
        yMin: -50.92,
        yMax: 339.33,
        peakLabel: '308.48%',
        troughLabel: '-7.74%',
        curveStyle: 'etf',
      },
    };
    return etfConfigs[period];
  }

  // Exact 1:1 Reference Image 3 curve config for 012924 (and scaled similarly for other open-end funds)
  const is012924 = profile.code === '012924';
  if (period === '成立来' && is012924) {
    return {
      fundVal: -29.62,
      benchVal: -24.18,
      hs300Val: -15.11,
      startDate: '2021-11-09',
      midDate: '2024-05-22',
      endDate: '2026-11-30',
      seed: 19,
      yTicks: ['35.27%', '13.03%', '-9.21%', '-31.45%', '-53.69%', '-75.93%'],
      yMin: -75.93,
      yMax: 35.27,
      peakLabel: '32.06%',
      troughLabel: '-58.91%',
      curveStyle: 'qdii012924',
    };
  }

  const endFund =
    period === '成立来'
      ? profile.sinceInceptionReturn
      : period === '近1年'
      ? Number((profile.sinceInceptionReturn * 0.42 + 6.8).toFixed(2))
      : period === '近6月'
      ? Number((profile.sinceInceptionReturn * 0.25 + 4.1).toFixed(2))
      : period === '近3月'
      ? Number((profile.sinceInceptionReturn * 0.16 + 2.4).toFixed(2))
      : Number((parseFloat(profile.dayChange) * 2.15).toFixed(2));

  const endHs300 =
    period === '成立来'
      ? profile.hs300Return
      : period === '近1年'
      ? 5.14
      : period === '近6月'
      ? 3.82
      : period === '近3月'
      ? 1.95
      : 1.12;

  const span = Math.max(24, Math.abs(endFund) * 1.45);
  const yMax = Math.max(endFund + span * 0.45, endHs300 + 12, 16);
  const yMin = Math.min(endFund - span * 0.55, endHs300 - 16, -24);
  const yTicks = Array.from({ length: 6 }, (_, i) => {
    const v = yMax - ((yMax - yMin) * i) / 5;
    return `${v.toFixed(2)}%`;
  });

  const dateRanges: Record<PeriodKey, [string, string, string]> = {
    '近1月': ['2026-10-30', '2026-11-15', '2026-11-30'],
    '近3月': ['2026-08-30', '2026-10-15', '2026-11-30'],
    '近6月': ['2026-05-30', '2026-08-30', '2026-11-30'],
    '近1年': ['2025-11-30', '2026-05-30', '2026-11-30'],
    '成立来': [profile.foundedDate, '2024-05-22', '2026-11-30'],
  };

  const [startDate, midDate, endDate] = dateRanges[period];

  return {
    fundVal: endFund,
    benchVal: Number((endFund * 0.92).toFixed(2)),
    hs300Val: endHs300,
    startDate,
    midDate,
    endDate,
    seed: (profile.code.charCodeAt(profile.code.length - 1) || 7) + period.length * 11,
    yTicks,
    yMin,
    yMax,
    peakLabel: period === '成立来' ? `${(yMax - (yMax - yMin) * 0.08).toFixed(2)}%` : undefined,
    troughLabel: period === '成立来' ? `${(yMin + (yMax - yMin) * 0.14).toFixed(2)}%` : undefined,
    curveStyle: 'standard',
  };
}

function buildSeries(profile: FundProfileData, period: PeriodKey, cfg: PeriodConfig): PerfPoint[] {
  const count = 156;
  const pts: PerfPoint[] = [];
  const baseUnitNav = parseFloat(profile.unitNav) || 1;
  const baseAccNav = parseFloat(profile.accNav) || baseUnitNav;

  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    let fund = 0;
    let bench = 0;
    let hs300 = 0;

    if (cfg.curveStyle === 'qdii012924') {
      // Exact 1:1 silhouette of Reference Image 3 (2021-11-09 -> 2024-05-22 trough -58.91% -> late 2026 peak 32.06% -> end -29.62%)
      const jitter =
        Math.sin(t * 98) * 2.4 +
        Math.cos(t * 176) * 1.65 +
        Math.sin(t * 284) * 1.05;

      if (t < 0.08) {
        const u = t / 0.08;
        fund = 1.5 - u * 30 + Math.sin(u * 9) * 3.5 + jitter * 0.65;
      } else if (t < 0.16) {
        const u = (t - 0.08) / 0.08;
        fund = -28.5 + Math.sin(u * Math.PI) * 11.5 - u * 4 + jitter * 0.85;
      } else if (t < 0.25) {
        const u = (t - 0.16) / 0.09;
        fund = -32.5 - Math.sin(u * Math.PI * 0.85) * 9 + Math.cos(u * 5) * 4 + jitter * 0.85;
      } else if (t < 0.37) {
        const u = (t - 0.25) / 0.12;
        fund = -33.5 - u * 20.5 + Math.sin(u * 8) * 3.8 + jitter * 0.7;
      } else if (t < 0.49) {
        const u = (t - 0.37) / 0.12;
        fund = -54 - Math.sin(u * Math.PI) * 5.2 + Math.cos(u * 11) * 2.8 + jitter * 0.55;
      } else if (t < 0.59) {
        const u = (t - 0.49) / 0.1;
        fund = -57.5 + u * 16.5 - Math.sin(u * Math.PI * 1.3) * 5.2 + jitter * 0.65;
      } else if (t < 0.68) {
        const u = (t - 0.59) / 0.09;
        fund = -41 - Math.sin(u * Math.PI) * 14.5 + u * 4 + jitter * 0.7;
      } else if (t < 0.79) {
        const u = (t - 0.68) / 0.11;
        fund = -37 + u * 22 + Math.sin(u * 9) * 5.8 + jitter * 0.85;
      } else if (t < 0.87) {
        const u = (t - 0.79) / 0.08;
        fund = -15 + u * 16 + Math.sin(u * 10) * 6.5 + jitter * 0.9;
      } else if (t < 0.912) {
        const u = (t - 0.87) / 0.042;
        fund = 1 + Math.pow(u, 1.05) * 31.06 + Math.sin(u * 9) * 3.2;
      } else if (t < 0.955) {
        const u = (t - 0.912) / 0.043;
        fund = 32.06 - u * 44 + Math.sin(u * 12) * 5.5 + jitter * 0.8;
      } else {
        const u = (t - 0.955) / 0.045;
        fund = -12 - u * 17.62 + Math.sin(u * 10) * 6.4 + jitter * 0.75;
      }

      // HS300 gray line matching 图3 (moderate decline -> sharp Oct 2024 jump around t=0.57 -> mild oscillation -> -15.11%)
      const hJitter = Math.sin(t * 88) * 1.45 + Math.cos(t * 162) * 0.95;
      if (t < 0.12) {
        hs300 = 2 - (t / 0.12) * 18 + hJitter;
      } else if (t < 0.45) {
        const u = (t - 0.12) / 0.33;
        hs300 = -16 - u * 17 + Math.sin(u * 7.5) * 4.2 + hJitter;
      } else if (t < 0.565) {
        const u = (t - 0.45) / 0.115;
        hs300 = -33 + Math.sin(u * Math.PI) * 5.5 - u * 2.5 + hJitter;
      } else if (t < 0.582) {
        const u = (t - 0.565) / 0.017;
        hs300 = -35.5 + u * 24.5;
      } else if (t < 0.76) {
        const u = (t - 0.582) / 0.178;
        hs300 = -11 - Math.sin(u * Math.PI) * 8.5 + u * 4 + hJitter;
      } else if (t < 0.91) {
        const u = (t - 0.76) / 0.15;
        hs300 = -7 + u * 10 - Math.sin(u * 6) * 4.5 + hJitter;
      } else {
        const u = (t - 0.91) / 0.09;
        hs300 = 3 - u * 18.11 + Math.sin(u * 8) * 3.8 + hJitter;
      }

      bench = fund * 0.94;
    } else if (cfg.curveStyle === 'etf' && period === '成立来') {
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
      } else if (t < 0.8) {
        const u = (t - 0.755) / 0.045;
        const twin = Math.exp(-Math.pow((u - 0.26) / 0.12, 2)) * 88;
        fund = 308.48 - u * 145 + twin + microNoise * 1.1;
      } else if (t < 0.92) {
        const u = (t - 0.8) / 0.12;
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
      const range = cfg.yMax - cfg.yMin;
      const wave =
        Math.sin(t * 18 + cfg.seed * 0.2) * range * 0.065 +
        Math.cos(t * 43 + cfg.seed) * range * 0.032 +
        Math.sin(t * 91) * range * 0.018;
      const midDip = -Math.exp(-Math.pow((t - 0.44) / 0.18, 2)) * range * 0.2;
      const latePeak = Math.exp(-Math.pow((t - 0.84) / 0.12, 2)) * range * 0.24;
      fund = t * cfg.fundVal + midDip + latePeak + wave;
      bench = fund * 0.94 + Math.sin(t * 16) * 1.2;
      hs300 = t * cfg.hs300Val + Math.sin(t * 14 + 0.8) * range * 0.045 + Math.cos(t * 38) * 1.3;
    }

    const factor = Math.max(0.35, 1 + (fund - cfg.fundVal) / 140);
    const unitNav = Math.max(0.12, baseUnitNav * factor);
    const accNav = Math.max(0.12, baseAccNav * factor);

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

  if (cfg.curveStyle === 'qdii012924') {
    const peakIdx = Math.round(0.912 * (count - 1));
    pts[peakIdx] = { ...pts[peakIdx], fund: 32.06 };
    const troughIdx = Math.round(0.465 * (count - 1));
    pts[troughIdx] = { ...pts[troughIdx], fund: -58.91 };
  } else if (cfg.curveStyle === 'etf' && period === '成立来') {
    const peakIdx = Math.round(0.755 * (count - 1));
    pts[peakIdx] = { ...pts[peakIdx], fund: 308.48, bench: 296.12 };
    const troughIdx = Math.round(0.11 * (count - 1));
    pts[troughIdx] = { ...pts[troughIdx], fund: -7.74, bench: -8.12 };
  }

  pts[pts.length - 1] = {
    ...pts[pts.length - 1],
    date: cfg.endDate,
    fund: cfg.fundVal,
    bench: cfg.benchVal,
    hs300: cfg.hs300Val,
    unitNav: baseUnitNav,
    accNav: baseAccNav,
  };
  return pts;
}

const HOLDINGS_ROWS = [
  { name: '中微公司', industry: '半导体', change: '1.19%', up: true, weight: '15.24%', delta: '0.15%', deltaDir: 'up' as const },
  { name: '北方华创', industry: '半导体', change: '-0.31%', up: false, weight: '13.95%', delta: '0.60%', deltaDir: 'up' as const },
  { name: '拓荆科技', industry: '半导体', change: '1.24%', up: true, weight: '8.11%', delta: '1.81%', deltaDir: 'up' as const },
  { name: '长川科技', industry: '半导体', change: '6.60%', up: true, weight: '6.86%', delta: '0.30%', deltaDir: 'up' as const },
  { name: '中科飞测', industry: '半导体', change: '4.91%', up: true, weight: '5.50%', delta: '0.98%', deltaDir: 'up' as const },
  { name: '华海清科', industry: '半导体', change: '-0.48%', up: false, weight: '4.82%', delta: '0.22%', deltaDir: 'down' as const },
  { name: '芯源微', industry: '半导体', change: '2.35%', up: true, weight: '4.15%', delta: '0.41%', deltaDir: 'up' as const },
];

type AnalysisPeriodKey = '近1年' | '近3年' | '成立来';
type IndicatorTone = 'high' | 'midHigh' | 'medium' | 'low';

interface AnalysisMetricItem {
  key: string;
  value: string;
  label: string;
  rankText: string;
  filledSegments: 1 | 2 | 3 | 4;
  pointerPct: number; // 0..100 horizontal position of pointer triangle
  tone: IndicatorTone;
  tip: string;
}

const INDICATOR_TONE_COLOR: Record<IndicatorTone, string> = {
  high: '#E2443B',
  midHigh: '#EA634E',
  medium: '#F29A38',
  low: '#5485EC',
};

const ANALYSIS_METRICS_BY_PERIOD: Record<AnalysisPeriodKey, AnalysisMetricItem[]> = {
  '近1年': [
    {
      key: 'alpha',
      value: '-1.35%',
      label: '超越业绩基准',
      rankText: '超过98.41%的同类',
      filledSegments: 4,
      pointerPct: 89,
      tone: 'high',
      tip: '超越业绩基准衡量基金相对比较基准的超额收益能力，分位越高代表相对同类表现越靠前。',
    },
    {
      key: 'perf',
      value: '1.07',
      label: '绩效评价指标',
      rankText: '超过99.21%的同类',
      filledSegments: 4,
      pointerPct: 89,
      tone: 'high',
      tip: '综合考量基金单位风险所获得的超额回报（夏普/风险调整收益指标），数值越高代表性价比越优。',
    },
    {
      key: 'drawdown',
      value: '-53.57%',
      label: '最大回撤',
      rankText: '最大回撤小于1.75%的同类',
      filledSegments: 1,
      pointerPct: 12,
      tone: 'low',
      tip: '最大回撤反映统计区间内基金净值从最高点到最低点的最大跌幅，分位越高代表回撤控制越好。',
    },
  ],
  '近3年': [
    {
      key: 'alpha',
      value: '+4.28%',
      label: '超越业绩基准',
      rankText: '超过76.50%的同类',
      filledSegments: 3,
      pointerPct: 68,
      tone: 'midHigh',
      tip: '近3年相对比较基准录得正向超额收益，位居同类前四分之一。',
    },
    {
      key: 'perf',
      value: '0.68',
      label: '绩效评价指标',
      rankText: '超过52.30%的同类',
      filledSegments: 2,
      pointerPct: 43,
      tone: 'medium',
      tip: '近3年风险调整收益处于同类中等水平。',
    },
    {
      key: 'drawdown',
      value: '-31.20%',
      label: '最大回撤',
      rankText: '最大回撤小于64.80%的同类',
      filledSegments: 3,
      pointerPct: 63,
      tone: 'midHigh',
      tip: '近3年最大回撤控制优于六成以上同类基金。',
    },
  ],
  '成立来': [
    {
      key: 'alpha',
      value: '-6.12%',
      label: '超越业绩基准',
      rankText: '超过41.20%的同类',
      filledSegments: 2,
      pointerPct: 38,
      tone: 'medium',
      tip: '成立以来超额收益处于同类中等偏下区间。',
    },
    {
      key: 'perf',
      value: '0.34',
      label: '绩效评价指标',
      rankText: '超过22.85%的同类',
      filledSegments: 1,
      pointerPct: 16,
      tone: 'low',
      tip: '成立以来波动相对较大，风险调整后收益处于同类偏低分位。',
    },
    {
      key: 'drawdown',
      value: '-58.91%',
      label: '最大回撤',
      rankText: '最大回撤小于38.40%的同类',
      filledSegments: 2,
      pointerPct: 36,
      tone: 'medium',
      tip: '成立以来最大回撤处于同类中等区间。',
    },
  ],
};

/** 1:1 Solid Gradient Delta Arrow matching Reference Holdings Screenshot */
const GradientDeltaArrow: React.FC<{ direction: 'up' | 'down'; idSuffix: string }> = ({
  direction,
  idSuffix,
}) => {
  const gradId = `delta-arrow-${direction}-${idSuffix}`;
  if (direction === 'up') {
    return (
      <svg width="11" height="12" viewBox="0 0 11 12" fill="none" aria-hidden="true" className="shrink-0">
        <defs>
          <linearGradient id={gradId} x1="5.5" y1="0.5" x2="5.5" y2="11.5" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EA5A47" />
            <stop offset="55%" stopColor="#F18274" />
            <stop offset="100%" stopColor="#FBE2DE" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <path
          d="M5.5 0.6L10.2 5.7H7.35V11.3H3.65V5.7H0.8L5.5 0.6Z"
          fill={`url(#${gradId})`}
        />
      </svg>
    );
  }
  return (
    <svg width="11" height="12" viewBox="0 0 11 12" fill="none" aria-hidden="true" className="shrink-0">
      <defs>
        <linearGradient id={gradId} x1="5.5" y1="11.5" x2="5.5" y2="0.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26B06C" />
          <stop offset="55%" stopColor="#65CD98" />
          <stop offset="100%" stopColor="#D7F3E5" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <path
        d="M5.5 11.4L10.2 6.3H7.35V0.7H3.65V6.3H0.8L5.5 11.4Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
};

function formatCompactPercent(val: number): string {
  return `${val > 0 ? '+' : val < 0 ? '-' : ''}${Math.abs(val).toFixed(2)}%`;
}

const SolidInfoDot: React.FC = () => (
  <span className="inline-flex items-center justify-center w-[13.5px] h-[13.5px] rounded-full bg-[#D5D8DF] text-white text-[9px] font-bold leading-none shrink-0">
    i
  </span>
);

const SolidHoldersIcon: React.FC = () => (
  <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0">
    <circle cx="8" cy="6.6" r="2.7" fill="#DC1D26" />
    <path d="M3.2 15.2C3.2 12.6 5.3 10.7 8 10.7C10.7 10.7 12.8 12.6 12.8 15.2V16H3.2V15.2Z" fill="#DC1D26" />
    <circle cx="13.4" cy="7.6" r="2.1" fill="#DC1D26" />
    <path d="M12.1 11.4C14.3 11.4 16.4 12.9 16.4 15.1V16H13.5V15.1C13.5 13.5 13 12.3 12.1 11.4Z" fill="#DC1D26" />
  </svg>
);

/** Top-right Share Button SVG — 1:1 Reference Screenshot (crisp open circle with curved out-arrow at upper-right) */
const ShareCircleIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {/* Open circle arc (open at upper-right ~12:40 to ~2:20) */}
    <path
      d="M19.1 10.6C19.3 11.24 19.4 11.91 19.4 12.6C19.4 16.8 16.0 20.2 11.8 20.2C7.6 20.2 4.2 16.8 4.2 12.6C4.2 8.4 7.6 5.0 11.8 5.0C12.92 5.0 13.98 5.24 14.94 5.68"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    {/* Smooth curved out-arrow emerging from inner center through upper-right opening */}
    <path
      d="M11.3 13.5C12.2 9.4 14.7 7.8 18.2 7.5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    {/* Compact crisp arrowhead */}
    <path
      d="M15.4 5.7L18.5 7.45L16.3 10.2"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Official Original Brand-Color Share Channel Icons (朋友圈 / 微信好友 / QQ好友 / QQ空间) */
const MomentsShareIcon: React.FC = () => (
  <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <defs>
      <clipPath id="momentsCircleClip">
        <circle cx="18" cy="18" r="15.5" />
      </clipPath>
    </defs>
    <g clipPath="url(#momentsCircleClip)">
      {/* 6 Official WeChat Moments Aperture Petals */}
      <path d="M18 18L18 2.5A15.5 15.5 0 0 1 31.42 10.25Z" fill="#2DC100" />
      <path d="M18 18L31.42 10.25A15.5 15.5 0 0 1 31.42 25.75Z" fill="#8CD61D" />
      <path d="M18 18L31.42 25.75A15.5 15.5 0 0 1 18 33.5Z" fill="#FFB400" />
      <path d="M18 18L18 33.5A15.5 15.5 0 0 1 4.58 25.75Z" fill="#FA5151" />
      <path d="M18 18L4.58 25.75A15.5 15.5 0 0 1 4.58 10.25Z" fill="#7D6BF2" />
      <path d="M18 18L4.58 10.25A15.5 15.5 0 0 1 18 2.5Z" fill="#10AEFF" />
      {/* Authentic White Aperture Shutter Blades */}
      <line x1="18" y1="12.2" x2="25.2" y2="3.2" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="23.0" y1="15.1" x2="34.2" y2="15.1" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="23.0" y1="20.9" x2="28.6" y2="30.8" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="18" y1="23.8" x2="10.8" y2="32.8" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="13.0" y1="20.9" x2="1.8" y2="20.9" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="13.0" y1="15.1" x2="7.4" y2="5.2" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
      <polygon
        points="18,12.2 23.0,15.1 23.0,20.9 18,23.8 13.0,20.9 13.0,15.1"
        fill="#FFFFFF"
      />
    </g>
  </svg>
);

const WechatShareIcon: React.FC = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    {/* Upper-left larger WeChat bubble */}
    <path
      d="M12.9 5.5C7.15 5.5 2.5 9.38 2.5 14.15C2.5 16.82 3.96 19.2 6.26 20.8L5.22 24.02L8.92 22.14C10.18 22.52 11.52 22.72 12.9 22.72C18.65 22.72 23.3 18.84 23.3 14.15C23.3 9.38 18.65 5.5 12.9 5.5Z"
      fill="#FFFFFF"
    />
    <circle cx="9.6" cy="12.5" r="1.35" fill="#07C160" />
    <circle cx="16.1" cy="12.5" r="1.35" fill="#07C160" />
    {/* Lower-right overlapping WeChat bubble */}
    <path
      d="M20.85 13.0C16.1 13.0 12.25 16.22 12.25 20.18C12.25 24.14 16.1 27.36 20.85 27.36C22.02 27.36 23.14 27.16 24.16 26.82L27.16 28.34L26.3 25.64C28.22 24.34 29.45 22.38 29.45 20.18C29.45 16.22 25.6 13.0 20.85 13.0Z"
      fill="#FFFFFF"
      stroke="#07C160"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <circle cx="18.15" cy="19.1" r="1.15" fill="#07C160" />
    <circle cx="23.55" cy="19.1" r="1.15" fill="#07C160" />
  </svg>
);

const QqFriendShareIcon: React.FC = () => (
  <svg width="31" height="31" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path
      d="M16 3.2C11.2 3.2 8.2 6.85 8.2 12.15C8.2 12.95 8.28 13.65 8.4 14.2C6.45 16.2 5.0 19.2 5.0 21.7C5.0 23.08 5.7 23.56 6.52 23.14C7.08 22.86 7.62 22.25 8.05 21.48C8.4 23.48 9.42 25.02 10.88 25.92C9.42 26.4 8.32 27.22 8.32 28.05C8.32 29.02 10.12 29.65 12.32 29.44C13.65 29.3 14.96 28.74 16 28.05C17.04 28.74 18.35 29.3 19.68 29.44C21.88 29.65 23.68 29.02 23.68 28.05C23.68 27.22 22.58 26.4 21.12 25.92C22.58 25.02 23.6 23.48 23.95 21.48C24.38 22.25 24.92 22.86 25.48 23.14C26.3 23.56 27.0 23.08 27.0 21.7C27.0 19.2 25.55 16.2 23.6 14.2C23.72 13.65 23.8 12.95 23.8 12.15C23.8 6.85 20.8 3.2 16 3.2Z"
      fill="#FFFFFF"
    />
  </svg>
);

const QzoneShareIcon: React.FC = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path
      d="M16 3.2L19.86 11.02L28.5 12.28L22.25 18.38L23.72 26.98L16 22.92L8.28 26.98L9.75 18.38L3.5 12.28L12.14 11.02L16 3.2Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d="M11.6 14.2H20.2L12.0 19.6H20.4"
      stroke="#F7BA1E"
      strokeWidth="2.1"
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
  const [analysisPeriod, setAnalysisPeriod] = useState<AnalysisPeriodKey>('近1年');
  const [shareMounted, setShareMounted] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [activeAnchorTab, setActiveAnchorTab] = useState<'净值' | '业绩' | '规则' | '档案'>('净值');
  const [showStickyTabs, setShowStickyTabs] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const perfSectionRef = useRef<HTMLElement>(null);
  const rulesSectionRef = useRef<HTMLElement>(null);
  const archiveSectionRef = useRef<HTMLElement>(null);
  const scrollLockTimerRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  const ANCHOR_TABS = ['净值', '业绩', '规则', '档案'] as const;

  const handleScrollViewport = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollTop, clientHeight, scrollHeight } = el;
    setShowStickyTabs(scrollTop > 48);

    if (isProgrammaticScrollRef.current) return;

    const perfTop = perfSectionRef.current?.offsetTop ?? 420;
    const rulesTop = rulesSectionRef.current?.offsetTop ?? 1200;
    const archiveTop = archiveSectionRef.current?.offsetTop ?? 1450;
    const probe = scrollTop + 78;

    if (scrollTop + clientHeight >= scrollHeight - 28 || probe >= archiveTop) {
      setActiveAnchorTab('档案');
    } else if (probe >= rulesTop) {
      setActiveAnchorTab('规则');
    } else if (probe >= perfTop) {
      setActiveAnchorTab('业绩');
    } else {
      setActiveAnchorTab('净值');
    }
  };

  const handleAnchorTabClick = (tab: (typeof ANCHOR_TABS)[number]) => {
    setActiveAnchorTab(tab);
    const el = scrollContainerRef.current;
    if (!el) return;

    isProgrammaticScrollRef.current = true;
    if (scrollLockTimerRef.current !== null) {
      window.clearTimeout(scrollLockTimerRef.current);
    }

    let targetTop = 0;
    if (tab === '业绩') {
      targetTop = Math.max(0, (perfSectionRef.current?.offsetTop ?? 420) - 10);
    } else if (tab === '规则') {
      targetTop = Math.max(0, (rulesSectionRef.current?.offsetTop ?? 1200) - 10);
    } else if (tab === '档案') {
      targetTop = Math.max(0, (archiveSectionRef.current?.offsetTop ?? 1450) - 10);
    }

    el.scrollTo({ top: targetTop, behavior: 'smooth' });
    scrollLockTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 520);
  };

  useEffect(() => {
    return () => {
      if (scrollLockTimerRef.current !== null) {
        window.clearTimeout(scrollLockTimerRef.current);
      }
    };
  }, []);

  const openShareSheet = () => {
    setShareMounted(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setShareOpen(true);
      });
    });
  };

  const closeShareSheet = () => {
    setShareOpen(false);
  };

  useEffect(() => {
    if (shareOpen || !shareMounted) return;
    const timer = window.setTimeout(() => setShareMounted(false), 300);
    return () => window.clearTimeout(timer);
  }, [shareOpen, shareMounted]);

  const chartSvgRef = useRef<SVGSVGElement>(null);
  const isDraggingRef = useRef(false);
  const movedRef = useRef(false);
  const prevPinnedIdxRef = useRef<number | null>(null);

  const profile: FundProfileData = useMemo(() => {
    const incomingCode = fundCode || '012924';
    const picked = WATCHLIST_PICKER_FUNDS.find((f) => f.code === incomingCode);

    if (picked) {
      const isPureEtf = picked.name.includes('ETF') && !picked.name.includes('联接');
      return {
        code: picked.code,
        name: fundName || picked.name,
        linkedFundCode: picked.code === '588170' ? '024419' : '021482',
        linkedFundName: picked.name.includes('联接')
          ? picked.name
          : `${picked.name}发起式联接A`,
        category: picked.category,
        riskLevel: picked.riskLevel,
        isEtf: isPureEtf,
        dayChange: picked.dayChangeSigned,
        dayChangeUp: picked.dayChangeNum >= 0,
        navDate: picked.date.slice(5), // '11-30'
        unitNav: picked.nav,
        accNav: picked.accNav,
        holderCountText: isPureEtf ? '超10万人持有' : undefined,
        scale: picked.scale || '14.86亿',
        foundedDate: picked.foundedDate || '2021-11-09',
        managerName: picked.managerName || '余广',
        managerTenure: picked.managerTenure || '2021-11-09-至今',
        managerReturn: picked.managerReturn || '-29.62%',
        managerBio:
          picked.managerBio ||
          '资深权益与QDII投资经理，注重产业周期景气度与优质龙头企业长期成长价值。',
        sinceInceptionReturn: picked.sinceInceptionReturn ?? -29.62,
        hs300Return: picked.hs300Return ?? -15.11,
        ytdReturn: picked.ytdReturn ?? '-11.40%',
        ytdUp: picked.ytdUp ?? false,
        purchaseFeeOriginal: picked.purchaseFeeOriginal || '1.50%',
        purchaseFeeDiscount: picked.purchaseFeeDiscount || '0.00%',
      };
    }

    const matched = ALL_FUNDS_LIST.find((f) => f.code === incomingCode);
    const resolvedName = fundName || matched?.name || REFERENCE_ETF_PROFILE.name;
    const isPureEtf = resolvedName.includes('ETF') && !resolvedName.includes('联接');

    return {
      ...REFERENCE_ETF_PROFILE,
      code: incomingCode,
      name: resolvedName,
      category: matched?.type || REFERENCE_ETF_PROFILE.category,
      riskLevel: matched?.riskLevel ? `${matched.riskLevel}R4` : '中高风险R4',
      isEtf: isPureEtf,
      unitNav: matched?.netValue || REFERENCE_ETF_PROFILE.unitNav,
      accNav: matched?.netValue || REFERENCE_ETF_PROFILE.accNav,
      holderCountText: isPureEtf ? '超10万人持有' : undefined,
      linkedFundCode: incomingCode === '588170' ? '024419' : '021482',
      linkedFundName: resolvedName.includes('联接')
        ? resolvedName
        : `${resolvedName}发起式联接A`,
    };
  }, [fundCode, fundName]);

  const inWatchlist = nav.isInWatchlist(profile.code);
  const cfg = useMemo(() => getPeriodConfig(profile, period), [profile, period]);
  const series = useMemo(() => buildSeries(profile, period, cfg), [profile, period, cfg]);

  const chartW = 300;
  const chartH = 192;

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
      const pad = (rawMax - rawMin || 0.08) * 0.16;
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

  const historyPerfRows = useMemo(() => {
    const base = [
      {
        period: '今年以来',
        fund: profile.ytdReturn,
        peer: '-6.84%',
        fundUp: profile.ytdUp,
        peerUp: false,
      },
      {
        period: '近1月',
        fund: profile.code === '012924' ? '+11.24%' : '+8.42%',
        peer: '+3.15%',
        fundUp: true,
        peerUp: true,
      },
      {
        period: '近1年',
        fund: profile.code === '012924' ? '-4.65%' : '+18.65%',
        peer: '+12.40%',
        fundUp: profile.code !== '012924',
        peerUp: true,
      },
      {
        period: '成立以来',
        fund: formatCompactPercent(profile.sinceInceptionReturn),
        peer: formatCompactPercent(profile.hs300Return),
        fundUp: profile.sinceInceptionReturn >= 0,
        peerUp: profile.hs300Return >= 0,
      },
    ];
    if (!showMoreHistory) return base;
    return [
      ...base,
      { period: '近3月', fund: '+6.82%', peer: '+4.12%', fundUp: true, peerUp: true },
      { period: '近6月', fund: '+14.35%', peer: '+7.65%', fundUp: true, peerUp: true },
    ];
  }, [profile, showMoreHistory]);

  const historyNavRows = useMemo(() => {
    const baseNav = parseFloat(profile.unitNav) || 1;
    const baseAcc = parseFloat(profile.accNav) || baseNav;
    return [
      {
        date: '2026-11-30',
        unit: profile.unitNav,
        acc: profile.accNav,
        change: profile.dayChange,
        up: profile.dayChangeUp,
      },
      {
        date: '2026-11-27',
        unit: (baseNav * 0.944).toFixed(4),
        acc: (baseAcc * 0.944).toFixed(4),
        change: '+1.42%',
        up: true,
      },
      {
        date: '2026-11-26',
        unit: (baseNav * 0.931).toFixed(4),
        acc: (baseAcc * 0.931).toFixed(4),
        change: '-0.85%',
        up: false,
      },
      {
        date: '2026-11-25',
        unit: (baseNav * 0.939).toFixed(4),
        acc: (baseAcc * 0.939).toFixed(4),
        change: '+2.06%',
        up: true,
      },
    ];
  }, [profile]);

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

  const handleShareChannel = (channel: string) => {
    closeShareSheet();
    nav.showToast(`已调起${channel}分享「${profile.name}」（原型演示）`, 'default');
  };

  const displayFundLegendVal = activePoint ? activePoint.fund : cfg.fundVal;
  const displayBenchLegendVal = activePoint ? activePoint.bench : cfg.benchVal;
  const displayHs300LegendVal = activePoint ? activePoint.hs300 : cfg.hs300Val;

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F5F6F8] overflow-hidden">
      {/* Top Vivid Crimson Header (#DC1D26) — 1:1 Reference Image 3 */}
      <header className="sticky top-0 z-30 h-[44px] bg-[#DC1D26] px-2 flex items-center justify-between text-white shrink-0">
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
          onClick={openShareSheet}
          aria-label="分享基金"
          className="w-10 h-10 flex items-center justify-center active:opacity-70 cursor-pointer"
        >
          <ShareCircleIcon />
        </button>
      </header>

      {/* Scroll-Triggered Sticky 4-Tab Bar (净值 | 业绩 | 规则 | 档案) — 1:1 Reference with Smooth Sliding Indicator */}
      <div
        className={`z-30 bg-[#DC1D26] text-white shrink-0 overflow-hidden transition-all duration-250 ease-out ${
          showStickyTabs ? 'h-[40px] opacity-100 shadow-[0_2px_6px_rgba(220,29,38,0.18)]' : 'h-0 opacity-0'
        }`}
      >
        <div className="relative h-[40px] grid grid-cols-4 items-center">
          {ANCHOR_TABS.map((tab) => {
            const active = activeAnchorTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleAnchorTabClick(tab)}
                className={`h-full flex items-center justify-center text-[15.5px] transition-opacity cursor-pointer ${
                  active ? 'font-semibold text-white' : 'font-normal text-white/90 active:opacity-75'
                }`}
              >
                {tab}
              </button>
            );
          })}
          {/* Smooth Sliding Pure-White Active Pill */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[3px] w-[26px] h-[3px] rounded-full bg-white transition-all duration-250 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{
              left: `calc(${ANCHOR_TABS.indexOf(activeAnchorTab) * 25 + 12.5}% - 13px)`,
            }}
          />
        </div>
      </div>

      {/* Main Scroll Viewport */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScrollViewport}
        className="flex-1 overflow-y-auto no-scrollbar pb-4 relative"
        onClick={() => {
          if (hoverIdx !== null) setHoverIdx(null);
        }}
      >
        {/* Top Crimson Hero Banner with Smooth Fade Behind Floating Metrics Card */}
        <div className="relative">
          <div
            className="px-3.5 pt-2.5 pb-[74px] text-white"
            style={{
              background:
                'linear-gradient(180deg, #DC1D26 0%, #DB1E27 52%, #E27A7F 75%, #EFC8C8 90%, #F5F6F8 100%)',
            }}
          >
            <div className="text-[13px] text-white/95 flex items-center gap-2 font-num">
              <span>{profile.code}</span>
              <span className="inline-block w-[1px] h-[9px] bg-white/55" />
              <span>{profile.category}</span>
              <span className="inline-block w-[1px] h-[9px] bg-white/55" />
              <span>{profile.riskLevel}</span>
            </div>
            <h2 className="mt-1.5 text-[20px] font-medium leading-[1.32] tracking-[-0.01em]">
              {profile.name}
            </h2>
          </div>

          {/* Floating White Key Metrics Card (1:1 Reference Image 3) */}
          <div className="mx-3 -mt-[58px] relative z-10 rounded-[12px] bg-white px-4 py-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
            <div className="grid grid-cols-[1.18fr_1fr_1fr] items-baseline">
              <div className="text-left">
                <div
                  className={`font-num text-[26px] font-semibold leading-none tracking-[-0.015em] ${
                    profile.dayChangeUp ? 'text-[#DE2622]' : 'text-[#25A76A]'
                  }`}
                >
                  {profile.dayChange}
                </div>
                <div className="mt-2 text-[12px] text-[#8E929B]">
                  日涨跌幅 <span className="font-num">{profile.navDate}</span>
                </div>
              </div>

              <div className="text-left pl-2">
                <div className="font-num text-[22px] font-semibold text-[#16171C] leading-none">
                  {profile.unitNav}
                </div>
                <div className="mt-2 text-[12px] text-[#8E929B]">单位净值</div>
              </div>

              <div className="text-left pl-2">
                <div className="font-num text-[22px] font-semibold text-[#16171C] leading-none">
                  {profile.accNav}
                </div>
                <div className="mt-2 text-[12px] text-[#8E929B]">累计净值</div>
              </div>
            </div>

            {profile.holderCountText && (
              <div className="mt-3.5 pt-2.5 border-t border-[#F1F2F4] flex items-center gap-1.5 text-[12.5px] text-[#7D818A]">
                <SolidHoldersIcon />
                <span>{profile.holderCountText}</span>
              </div>
            )}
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
                        ? 'text-[18.5px] text-[#16171C] font-semibold'
                        : 'text-[15.5px] text-[#33363F] font-normal'
                    }`}
                  >
                    {tab}
                    {active && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[26px] h-[3px] rounded-full bg-[#DC2228]" />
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

          {/* Series Legend Row — 2 Columns for Open-End Funds (1:1 Reference Image 3), 3 Columns for ETFs */}
          <div
            className={`mt-2.5 rounded-[8px] transition-colors duration-150 ${
              activePoint ? 'bg-[#FDF5F5] px-2.5 py-2.5' : 'bg-transparent px-1 py-1.5'
            }`}
          >
            {activePoint && (
              <div className="mb-2 font-num text-[13px] text-[#7D818A] leading-none">
                {activePoint.date}
              </div>
            )}

            <div className={`grid text-center ${profile.isEtf ? 'grid-cols-3' : 'grid-cols-2 px-3'}`}>
              <div>
                <div className="flex items-center justify-center gap-1.5 text-[14px] text-[#1A1B1E]">
                  <span className="w-[6px] h-[6px] rounded-[1px] bg-[#DC2228] shrink-0" />
                  <span>本基金</span>
                  <SolidInfoDot />
                </div>
                <div
                  className={`mt-1 font-num text-[14.5px] font-normal leading-tight ${
                    chartMode !== '业绩走势'
                      ? 'text-[#16171C]'
                      : displayFundLegendVal >= 0
                      ? 'text-[#DE2622]'
                      : 'text-[#25A76A]'
                  }`}
                >
                  {activePoint && chartMode !== '业绩走势'
                    ? chartMode === '单位净值'
                      ? activePoint.unitNav.toFixed(4)
                      : activePoint.accNav.toFixed(4)
                    : formatCompactPercent(displayFundLegendVal)}
                </div>
              </div>

              {profile.isEtf && (
                <div>
                  <div className="flex items-center justify-center gap-1 text-[13.5px] text-[#1A1B1E]">
                    <span className="w-[6px] h-[6px] rounded-[1px] bg-[#799DE9] shrink-0" />
                    <span>业绩基准</span>
                    <SolidInfoDot />
                  </div>
                  <div
                    className={`mt-1 font-num text-[14.5px] font-normal leading-tight ${
                      displayBenchLegendVal >= 0 ? 'text-[#DE2622]' : 'text-[#25A76A]'
                    }`}
                  >
                    {formatCompactPercent(displayBenchLegendVal)}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-center gap-1.5 text-[14px] text-[#1A1B1E]">
                  <span className="w-[6px] h-[6px] rounded-[1px] bg-[#B4B9C3] shrink-0" />
                  <span>沪深300</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#9FA4AE]" strokeWidth={1.8} />
                </div>
                <div
                  className={`mt-1 font-num text-[14.5px] font-normal leading-tight ${
                    displayHs300LegendVal >= 0 ? 'text-[#DE2622]' : 'text-[#25A76A]'
                  }`}
                >
                  {formatCompactPercent(displayHs300LegendVal)}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive SVG Chart */}
          <div className="mt-3 relative select-none">
            <div className="flex items-stretch">
              {/* Left Y-Axis Labels + Active Crimson Pill Tag */}
              <div className="relative w-[46px] flex flex-col justify-between py-0.5 text-[10px] font-num text-[#B0B4BC] shrink-0">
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
                    <span className="inline-block rounded-[3px] bg-[#DC1D26] px-1 py-[2px] font-num text-[9.5px] font-medium text-white leading-none whitespace-nowrap">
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
                  className="w-full h-[192px] touch-none cursor-crosshair overflow-visible"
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
                      <stop offset="0%" stopColor="#DE2D28" stopOpacity="0.22" />
                      <stop offset="68%" stopColor="#DE2D28" stopOpacity="0.05" />
                      <stop offset="100%" stopColor="#DE2D28" stopOpacity="0" />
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
                        stroke="#BDC2CC"
                        strokeWidth="1"
                        opacity="0.95"
                      />
                      {profile.isEtf && (
                        <path
                          d={benchPath}
                          fill="none"
                          stroke="#7C9FEA"
                          strokeWidth="1.05"
                          opacity="0.9"
                        />
                      )}
                    </>
                  )}

                  <path d={fundAreaPath} fill="url(#fundRedAreaExact)" />
                  <path
                    d={fundPath}
                    fill="none"
                    stroke="#DC2C28"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                  />

                  {chartMode === '业绩走势' && period === '成立来' && cfg.peakLabel && cfg.troughLabel && (
                    <>
                      <line
                        x1={peakPoint.x - 13}
                        y1={peakPoint.y}
                        x2={peakPoint.x}
                        y2={peakPoint.y}
                        stroke="#8E939D"
                        strokeWidth="0.85"
                      />
                      <text
                        x={peakPoint.x - 16}
                        y={peakPoint.y + 3}
                        textAnchor="end"
                        fontSize="9.5"
                        fill="#222429"
                        fontFamily="Barlow, sans-serif"
                      >
                        {cfg.peakLabel}
                      </text>

                      <line
                        x1={troughPoint.x}
                        y1={troughPoint.y}
                        x2={troughPoint.x + 12}
                        y2={troughPoint.y}
                        stroke="#8E939D"
                        strokeWidth="0.85"
                      />
                      <text
                        x={troughPoint.x + 15}
                        y={Math.min(chartH - 4, troughPoint.y + 3)}
                        fontSize="9.5"
                        fill="#222429"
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
                        stroke="#DC1D26"
                        strokeWidth="0.95"
                        strokeDasharray="3 2.5"
                      />
                      <line
                        x1="0"
                        y1={hoverY}
                        x2={chartW}
                        y2={hoverY}
                        stroke="#DC1D26"
                        strokeWidth="0.95"
                        strokeDasharray="3 2.5"
                      />
                      <circle cx={hoverX} cy={hoverY} r="6.5" fill="#DC1D26" fillOpacity="0.22" />
                      <circle cx={hoverX} cy={hoverY} r="2.8" fill="#DC1D26" />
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
                      <span className="inline-block rounded-[3px] bg-[#DC1D26] px-1.5 py-[2px] font-num text-[9.5px] font-medium text-white leading-none whitespace-nowrap">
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
                  className={`h-[35px] rounded-[4px] text-[13.5px] flex items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#FDF2F2] text-[#D82228] font-medium'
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

        {/* Section 2: 基金历史业绩 | 基金历史净值 (1:1 Reference Image 3) */}
        <section
          ref={perfSectionRef}
          className="mx-3 mt-3 rounded-[12px] bg-white px-4 pt-4 pb-3 shadow-[0_1px_8px_rgba(0,0,0,0.02)]"
        >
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
                      ? 'text-[18px] text-[#16171C] font-semibold'
                      : 'text-[15.5px] text-[#3C3F46] font-normal'
                  }`}
                >
                  {tab === '业绩' ? '基金历史业绩' : '基金历史净值'}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[26px] h-[3px] rounded-full bg-[#DC2228]" />
                  )}
                </button>
              );
            })}
          </div>

          {historyTab === '业绩' ? (
            <div className="mt-4">
              {profile.isEtf ? (
                <>
                  <div className="grid grid-cols-3 text-[13px] text-[#8E929B] pb-2">
                    <span>时间区间</span>
                    <span className="text-center">净值增长率</span>
                    <span className="text-right">同类平均</span>
                  </div>
                  <div className="divide-y divide-[#F5F6F8]">
                    {historyPerfRows.map((row) => (
                      <div key={row.period} className="grid grid-cols-3 py-2.5 text-[14.5px]">
                        <span className="text-[#26282E]">{row.period}</span>
                        <span
                          className={`text-center font-num font-medium ${
                            row.fundUp ? 'text-[#DE2622]' : 'text-[#25A76A]'
                          }`}
                        >
                          {row.fund}
                        </span>
                        <span
                          className={`text-right font-num font-medium ${
                            row.peerUp ? 'text-[#DE2622]' : 'text-[#25A76A]'
                          }`}
                        >
                          {row.peer}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 text-center text-[13.5px] text-[#8E929B] pb-2.5">
                    <span>时间区间</span>
                    <span>净值增长率</span>
                  </div>
                  <div className="divide-y divide-[#F5F6F8]">
                    {historyPerfRows.map((row) => (
                      <div key={row.period} className="grid grid-cols-2 text-center py-3 text-[15px]">
                        <span className="text-[#26282E] font-normal">{row.period}</span>
                        <span
                          className={`font-num font-medium ${
                            row.fundUp ? 'text-[#DE2622]' : 'text-[#25A76A]'
                          }`}
                        >
                          {row.fund}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <button
                type="button"
                onClick={() => setShowMoreHistory((v) => !v)}
                className="mt-1.5 w-full pt-1 text-center text-[12px] text-[#5C5F66] flex items-center justify-center gap-1 cursor-pointer active:opacity-70"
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
                {historyNavRows.map((row) => (
                  <div key={row.date} className="grid grid-cols-4 py-2.5 text-[13px] font-num">
                    <span className="text-[#555964]">{row.date}</span>
                    <span className="text-right text-[#1A1B1E]">{row.unit}</span>
                    <span className="text-right text-[#1A1B1E]">{row.acc}</span>
                    <span
                      className={`text-right font-medium ${
                        row.up ? 'text-[#DE2622]' : 'text-[#25A76A]'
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
              { label: '股票', val: '89.64%' },
              { label: '现金', val: '9.12%' },
              { label: '其他', val: '1.24%' },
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

          <div className="mt-3 rounded-[10px] bg-[#F7F8FA] p-2">
            <div className="px-1.5 pt-1 pb-1.5 text-[12px] text-[#7A7E86]">重仓股票</div>
            <div className="px-1.5 pb-2 grid grid-cols-[1.18fr_0.85fr_0.95fr_1fr] text-[11.5px] text-[#9FA2A9]">
              <span>股票简称</span>
              <span className="text-center">涨跌幅</span>
              <span className="text-center">净值占比</span>
              <span className="text-right">较上期</span>
            </div>

            <div className="space-y-[5px]">
              {visibleHoldings.map((stock, idx) => (
                <div
                  key={stock.name}
                  className="px-2.5 py-2.5 rounded-[6px] grid grid-cols-[1.18fr_0.85fr_0.95fr_1fr] items-center"
                  style={{
                    background: stock.up
                      ? 'linear-gradient(90deg, #FDF0F1 0%, #FDF6F7 48%, #F8F9FB 100%)'
                      : 'linear-gradient(90deg, #E8F8EE 0%, #F1FBF5 48%, #F8F9FB 100%)',
                  }}
                >
                  <div className="min-w-0 pr-1">
                    <div className="text-[15.5px] font-normal text-[#1E2024] leading-tight truncate">
                      {stock.name}
                    </div>
                    <span className="mt-1.5 inline-block text-[11px] text-[#666A73] border border-[#9DA1AA] rounded-[3px] px-1.5 py-[1px] leading-[1.25]">
                      {stock.industry}
                    </span>
                  </div>
                  <div
                    className={`text-center font-num text-[15.5px] font-normal ${
                      stock.up ? 'text-[#E53935]' : 'text-[#26B06C]'
                    }`}
                  >
                    {stock.change}
                  </div>
                  <div className="text-center font-num text-[15.5px] font-normal text-[#1E2024]">
                    {stock.weight}
                  </div>
                  <div className="text-right font-num text-[15.5px] font-normal text-[#1E2024] flex items-center justify-end gap-1.5">
                    {stock.deltaDir === 'up' && (
                      <GradientDeltaArrow direction="up" idSuffix={`${idx}`} />
                    )}
                    {stock.deltaDir === 'down' && (
                      <GradientDeltaArrow direction="down" idSuffix={`${idx}`} />
                    )}
                    <span>{stock.delta}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowMoreHoldings((v) => !v)}
              className="w-full pt-3 pb-1.5 bg-transparent text-[13.5px] text-[#7D818A] flex items-center justify-center gap-1 cursor-pointer active:opacity-70"
            >
              <span>{showMoreHoldings ? '收起' : '展开更多'}</span>
              {showMoreHoldings ? (
                <ChevronUp className="w-4 h-4 text-[#7D818A]" strokeWidth={1.6} />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#7D818A]" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </section>

        {/* Section 3B: 基金分析指标 (1:1 Reference Card with Multi-State Indicator Bars) */}
        <section className="mx-3 mt-3 rounded-[12px] bg-white px-4 pt-4 pb-3.5 shadow-[0_1px_8px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <h3 className="text-[17.5px] font-semibold text-[#16171C] leading-none">
                基金分析指标
              </h3>
              <span className="mx-2.5 inline-block w-[1px] h-[14px] bg-[#D6D8DE]" />
              <div className="flex items-center gap-2">
                {(['近1年', '近3年', '成立来'] as const).map((p) => {
                  const active = analysisPeriod === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setAnalysisPeriod(p)}
                      className={`text-[14px] leading-none transition-colors cursor-pointer ${
                        active
                          ? 'text-[#7B7F88] font-medium'
                          : 'text-[#B4B8C0] font-normal hover:text-[#7B7F88]'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const order: AnalysisPeriodKey[] = ['近1年', '近3年', '成立来'];
                const next = order[(order.indexOf(analysisPeriod) + 1) % order.length];
                setAnalysisPeriod(next);
              }}
              aria-label="切换分析指标区间"
              className="w-6 h-6 flex items-center justify-end text-[#8E929B] active:opacity-65 cursor-pointer"
            >
              <ChevronRight className="w-[17px] h-[17px]" strokeWidth={1.6} />
            </button>
          </div>

          <div className="mt-5 space-y-5">
            {ANALYSIS_METRICS_BY_PERIOD[analysisPeriod].map((metric) => {
              const barColor = INDICATOR_TONE_COLOR[metric.tone];
              const alignClass =
                metric.pointerPct >= 62
                  ? 'justify-end'
                  : metric.pointerPct <= 36
                  ? 'justify-start'
                  : 'justify-center';

              return (
                <div key={metric.key} className="flex items-center gap-3">
                  {/* Left Numeric Value + Sublabel */}
                  <div className="w-[106px] shrink-0 text-center">
                    <div className="font-num text-[24px] font-medium text-[#16171C] leading-none tracking-[-0.02em]">
                      {metric.value}
                    </div>
                    <button
                      type="button"
                      onClick={() => nav.showToast(metric.tip, 'default')}
                      className="mt-2 inline-flex items-center justify-center gap-1 text-[12px] text-[#8E929B] cursor-pointer active:opacity-70 whitespace-nowrap"
                    >
                      <span>{metric.label}</span>
                      <SolidInfoDot />
                    </button>
                  </div>

                  {/* Right Multi-Segment Bar + Callout + Pointer */}
                  <div className="flex-1 min-w-0">
                    <div className={`flex ${alignClass} text-[12px] text-[#1A1B1E] font-normal leading-tight whitespace-nowrap`}>
                      {metric.rankText}
                    </div>

                    {/* Colored Upward Triangle Pointer aligned to percentile */}
                    <div className="relative h-[8px] mt-0.5 mb-0.5">
                      <span
                        className="absolute bottom-0 -translate-x-1/2 w-0 h-0 border-l-[4px] border-r-[4px] border-b-[4.5px] border-l-transparent border-r-transparent transition-all duration-300"
                        style={{
                          left: `${Math.max(8, Math.min(92, metric.pointerPct))}%`,
                          borderBottomColor: barColor,
                        }}
                      />
                    </div>

                    {/* 4-Segment Horizontal Indicator Bar */}
                    <div className="grid grid-cols-4 gap-[3px] h-[6.5px]">
                      {[1, 2, 3, 4].map((seg) => {
                        const isFilled = seg <= metric.filledSegments;
                        const radiusClass =
                          seg === 1
                            ? 'rounded-l-full rounded-r-[1px]'
                            : seg === 4
                            ? 'rounded-r-full rounded-l-[1px]'
                            : 'rounded-[1px]';
                        return (
                          <span
                            key={seg}
                            className={`h-full transition-colors duration-300 ${radiusClass}`}
                            style={{
                              backgroundColor: isFilled ? barColor : '#EAECEF',
                            }}
                          />
                        );
                      })}
                    </div>

                    <div className="mt-1.5 flex items-center justify-between text-[12px] text-[#8E929B] leading-none">
                      <span>低</span>
                      <span>高</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-4 pt-1 text-[12px] text-[#8E929B] leading-[1.55]">
            基金分析指标同类基金采用银河证券二级分类为标准。（根据该分类标准，该基金为
            {profile.isEtf ? '被动指数ETF基金型' : '被动指数ETF联接基金型'}
            ），以{analysisPeriod}为统计区间，数据仅供参考。
          </p>
        </section>

        {/* Section 4: 交易信息 */}
        <section
          ref={rulesSectionRef}
          className="mx-3 mt-3 rounded-[12px] bg-white px-4 py-3.5 shadow-[0_1px_8px_rgba(0,0,0,0.02)]"
        >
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
              <span className="relative z-10 w-[7px] h-[7px] rounded-full bg-[#DC1D26]" />
              <span className="relative z-10 w-[7px] h-[7px] rounded-full bg-[#DC1D26]" />
              <span className="relative z-10 w-[7px] h-[7px] rounded-full bg-[#DC1D26]" />
            </div>
            <div className="mt-2 grid grid-cols-3 text-[11px] text-[#8E929B] font-num">
              <span className="text-left">今日15点前</span>
              <span className="text-center">12-01(周二)</span>
              <span className="text-right">12-02(周三)晚</span>
            </div>
          </div>
        </section>

        {/* Section 5: 基金档案 */}
        <section
          ref={archiveSectionRef}
          className="mx-3 mt-3 rounded-[12px] bg-white px-4 py-3.5 shadow-[0_1px_8px_rgba(0,0,0,0.02)]"
        >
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
              <div
                className={`font-num text-[14px] font-medium ${
                  profile.managerReturn.startsWith('-') ? 'text-[#25A76A]' : 'text-[#DE2622]'
                }`}
              >
                {profile.managerReturn}
              </div>
              <div className="mt-0.5 text-[11px] text-[#8E929B]">任期基金净值增长率</div>
            </div>
          </div>

          <div className="mt-3 rounded-[8px] bg-[#F7F8FA] px-3 py-2.5">
            <p className="text-[12px] text-[#7D818A] leading-[1.6] line-clamp-2 overflow-hidden text-ellipsis">
              {profile.managerBio}
            </p>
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

      {/* Sticky Bottom Section: 1:1 Reference Image 3 (Fee Promo Strip + 加入自选 | 定投 | 申购) */}
      <div className="sticky bottom-0 z-30 shrink-0 bg-white shadow-[0_-1px_8px_rgba(0,0,0,0.04)]">
        {!profile.isEtf && (
          <div
            className="h-[34px] px-4 flex items-center gap-4"
            style={{
              background:
                'linear-gradient(90deg, #FCE7E9 0%, #FDF1F2 45%, #FEF6F7 100%)',
            }}
          >
            <span className="text-[14.5px] font-bold italic text-[#DE1D24] tracking-tight shrink-0">
              直销更省钱
            </span>
            <div className="text-[13.5px] text-[#DE1D24] flex items-center gap-1.5">
              <span>申购费率</span>
              <span className="line-through text-[#2C2F36] font-num">
                {profile.purchaseFeeOriginal}
              </span>
              <span className="font-num font-medium text-[#DE1D24]">
                {profile.purchaseFeeDiscount}
              </span>
            </div>
          </div>
        )}

        <div className="h-[62px] px-3 flex items-center gap-2.5 bg-white">
          <button
            type="button"
            onClick={handleToggleWatchlist}
            className={`w-[62px] flex flex-col items-center justify-center gap-1.5 cursor-pointer active:opacity-70 shrink-0 ${
              inWatchlist ? 'text-[#DE1B24]' : 'text-[#16171C]'
            }`}
          >
            <span className="w-[19px] h-[19px] rounded-[3px] border-[1.6px] border-current flex items-center justify-center">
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

          {profile.isEtf ? (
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
              className="flex-1 h-[46px] rounded-[8px] bg-[#DE1B24] text-white text-[17px] font-medium active:opacity-90 cursor-pointer"
            >
              查看联接基金
            </button>
          ) : (
            <div className="flex-1 h-[46px] rounded-[8px] overflow-hidden grid grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  nav.triggerLoginGate('开启基金定投需先登录账号（金融安全边界模拟）')
                }
                className="h-full bg-[#F4F5F7] text-[#C0C3CA] text-[16.5px] font-medium flex items-center justify-center active:bg-[#ECEDF0] cursor-pointer"
              >
                定投
              </button>
              <button
                type="button"
                onClick={() =>
                  nav.triggerLoginGate('申购基金需先登录账号（金融安全边界模拟）')
                }
                className="h-full bg-[#DE1B24] text-white text-[16.5px] font-medium flex items-center justify-center active:opacity-90 cursor-pointer"
              >
                申购
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Share Bottom Sheet Modal — 1:1 Reference Image 4 (Portal into full phone viewport with smooth iOS slide transition & unified #F5F6F8 bottom indicator) */}
      {shareMounted &&
        (() => {
          const shareModal = (
            <div
              className={`pointer-events-auto absolute inset-0 z-50 flex flex-col justify-end transition-colors duration-300 ease-out ${
                shareOpen ? 'bg-black/42' : 'bg-black/0'
              }`}
              onClick={closeShareSheet}
            >
              <div
                className={`w-full rounded-t-[16px] bg-[#F5F6F8] pt-5 px-3.5 pb-4 lg:pb-0 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform ${
                  shareOpen ? 'translate-y-0' : 'translate-y-full'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-center text-[16.5px] font-medium text-[#1A1B1E] tracking-[0.01em]">
                  分享将跳转至
                </h3>

                <div className="mt-6 mb-6 grid grid-cols-4 gap-1 px-1">
                  {[
                    {
                      label: '朋友圈',
                      icon: <MomentsShareIcon />,
                      badgeClass: 'bg-white border border-[#EAECEF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]',
                    },
                    {
                      label: '微信好友',
                      icon: <WechatShareIcon />,
                      badgeClass: 'bg-[#07C160]',
                    },
                    {
                      label: 'QQ 好友',
                      icon: <QqFriendShareIcon />,
                      badgeClass: 'bg-[#12B7F5]',
                    },
                    {
                      label: 'QQ 空间',
                      icon: <QzoneShareIcon />,
                      badgeClass: 'bg-[#F7BA1E]',
                    },
                  ].map((ch) => (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={() => handleShareChannel(ch.label)}
                      className="flex flex-col items-center justify-center active:opacity-75 cursor-pointer"
                    >
                      <span
                        className={`w-[48px] h-[48px] rounded-full flex items-center justify-center ${ch.badgeClass}`}
                      >
                        {ch.icon}
                      </span>
                      <span className="mt-2.5 text-[12.5px] text-[#33363F] font-normal leading-none whitespace-nowrap">
                        {ch.label}
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={closeShareSheet}
                  className="w-full h-[46px] rounded-[8px] bg-white text-[16px] font-normal text-[#1A1B1E] flex items-center justify-center active:bg-[#FAFAFB] cursor-pointer"
                >
                  取消
                </button>

                {/* Seamless #F5F6F8 iOS Home Indicator Area matching Reference Image 4 */}
                <div
                  aria-hidden="true"
                  className="hidden lg:flex h-[34px] items-end justify-center pb-[8px] bg-[#F5F6F8] select-none"
                >
                  <div className="w-[134px] h-[5px] rounded-full bg-black" />
                </div>
              </div>
            </div>
          );

          const portalHost =
            typeof document !== 'undefined'
              ? document.getElementById('app-viewport-portal')
              : null;
          return portalHost ? createPortal(shareModal, portalHost) : shareModal;
        })()}
    </div>
  );
};
