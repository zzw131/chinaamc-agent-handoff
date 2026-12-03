import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronUp, Search, X } from 'lucide-react';
import { NavActions } from '../types';

export interface WatchlistPickerFund {
  code: string;
  name: string;
  nav: string;
  accNav: string;
  date: string;
  dayChangeText: string; // e.g. '5.93%' (no leading '+' in list, matching 图2)
  dayChangeSigned: string; // e.g. '+5.93%' (for detail page, matching 图3)
  dayChangeNum: number;
  category: '股票型' | '混合型' | '指数型' | '债券型' | 'FOF' | '货币型' | '基础设施';
  riskLevel: string;
  theme?: string;
  industry?: string;
  rating?: string;
  sinceInceptionReturn?: number;
  hs300Return?: number;
  ytdReturn?: string;
  ytdUp?: boolean;
  foundedDate?: string;
  scale?: string;
  managerName?: string;
  managerTenure?: string;
  managerReturn?: string;
  managerBio?: string;
  purchaseFeeOriginal?: string;
  purchaseFeeDiscount?: string;
}

export const WATCHLIST_PICKER_FUNDS: WatchlistPickerFund[] = [
  {
    code: '012924',
    name: '华夏新时代混合(QDII)(美元)',
    nav: '0.2393',
    accNav: '0.2393',
    date: '2026-11-30',
    dayChangeText: '5.93%',
    dayChangeSigned: '+5.93%',
    dayChangeNum: 5.93,
    category: '混合型',
    riskLevel: '中高风险R4',
    theme: 'QDII全球',
    industry: '全球科技',
    rating: '银河四星',
    sinceInceptionReturn: -29.62,
    hs300Return: -15.11,
    ytdReturn: '-11.40%',
    ytdUp: false,
    foundedDate: '2021-11-09',
    scale: '14.86亿',
    managerName: '余广',
    managerTenure: '2021-11-09-至今',
    managerReturn: '-29.62%',
    managerBio:
      '硕士学历，具有多年海外权益与QDII全球配置研究经验，重点关注全球科技、互联网平台及消费创新领域成长型龙头企业。',
    purchaseFeeOriginal: '1.50%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '005534',
    name: '华夏新时代混合(QDII)(人民币)',
    nav: '1.6049',
    accNav: '1.6049',
    date: '2026-11-30',
    dayChangeText: '5.93%',
    dayChangeSigned: '+5.93%',
    dayChangeNum: 5.93,
    category: '混合型',
    riskLevel: '中高风险R4',
    theme: 'QDII全球',
    industry: '全球科技',
    rating: '银河四星',
    sinceInceptionReturn: 60.49,
    hs300Return: 8.24,
    ytdReturn: '-10.82%',
    ytdUp: false,
    foundedDate: '2018-05-30',
    scale: '18.42亿',
    managerName: '余广',
    managerTenure: '2018-05-30-至今',
    managerReturn: '+60.49%',
    managerBio:
      '长期深耕海外科技与新经济板块，结合宏观流动性与产业周期精选境内外优质成长标的。',
    purchaseFeeOriginal: '1.50%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '002891',
    name: '华夏移动互联混合(QDII)(人民币)',
    nav: '1.971',
    accNav: '1.9710',
    date: '2026-11-30',
    dayChangeText: '4.23%',
    dayChangeSigned: '+4.23%',
    dayChangeNum: 4.23,
    category: '混合型',
    riskLevel: '中高风险R4',
    theme: 'QDII全球',
    industry: '互联网科技',
    rating: '银河五星',
    sinceInceptionReturn: 97.1,
    hs300Return: 14.32,
    ytdReturn: '+18.45%',
    ytdUp: true,
    foundedDate: '2016-12-14',
    scale: '26.15亿',
    managerName: '屠环宇',
    managerTenure: '2021-03-18-至今',
    managerReturn: '+42.68%',
    managerBio:
      '清华大学硕士，2015年加入华夏基金，专注TMT、人工智能及全球移动互联网产业链深度研究。',
    purchaseFeeOriginal: '1.50%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '002892',
    name: '华夏移动互联混合(QDII)(美元)',
    nav: '0.2938',
    accNav: '0.2938',
    date: '2026-11-30',
    dayChangeText: '4.22%',
    dayChangeSigned: '+4.22%',
    dayChangeNum: 4.22,
    category: '混合型',
    riskLevel: '中高风险R4',
    theme: 'QDII全球',
    industry: '互联网科技',
    rating: '银河五星',
    sinceInceptionReturn: 84.52,
    hs300Return: 14.32,
    ytdReturn: '+17.92%',
    ytdUp: true,
    foundedDate: '2016-12-14',
    scale: '6.35亿',
    managerName: '屠环宇',
    managerTenure: '2021-03-18-至今',
    managerReturn: '+39.14%',
    managerBio:
      '清华大学硕士，2015年加入华夏基金，专注TMT、人工智能及全球移动互联网产业链深度研究。',
    purchaseFeeOriginal: '1.50%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '002230',
    name: '华夏大中华混合(QDII)',
    nav: '0.873',
    accNav: '0.8730',
    date: '2026-11-30',
    dayChangeText: '4.05%',
    dayChangeSigned: '+4.05%',
    dayChangeNum: 4.05,
    category: '混合型',
    riskLevel: '中高风险R4',
    theme: 'QDII全球',
    industry: '大中华消费',
    rating: '银河三星',
    sinceInceptionReturn: -12.7,
    hs300Return: 6.18,
    ytdReturn: '+9.36%',
    ytdUp: true,
    foundedDate: '2016-01-20',
    scale: '9.18亿',
    managerName: '阳琨',
    managerTenure: '2019-06-12-至今',
    managerReturn: '+15.40%',
    managerBio:
      '资深港股与大中华权益投资经理，侧重估值安全边际与现金流质量兼备的龙头公司。',
    purchaseFeeOriginal: '1.50%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '005698',
    name: '华夏全球科技先锋混合(QDII)A(人民币)',
    nav: '1.8034',
    accNav: '1.8034',
    date: '2026-11-30',
    dayChangeText: '3.75%',
    dayChangeSigned: '+3.75%',
    dayChangeNum: 3.75,
    category: '混合型',
    riskLevel: '中高风险R4',
    theme: 'QDII全球',
    industry: '人工智能',
    rating: '银河五星',
    sinceInceptionReturn: 80.34,
    hs300Return: 11.45,
    ytdReturn: '+21.18%',
    ytdUp: true,
    foundedDate: '2018-04-17',
    scale: '31.74亿',
    managerName: '李湘杰',
    managerTenure: '2018-04-17-至今',
    managerReturn: '+80.34%',
    managerBio:
      '深耕海外科技成长股投资，聚焦半导体算力、云计算及软件基础设施龙头标的。',
    purchaseFeeOriginal: '1.50%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '024239',
    name: '华夏全球科技先锋混合(QDII)C',
    nav: '1.7770',
    accNav: '1.7770',
    date: '2026-11-30',
    dayChangeText: '3.75%',
    dayChangeSigned: '+3.75%',
    dayChangeNum: 3.75,
    category: '混合型',
    riskLevel: '中高风险R4',
    theme: 'QDII全球',
    industry: '人工智能',
    rating: '银河五星',
    sinceInceptionReturn: 24.68,
    hs300Return: 7.12,
    ytdReturn: '+20.54%',
    ytdUp: true,
    foundedDate: '2025-01-15',
    scale: '8.92亿',
    managerName: '李湘杰',
    managerTenure: '2025-01-15-至今',
    managerReturn: '+24.68%',
    managerBio:
      '深耕海外科技成长股投资，聚焦半导体算力、云计算及软件基础设施龙头标的。',
    purchaseFeeOriginal: '0.00%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '019447',
    name: '华夏全球科技先锋混合(QDII)A(美元)',
    nav: '0.2688',
    accNav: '0.2688',
    date: '2026-11-30',
    dayChangeText: '3.74%',
    dayChangeSigned: '+3.74%',
    dayChangeNum: 3.74,
    category: '混合型',
    riskLevel: '中高风险R4',
    theme: 'QDII全球',
    industry: '人工智能',
    rating: '银河五星',
    sinceInceptionReturn: 31.85,
    hs300Return: 6.42,
    ytdReturn: '+20.89%',
    ytdUp: true,
    foundedDate: '2023-10-18',
    scale: '5.14亿',
    managerName: '李湘杰',
    managerTenure: '2023-10-18-至今',
    managerReturn: '+31.85%',
    managerBio:
      '深耕海外科技成长股投资，聚焦半导体算力、云计算及软件基础设施龙头标的。',
    purchaseFeeOriginal: '1.50%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '019833',
    name: '华夏福泽养老目标2035三年持有混合发起式（FOF）Y',
    nav: '1.1245',
    accNav: '1.1245',
    date: '2026-11-30',
    dayChangeText: '3.48%',
    dayChangeSigned: '+3.48%',
    dayChangeNum: 3.48,
    category: 'FOF',
    riskLevel: '中风险R3',
    theme: '养老目标',
    industry: '大类配置',
    rating: '银河四星',
    sinceInceptionReturn: 12.45,
    hs300Return: 4.82,
    ytdReturn: '+7.64%',
    ytdUp: true,
    foundedDate: '2023-11-28',
    scale: '4.68亿',
    managerName: '许利明',
    managerTenure: '2023-11-28-至今',
    managerReturn: '+12.45%',
    managerBio:
      '华夏基金资产配置部资深FOF投资经理，专注个人养老金下滑曲线与多资产动态平衡管理。',
    purchaseFeeOriginal: '1.20%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '588170',
    name: '华夏上证科创板半导体材料设备主题ETF',
    nav: '0.8105',
    accNav: '2.4315',
    date: '2026-11-30',
    dayChangeText: '3.12%',
    dayChangeSigned: '+3.12%',
    dayChangeNum: 3.12,
    category: '指数型',
    riskLevel: '高风险R5',
    theme: '硬科技',
    industry: '半导体',
    rating: '银河五星',
    sinceInceptionReturn: 143.15,
    hs300Return: 4.56,
    ytdReturn: '+94.26%',
    ytdUp: true,
    foundedDate: '2025-03-24',
    scale: '38.62亿',
    managerName: '杨斯琪',
    managerTenure: '2025-03-24-至今',
    managerReturn: '+143.15%',
    managerBio:
      '杨斯琪女士，硕士。2018年7月加入华夏基金管理有限公司，历任数量投资部研究员、基金经理助理，现管理多只科技与红利主题ETF产品。',
    purchaseFeeOriginal: '1.20%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '003834',
    name: '华夏能源革新股票A',
    nav: '2.4160',
    accNav: '2.4160',
    date: '2026-11-30',
    dayChangeText: '2.64%',
    dayChangeSigned: '+2.64%',
    dayChangeNum: 2.64,
    category: '股票型',
    riskLevel: '中高风险R4',
    theme: '新能源',
    industry: '新能源车',
    rating: '银河四星',
    sinceInceptionReturn: 141.6,
    hs300Return: 16.82,
    ytdReturn: '+14.20%',
    ytdUp: true,
    foundedDate: '2017-06-07',
    scale: '74.30亿',
    managerName: '杨宇',
    managerTenure: '2021-07-19-至今',
    managerReturn: '+18.92%',
    managerBio:
      '专注新能源发电、储能与智能电动车产业链景气度研判与精选配置。',
    purchaseFeeOriginal: '1.50%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '004042',
    name: '华夏鼎茂债券A',
    nav: '1.4216',
    accNav: '1.6820',
    date: '2026-11-30',
    dayChangeText: '0.18%',
    dayChangeSigned: '+0.18%',
    dayChangeNum: 0.18,
    category: '债券型',
    riskLevel: '中低风险R2',
    theme: '稳健纯债',
    industry: '固定收益',
    rating: '银河五星',
    sinceInceptionReturn: 42.16,
    hs300Return: 9.21,
    ytdReturn: '+3.61%',
    ytdUp: true,
    foundedDate: '2017-03-15',
    scale: '52.80亿',
    managerName: '刘明宇',
    managerTenure: '2017-12-11-至今',
    managerReturn: '+39.45%',
    managerBio:
      '固定收益部投资总监，擅长宏观利率周期把握与高等级信用债精选。',
    purchaseFeeOriginal: '0.80%',
    purchaseFeeDiscount: '0.00%',
  },
  {
    code: '003003',
    name: '华夏现金增利货币A',
    nav: '1.0000',
    accNav: '1.0000',
    date: '2026-11-30',
    dayChangeText: '0.01%',
    dayChangeSigned: '+0.01%',
    dayChangeNum: 0.01,
    category: '货币型',
    riskLevel: '低风险R1',
    theme: '现金管理',
    industry: '货币市场',
    rating: '银河五星',
    sinceInceptionReturn: 29.85,
    hs300Return: 12.1,
    ytdReturn: '+1.62%',
    ytdUp: true,
    foundedDate: '2004-04-07',
    scale: '428.50亿',
    managerName: '曲波',
    managerTenure: '2014-08-19-至今',
    managerReturn: '+28.40%',
    managerBio:
      '现金管理部资深基金经理，严控流动性与信用风险，追求稳健的短期货币收益。',
    purchaseFeeOriginal: '0.00%',
    purchaseFeeDiscount: '0.00%',
  },
];

const CATEGORY_TABS = [
  '全部基金',
  '股票型',
  '混合型',
  '指数型',
  '债券型',
  'FOF',
  '货币型',
  '基础设施',
] as const;

type CategoryTab = (typeof CATEGORY_TABS)[number];
type FilterMenuKey = 'theme' | 'industry' | 'rating' | 'more' | null;

const FILTER_OPTIONS: Record<Exclude<FilterMenuKey, null>, string[]> = {
  theme: ['全部主题', 'QDII全球', '养老目标', '硬科技', '稳健纯债'],
  industry: ['全部行业', '全球科技', '互联网科技', '人工智能', '半导体', '大类配置'],
  rating: ['全部评级', '银河五星', '银河四星', '银河三星'],
  more: ['全部风险', '中高风险R4', '中风险R3', '高风险R5', '中低风险R2', '低风险R1'],
};

const SolidHeartIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg
    width="17"
    height="16"
    viewBox="0 0 20 18"
    fill="none"
    aria-hidden="true"
    className="shrink-0 transition-colors"
  >
    <path
      d="M10 16.85C9.72 16.85 9.45 16.75 9.23 16.57C5.45 13.53 1.25 10.15 1.25 5.95C1.25 3.12 3.43 1 6.18 1C7.77 1 9.22 1.78 10 2.98C10.78 1.78 12.23 1 13.82 1C16.57 1 18.75 3.12 18.75 5.95C18.75 10.15 14.55 13.53 10.77 16.57C10.55 16.75 10.28 16.85 10 16.85Z"
      fill={active ? '#DF1E26' : '#E0E2E7'}
    />
  </svg>
);

export const WatchlistFundPickerPage: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryTab>('全部基金');
  const [sortDesc, setSortDesc] = useState(true);
  const [openFilter, setOpenFilter] = useState<FilterMenuKey>(null);
  const [selectedTheme, setSelectedTheme] = useState('全部主题');
  const [selectedIndustry, setSelectedIndustry] = useState('全部行业');
  const [selectedRating, setSelectedRating] = useState('全部评级');
  const [selectedRisk, setSelectedRisk] = useState('全部风险');

  const filteredFunds = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WATCHLIST_PICKER_FUNDS.filter((fund) => {
      if (activeCategory !== '全部基金' && fund.category !== activeCategory) return false;
      if (selectedTheme !== '全部主题' && fund.theme !== selectedTheme) return false;
      if (selectedIndustry !== '全部行业' && fund.industry !== selectedIndustry) return false;
      if (selectedRating !== '全部评级' && fund.rating !== selectedRating) return false;
      if (selectedRisk !== '全部风险' && fund.riskLevel !== selectedRisk) return false;
      if (q && !fund.name.toLowerCase().includes(q) && !fund.code.includes(q)) return false;
      return true;
    }).sort((a, b) =>
      sortDesc ? b.dayChangeNum - a.dayChangeNum : a.dayChangeNum - b.dayChangeNum
    );
  }, [
    query,
    activeCategory,
    selectedTheme,
    selectedIndustry,
    selectedRating,
    selectedRisk,
    sortDesc,
  ]);

  const handleToggleHeart = (
    e: React.MouseEvent,
    fund: WatchlistPickerFund
  ) => {
    e.stopPropagation();
    const added = nav.toggleWatchlist({
      code: fund.code,
      name: fund.name,
      unitNav: fund.nav,
      dayChange: fund.dayChangeSigned,
      dayChangeUp: fund.dayChangeNum >= 0,
      category: fund.category,
    });
    nav.showToast(added ? `已将「${fund.name}」加入自选` : `已将「${fund.name}」移出自选`, 'default');
  };

  const handleFilterPick = (key: Exclude<FilterMenuKey, null>, value: string) => {
    if (key === 'theme') setSelectedTheme(value);
    if (key === 'industry') setSelectedIndustry(value);
    if (key === 'rating') setSelectedRating(value);
    if (key === 'more') setSelectedRisk(value);
    setOpenFilter(null);
  };

  const filterButtons: {
    key: Exclude<FilterMenuKey, null>;
    label: string;
    active: boolean;
  }[] = [
    {
      key: 'theme',
      label: selectedTheme === '全部主题' ? '热门主题' : selectedTheme,
      active: selectedTheme !== '全部主题',
    },
    {
      key: 'industry',
      label: selectedIndustry === '全部行业' ? '行业分类' : selectedIndustry,
      active: selectedIndustry !== '全部行业',
    },
    {
      key: 'rating',
      label: selectedRating === '全部评级' ? '基金评级' : selectedRating,
      active: selectedRating !== '全部评级',
    },
    {
      key: 'more',
      label: selectedRisk === '全部风险' ? '更多' : selectedRisk,
      active: selectedRisk !== '全部风险',
    },
  ];

  return (
    <div className="relative h-full w-full flex flex-col bg-white overflow-hidden">
      {/* Top Search & Watchlist Header (1:1 Reference Image 2) */}
      <header className="sticky top-0 z-30 h-[46px] bg-white px-2.5 flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={nav.goBack}
          aria-label="返回上一页"
          className="w-8 h-9 flex items-center justify-center text-[#1A1B1E] active:opacity-65 cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-[23px] h-[23px]" strokeWidth={1.65} />
        </button>

        {/* Search Input Pill */}
        <div className="flex-1 h-[34px] rounded-full bg-[#F5F6F8] px-3.5 flex items-center gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="黄金"
            aria-label="搜索基金名称或代码"
            className="w-full bg-transparent text-[14px] text-[#1A1B1E] placeholder:text-[#A4A8B0] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="清空搜索"
              className="text-[#9EA2AA] cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <Search className="w-[17px] h-[17px] text-[#9EA2AA] shrink-0" strokeWidth={1.65} />
          )}
        </div>

        <button
          type="button"
          onClick={() => nav.goBack()}
          className="px-1.5 h-9 flex items-center justify-center text-[14.5px] font-medium text-[#1A1B1E] whitespace-nowrap active:opacity-65 cursor-pointer shrink-0"
        >
          我的自选
        </button>
      </header>

      {/* Category Tabs Strip (全部基金 / 股票型 / 混合型 / 指数型 / 债券型 / FOF / 货币型 / 基础设施) */}
      <div className="bg-white border-b border-[#F2F3F5] px-3 flex items-center gap-[18px] overflow-x-auto no-scrollbar shrink-0">
        {CATEGORY_TABS.map((tab) => {
          const active = activeCategory === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveCategory(tab)}
              className={`relative h-[40px] flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? 'text-[15px] font-semibold text-[#16171C]'
                  : 'text-[14.5px] font-normal text-[#666A73]'
              }`}
            >
              {tab}
              {active && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[22px] h-[2.5px] rounded-full bg-[#DF1E26]" />
              )}
            </button>
          );
        })}
      </div>

      {/* 4 Filter Pill Buttons Row */}
      <div className="relative bg-white px-3 py-2.5 grid grid-cols-4 gap-2 shrink-0">
        {filterButtons.map((btn) => {
          const isOpen = openFilter === btn.key;
          return (
            <button
              key={btn.key}
              type="button"
              onClick={() => setOpenFilter(isOpen ? null : btn.key)}
              className={`h-[30px] rounded-full px-2 flex items-center justify-center gap-0.5 text-[12px] whitespace-nowrap cursor-pointer transition-colors ${
                btn.active || isOpen
                  ? 'bg-[#FFF1F1] text-[#DF1E26] font-medium'
                  : 'bg-[#F5F6F8] text-[#2B2E35] font-normal'
              }`}
            >
              <span className="truncate">{btn.label}</span>
              {isOpen ? (
                <ChevronUp className="w-[12px] h-[12px] shrink-0" strokeWidth={1.8} />
              ) : (
                <ChevronDown className="w-[12px] h-[12px] shrink-0 text-[#525660]" strokeWidth={1.8} />
              )}
            </button>
          );
        })}

        {/* Dropdown Filter Panel */}
        {openFilter && (
          <div className="absolute left-0 right-0 top-full z-40 bg-white border-t border-[#F0F1F4] shadow-[0_12px_28px_rgba(0,0,0,0.12)] px-3.5 py-3">
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS[openFilter].map((opt) => {
                const isSelected =
                  (openFilter === 'theme' && selectedTheme === opt) ||
                  (openFilter === 'industry' && selectedIndustry === opt) ||
                  (openFilter === 'rating' && selectedRating === opt) ||
                  (openFilter === 'more' && selectedRisk === opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleFilterPick(openFilter, opt)}
                    className={`px-3 py-1.5 rounded-full text-[12.5px] cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFF1F1] text-[#DF1E26] font-medium border border-[#F5B8BB]'
                        : 'bg-[#F5F6F8] text-[#33363F]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Column Header Bar (最新净值 | 日-涨跌幅 i | ⌄) */}
      <div className="bg-[#F7F8FA] h-[38px] px-3.5 flex items-center border-t border-[#EFF0F3] shrink-0">
        <div className="w-[54%] text-[12.5px] text-[#7A7E86] font-normal">最新净值</div>
        <div className="flex-1 flex items-center justify-between">
          <button
            type="button"
            onClick={() =>
              nav.showToast('按最新交易日净值涨跌幅排序（红涨绿跌）', 'default')
            }
            className="flex items-center gap-1 text-[13px] font-medium text-[#DF1E26] cursor-pointer"
          >
            <span>日-涨跌幅</span>
            <span className="inline-flex items-center justify-center w-[13px] h-[13px] rounded-full bg-[#D2D5DC] text-white text-[9px] font-bold leading-none">
              i
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSortDesc((v) => !v)}
            aria-label={sortDesc ? '切换为升序' : '切换为降序'}
            className="w-7 h-7 flex items-center justify-end text-[#DF1E26] cursor-pointer active:opacity-65"
          >
            <ChevronDown
              className={`w-[16px] h-[16px] transition-transform ${sortDesc ? '' : 'rotate-180'}`}
              strokeWidth={1.6}
            />
          </button>
        </div>
      </div>

      {/* Scrollable Fund List (1:1 Two-Line Card Layout Matching Image 2) */}
      <div
        className="flex-1 overflow-y-auto no-scrollbar bg-white divide-y divide-[#F2F3F5]"
        onClick={() => {
          if (openFilter) setOpenFilter(null);
        }}
      >
        {filteredFunds.length === 0 ? (
          <div className="py-20 text-center text-[14px] text-[#9EA3AD]">
            暂无符合条件的基金产品
          </div>
        ) : (
          filteredFunds.map((fund) => {
            const liked = nav.isInWatchlist(fund.code);
            const isUp = fund.dayChangeNum >= 0;
            return (
              <div
                key={fund.code}
                role="button"
                tabIndex={0}
                onClick={() =>
                  nav.navigate('FUND_DETAIL', {
                    fundCode: fund.code,
                    fundName: fund.name,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    nav.navigate('FUND_DETAIL', {
                      fundCode: fund.code,
                      fundName: fund.name,
                    });
                  }
                }}
                className="px-3.5 py-3.5 active:bg-[#FAFBFD] cursor-pointer"
              >
                {/* Row 1: Fund Name + Code + Heart Icon */}
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0 flex-1 text-[15px] leading-[1.38] text-[#1B1D22] font-normal">
                    <span>{fund.name}</span>
                    <span className="ml-2 font-num text-[14px] text-[#9FA4AE] font-normal">
                      {fund.code}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleToggleHeart(e, fund)}
                    aria-label={liked ? `取消自选${fund.name}` : `添加自选${fund.name}`}
                    className="pt-0.5 pl-1 shrink-0 cursor-pointer active:scale-90 transition-transform"
                  >
                    <SolidHeartIcon active={liked} />
                  </button>
                </div>

                {/* Row 2: Unit NAV + [Date] | Day Change % */}
                <div className="mt-2.5 flex items-baseline">
                  <div className="w-[54%] flex items-baseline min-w-0">
                    <span className="font-num text-[22px] font-normal text-[#16171C] leading-none tracking-[-0.015em]">
                      {fund.nav}
                    </span>
                    <span className="ml-2 font-num text-[12px] text-[#A4A8B0] leading-none whitespace-nowrap">
                      [{fund.date}]
                    </span>
                  </div>

                  <div className="flex-1 flex items-baseline justify-start pl-2">
                    <span
                      className={`font-num text-[22px] font-normal leading-none tracking-[-0.015em] ${
                        isUp ? 'text-[#DF1E26]' : 'text-[#24A462]'
                      }`}
                    >
                      {fund.dayChangeText}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
