import React, { useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronUp, Heart } from 'lucide-react';
import { INDEX_ROWS, MAJOR_INDICES } from '../data/appData';
import { NavActions } from '../types';

interface ConstituentRow {
  name: string;
  code: string;
  changePct: string;
  changeNum: number;
  price: string;
  weight: string;
  weightNum: number;
  weightTrend: 'up' | 'down';
  industry: string;
  turnover: string;
}

interface IndustrySlice {
  name: string;
  value: number;
  color: string;
}

interface IndexDetailData {
  name: string;
  code: string;
  price: string;
  changeAmt: string;
  changePct: string;
  isUp: boolean;
  volumeRatio: string;
  totalMcap: string;
  upCount: number;
  flatCount: number;
  downCount: number;
  peTtm: string;
  pb: string;
  mainNetInflow: string;
  inflowPositive: boolean;
  intradayVolume: string;
  intradayMaxVol: string;
  yPriceLabels: string[];
  yPctLabels: string[];
  intradaySeries: number[];
  history6mSeries: number[];
  history1ySeries: number[];
  historyAllSeries: number[];
  valuationLabel: '过高' | '偏高' | '适中' | '偏低' | '过低';
  valuationPercentileDesc: string;
  metrics: {
    PE: { v1: string; l1: string; v2: string; l2: string; v3: string; l3: string; yTicks: string[]; curve: number[] };
    PB: { v1: string; l1: string; v2: string; l2: string; v3: string; l3: string; yTicks: string[]; curve: number[] };
    PS: { v1: string; l1: string; v2: string; l2: string; v3: string; l3: string; yTicks: string[]; curve: number[] };
    DID: { v1: string; l1: string; v2: string; l2: string; v3: string; l3: string; yTicks: string[]; curve: number[] };
  };
  roeValue: string;
  roeYTicks: string[];
  roeCurve: number[];
  finance: {
    revenue: {
      periods: string[];
      bars: number[];
      barUnit: string;
      yoy: number[];
      leftTicks: string[];
      rightTicks: string[];
      barMax: number;
      barMin: number;
      yoyMax: number;
      yoyMin: number;
    };
    profit: {
      periods: string[];
      bars: number[];
      barUnit: string;
      yoy: number[];
      leftTicks: string[];
      rightTicks: string[];
      barMax: number;
      barMin: number;
      yoyMax: number;
      yoyMin: number;
    };
  };
  industryData: {
    weight: IndustrySlice[];
    revenue: IndustrySlice[];
    profit: IndustrySlice[];
  };
  profile: {
    intro: string;
    fullName: string;
    publisher: string;
    baseInfo: string;
    constituentSummary: string;
    relatedFundCount: string;
    relatedFundScale: string;
  };
  constituents: ConstituentRow[];
  mcapDist: {
    totalMcap: string;
    avgMcap: string;
    large: number;
    mid: number;
    small: number;
  };
}

const SSE_INTRADAY_SERIES = [
  42, 46, 38, 30, 34, 48, 53, 47, 45, 48, 52, 49, 46, 44, 48, 50, 47, 49, 53, 51,
  56, 58, 55, 59, 63, 61, 66, 68, 64, 67, 71, 74, 72, 79, 86, 82, 84, 78, 76, 73,
  71, 74, 72, 75, 73, 76, 74, 77, 75, 76, 74, 75, 76, 75, 77, 76,
];

const SSE_PE_CURVE = [
  38, 35, 39, 32, 26, 20, 14, 18, 22, 19, 15, 17, 25, 21, 18, 28, 31, 27, 23, 29,
  36, 33, 30, 34, 28, 24, 27, 32, 30, 26, 20, 17, 24, 30, 34, 31, 28, 33, 36, 32,
  29, 25, 22, 18, 21, 26, 23, 19, 24, 28, 35, 39, 44, 38, 42, 49, 45, 52, 48, 56,
  61, 58, 65, 62, 69, 76, 72, 81, 86, 79, 88, 92, 83, 85, 89, 82, 78, 86, 84, 79,
  74, 68, 75, 71, 66, 72, 70,
];

const SSE_ROE_CURVE = [
  84, 74, 80, 96, 98, 75, 71, 82, 76, 55, 29, 53, 64, 79, 77, 65, 63, 47, 45, 35,
  40, 24, 29, 14, 24, 18, 7, 17, 6,
];

const SSE_TOP_10: ConstituentRow[] = [
  { name: '长鑫科技', code: '688825.SH', changePct: '6.26%', changeNum: 6.26, price: '39.24', weight: '4.59%', weightNum: 4.59, weightTrend: 'up', industry: '--', turnover: '86.42亿' },
  { name: '农业银行', code: '601288.SH', changePct: '-3.44%', changeNum: -3.44, price: '7.59', weight: '3.92%', weightNum: 3.92, weightTrend: 'up', industry: '国有大型银...', turnover: '54.18亿' },
  { name: '工商银行', code: '601398.SH', changePct: '-2.09%', changeNum: -2.09, price: '8.91', weight: '3.87%', weightNum: 3.87, weightTrend: 'up', industry: '国有大型银...', turnover: '48.92亿' },
  { name: '中国石油', code: '601857.SH', changePct: '-1.60%', changeNum: -1.60, price: '12.31', weight: '3.68%', weightNum: 3.68, weightTrend: 'up', industry: '炼油化工', turnover: '31.76亿' },
  { name: '贵州茅台', code: '600519.SH', changePct: '-0.80%', changeNum: -0.80, price: '1460.57', weight: '2.86%', weightNum: 2.86, weightTrend: 'up', industry: '白酒III', turnover: '35.84亿' },
  { name: '中国银行', code: '601988.SH', changePct: '-2.59%', changeNum: -2.59, price: '7.14', weight: '2.78%', weightNum: 2.78, weightTrend: 'up', industry: '国有大型银...', turnover: '29.40亿' },
  { name: '中国神华', code: '601088.SH', changePct: '-2.69%', changeNum: -2.69, price: '49.49', weight: '1.56%', weightNum: 1.56, weightTrend: 'up', industry: '动力煤', turnover: '44.16亿' },
  { name: '招商银行', code: '600036.SH', changePct: '-1.71%', changeNum: -1.71, price: '41.85', weight: '1.48%', weightNum: 1.48, weightTrend: 'up', industry: '股份制银行III', turnover: '37.25亿' },
  { name: '工业富联', code: '601138.SH', changePct: '2.35%', changeNum: 2.35, price: '45.79', weight: '1.47%', weightNum: 1.47, weightTrend: 'down', industry: '消费电子零...', turnover: '62.90亿' },
  { name: '长江电力', code: '600900.SH', changePct: '-1.51%', changeNum: -1.51, price: '30.75', weight: '1.20%', weightNum: 1.20, weightTrend: 'up', industry: '水力发电', turnover: '26.53亿' },
];

const TECH_TOP_10: ConstituentRow[] = [
  { name: '北方华创', code: '002371.SZ', changePct: '8.42%', changeNum: 8.42, price: '428.60', weight: '14.82%', weightNum: 14.82, weightTrend: 'up', industry: '半导体设备', turnover: '78.34亿' },
  { name: '中微公司', code: '688012.SH', changePct: '7.95%', changeNum: 7.95, price: '216.40', weight: '12.64%', weightNum: 12.64, weightTrend: 'up', industry: '半导体设备', turnover: '64.20亿' },
  { name: '沪硅产业', code: '688126.SH', changePct: '6.84%', changeNum: 6.84, price: '24.85', weight: '8.15%', weightNum: 8.15, weightTrend: 'up', industry: '半导体材料', turnover: '32.15亿' },
  { name: '拓荆科技', code: '688072.SH', changePct: '7.18%', changeNum: 7.18, price: '188.90', weight: '7.46%', weightNum: 7.46, weightTrend: 'up', industry: '半导体设备', turnover: '29.88亿' },
  { name: '华海清科', code: '688120.SH', changePct: '6.52%', changeNum: 6.52, price: '176.20', weight: '6.92%', weightNum: 6.92, weightTrend: 'up', industry: '半导体设备', turnover: '26.40亿' },
  { name: '盛美上海', code: '688082.SH', changePct: '5.96%', changeNum: 5.96, price: '112.50', weight: '5.38%', weightNum: 5.38, weightTrend: 'up', industry: '半导体设备', turnover: '19.72亿' },
  { name: '安集科技', code: '688019.SH', changePct: '6.40%', changeNum: 6.40, price: '154.30', weight: '4.86%', weightNum: 4.86, weightTrend: 'up', industry: '半导体材料', turnover: '18.14亿' },
  { name: '雅克科技', code: '002409.SZ', changePct: '5.12%', changeNum: 5.12, price: '68.40', weight: '4.52%', weightNum: 4.52, weightTrend: 'down', industry: '电子化学品', turnover: '21.65亿' },
  { name: '南大光电', code: '300346.SZ', changePct: '5.78%', changeNum: 5.78, price: '43.18', weight: '4.11%', weightNum: 4.11, weightTrend: 'up', industry: '半导体材料', turnover: '24.30亿' },
  { name: '芯源微', code: '688037.SH', changePct: '7.34%', changeNum: 7.34, price: '96.75', weight: '3.85%', weightNum: 3.85, weightTrend: 'up', industry: '半导体设备', turnover: '17.92亿' },
];

function buildIndexDetailData(indexCode?: string): IndexDetailData {
  // Exact 1:1 preset matching reference screenshot for 上证指数 (000001.SH)
  if (!indexCode || indexCode === '000001.SH') {
    return {
      name: '上证指数',
      code: '000001.SH',
      price: '3651.17',
      changeAmt: '+44.68',
      changePct: '+1.24%',
      isUp: true,
      volumeRatio: '1.32',
      totalMcap: '64.04万亿',
      upCount: 1905,
      flatCount: 48,
      downCount: 407,
      peTtm: '15.90',
      pb: '1.41',
      mainNetInflow: '217.60亿',
      inflowPositive: true,
      intradayVolume: '9.20万手',
      intradayMaxVol: '2424.98万手',
      yPriceLabels: ['3676.83', '3641.66', '3606.49', '3571.32', '3536.15'],
      yPctLabels: ['1.95%', '0.97%', '0.00%', '-0.97%', '-1.95%'],
      intradaySeries: SSE_INTRADAY_SERIES,
      history6mSeries: [38, 41, 44, 42, 47, 51, 49, 54, 58, 56, 60, 65, 62, 68, 72, 70, 76, 80, 78, 84, 82, 87, 85, 89],
      history1ySeries: [28, 32, 35, 31, 38, 44, 41, 48, 52, 49, 55, 61, 58, 63, 68, 65, 71, 75, 72, 78, 82, 80, 86, 88],
      historyAllSeries: [12, 18, 26, 22, 35, 48, 32, 40, 44, 38, 54, 62, 51, 58, 64, 59, 68, 74, 70, 77, 82, 79, 85, 88],
      valuationLabel: '偏高',
      valuationPercentileDesc: '比过去5年22.28%时间低',
      metrics: {
        PE: {
          v1: '15.90',
          l1: 'PE(11-27)',
          v2: '77.72%',
          l2: 'PE百分位',
          v3: '-28.46',
          l3: 'PEG(11-27)',
          yTicks: ['17.94', '16.26', '14.58', '12.89', '11.21'],
          curve: SSE_PE_CURVE,
        },
        PB: {
          v1: '1.41',
          l1: 'PB(11-27)',
          v2: '54.18%',
          l2: 'PB百分位',
          v3: '8.17%',
          l3: 'ROE(TTM)',
          yTicks: ['1.78', '1.60', '1.42', '1.24', '1.06'],
          curve: SSE_PE_CURVE.map((v) => Math.max(12, Math.min(88, v * 0.82 + 8))),
        },
        PS: {
          v1: '1.22',
          l1: 'PS(11-27)',
          v2: '61.40%',
          l2: 'PS百分位',
          v3: '1.14',
          l3: '近5年中位',
          yTicks: ['1.52', '1.36', '1.20', '1.04', '0.88'],
          curve: SSE_PE_CURVE.map((v) => Math.max(15, Math.min(86, v * 0.86 + 6))),
        },
        DID: {
          v1: '2.68%',
          l1: '股息率(11-27)',
          v2: '68.90%',
          l2: '股息百分位',
          v3: '2.45%',
          l3: '近5年均值',
          yTicks: ['3.40%', '2.95%', '2.50%', '2.05%', '1.60%'],
          curve: SSE_PE_CURVE.map((v) => Math.max(18, Math.min(86, 100 - v * 0.72))),
        },
      },
      roeValue: '8.17%',
      roeYTicks: ['11.29%', '10.50%', '9.71%', '8.91%', '8.12%'],
      roeCurve: SSE_ROE_CURVE,
      finance: {
        revenue: {
          periods: ['2022年报', '2023年报', '2024年报', '2025年报', '2026三季报'],
          bars: [49.77, 51.26, 50.71, 50.76, 38.57],
          barUnit: '万亿',
          yoy: [9.89, 2.98, -1.06, 0.09, 3.22],
          leftTicks: ['56.75万亿', '37.83万亿', '18.92万亿', '0', '-18.92万亿'],
          rightTicks: ['10.95%', '7.30%', '3.65%', '0%', '-3.65%'],
          barMax: 56.75,
          barMin: -18.92,
          yoyMax: 10.95,
          yoyMin: -3.65,
        },
        profit: {
          periods: ['2022年报', '2023年报', '2024年报', '2025年报', '2026三季报'],
          bars: [4.62, 4.71, 4.86, 5.12, 4.08],
          barUnit: '万亿',
          yoy: [4.12, 1.95, 3.18, 5.35, 6.24],
          leftTicks: ['6.00万亿', '4.00万亿', '2.00万亿', '0', '-2.00万亿'],
          rightTicks: ['9.00%', '6.00%', '3.00%', '0%', '-3.00%'],
          barMax: 6.0,
          barMin: -2.0,
          yoyMax: 9.0,
          yoyMin: -3.0,
        },
      },
      industryData: {
        weight: [
          { name: '其他', value: 30.67, color: '#2B6CF6' },
          { name: '银行', value: 18.76, color: '#3CC17B' },
          { name: '电子', value: 9.81, color: '#95D652' },
          { name: '非银金融', value: 6.51, color: '#F5D248' },
          { name: '石油石化', value: 5.54, color: '#F2993D' },
          { name: '食品饮料', value: 5.12, color: '#EB655D' },
          { name: '电力设备', value: 4.85, color: '#F0729B' },
          { name: '公用事业', value: 4.62, color: '#A370F7' },
          { name: '煤炭', value: 4.38, color: '#47B5FF' },
          { name: '医药生物', value: 5.14, color: '#5AD8A6' },
          { name: '通信', value: 4.60, color: '#F6BD16' },
        ],
        revenue: [
          { name: '其他', value: 28.45, color: '#2B6CF6' },
          { name: '石油石化', value: 19.32, color: '#3CC17B' },
          { name: '建筑装饰', value: 14.18, color: '#95D652' },
          { name: '银行', value: 12.64, color: '#F5D248' },
          { name: '非银金融', value: 8.91, color: '#F2993D' },
          { name: '电子', value: 6.40, color: '#EB655D' },
          { name: '煤炭', value: 5.20, color: '#F0729B' },
          { name: '通信', value: 4.90, color: '#A370F7' },
        ],
        profit: [
          { name: '银行', value: 39.84, color: '#2B6CF6' },
          { name: '其他', value: 21.15, color: '#3CC17B' },
          { name: '非银金融', value: 11.42, color: '#95D652' },
          { name: '石油石化', value: 8.76, color: '#F5D248' },
          { name: '食品饮料', value: 6.83, color: '#F2993D' },
          { name: '煤炭', value: 6.45, color: '#EB655D' },
          { name: '公用事业', value: 5.55, color: '#F0729B' },
        ],
      },
      profile: {
        intro:
          '上证综合指数由在上海证券交易所上市的符合条件的股票与存托凭证组成样本，反映上海证券交易所上市公司的整体表现。',
        fullName: '上证综合指数',
        publisher: '中证指数有限公司',
        baseInfo: '1990-12-19 | 100',
        constituentSummary: '2239 (总市值: 75.83万亿)',
        relatedFundCount: '32只 (ETF: 9只 | 场外: 23只)',
        relatedFundScale: 'ETF: 272.88亿 | 场外: 48.00亿',
      },
      constituents: SSE_TOP_10,
      mcapDist: {
        totalMcap: '76.02万亿',
        avgMcap: '345.69亿',
        large: 205,
        mid: 632,
        small: 1362,
      },
    };
  }

  // Resolve any other clicked index from MAJOR_INDICES or INDEX_ROWS
  const major = MAJOR_INDICES.find((m) => m.code === indexCode);
  const row = INDEX_ROWS.find((r) => r.code === indexCode);

  const name = row?.name || major?.name || '指数行情';
  const code = row?.code || major?.code || indexCode;
  const priceNum = parseFloat(row?.lastPrice || major?.lastPrice || '2480.50');
  const changePctStr = row?.changePercent || major?.changePercent || '+1.25%';
  const changePctNum = parseFloat(changePctStr.replace('%', ''));
  const isUp = changePctNum >= 0;
  const prevClose = priceNum / (1 + changePctNum / 100);
  const changeAmtVal = priceNum - prevClose;
  const changeAmtStr = `${changeAmtVal >= 0 ? '+' : ''}${changeAmtVal.toFixed(2)}`;

  const maxSpan = Math.max(Math.abs(changePctNum) * 1.45, 2.0);
  const yPriceLabels = [
    (prevClose * (1 + maxSpan / 100)).toFixed(2),
    (prevClose * (1 + maxSpan / 200)).toFixed(2),
    prevClose.toFixed(2),
    (prevClose * (1 - maxSpan / 200)).toFixed(2),
    (prevClose * (1 - maxSpan / 100)).toFixed(2),
  ];
  const yPctLabels = [
    `${maxSpan.toFixed(2)}%`,
    `${(maxSpan / 2).toFixed(2)}%`,
    '0.00%',
    `-${(maxSpan / 2).toFixed(2)}%`,
    `-${maxSpan.toFixed(2)}%`,
  ];

  const isTech =
    code.includes('931743') ||
    code.includes('950125') ||
    code.includes('980017') ||
    code.includes('000688') ||
    code.includes('000698') ||
    code.includes('931079') ||
    code.includes('930851') ||
    row?.category === '科技';

  const peVal = parseFloat(row?.pe || (isTech ? '52.40' : '16.85'));
  const pePctVal = parseFloat((row?.pePercentile || '42.60%').replace('%', ''));
  const pbVal = parseFloat(row?.pb || (isTech ? '4.85' : '1.96'));
  const pbPctVal = row?.pbPercentile || '46.20%';
  const pegVal = row?.peg || '1.18';
  const valLabel = (row?.valuationLabel || (pePctVal > 70 ? '偏高' : pePctVal < 30 ? '过低' : '适中')) as
    | '过高'
    | '偏高'
    | '适中'
    | '偏低'
    | '过低';

  const peTop = (peVal * 1.24).toFixed(2);
  const pe2 = (peVal * 1.12).toFixed(2);
  const peMid = peVal.toFixed(2);
  const pe4 = (peVal * 0.88).toFixed(2);
  const peBot = (peVal * 0.76).toFixed(2);

  return {
    name,
    code,
    price: priceNum.toFixed(2),
    changeAmt: changeAmtStr,
    changePct: changePctStr,
    isUp,
    volumeRatio: isUp ? '1.46' : '0.88',
    totalMcap: isTech ? '4.86万亿' : '18.62万亿',
    upCount: isTech ? 44 : 246,
    flatCount: isTech ? 1 : 9,
    downCount: isTech ? 5 : 45,
    peTtm: peVal.toFixed(2),
    pb: pbVal.toFixed(2),
    mainNetInflow: isUp ? (isTech ? '42.80亿' : '96.45亿') : '-18.30亿',
    inflowPositive: isUp,
    intradayVolume: isTech ? '4.68万手' : '7.85万手',
    intradayMaxVol: isTech ? '862.40万手' : '1528.60万手',
    yPriceLabels,
    yPctLabels,
    intradaySeries: isUp
      ? SSE_INTRADAY_SERIES.map((v, idx) => Math.max(18, Math.min(92, v + Math.sin(idx * 0.5) * 6)))
      : SSE_INTRADAY_SERIES.map((v, idx) => Math.max(15, Math.min(85, 92 - v + Math.cos(idx * 0.4) * 5))),
    history6mSeries: [32, 36, 39, 44, 40, 48, 53, 50, 58, 62, 60, 66, 71, 69, 74, 79, 76, 82, 85, 81, 88, 91, 87, 92],
    history1ySeries: [26, 30, 34, 38, 35, 42, 46, 44, 52, 56, 54, 60, 64, 68, 66, 72, 76, 73, 79, 84, 80, 86, 89, 90],
    historyAllSeries: [18, 24, 31, 28, 39, 46, 38, 45, 52, 49, 58, 64, 59, 66, 72, 68, 75, 80, 77, 83, 86, 82, 88, 91],
    valuationLabel: valLabel,
    valuationPercentileDesc: `比过去5年${(100 - pePctVal).toFixed(2)}%时间低`,
    metrics: {
      PE: {
        v1: peVal.toFixed(2),
        l1: 'PE(11-27)',
        v2: `${pePctVal.toFixed(2)}%`,
        l2: 'PE百分位',
        v3: pegVal,
        l3: 'PEG(11-27)',
        yTicks: [peTop, pe2, peMid, pe4, peBot],
        curve: pePctVal < 30 ? SSE_PE_CURVE.map((v) => Math.max(10, Math.min(82, 95 - v))) : SSE_PE_CURVE,
      },
      PB: {
        v1: pbVal.toFixed(2),
        l1: 'PB(11-27)',
        v2: pbPctVal,
        l2: 'PB百分位',
        v3: isTech ? '11.84%' : '9.62%',
        l3: 'ROE(TTM)',
        yTicks: [
          (pbVal * 1.28).toFixed(2),
          (pbVal * 1.14).toFixed(2),
          pbVal.toFixed(2),
          (pbVal * 0.86).toFixed(2),
          (pbVal * 0.72).toFixed(2),
        ],
        curve: SSE_PE_CURVE.map((v) => Math.max(14, Math.min(86, v * 0.8 + 10))),
      },
      PS: {
        v1: (pbVal * 1.35).toFixed(2),
        l1: 'PS(11-27)',
        v2: '48.20%',
        l2: 'PS百分位',
        v3: (pbVal * 1.22).toFixed(2),
        l3: '近5年中位',
        yTicks: ['6.40', '5.20', '4.00', '2.80', '1.60'],
        curve: SSE_PE_CURVE.map((v) => Math.max(15, Math.min(85, v * 0.84 + 8))),
      },
      DID: {
        v1: isTech ? '0.68%' : '2.14%',
        l1: '股息率(11-27)',
        v2: '62.50%',
        l2: '股息百分位',
        v3: isTech ? '0.54%' : '1.98%',
        l3: '近5年均值',
        yTicks: ['3.20%', '2.50%', '1.80%', '1.10%', '0.40%'],
        curve: SSE_PE_CURVE.map((v) => Math.max(16, Math.min(86, 98 - v * 0.7))),
      },
    },
    roeValue: isTech ? '11.84%' : '9.62%',
    roeYTicks: ['14.20%', '12.60%', '11.00%', '9.40%', '7.80%'],
    roeCurve: SSE_ROE_CURVE.map((v, i) => Math.max(12, Math.min(92, v + (i % 3) * 3))),
    finance: {
      revenue: isTech
        ? {
            periods: ['2022年报', '2023年报', '2024年报', '2025年报', '2026三季报'],
            bars: [1842, 2126, 2580, 3145, 2690],
            barUnit: '亿',
            yoy: [18.42, 15.42, 21.35, 21.9, 24.68],
            leftTicks: ['3600亿', '2400亿', '1200亿', '0', '-1200亿'],
            rightTicks: ['30.00%', '20.00%', '10.00%', '0%', '-10.00%'],
            barMax: 3600,
            barMin: -1200,
            yoyMax: 30,
            yoyMin: -10,
          }
        : {
            periods: ['2022年报', '2023年报', '2024年报', '2025年报', '2026三季报'],
            bars: [18.45, 19.62, 20.14, 21.08, 16.42],
            barUnit: '万亿',
            yoy: [8.64, 6.34, 2.65, 4.67, 5.18],
            leftTicks: ['24.00万亿', '16.00万亿', '8.00万亿', '0', '-8.00万亿'],
            rightTicks: ['12.00%', '8.00%', '4.00%', '0%', '-4.00%'],
            barMax: 24,
            barMin: -8,
            yoyMax: 12,
            yoyMin: -4,
          },
      profit: isTech
        ? {
            periods: ['2022年报', '2023年报', '2024年报', '2025年报', '2026三季报'],
            bars: [216, 268, 342, 428, 366],
            barUnit: '亿',
            yoy: [22.15, 24.07, 27.61, 25.15, 29.4],
            leftTicks: ['480亿', '320亿', '160亿', '0', '-160亿'],
            rightTicks: ['36.00%', '24.00%', '12.00%', '0%', '-12.00%'],
            barMax: 480,
            barMin: -160,
            yoyMax: 36,
            yoyMin: -12,
          }
        : {
            periods: ['2022年报', '2023年报', '2024年报', '2025年报', '2026三季报'],
            bars: [1.82, 1.94, 2.08, 2.26, 1.78],
            barUnit: '万亿',
            yoy: [5.4, 6.59, 7.22, 8.65, 7.92],
            leftTicks: ['2.70万亿', '1.80万亿', '0.90万亿', '0', '-0.90万亿'],
            rightTicks: ['12.00%', '8.00%', '4.00%', '0%', '-4.00%'],
            barMax: 2.7,
            barMin: -0.9,
            yoyMax: 12,
            yoyMin: -4,
          },
    },
    industryData: isTech
      ? {
          weight: [
            { name: '半导体设备', value: 48.24, color: '#2B6CF6' },
            { name: '半导体材料', value: 24.62, color: '#3CC17B' },
            { name: '电子化学品', value: 11.85, color: '#95D652' },
            { name: '集成电路封测', value: 8.46, color: '#F5D248' },
            { name: '其他', value: 6.83, color: '#F2993D' },
          ],
          revenue: [
            { name: '半导体设备', value: 44.10, color: '#2B6CF6' },
            { name: '半导体材料', value: 26.85, color: '#3CC17B' },
            { name: '电子化学品', value: 13.40, color: '#95D652' },
            { name: '集成电路封测', value: 9.55, color: '#F5D248' },
            { name: '其他', value: 6.10, color: '#F2993D' },
          ],
          profit: [
            { name: '半导体设备', value: 52.60, color: '#2B6CF6' },
            { name: '半导体材料', value: 21.40, color: '#3CC17B' },
            { name: '电子化学品', value: 12.15, color: '#95D652' },
            { name: '集成电路封测', value: 7.95, color: '#F5D248' },
            { name: '其他', value: 5.90, color: '#F2993D' },
          ],
        }
      : {
          weight: [
            { name: '电子', value: 24.80, color: '#2B6CF6' },
            { name: '电力设备', value: 18.35, color: '#3CC17B' },
            { name: '医药生物', value: 14.12, color: '#95D652' },
            { name: '机械设备', value: 11.48, color: '#F5D248' },
            { name: '其他', value: 31.25, color: '#F2993D' },
          ],
          revenue: [
            { name: '电子', value: 22.10, color: '#2B6CF6' },
            { name: '电力设备', value: 19.60, color: '#3CC17B' },
            { name: '机械设备', value: 15.20, color: '#95D652' },
            { name: '医药生物', value: 11.80, color: '#F5D248' },
            { name: '其他', value: 31.30, color: '#F2993D' },
          ],
          profit: [
            { name: '电力设备', value: 26.40, color: '#2B6CF6' },
            { name: '电子', value: 21.90, color: '#3CC17B' },
            { name: '医药生物', value: 16.50, color: '#95D652' },
            { name: '机械设备', value: 12.10, color: '#F5D248' },
            { name: '其他', value: 23.10, color: '#F2993D' },
          ],
        },
    profile: {
      intro: `${name}选取沪深市场中符合该主题或板块核心业务特征的代表性上市公司证券作为指数样本，反映对应领域上市公司的整体市场表现。`,
      fullName: `${name}指数`,
      publisher: code.endsWith('.HI') ? '恒生指数有限公司' : '中证指数有限公司',
      baseInfo: isTech ? '2018-12-28 | 1000' : '2010-06-01 | 1000',
      constituentSummary: isTech ? '50 (总市值: 4.86万亿)' : '300 (总市值: 18.62万亿)',
      relatedFundCount: isTech ? '14只 (ETF: 6只 | 场外: 8只)' : '26只 (ETF: 10只 | 场外: 16只)',
      relatedFundScale: isTech ? 'ETF: 148.60亿 | 场外: 36.20亿' : 'ETF: 216.40亿 | 场外: 64.50亿',
    },
    constituents: isTech ? TECH_TOP_10 : SSE_TOP_10,
    mcapDist: isTech
      ? { totalMcap: '4.86万亿', avgMcap: '972.40亿', large: 18, mid: 22, small: 10 }
      : { totalMcap: '18.62万亿', avgMcap: '620.67亿', large: 86, mid: 142, small: 72 },
  };
}

const OrangeMegaphoneIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0 mt-[2px]">
    <path
      d="M3.2 8.2C2.54 8.2 2 8.74 2 9.4V10.8C2 11.46 2.54 12 3.2 12H4.8L6.2 15.2C6.45 15.72 7.12 15.88 7.58 15.54L8.2 15.08C8.55 14.82 8.68 14.34 8.5 13.94L7.7 12H8.4L14.1 14.7C14.78 15.02 15.56 14.52 15.56 13.78V6.42C15.56 5.68 14.78 5.18 14.1 5.5L8.4 8.2H3.2Z"
      fill="#F59B1A"
    />
    <path d="M17.2 7.6C17.85 8.35 18.2 9.2 18.2 10.1C18.2 11 17.85 11.85 17.2 12.6" stroke="#F59B1A" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const InfoCircleBtn: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="查看指标说明"
    className="w-[13px] h-[13px] rounded-full bg-[#D2D4D9] text-white text-[9px] font-normal flex items-center justify-center leading-none shrink-0 cursor-pointer active:opacity-75"
  >
    i
  </button>
);

const SortArrows: React.FC<{ active?: 'asc' | 'desc' | 'none' }> = ({ active = 'none' }) => (
  <span className="inline-flex flex-col items-center justify-center gap-[1.5px] ml-0.5 shrink-0" aria-hidden="true">
    <svg width="5.5" height="3.5" viewBox="0 0 6 4" fill="none">
      <path d="M3 0L6 4H0L3 0Z" fill={active === 'asc' ? '#E35B2B' : '#C8CACF'} />
    </svg>
    <svg width="5.5" height="3.5" viewBox="0 0 6 4" fill="none">
      <path d="M3 4L0 0H6L3 4Z" fill={active === 'desc' ? '#E35B2B' : '#C8CACF'} />
    </svg>
  </span>
);

export interface IntradayHoverPoint {
  dateTime: string;
  price: string;
  changeAmt: string;
  changePct: string;
  isUp: boolean;
  volume: string;
  turnover: string;
}

/* 1. Intraday / History Area + Volume Bar Chart with Interactive Click/Drag Crosshair (图1) */
const IntradayAndVolumeChart: React.FC<{
  data: IndexDetailData;
  period: '分时' | '近6月' | '近1年' | '上市来';
  activeIdx: number | null;
  onSelectPoint: (idx: number | null, info: IntradayHoverPoint | null) => void;
}> = ({ data, period, activeIdx, onSelectPoint }) => {
  const isIntraday = period === '分时';
  const series =
    period === '分时'
      ? data.intradaySeries
      : period === '近6月'
      ? data.history6mSeries
      : period === '近1年'
      ? data.history1ySeries
      : data.historyAllSeries;

  const width = 344;
  const height = 148;
  const plotEndRatio = isIntraday ? 0.77 : 0.98;
  const plotWidth = width * plotEndRatio;
  const min = Math.min(...series) - 10;
  const max = Math.max(...series) + 10;
  const range = max - min || 1;

  const coords = series.map((v, i) => {
    const x = (i / (series.length - 1)) * plotWidth;
    const y = height - 10 - ((v - min) / range) * (height - 20);
    return { x, y, v };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPoints = `0,${height} ${polylinePoints} ${coords[coords.length - 1].x.toFixed(1)},${height}`;
  const lastPt = coords[coords.length - 1];

  const xAxisLabels = isIntraday
    ? ['09:30', '11:30', '15:00']
    : period === '近6月'
    ? ['2026-06-01', '2026-09-01', '2026-11-30']
    : period === '近1年'
    ? ['2025-11-30', '2026-05-30', '2026-11-30']
    : ['2021-11-30', '2024-05-30', '2026-11-30'];

  const volumeBars = useMemo(() => {
    const count = isIntraday ? 86 : 72;
    return Array.from({ length: count }, (_, i) => {
      let h = 4 + ((i * 17) % 9);
      if (i === 0) h = 34;
      else if (i === 1) h = 24;
      else if (i === 2) h = 18;
      else if (i === 3) h = 14;
      else if (i < 10) h = 10 + (10 - i) * 0.9;
      else if (i === 56) h = 16;
      else if (i === 57) h = 12;
      else if (i > 48 && i < 62) h = 6 + ((i * 7) % 7);
      const isRed = i % 3 !== 1;
      return { h, isRed };
    });
  }, [isIntraday]);

  const computeHoverInfo = (idx: number): IntradayHoverPoint => {
    const prevClose = parseFloat(data.yPriceLabels[2]) || parseFloat(data.price);
    const highY = parseFloat(data.yPriceLabels[0]) || prevClose * 1.03;
    const lowY = parseFloat(data.yPriceLabels[4]) || prevClose * 0.97;
    const ratio = (coords[idx].v - min) / range;
    const ptPrice = lowY + ratio * (highY - lowY);
    const diff = ptPrice - prevClose;
    const pct = (diff / prevClose) * 100;

    let dateTime = '2026-11-30  13:09';
    if (isIntraday) {
      const totalMins = Math.round((idx / (series.length - 1)) * 214); // 09:30 to ~14:21
      let minsFrom930 = totalMins;
      let hour = 9;
      let minClock = 30 + minsFrom930;
      if (minClock >= 120) {
        // Afternoon session starting 13:00
        const afterMins = minClock - 120;
        hour = 13 + Math.floor(afterMins / 60);
        minClock = afterMins % 60;
      } else {
        hour = 9 + Math.floor(minClock / 60);
        minClock = minClock % 60;
      }
      const pad = (n: number) => String(n).padStart(2, '0');
      dateTime = `2026-11-30  ${pad(hour)}:${pad(minClock)}`;
    } else {
      const dayNum = 1 + (idx % 28);
      const monthNum = 1 + ((idx * 2) % 11);
      dateTime = `2026-${String(monthNum).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
    }

    const volNum = (1.4 + ((idx * 7) % 24) * 0.28).toFixed(2);
    const amtNum = (0.95 + ((idx * 11) % 22) * 0.14).toFixed(2);

    return {
      dateTime,
      price: ptPrice.toFixed(2),
      changeAmt: `${diff >= 0 ? '+' : ''}${diff.toFixed(2)}`,
      changePct: `${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%`,
      isUp: diff >= 0,
      volume: `${volNum}万`,
      turnover: `${amtNum}亿`,
    };
  };

  const handleChartPointer = (e: React.PointerEvent<HTMLDivElement>, isToggleClick = false) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const maxPx = rect.width * plotEndRatio;
    const clampedRatio = Math.max(0, Math.min(1, relX / Math.max(1, maxPx)));
    const idx = Math.round(clampedRatio * (series.length - 1));
    if (isToggleClick && activeIdx !== null && Math.abs(activeIdx - idx) <= 2) {
      onSelectPoint(null, null);
      return;
    }
    onSelectPoint(idx, computeHoverInfo(idx));
  };

  const selectedPt = activeIdx !== null ? coords[Math.min(activeIdx, coords.length - 1)] : null;
  const selectedXPercent = selectedPt ? (selectedPt.x / width) * 100 : null;
  const gradId = `idx-intraday-grad-${data.code.replace(/[^a-zA-Z0-9]/g, '')}-${period}`;

  return (
    <div>
      {/* Interactive Main Line/Area Chart */}
      <div
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          handleChartPointer(e, true);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === 'touch') {
            handleChartPointer(e, false);
          }
        }}
        className="relative mx-3 mt-1 border-t border-b border-[#F2F3F5] touch-pan-y select-none cursor-crosshair"
      >
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[148px] block overflow-visible">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4A89F3" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#4A89F3" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((r) => (
            <line
              key={r}
              x1="0"
              y1={height * r}
              x2={width}
              y2={height * r}
              stroke="#F2F3F5"
              strokeWidth="0.8"
            />
          ))}
          {[0.25, 0.5, 0.75].map((r) => (
            <line
              key={r}
              x1={width * r}
              y1="0"
              x2={width * r}
              y2={height}
              stroke="#F5F6F8"
              strokeWidth="0.8"
            />
          ))}

          <polygon points={areaPoints} fill={`url(#${gradId})`} />
          <polyline
            fill="none"
            stroke="#4282F2"
            strokeWidth="1.25"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={polylinePoints}
          />

          {/* Current Price Dashed Reference Line + Pulsing Dot */}
          {isIntraday && (
            <>
              <line
                x1="0"
                y1={lastPt.y}
                x2={width}
                y2={lastPt.y}
                stroke="#D96B27"
                strokeWidth="0.85"
                strokeDasharray="3 2.5"
              />
              <circle cx={lastPt.x} cy={lastPt.y} r="5.5" fill="#E53A2E" fillOpacity="0.22" />
              <circle cx={lastPt.x} cy={lastPt.y} r="2.6" fill="#E53A2E" />
            </>
          )}

          {/* Active Click/Drag Orange Dashed Crosshair (图1) */}
          {selectedPt && (
            <>
              <line
                x1={selectedPt.x}
                y1="0"
                x2={selectedPt.x}
                y2={height}
                stroke="#DF6B27"
                strokeWidth="1"
                strokeDasharray="3 2.5"
              />
              <line
                x1="0"
                y1={selectedPt.y}
                x2={width}
                y2={selectedPt.y}
                stroke="#DF6B27"
                strokeWidth="0.9"
                strokeDasharray="3 2.5"
              />
              <circle cx={selectedPt.x} cy={selectedPt.y} r="3.2" fill="#FFFFFF" stroke="#DF6B27" strokeWidth="1.5" />
            </>
          )}
        </svg>

        {/* Left Y-Axis Price Overlay Labels */}
        <div className="pointer-events-none absolute inset-y-0.5 left-0.5 flex flex-col justify-between font-num text-[9.5px] leading-none">
          {data.yPriceLabels.map((lbl, idx) => (
            <span
              key={idx}
              className={
                idx < 2 ? 'text-[#E53A2E]' : idx === 2 ? 'text-[#8E9198]' : 'text-[#24AB27]'
              }
            >
              {lbl}
            </span>
          ))}
        </div>

        {/* Right Y-Axis % Overlay Labels */}
        <div className="pointer-events-none absolute inset-y-0.5 right-0.5 flex flex-col justify-between text-right font-num text-[9.5px] leading-none">
          {data.yPctLabels.map((lbl, idx) => (
            <span
              key={idx}
              className={
                idx < 2 ? 'text-[#E53A2E]' : idx === 2 ? 'text-[#8E9198]' : 'text-[#24AB27]'
              }
            >
              {lbl}
            </span>
          ))}
        </div>
      </div>

      {/* X-Axis Labels */}
      <div className="mx-3 mt-1 flex items-center justify-between font-num text-[10px] text-[#9FA2A9]">
        <span>{xAxisLabels[0]}</span>
        <span>{xAxisLabels[1]}</span>
        <span>{xAxisLabels[2]}</span>
      </div>

      {/* Volume Sub-Chart (with synced vertical orange crosshair from 图1) */}
      <div className="mx-3 mt-2 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="text-[#5C5F66]">成交量</span>
            <span className="font-num text-[#E53A2E]">{data.intradayVolume}</span>
          </div>
          {activeIdx === null && (
            <span className="text-[10px] text-[#B4B7BE]">点击或拖动图表查看详情</span>
          )}
        </div>
        <div className="relative mt-1 h-[42px] border-t border-b border-[#F2F3F5] flex items-end">
          <span className="pointer-events-none absolute top-0.5 left-0 font-num text-[9.5px] text-[#9FA2A9] leading-none">
            {data.intradayMaxVol}
          </span>
          <div
            className="h-full flex items-end gap-[1px]"
            style={{ width: `${plotEndRatio * 100}%` }}
          >
            {volumeBars.map((bar, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-[0.5px]"
                style={{
                  height: `${bar.h}px`,
                  backgroundColor: bar.isRed ? '#EB5D55' : '#4BC16B',
                }}
              />
            ))}
          </div>
          {/* Synced Orange Vertical Dashed Crosshair across Volume Bars */}
          {selectedXPercent !== null && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 border-l border-dashed border-[#DF6B27]"
              style={{ left: `${selectedXPercent}%` }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

/* 2. Interactive Valuation Band Chart (图2: Click/Drag red crosshair + white floating tooltip) */
const ValuationBandChart: React.FC<{
  yTicks: string[];
  curve: number[];
  idKey: string;
  metricLabel: string;
}> = ({ yTicks, curve, idKey, metricLabel }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const width = 304;
  const height = 140;

  const points = curve.map((v, i) => {
    const x = (i / (curve.length - 1)) * width;
    const y = height - 4 - (v / 100) * (height - 8);
    return { x, y, v };
  });

  const strokeGradId = `val-stroke-${idKey.replace(/[^a-zA-Z0-9]/g, '')}`;

  const topNum = parseFloat(yTicks[0].replace('%', '')) || 18;
  const botNum = parseFloat(yTicks[yTicks.length - 1].replace('%', '')) || 10;
  const isPctMetric = yTicks[0].includes('%');

  const handlePointer = (e: React.PointerEvent<HTMLDivElement>, toggle = false) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const idx = Math.round((relX / rect.width) * (curve.length - 1));
    if (toggle && selectedIdx !== null && Math.abs(selectedIdx - idx) <= 2) {
      setSelectedIdx(null);
      return;
    }
    setSelectedIdx(idx);
  };

  const pt = selectedIdx !== null ? points[selectedIdx] : null;
  const selectedVal = pt ? botNum + (pt.v / 100) * (topNum - botNum) : 0;
  const selectedPercentile = pt ? Math.max(1.2, Math.min(98.8, pt.v)) : 0;
  const selectedDate = (() => {
    if (selectedIdx === null) return '';
    const startTs = new Date(2021, 10, 29).getTime();
    const endTs = new Date(2026, 10, 27).getTime();
    const d = new Date(startTs + (selectedIdx / (curve.length - 1)) * (endTs - startTs));
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  })();

  const dotColor =
    selectedPercentile >= 65 ? '#DA3431' : selectedPercentile >= 35 ? '#E28D32' : '#26A238';
  const placeTooltipRight = pt ? pt.x < width * 0.48 : false;

  return (
    <div className="flex items-stretch gap-1.5">
      {/* Left Y-Axis Ticks */}
      <div className="w-[34px] shrink-0 flex flex-col justify-between text-right font-num text-[9.5px] text-[#9FA2A9] py-0.5 leading-none">
        {yTicks.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>

      {/* Interactive Band Plot Area */}
      <div className="flex-1 min-w-0">
        <div
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            handlePointer(e, true);
          }}
          onPointerMove={(e) => {
            if (e.buttons === 1 || e.pointerType === 'touch') {
              handlePointer(e, false);
            }
          }}
          className="relative rounded-[2px] overflow-hidden touch-pan-y select-none cursor-crosshair"
        >
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[140px] block">
            <defs>
              <linearGradient id={strokeGradId} x1="0" y1="0" x2="0" y2={height} gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#DA3431" />
                <stop offset="28%" stopColor="#E15836" />
                <stop offset="56%" stopColor="#E28D32" />
                <stop offset="76%" stopColor="#42AE49" />
                <stop offset="100%" stopColor="#26A238" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width={width} height="28" fill="#FCEEEF" />
            <rect x="0" y="28" width={width} height="28" fill="#FEF6F0" />
            <rect x="0" y="56" width={width} height="28" fill="#FFFFFF" />
            <rect x="0" y="84" width={width} height="28" fill="#EFF9F0" />
            <rect x="0" y="112" width={width} height="28" fill="#E1F4E3" />

            <text x={width - 22} y="17" fill="#D58789" fontSize="9">过高</text>
            <text x={width - 22} y="45" fill="#DAA079" fontSize="9">偏高</text>
            <text x={width - 22} y="73" fill="#B5B8BF" fontSize="9">适中</text>
            <text x={width - 22} y="101" fill="#82BC87" fontSize="9">偏低</text>
            <text x={width - 22} y="129" fill="#6BB173" fontSize="9">过低</text>

            <polyline
              fill="none"
              stroke={`url(#${strokeGradId})`}
              strokeWidth="1.25"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
            />

            {/* Red Dashed Crosshair + Highlight Dot (图2) */}
            {pt && (
              <>
                <line
                  x1={pt.x}
                  y1="0"
                  x2={pt.x}
                  y2={height}
                  stroke="#E55852"
                  strokeWidth="0.9"
                  strokeDasharray="2.5 2.5"
                />
                <line
                  x1="0"
                  y1={pt.y}
                  x2={width}
                  y2={pt.y}
                  stroke="#E55852"
                  strokeWidth="0.85"
                  strokeDasharray="2.5 2.5"
                />
                <circle cx={pt.x} cy={pt.y} r="3.4" fill={dotColor} stroke="#FFFFFF" strokeWidth="1.2" />
              </>
            )}
          </svg>

          {/* Floating White Inspection Tooltip Card (图2) */}
          {pt && (
            <div
              className={`pointer-events-none absolute top-2 z-10 w-[112px] rounded-[6px] bg-white/95 border border-[#ECEEF1] shadow-[0_2px_10px_rgba(0,0,0,0.08)] px-2.5 py-2 text-[10.5px] font-num ${
                placeTooltipRight ? 'right-2' : 'left-2'
              }`}
            >
              <div className="text-[#7A7E86] leading-tight">{selectedDate}</div>
              <div className="mt-1.5 flex items-center justify-between text-[#1A1B1E]">
                <span className="text-[#5C5F66]">{metricLabel}</span>
                <span className="font-semibold">
                  {selectedVal.toFixed(2)}
                  {isPctMetric ? '%' : ''}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[#5C5F66]">历史分位数</span>
                <span className="font-semibold" style={{ color: dotColor }}>
                  {selectedPercentile.toFixed(2)}%
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-1 flex items-center justify-between font-num text-[10px] text-[#9FA2A9]">
          <span>2021-11-29</span>
          <span>2026-11-27</span>
        </div>
      </div>
    </div>
  );
};

/* 3. Interactive ROE Trend Line Chart (图2: Click/Drag red crosshair + white tooltip) */
const RoeLineChart: React.FC<{ yTicks: string[]; curve: number[] }> = ({ yTicks, curve }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const width = 304;
  const height = 132;
  const points = curve.map((v, i) => {
    const x = (i / (curve.length - 1)) * width;
    const y = height - 6 - (v / 100) * (height - 12);
    return { x, y, v };
  });

  const topNum = parseFloat(yTicks[0].replace('%', '')) || 11.29;
  const botNum = parseFloat(yTicks[yTicks.length - 1].replace('%', '')) || 8.12;

  const handlePointer = (e: React.PointerEvent<HTMLDivElement>, toggle = false) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const idx = Math.round((relX / rect.width) * (curve.length - 1));
    if (toggle && selectedIdx !== null && Math.abs(selectedIdx - idx) <= 1) {
      setSelectedIdx(null);
      return;
    }
    setSelectedIdx(idx);
  };

  const pt = selectedIdx !== null ? points[selectedIdx] : null;
  const selectedVal = pt ? botNum + (pt.v / 100) * (topNum - botNum) : 0;
  const selectedDate = (() => {
    if (selectedIdx === null) return '';
    const startYear = 2017;
    const year = Math.min(2026, startYear + Math.floor((selectedIdx / (curve.length - 1)) * 9.5));
    const quarters = ['03-31', '06-30', '09-30', '12-31'];
    return `${year}-${quarters[selectedIdx % 4]}`;
  })();
  const placeTooltipRight = pt ? pt.x < width * 0.45 : false;

  return (
    <div className="flex items-stretch gap-1.5">
      <div className="w-[36px] shrink-0 flex flex-col justify-between text-right font-num text-[9.5px] text-[#9FA2A9] py-0.5 leading-none">
        {yTicks.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
      <div className="flex-1 min-w-0">
        <div
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            handlePointer(e, true);
          }}
          onPointerMove={(e) => {
            if (e.buttons === 1 || e.pointerType === 'touch') {
              handlePointer(e, false);
            }
          }}
          className="relative touch-pan-y select-none cursor-crosshair"
        >
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[132px] block">
            {[0, 0.25, 0.5, 0.75, 1].map((r) => (
              <line
                key={r}
                x1="0"
                y1={r * (height - 2) + 1}
                x2={width}
                y2={r * (height - 2) + 1}
                stroke="#F0F1F4"
                strokeWidth="0.9"
              />
            ))}
            <polyline
              fill="none"
              stroke="#4E87EB"
              strokeWidth="1.35"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
            />
            {pt && (
              <>
                <line
                  x1={pt.x}
                  y1="0"
                  x2={pt.x}
                  y2={height}
                  stroke="#E55852"
                  strokeWidth="0.9"
                  strokeDasharray="2.5 2.5"
                />
                <circle cx={pt.x} cy={pt.y} r="3.4" fill="#3B7BF2" stroke="#FFFFFF" strokeWidth="1.2" />
              </>
            )}
          </svg>

          {pt && (
            <div
              className={`pointer-events-none absolute top-2 z-10 w-[104px] rounded-[6px] bg-white/95 border border-[#ECEEF1] shadow-[0_2px_10px_rgba(0,0,0,0.08)] px-2.5 py-2 text-[10.5px] font-num ${
                placeTooltipRight ? 'right-2' : 'left-2'
              }`}
            >
              <div className="text-[#7A7E86] leading-tight">{selectedDate}</div>
              <div className="mt-1.5 flex items-center justify-between text-[#1A1B1E]">
                <span className="text-[#5C5F66]">ROE</span>
                <span className="font-semibold">{selectedVal.toFixed(2)}%</span>
              </div>
            </div>
          )}
        </div>
        <div className="mt-1 flex items-center justify-between font-num text-[10px] text-[#9FA2A9]">
          <span>2016-12-31</span>
          <span>2026-09-30</span>
        </div>
      </div>
    </div>
  );
};

/* 4. Revenue / Profit Dual-Axis Combo Chart (Blue Bars + Orange YoY Line) */
const FinanceComboChart: React.FC<{
  cfg: IndexDetailData['finance']['revenue'];
}> = ({ cfg }) => {
  const width = 272;
  const height = 138;
  const topPad = 14;
  const bottomPad = 10;
  const usableH = height - topPad - bottomPad;

  const barZeroY = topPad + ((cfg.barMax - 0) / (cfg.barMax - cfg.barMin)) * usableH;
  const colW = width / cfg.periods.length;
  const barW = 14;

  const yoyPts = cfg.yoy.map((v, i) => {
    const x = colW * i + colW / 2;
    const y = topPad + ((cfg.yoyMax - v) / (cfg.yoyMax - cfg.yoyMin)) * usableH;
    return { x, y };
  });

  return (
    <div>
      <div className="flex items-stretch gap-1">
        {/* Left Y-Axis */}
        <div className="w-[46px] shrink-0 flex flex-col justify-between text-right font-num text-[9px] text-[#9FA2A9] py-2 leading-none">
          {cfg.leftTicks.map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>

        {/* Plot Area */}
        <div className="flex-1 min-w-0">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[138px] block overflow-visible">
            {[0, 0.25, 0.5, 0.75, 1].map((r) => (
              <line
                key={r}
                x1="0"
                y1={topPad + r * usableH}
                x2={width}
                y2={topPad + r * usableH}
                stroke="#F2F3F5"
                strokeWidth="0.9"
              />
            ))}

            {/* Vertical Blue Bars + Value Labels */}
            {cfg.bars.map((val, i) => {
              const cx = colW * i + colW / 2;
              const barY = topPad + ((cfg.barMax - val) / (cfg.barMax - cfg.barMin)) * usableH;
              const barH = Math.max(2, barZeroY - barY);
              return (
                <g key={i}>
                  <rect
                    x={cx - barW / 2}
                    y={barY}
                    width={barW}
                    height={barH}
                    rx="1.5"
                    fill="#3982F7"
                  />
                  <text
                    x={cx}
                    y={barY - 4}
                    textAnchor="middle"
                    fill="#5B88C9"
                    fontSize="8.5"
                    className="font-num"
                  >
                    {val}
                    {cfg.barUnit}
                  </text>
                </g>
              );
            })}

            {/* Orange YoY Line */}
            <polyline
              fill="none"
              stroke="#E28434"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={yoyPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
            />
            {yoyPts.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r="2.4"
                fill="#FFFFFF"
                stroke="#E28434"
                strokeWidth="1.3"
              />
            ))}
          </svg>
        </div>

        {/* Right Y-Axis */}
        <div className="w-[34px] shrink-0 flex flex-col justify-between text-left font-num text-[9px] text-[#9FA2A9] py-2 leading-none">
          {cfg.rightTicks.map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      {/* X-Axis Period Labels */}
      <div className="pl-[48px] pr-[36px] grid grid-cols-5 text-center text-[9.5px] text-[#9FA2A9]">
        {cfg.periods.map((p) => (
          <span key={p} className="truncate">
            {p}
          </span>
        ))}
      </div>
    </div>
  );
};

/* 5. Industry Donut Chart with Callout Pointer */
const IndustryDonutChart: React.FC<{
  slices: IndustrySlice[];
  activeIndex: number;
  onSelect: (idx: number) => void;
}> = ({ slices, activeIndex, onSelect }) => {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 100;
  const cx = 148;
  const cy = 84;
  const outerR = 64;
  const innerR = 42;

  let currentAngle = -Math.PI / 2;
  const arcs = slices.map((slice, idx) => {
    const angle = (slice.value / total) * Math.PI * 2;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    const midAngle = (startAngle + endAngle) / 2;
    currentAngle = endAngle;

    const rOut = idx === activeIndex ? outerR + 3 : outerR;
    const x1 = cx + rOut * Math.cos(startAngle);
    const y1 = cy + rOut * Math.sin(startAngle);
    const x2 = cx + rOut * Math.cos(endAngle);
    const y2 = cy + rOut * Math.sin(endAngle);
    const ix2 = cx + innerR * Math.cos(endAngle);
    const iy2 = cy + innerR * Math.sin(endAngle);
    const ix1 = cx + innerR * Math.cos(startAngle);
    const iy1 = cy + innerR * Math.sin(startAngle);
    const largeArc = angle > Math.PI ? 1 : 0;

    const d = [
      `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
      `A ${rOut} ${rOut} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
      `L ${ix2.toFixed(2)} ${iy2.toFixed(2)}`,
      `A ${innerR} ${innerR} 0 ${largeArc} 0 ${ix1.toFixed(2)} ${iy1.toFixed(2)}`,
      'Z',
    ].join(' ');

    return { slice, idx, d, midAngle };
  });

  const activeArc = arcs[activeIndex] || arcs[0];
  const anchorX = cx + (outerR + 3) * Math.cos(activeArc.midAngle);
  const anchorY = cy + (outerR + 3) * Math.sin(activeArc.midAngle);
  const isRightSide = Math.cos(activeArc.midAngle) >= 0;
  const elbowX = cx + (outerR + 14) * Math.cos(activeArc.midAngle);
  const elbowY = cy + (outerR + 14) * Math.sin(activeArc.midAngle);
  const labelX = isRightSide ? elbowX + 18 : elbowX - 18;

  return (
    <svg viewBox="0 0 320 168" className="w-full h-[168px] block mx-auto">
      {arcs.map((a) => (
        <path
          key={a.slice.name}
          d={a.d}
          fill={a.slice.color}
          stroke="#FFFFFF"
          strokeWidth="1.5"
          className="cursor-pointer transition-opacity hover:opacity-90"
          onClick={() => onSelect(a.idx)}
        />
      ))}

      {/* Callout Leader Line + Text */}
      <polyline
        fill="none"
        stroke="#666970"
        strokeWidth="0.9"
        points={`${anchorX.toFixed(1)},${anchorY.toFixed(1)} ${elbowX.toFixed(1)},${elbowY.toFixed(1)} ${labelX.toFixed(1)},${elbowY.toFixed(1)}`}
      />
      <text
        x={isRightSide ? labelX + 3 : labelX - 3}
        y={elbowY + 3.5}
        textAnchor={isRightSide ? 'start' : 'end'}
        fill="#4A4D55"
        fontSize="10.5"
        className="font-num"
      >
        {activeArc.slice.name} {activeArc.slice.value.toFixed(2)}%
      </text>
    </svg>
  );
};

/* 6. Concentric Radial Bar Chart for Market Cap Distribution */
const MarketCapRadialChart: React.FC<{ large: number; mid: number; small: number }> = ({
  large,
  mid,
  small,
}) => {
  const total = large + mid + small || 1;
  const cx = 74;
  const cy = 78;
  const rings = [
    { label: '大盘', count: large, r: 58, color: '#3176F6', pct: Math.max(0.14, large / total) },
    { label: '中盘', count: mid, r: 44, color: '#6AA2FA', pct: Math.max(0.28, mid / total) },
    { label: '小盘', count: small, r: 30, color: '#A9CBFD', pct: Math.max(0.48, small / total) },
  ];

  // Slightly scale ratios visually to mirror reference concentric proportion
  const visualSweep = [
    Math.min(0.24, Math.max(0.16, (large / total) * 2.1)),
    Math.min(0.45, Math.max(0.28, (mid / total) * 1.4)),
    Math.min(0.72, Math.max(0.46, (small / total) * 1.1)),
  ];

  return (
    <div className="flex items-center justify-between gap-2 py-2">
      <svg width="154" height="156" viewBox="0 0 154 156" className="shrink-0">
        {rings.map((ring, idx) => {
          const circumference = 2 * Math.PI * ring.r;
          // Open gap on top-left (3/4 max sweep = 270 deg)
          const trackArc = circumference * 0.75;
          const activeArc = circumference * (visualSweep[idx] * 0.85);
          const midAngle = -Math.PI / 2 + visualSweep[idx] * 0.85 * Math.PI;
          const labelX = cx + ring.r * Math.cos(midAngle);
          const labelY = cy + ring.r * Math.sin(midAngle);

          return (
            <g key={ring.label}>
              {/* Full 270° background track starting from 12 o'clock clockwise */}
              <circle
                cx={cx}
                cy={cy}
                r={ring.r}
                fill="none"
                stroke="#EAECEF"
                strokeWidth="10"
                strokeDasharray={`${trackArc} ${circumference}`}
                transform={`rotate(-90 ${cx} ${cy})`}
              />
              {/* Active Blue Arc */}
              <circle
                cx={cx}
                cy={cy}
                r={ring.r}
                fill="none"
                stroke={ring.color}
                strokeWidth="10"
                strokeDasharray={`${activeArc} ${circumference}`}
                transform={`rotate(-90 ${cx} ${cy})`}
              />
              {/* Left of 12 o'clock ring label */}
              <text
                x={cx - 6}
                y={cy - ring.r + 3.5}
                textAnchor="end"
                fill="#7A7E86"
                fontSize="9.5"
              >
                {ring.label}
              </text>
              {/* Count label positioned along arc */}
              <text
                x={labelX}
                y={labelY + 3}
                textAnchor="middle"
                fill="#3F424A"
                fontSize="8.5"
                className="font-num"
              >
                {ring.count}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Right Legend */}
      <div className="flex-1 min-w-0 space-y-2.5 text-[11px] text-[#33363F]">
        <div className="flex items-center gap-1.5">
          <span className="w-[6px] h-[6px] rounded-full bg-[#3176F6] shrink-0" />
          <span className="truncate">大盘股(市值≥500亿元)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-[6px] h-[6px] rounded-full bg-[#6AA2FA] shrink-0" />
          <span className="truncate">中盘股(100亿元≤市值&lt;500亿元)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-[6px] h-[6px] rounded-full bg-[#A9CBFD] shrink-0" />
          <span className="truncate">小盘股(市值&lt;100亿元)</span>
        </div>
      </div>
    </div>
  );
};

export const P0022IndexDetail: React.FC<{ nav: NavActions; indexCode?: string }> = ({
  nav,
  indexCode = '000001.SH',
}) => {
  const data = useMemo(() => buildIndexDetailData(indexCode), [indexCode]);

  const [chartPeriod, setChartPeriod] = useState<'分时' | '近6月' | '近1年' | '上市来'>('分时');
  const [mainTab, setMainTab] = useState<'panorama' | 'constituents'>('panorama');
  const [subTab, setSubTab] = useState<'analysis' | 'finance' | 'profile'>('analysis');
  const [constituentSubTab, setConstituentSubTab] = useState<'weights' | 'mcap'>('weights');
  const [valMetric, setValMetric] = useState<'PE' | 'PB' | 'PS' | 'DID'>('PE');
  const [valRange, setValRange] = useState<'近3年' | '近5年' | '近10年'>('近5年');
  const [showValTip, setShowValTip] = useState(false);
  const [showRoeTip, setShowRoeTip] = useState(false);
  const [financeTab, setFinanceTab] = useState<'revenue' | 'profit'>('revenue');
  const [industryTab, setIndustryTab] = useState<'weight' | 'revenue' | 'profit'>('weight');
  const [activeSliceIdx, setActiveSliceIdx] = useState(0);
  const [showMoreIndustries, setShowMoreIndustries] = useState(false);
  const [stockSortField, setStockSortField] = useState<'weight' | 'change'>('weight');
  const [stockSortDesc, setStockSortDesc] = useState(true);
  const [intradayActiveIdx, setIntradayActiveIdx] = useState<number | null>(null);
  const [intradayHover, setIntradayHover] = useState<IntradayHoverPoint | null>(null);
  const [isScrolledCompact, setIsScrolledCompact] = useState(false);
  const [isWatchlisted, setIsWatchlisted] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const analysisRef = useRef<HTMLDivElement>(null);
  const financeRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const constituentsRef = useRef<HTMLDivElement>(null);
  const mcapRef = useRef<HTMLDivElement>(null);

  const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentMetric = data.metrics[valMetric];
  const currentFinance = data.finance[financeTab];
  const currentIndustries = data.industryData[industryTab];
  const visibleIndustries = showMoreIndustries ? currentIndustries : currentIndustries.slice(0, 5);

  const sortedConstituents = useMemo(() => {
    return [...data.constituents].sort((a, b) => {
      const va = stockSortField === 'weight' ? a.weightNum : a.changeNum;
      const vb = stockSortField === 'weight' ? b.weightNum : b.changeNum;
      return stockSortDesc ? vb - va : va - vb;
    });
  }, [data.constituents, stockSortField, stockSortDesc]);

  const toggleStockSort = (field: 'weight' | 'change') => {
    if (stockSortField === field) {
      setStockSortDesc((v) => !v);
    } else {
      setStockSortField(field);
      setStockSortDesc(true);
    }
  };

  const badgeBg =
    data.valuationLabel === '过高' || data.valuationLabel === '偏高'
      ? 'bg-[#E2443E]'
      : data.valuationLabel === '适中'
      ? 'bg-[#EA9338]'
      : 'bg-[#28A845]';

  return (
    <div className="h-full w-full flex flex-col bg-white overflow-hidden">
      {/* Top Minimal White Header (switches to `${name} (${code})` on scroll per 图2) */}
      <header className="sticky top-0 z-30 h-[44px] bg-white px-2 flex items-center justify-between shrink-0 border-b border-transparent">
        <button
          type="button"
          onClick={nav.goBack}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center text-[#1B1C20] active:opacity-60 cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-[22px] h-[22px]" strokeWidth={1.7} />
        </button>
        <h1 className="text-[16px] font-medium text-[#1A1B1E] tracking-tight truncate px-1">
          {isScrolledCompact ? `${data.name} (${data.code})` : '指数详情'}
        </h1>
        <div className="w-10 shrink-0" />
      </header>

      {/* Compact Sticky Mini Quote Bar + 回到顶部 + Sticky Tabs when scrolled (图2) */}
      {isScrolledCompact && (
        <div className="shrink-0 z-20 bg-white border-b border-[#F2F3F5]">
          <div className="px-3.5 py-2 bg-[#F8F9FB] flex items-center justify-between">
            <div className="flex items-baseline gap-2.5 font-num">
              <span
                className={`text-[15.5px] font-medium ${
                  data.isUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                }`}
              >
                {data.price}
              </span>
              <span
                className={`text-[13px] ${data.isUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'}`}
              >
                {data.changeAmt}
              </span>
              <span
                className={`text-[13px] ${data.isUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'}`}
              >
                {data.changePct} {data.isUp ? '↑' : '↓'}
              </span>
            </div>
            <button
              type="button"
              onClick={scrollToTop}
              className="text-[12px] text-[#7A7E86] active:text-[#1A1B1E] cursor-pointer"
            >
              回到顶部
            </button>
          </div>
          <div className="grid grid-cols-2 bg-white">
            {[
              { key: 'panorama' as const, label: '全景' },
              { key: 'constituents' as const, label: '成分股' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setMainTab(tab.key);
                  if (tab.key === 'panorama') scrollToRef(analysisRef);
                  else scrollToRef(constituentsRef);
                }}
                className={`relative py-2.5 text-[14.5px] cursor-pointer transition-colors ${
                  mainTab === tab.key
                    ? 'text-[#1A1B1E] font-medium'
                    : 'text-[#666970] font-normal'
                }`}
              >
                {tab.label}
                {mainTab === tab.key && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[26px] h-[2.5px] rounded-full bg-[#E5682D]" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Continuous Scroll Container */}
      <div
        ref={scrollContainerRef}
        onScroll={(e) => {
          const top = e.currentTarget.scrollTop;
          setIsScrolledCompact(top > 180);
        }}
        className="flex-1 overflow-y-auto no-scrollbar bg-white"
      >
        {/* 1. Hero Index Price & 2x3 Key Metrics (with Translucent Dark HUD Overlay on Chart Click per 图1) */}
        <section className="relative px-3.5 pt-1.5 pb-3">
          <div className="flex items-baseline gap-1.5">
            <h2 className="text-[17px] font-medium text-[#1A1B1E] leading-tight">{data.name}</h2>
            <span className="font-num text-[12.5px] font-normal text-[#9FA2A9]">{data.code}</span>
          </div>

          <div className="mt-1.5 flex items-center justify-between">
            <div className="flex items-baseline gap-2.5 font-num">
              <span
                className={`text-[28px] font-normal tracking-tight leading-none ${
                  data.isUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                }`}
              >
                {data.price}
              </span>
              <span
                className={`text-[12.5px] font-normal ${
                  data.isUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                }`}
              >
                {data.changeAmt}
              </span>
              <span
                className={`text-[12.5px] font-normal ${
                  data.isUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                }`}
              >
                {data.changePct}
              </span>
            </div>
            <span className="px-1.5 py-[1px] rounded-[2px] border border-[#E5C6A8] text-[#C58749] text-[10.5px] leading-tight">
              交易中
            </span>
          </div>

          {/* 2x3 Metrics Grid */}
          <div className="mt-3 grid grid-cols-3 gap-x-3 gap-y-1.5 text-[11.5px]">
            <div className="flex items-center justify-between">
              <span className="text-[#8E9198]">量 &nbsp; 比</span>
              <span className="font-num text-[#E53A2E]">{data.volumeRatio}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#8E9198]">总市值</span>
              <span className="font-num text-[#1D1E22]">{data.totalMcap}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#8E9198]">涨平跌</span>
              <span className="font-num text-[11px] whitespace-nowrap">
                <span className="text-[#E53A2E]">{data.upCount}</span>
                <span className="text-[#8E9198]">/</span>
                <span className="text-[#33363F]">{data.flatCount}</span>
                <span className="text-[#8E9198]">/</span>
                <span className="text-[#24AB27]">{data.downCount}</span>
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#8E9198]">
                市盈率<sup className="text-[8px]">TTM</sup>
              </span>
              <span className="font-num text-[#1D1E22]">{data.peTtm}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#8E9198]">市净率</span>
              <span className="font-num text-[#1D1E22]">{data.pb}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#8E9198]">主力净流入</span>
              <span
                className={`font-num ${data.inflowPositive ? 'text-[#E53A2E]' : 'text-[#24AB27]'}`}
              >
                {data.mainNetInflow}
              </span>
            </div>
          </div>

          {/* Translucent Dark HUD Overlay when inspecting Intraday/History Chart (图1) */}
          {intradayHover && (
            <div
              onClick={() => {
                setIntradayActiveIdx(null);
                setIntradayHover(null);
              }}
              className="absolute inset-x-2.5 bottom-1.5 z-20 rounded-[8px] bg-[#36393E]/88 backdrop-blur-[2px] px-3.5 py-2.5 text-white shadow-lg cursor-pointer"
            >
              <div className="font-num text-[11.5px] text-white/95">{intradayHover.dateTime}</div>
              <div className="mt-1.5 grid grid-cols-3 gap-x-2 text-[11.5px] font-num">
                <div className="flex items-center justify-between pr-1">
                  <span className="text-white/85">价格</span>
                  <span className={intradayHover.isUp ? 'text-[#FF5A4E]' : 'text-[#4CD964]'}>
                    {intradayHover.price}
                  </span>
                </div>
                <div className="flex items-center justify-between pr-1">
                  <span className="text-white/85">涨跌额</span>
                  <span className={intradayHover.isUp ? 'text-[#FF5A4E]' : 'text-[#4CD964]'}>
                    {intradayHover.changeAmt}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/85">涨跌幅</span>
                  <span className={intradayHover.isUp ? 'text-[#FF5A4E]' : 'text-[#4CD964]'}>
                    {intradayHover.changePct}
                  </span>
                </div>
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-x-2 text-[11.5px] font-num">
                <div className="flex items-center justify-between pr-1">
                  <span className="text-white/85">成交量</span>
                  <span className="text-white">{intradayHover.volume}</span>
                </div>
                <div className="flex items-center justify-between pr-1">
                  <span className="text-white/85">成交额</span>
                  <span className="text-white">{intradayHover.turnover}</span>
                </div>
                <div />
              </div>
            </div>
          )}
        </section>

        {/* 2. Intraday / History Period Tabs + Chart + Volume */}
        <section className="border-t border-[#F4F5F7]">
          <div className="grid grid-cols-4 px-3 pt-2 pb-1 text-center text-[13px]">
            {(['分时', '近6月', '近1年', '上市来'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setChartPeriod(p);
                  setIntradayActiveIdx(null);
                  setIntradayHover(null);
                }}
                className={`py-1 cursor-pointer transition-colors ${
                  chartPeriod === p
                    ? 'text-[#E35B2B] font-medium'
                    : 'text-[#7A7E86] font-normal'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <IntradayAndVolumeChart
            data={data}
            period={chartPeriod}
            activeIdx={intradayActiveIdx}
            onSelectPoint={(idx, info) => {
              setIntradayActiveIdx(idx);
              setIntradayHover(info);
            }}
          />
        </section>

        {/* Gray Section Separator */}
        <div className="h-[8px] bg-[#F5F6F8]" />

        {/* 3. Main Tabs: 全景 / 成分股 */}
        <div className="grid grid-cols-2 border-b border-[#F2F3F5] bg-white">
          {[
            { key: 'panorama' as const, label: '全景' },
            { key: 'constituents' as const, label: '成分股' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setMainTab(tab.key);
                if (tab.key === 'panorama') scrollToRef(analysisRef);
                else scrollToRef(constituentsRef);
              }}
              className={`relative py-2.5 text-[15px] cursor-pointer transition-colors ${
                mainTab === tab.key
                  ? 'text-[#1A1B1E] font-medium'
                  : 'text-[#666970] font-normal'
              }`}
            >
              {tab.label}
              {mainTab === tab.key && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[26px] h-[2.5px] rounded-full bg-[#E5682D]" />
              )}
            </button>
          ))}
        </div>

        {/* Sub-Pills Row: 指数分析 | 财务表现 | 指数档案 */}
        <div className="px-3.5 pt-3 pb-2 flex items-center gap-2">
          {[
            { key: 'analysis' as const, label: '指数分析', ref: analysisRef },
            { key: 'finance' as const, label: '财务表现', ref: financeRef },
            { key: 'profile' as const, label: '指数档案', ref: profileRef },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setMainTab('panorama');
                setSubTab(item.key);
                scrollToRef(item.ref);
              }}
              className={`px-3 py-[5px] rounded-[4px] text-[12px] cursor-pointer transition-colors ${
                subTab === item.key
                  ? 'bg-[#FDF0E4] text-[#B86A1E] font-medium'
                  : 'bg-[#F5F6F8] text-[#666970] font-normal'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* ============================================================
         * SECTION A: 指数分析 (估值 + ROE)
         * ========================================================== */}
        <section ref={analysisRef} className="px-3.5 pt-2 pb-4">
          <div className="flex items-center gap-2">
            <span className="w-[3px] h-[14px] rounded-full bg-[#F07A28] shrink-0" />
            <h3 className="text-[15.5px] font-medium text-[#1A1B1E]">指数分析</h3>
          </div>

          {/* 估值 Header */}
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            <span className="w-[4px] h-[4px] rounded-full bg-[#F07A28] shrink-0" />
            <span className="text-[13.5px] font-medium text-[#1D1E22]">估值</span>
            <span
              className={`px-2 py-[2px] rounded-[3px] text-[11px] font-normal text-white leading-tight ${badgeBg}`}
            >
              估值{data.valuationLabel}
            </span>
            <span className="px-2 py-[2px] rounded-[3px] bg-[#F5F6F8] text-[#5C5F66] text-[11px] font-num leading-tight">
              {data.valuationPercentileDesc}
            </span>
          </div>

          {/* 4 Valuation Metric Pills */}
          <div className="mt-3 grid grid-cols-4 bg-[#F6F7F9] p-[3px] rounded-[6px] text-[11.5px]">
            {[
              { k: 'PE' as const, label: '市盈率(PE)' },
              { k: 'PB' as const, label: '市净率(PB)' },
              { k: 'PS' as const, label: '市销率(PS)' },
              { k: 'DID' as const, label: '股息率(DID)' },
            ].map((m) => {
              const active = valMetric === m.k;
              return (
                <button
                  key={m.k}
                  type="button"
                  onClick={() => setValMetric(m.k)}
                  className={`py-[6px] rounded-[5px] flex items-center justify-center gap-1 cursor-pointer transition-all ${
                    active
                      ? 'bg-white text-[#1A1B1E] font-medium shadow-[0_1px_3px_rgba(0,0,0,0.06)]'
                      : 'text-[#666970] font-normal'
                  }`}
                >
                  {active && <span className="w-[4.5px] h-[4.5px] bg-[#E55928] shrink-0" />}
                  <span className="truncate">{m.label}</span>
                </button>
              );
            })}
          </div>

          {/* 3-Column Valuation Stats Card */}
          <div className="mt-2.5 bg-[#F8F9FB] rounded-[8px] py-3 grid grid-cols-3 divide-x divide-[#EAECEF] text-center font-num">
            <div>
              <div className="text-[14.5px] font-medium text-[#1A1B1E]">{currentMetric.v1}</div>
              <div className="text-[11px] text-[#8E9198] mt-1">{currentMetric.l1}</div>
            </div>
            <div>
              <div className="text-[14.5px] font-medium text-[#1A1B1E]">{currentMetric.v2}</div>
              <div className="text-[11px] text-[#8E9198] mt-1">{currentMetric.l2}</div>
            </div>
            <div>
              <div className="text-[14.5px] font-medium text-[#1A1B1E]">{currentMetric.v3}</div>
              <div className="text-[11px] text-[#8E9198] mt-1">{currentMetric.l3}</div>
            </div>
          </div>

          {/* PE/PB Band Chart */}
          <div className="mt-3.5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <span
                  className="inline-block w-[16px] h-[2px] rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #28A845 0%, #E68A35 50%, #E53A2E 100%)',
                  }}
                />
                <span className="text-[11.5px] font-normal text-[#33363F]">{valMetric}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setValRange((prev) =>
                    prev === '近5年' ? '近10年' : prev === '近10年' ? '近3年' : '近5年'
                  )
                }
                className="flex items-center gap-0.5 text-[11.5px] text-[#E06E3A] cursor-pointer"
              >
                <span>{valRange}</span>
                <span className="text-[9px]">▾</span>
              </button>
            </div>
            <ValuationBandChart
              yTicks={currentMetric.yTicks}
              curve={currentMetric.curve}
              idKey={`${data.code}-${valMetric}`}
              metricLabel={valMetric}
            />
          </div>

          {/* Orange Megaphone Explanation Card (Valuation) */}
          <div className="mt-3 rounded-[8px] bg-[#F8F9FB] px-3 py-2.5 flex items-start gap-2 text-[11.5px] text-[#5C5F66] leading-[1.55]">
            <OrangeMegaphoneIcon />
            <div className="flex-1 min-w-0">
              <span className="font-medium text-[#1D1E22]">指数估值怎么看？</span>{' '}
              {showValTip ? (
                <>
                  估值是用来表现指数性价比的指标，最常用的估值指标有“PE(市盈率)”和“PB(市净率)”。PE适合于盈利相对稳定、周期性较弱的行业与宽基指数；PB更适合重资产及强周期板块，结合历史百分位可辅助判断当前所处估值区间。{' '}
                  <button
                    type="button"
                    onClick={() => setShowValTip(false)}
                    className="text-[#E06E3A] cursor-pointer"
                  >
                    收起
                  </button>
                </>
              ) : (
                <>
                  估值是用来表现指数性价比的指标，最常用的估值指标有“PE(市盈率)”和“PB(市净率)”。PE适合于盈利相对...
                  <button
                    type="button"
                    onClick={() => setShowValTip(true)}
                    className="text-[#E06E3A] cursor-pointer"
                  >
                    查看详情&gt;&gt;
                  </button>
                </>
              )}
            </div>
          </div>

          {/* ROE Sub-section */}
          <div className="mt-5">
            <div className="flex items-center gap-2">
              <span className="w-[4px] h-[4px] rounded-full bg-[#F07A28] shrink-0" />
              <span className="text-[13.5px] font-medium text-[#1D1E22]">ROE</span>
            </div>

            <div className="mt-2.5 rounded-[8px] bg-[#F8F9FB] px-3 py-2.5 flex items-center gap-3">
              <span className="text-[12px] text-[#666970]">当前ROE值</span>
              <span className="font-num text-[13px] font-medium text-[#1A1B1E]">{data.roeValue}</span>
            </div>

            <div className="mt-3 flex items-center gap-1.5 mb-2">
              <span className="inline-block w-[8px] h-[2px] rounded-full bg-[#4E87EB]" />
              <span className="text-[11.5px] text-[#33363F]">ROE</span>
            </div>

            <RoeLineChart yTicks={data.roeYTicks} curve={data.roeCurve} />

            {/* Orange Megaphone Explanation Card (ROE) */}
            <div className="mt-3 rounded-[8px] bg-[#F8F9FB] px-3 py-2.5 flex items-start gap-2 text-[11.5px] text-[#5C5F66] leading-[1.55]">
              <OrangeMegaphoneIcon />
              <div className="flex-1 min-w-0">
                <span className="font-medium text-[#1D1E22]">指数ROE怎么看？</span>{' '}
                {showRoeTip ? (
                  <>
                    ROE可以衡量指数的盈利能力，同比增长越大表明该指数盈利能力向好趋势越强。对全市场所有指数的ROE进行横向与纵向对比，有助于筛选长期具备较高净资产收益率的优质资产。{' '}
                    <button
                      type="button"
                      onClick={() => setShowRoeTip(false)}
                      className="text-[#E06E3A] cursor-pointer"
                    >
                      收起
                    </button>
                  </>
                ) : (
                  <>
                    ROE可以衡量指数的盈利能力，同比增长越大表明该指数盈利能力向好趋势越强。对全市场所有指数的ROI...
                    <button
                      type="button"
                      onClick={() => setShowRoeTip(true)}
                      className="text-[#E06E3A] cursor-pointer"
                    >
                      查看详情&gt;&gt;
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
         * SECTION B: 财务表现 (营收利润 + 行业主营构成)
         * ========================================================== */}
        <section ref={financeRef} className="px-3.5 pt-3 pb-4 border-t border-[#F4F5F7]">
          <div className="flex items-center gap-2">
            <span className="w-[3px] h-[14px] rounded-full bg-[#3B7BF2] shrink-0" />
            <h3 className="text-[15.5px] font-medium text-[#1A1B1E]">财务表现</h3>
            <InfoCircleBtn
              onClick={() =>
                nav.showToast('财务表现基于指数成分股最新定期报告加权汇总统计', 'default')
              }
            />
          </div>

          {/* 营收利润 */}
          <div className="mt-3">
            <div className="flex items-center gap-2">
              <span className="w-[4px] h-[4px] rounded-full bg-[#3B7BF2] shrink-0" />
              <span className="text-[13.5px] font-medium text-[#1D1E22]">营收利润</span>
            </div>

            {/* Segmented Toggle: 营业收入 | 净利润 */}
            <div className="mt-2.5 grid grid-cols-2 bg-[#F6F7F9] p-[3px] rounded-[6px] text-[12px]">
              {[
                { k: 'revenue' as const, label: '营业收入' },
                { k: 'profit' as const, label: '净利润' },
              ].map((t) => (
                <button
                  key={t.k}
                  type="button"
                  onClick={() => setFinanceTab(t.k)}
                  className={`py-[6px] rounded-[5px] cursor-pointer transition-all ${
                    financeTab === t.k
                      ? 'bg-white text-[#1A1B1E] font-medium shadow-[0_1px_3px_rgba(0,0,0,0.06)]'
                      : 'text-[#666970] font-normal'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Chart Legend + Latest Filter */}
            <div className="mt-3 flex items-center justify-between text-[11px] text-[#5C5F66]">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <span className="w-[7px] h-[5px] bg-[#3982F7] rounded-[1px]" />
                  <span>{financeTab === 'revenue' ? '营业收入(元)' : '净利润(元)'}</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-[8px] h-[2px] bg-[#E28434] rounded-full" />
                  <span>同比</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => nav.showToast('当前展示最新报告期财务数据', 'default')}
                className="flex items-center gap-0.5 text-[#33363F] cursor-pointer"
              >
                <span>最新</span>
                <span className="text-[9px] text-[#666970]">▾</span>
              </button>
            </div>

            <div className="mt-1">
              <FinanceComboChart cfg={currentFinance} />
            </div>

            {/* 5-Column Financial Summary Table */}
            <div className="mt-3 rounded-[8px] border border-[#F0F1F4] overflow-hidden text-[10.5px] font-num">
              <div className="bg-[#F7F8FA] grid grid-cols-[20px_repeat(5,1fr)] py-2 px-1.5 text-center text-[#7A7E86]">
                <span />
                {currentFinance.periods.map((p) => (
                  <span key={p} className="truncate">
                    {p}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-[20px_repeat(5,1fr)] py-2.5 px-1.5 text-center text-[#1D1E22] border-t border-[#F2F3F5] items-center">
                <span className="w-[7px] h-[4.5px] bg-[#3982F7] rounded-[1px] mx-auto" />
                {currentFinance.bars.map((val, i) => (
                  <span key={i} className="truncate">
                    {val}
                    {currentFinance.barUnit}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-[20px_repeat(5,1fr)] py-2.5 px-1.5 text-center border-t border-[#F2F3F5] items-center">
                <span className="w-[8px] h-[2px] bg-[#E28434] rounded-full mx-auto" />
                {currentFinance.yoy.map((val, i) => (
                  <span
                    key={i}
                    className={val >= 0 ? 'text-[#E53A2E]' : 'text-[#24AB27]'}
                  >
                    {val >= 0 ? `+${val.toFixed(2)}%` : `${val.toFixed(2)}%`}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 行业主营构成 */}
          <div className="mt-5">
            <div className="flex items-center gap-2">
              <span className="w-[4px] h-[4px] rounded-full bg-[#3B7BF2] shrink-0" />
              <span className="text-[13.5px] font-medium text-[#1D1E22]">行业主营构成</span>
            </div>
            <div className="mt-1 text-[11px] text-[#9FA2A9] font-num">更新时间：2026-10-30</div>

            {/* 3-Tab Switch: 权重 | 营收 | 净利润 */}
            <div className="mt-2.5 grid grid-cols-3 bg-[#F6F7F9] p-[3px] rounded-[6px] text-[12px]">
              {[
                { k: 'weight' as const, label: '权重' },
                { k: 'revenue' as const, label: '营收' },
                { k: 'profit' as const, label: '净利润' },
              ].map((t) => (
                <button
                  key={t.k}
                  type="button"
                  onClick={() => {
                    setIndustryTab(t.k);
                    setActiveSliceIdx(0);
                  }}
                  className={`py-[6px] rounded-[5px] cursor-pointer transition-all ${
                    industryTab === t.k
                      ? 'bg-white text-[#1A1B1E] font-medium shadow-[0_1px_3px_rgba(0,0,0,0.06)]'
                      : 'text-[#666970] font-normal'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-2.5 flex justify-end">
              <button
                type="button"
                onClick={() => nav.showToast('当前按申万一级行业口径展示', 'default')}
                className="text-[11.5px] text-[#E06E3A] flex items-center gap-0.5 cursor-pointer"
              >
                <span>申万一级</span>
                <span className="text-[9px]">▾</span>
              </button>
            </div>

            <IndustryDonutChart
              slices={currentIndustries}
              activeIndex={activeSliceIdx}
              onSelect={setActiveSliceIdx}
            />

            {/* Industry Legend Table */}
            <div className="mt-2 rounded-[6px] overflow-hidden">
              <div className="bg-[#F6F7F9] px-3 py-2 flex items-center justify-between text-[11.5px] text-[#7A7E86]">
                <span>名称</span>
                <span>{industryTab === 'weight' ? '权重' : industryTab === 'revenue' ? '营收占比' : '净利润占比'}</span>
              </div>
              <div className="divide-y divide-[#F4F5F7]">
                {visibleIndustries.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveSliceIdx(idx)}
                    className={`w-full px-3 py-2.5 flex items-center justify-between text-[12.5px] cursor-pointer transition-colors ${
                      activeSliceIdx === idx ? 'bg-[#FAFBFD]' : 'bg-white'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-[#26282E]">
                      <span
                        className="w-[5.5px] h-[5.5px] rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.name}</span>
                    </span>
                    <span className="font-num text-[#1D1E22]">{item.value.toFixed(2)}%</span>
                  </button>
                ))}
              </div>
              {currentIndustries.length > 5 && (
                <button
                  type="button"
                  onClick={() => setShowMoreIndustries((v) => !v)}
                  className="w-full py-2.5 flex items-center justify-center gap-1 text-[11.5px] text-[#8E9198] cursor-pointer active:opacity-70"
                >
                  <span>{showMoreIndustries ? '收起更多' : '查看更多'}</span>
                  {showMoreIndustries ? (
                    <ChevronUp className="w-3.5 h-3.5" strokeWidth={1.6} />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.6} />
                  )}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ============================================================
         * SECTION C: 指数档案
         * ========================================================== */}
        <section ref={profileRef} className="px-3.5 pt-3 pb-5 border-t border-[#F4F5F7]">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-[3px] h-[14px] rounded-full bg-[#3B7BF2] shrink-0" />
            <h3 className="text-[15.5px] font-medium text-[#1A1B1E]">指数档案</h3>
          </div>

          <div className="space-y-2.5 text-[12.5px] leading-[1.6]">
            <div className="grid grid-cols-[94px_1fr] gap-2">
              <span className="text-[#8E9198]">指数简介</span>
              <span className="text-[#1D1E22]">{data.profile.intro}</span>
            </div>
            <div className="grid grid-cols-[94px_1fr] gap-2">
              <span className="text-[#8E9198]">指数全称</span>
              <span className="text-[#1D1E22]">{data.profile.fullName}</span>
            </div>
            <div className="grid grid-cols-[94px_1fr] gap-2">
              <span className="text-[#8E9198]">发布机构</span>
              <span className="text-[#1D1E22]">{data.profile.publisher}</span>
            </div>
            <div className="grid grid-cols-[94px_1fr] gap-2">
              <span className="text-[#8E9198]">基日 | 基点</span>
              <span className="text-[#1D1E22] font-num">{data.profile.baseInfo}</span>
            </div>
            <div className="grid grid-cols-[94px_1fr] gap-2">
              <span className="text-[#8E9198]">成分股数量</span>
              <span className="text-[#1D1E22] font-num">{data.profile.constituentSummary}</span>
            </div>
            <div className="grid grid-cols-[94px_1fr] gap-2 items-center">
              <span className="text-[#8E9198] flex items-center gap-1">
                <span>相关基金个数</span>
                <InfoCircleBtn
                  onClick={() => nav.showToast('统计全市场跟踪该指数的场内ETF及场外联接/指数基金', 'default')}
                />
              </span>
              <span className="text-[#1D1E22] font-num">{data.profile.relatedFundCount}</span>
            </div>
            <div className="grid grid-cols-[94px_1fr] gap-2 items-center">
              <span className="text-[#8E9198] flex items-center gap-1">
                <span>相关基金规模</span>
                <InfoCircleBtn
                  onClick={() => nav.showToast('基金规模依据最新季报合并规模统计', 'default')}
                />
              </span>
              <span className="text-[#1D1E22] font-num">{data.profile.relatedFundScale}</span>
            </div>
          </div>
        </section>

        {/* Gray Section Separator */}
        <div className="h-[8px] bg-[#F5F6F8]" />

        {/* ============================================================
         * SECTION D: 成分股 (十大权重股 + 市值分布)
         * ========================================================== */}
        <section ref={constituentsRef} className="pt-3.5 pb-4">
          <div className="px-3.5">
            <h3 className="text-[16px] font-medium text-[#1A1B1E]">成分股</h3>

            {/* Sub-pills: 权重股 | 市值分布 */}
            <div className="mt-2.5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setConstituentSubTab('weights');
                  scrollToRef(constituentsRef);
                }}
                className={`px-3 py-[5px] rounded-[4px] text-[12px] cursor-pointer ${
                  constituentSubTab === 'weights'
                    ? 'bg-[#FDF0E4] text-[#B86A1E] font-medium'
                    : 'bg-[#F5F6F8] text-[#666970] font-normal'
                }`}
              >
                权重股
              </button>
              <button
                type="button"
                onClick={() => {
                  setConstituentSubTab('mcap');
                  scrollToRef(mcapRef);
                }}
                className={`px-3 py-[5px] rounded-[4px] text-[12px] cursor-pointer ${
                  constituentSubTab === 'mcap'
                    ? 'bg-[#FDF0E4] text-[#B86A1E] font-medium'
                    : 'bg-[#F5F6F8] text-[#666970] font-normal'
                }`}
              >
                市值分布
              </button>
            </div>

            {/* 十大权重股 Header */}
            <div className="mt-4 flex items-center gap-2">
              <span className="w-[3px] h-[14px] rounded-full bg-[#3B7BF2] shrink-0" />
              <h4 className="text-[15px] font-medium text-[#1A1B1E]">十大权重股</h4>
            </div>
            <div className="mt-1 text-[11px] text-[#9FA2A9] font-num">
              更新时间：2026-11-30 盘中实时更新
            </div>
          </div>

          {/* Horizontally Scrollable Top-10 Constituents Table */}
          <div className="mt-2 overflow-x-auto no-scrollbar">
            <div className="min-w-[420px] px-3.5">
              {/* Header */}
              <div className="grid grid-cols-[106px_74px_72px_98px_64px] items-center py-2 text-[11.5px] text-[#8E9198] border-b border-[#F2F3F5]">
                <span className="flex items-center gap-1">
                  <span>股票名称</span>
                  <InfoCircleBtn
                    onClick={() => nav.showToast('展示前十大权重成分股实时行情与权重变动方向', 'default')}
                  />
                </span>
                <button
                  type="button"
                  onClick={() => toggleStockSort('change')}
                  className="flex items-center justify-end cursor-pointer"
                >
                  <span>涨跌幅</span>
                  <SortArrows
                    active={stockSortField === 'change' ? (stockSortDesc ? 'desc' : 'asc') : 'none'}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => toggleStockSort('weight')}
                  className="flex items-center justify-end cursor-pointer"
                >
                  <span>权重</span>
                  <SortArrows
                    active={stockSortField === 'weight' ? (stockSortDesc ? 'desc' : 'asc') : 'none'}
                  />
                </button>
                <span className="text-right">申万三级行业 ▾</span>
                <span className="text-right">成交额</span>
              </div>

              {/* Rows */}
              <div className="divide-y divide-[#F4F5F7]">
                {sortedConstituents.map((stock) => {
                  const stockUp = stock.changeNum >= 0;
                  return (
                    <div
                      key={stock.code}
                      className="grid grid-cols-[106px_74px_72px_98px_64px] items-center py-2.5"
                    >
                      <div className="min-w-0 pr-1">
                        <div className="text-[14px] font-normal text-[#1A1B1E] truncate leading-snug">
                          {stock.name}
                        </div>
                        <div className="font-num text-[10.5px] text-[#9FA2A9] mt-0.5 leading-tight">
                          {stock.code}
                        </div>
                      </div>

                      <div className="text-right font-num">
                        <div
                          className={`text-[13.5px] font-normal leading-snug ${
                            stockUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                          }`}
                        >
                          {stock.changePct}
                        </div>
                        <div
                          className={`text-[10.5px] mt-0.5 leading-tight ${
                            stockUp ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                          }`}
                        >
                          {stock.price}
                        </div>
                      </div>

                      <div className="text-right font-num text-[13.5px] text-[#1D1E22] flex items-center justify-end gap-0.5">
                        <span>{stock.weight}</span>
                        <span
                          className={`text-[11px] leading-none ${
                            stock.weightTrend === 'up' ? 'text-[#E53A2E]' : 'text-[#24AB27]'
                          }`}
                        >
                          {stock.weightTrend === 'up' ? '↑' : '↓'}
                        </span>
                      </div>

                      <div className="text-right text-[12.5px] text-[#33363F] truncate pl-2">
                        {stock.industry}
                      </div>

                      <div className="text-right font-num text-[12.5px] text-[#33363F]">
                        {stock.turnover}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 市值分布 Sub-section */}
          <div ref={mcapRef} className="px-3.5 pt-5 mt-2 border-t border-[#F4F5F7]">
            <div className="flex items-center gap-2">
              <span className="w-[3px] h-[14px] rounded-full bg-[#3B7BF2] shrink-0" />
              <h4 className="text-[15px] font-medium text-[#1A1B1E]">市值分布</h4>
            </div>
            <div className="mt-1 text-[11px] text-[#9FA2A9] font-num">更新时间：2026-11-30</div>

            {/* 2-Column Market Cap Summary Card */}
            <div className="mt-2.5 bg-[#F8F9FB] rounded-[8px] py-3.5 grid grid-cols-2 divide-x divide-[#EAECEF] text-center">
              <div>
                <div className="font-num text-[15px] font-medium text-[#1A1B1E]">
                  {data.mcapDist.totalMcap}
                </div>
                <div className="text-[11px] text-[#8E9198] mt-1">总市值</div>
              </div>
              <div>
                <div className="font-num text-[15px] font-medium text-[#1A1B1E]">
                  {data.mcapDist.avgMcap}
                </div>
                <div className="text-[11px] text-[#8E9198] mt-1">平均市值</div>
              </div>
            </div>

            {/* Concentric Radial Gauge + Legend */}
            <div className="mt-3">
              <MarketCapRadialChart
                large={data.mcapDist.large}
                mid={data.mcapDist.mid}
                small={data.mcapDist.small}
              />
            </div>
          </div>
        </section>

        {/* Bottom Disclaimer Footer */}
        <footer className="bg-[#F7F8FA] px-4 py-5 text-[11px] text-[#9FA2A9] leading-[1.65]">
          页面数据信息来源于同花顺和万得，本页面任何信息或意见不构成对投资人任何实质性建议或承诺，也不作为任何法律文件，请谨慎参考。市场有风险，投资需谨慎。
        </footer>
      </div>

      {/* Sticky Bottom Action Bar matching 图1 & 图2 */}
      <div className="px-3.5 py-2.5 bg-white border-t border-[#F0F1F4] flex items-center gap-3.5 shrink-0">
        <button
          type="button"
          onClick={() => {
            if (!nav.isLoggedIn) {
              nav.triggerLoginGate('添加指数自选需先登录账号（P0022-I003）');
              return;
            }
            setIsWatchlisted((v) => {
              const next = !v;
              nav.showToast(next ? `已将「${data.name}」加入自选` : `已取消「${data.name}」自选`, 'default');
              return next;
            });
          }}
          className="px-2 flex flex-col items-center justify-center text-[#5C5F66] active:opacity-70 cursor-pointer shrink-0"
        >
          <Heart
            className={`w-[21px] h-[21px] ${
              isWatchlisted ? 'text-[#E51E25] fill-[#E51E25]' : 'text-[#8E9198]'
            }`}
            strokeWidth={1.6}
          />
          <span className="text-[10.5px] mt-0.5 text-[#5C5F66]">
            {isWatchlisted ? '已加自选' : '添加自选'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => nav.navigate('P0007')}
          className="flex-1 h-[44px] rounded-[8px] bg-[#E51E25] text-white text-[16px] font-medium tracking-wide active:opacity-90 cursor-pointer"
        >
          查看相关基金
        </button>
      </div>
    </div>
  );
};
