import React, { useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  Heart,
  X,
  Flame,
  Info,
  ChevronRight,
  PlusSquare,
  ChevronLeft,
} from 'lucide-react';
import { NavActions } from '../types';
import { H5ContainerNotice, TopHeader } from '../components/AppChrome';
import { ALL_FUNDS_LIST, HOT_SEARCH_FUNDS, INDEX_ROWS } from '../data/appData';

/* ============================================================================
 * P0007 全部基金 (WebView H5)
 * ========================================================================== */
export const P0007AllFunds: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const categories = ['全部基金', '股票型', '混合型', '指数型', '债券型', '货币型'] as const;
  const tagChips = ['QDII全球基金', '历史绩优纯债', '银河五星'] as const;
  const periods = ['近6月', '今年以来', '近1年', '近3年', '近5年'] as const;

  const [activeCat, setActiveCat] = useState<(typeof categories)[number]>('全部基金');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activePeriod, setActivePeriod] = useState<(typeof periods)[number]>('近1年');
  const [sortBy, setSortBy] = useState<'return' | 'netValue' | 'sharpe'>('return');
  const [sortDesc, setSortDesc] = useState(true);

  const parseMetric = (val: string) => {
    const cleaned = val.replace('%', '').replace('+', '');
    const num = parseFloat(cleaned);
    return Number.isNaN(num) ? -9999 : num;
  };

  const filtered = ALL_FUNDS_LIST.filter((f) => {
    if (activeCat !== '全部基金' && f.type !== activeCat) return false;
    if (activeTag && !f.tags.includes(activeTag)) return false;
    return true;
  }).sort((a, b) => {
    const valA =
      sortBy === 'return'
        ? parseMetric(a.returns[activePeriod])
        : sortBy === 'netValue'
        ? parseMetric(a.netValue)
        : parseMetric(a.sharpe);
    const valB =
      sortBy === 'return'
        ? parseMetric(b.returns[activePeriod])
        : sortBy === 'netValue'
        ? parseMetric(b.netValue)
        : parseMetric(b.sharpe);
    return sortDesc ? valB - valA : valA - valB;
  });

  const handleSortClick = (field: 'return' | 'netValue' | 'sharpe') => {
    if (sortBy === field) setSortDesc((v) => !v);
    else {
      setSortBy(field);
      setSortDesc(true);
    }
    nav.showToast('切换排序字段（P0007-I003 未验证交互）', 'unverified');
  };

  return (
    <div className="h-full w-full flex flex-col bg-white overflow-hidden">
      <TopHeader
        title="全部基金"
        onBack={nav.goBack}
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => nav.navigate('P0020')}
              aria-label="搜索基金"
              className="w-8 h-8 flex items-center justify-center text-[#16171C] cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" />
            </button>
            <button
              type="button"
              onClick={() => nav.navigate('MY_WATCHLIST')}
              className="text-[13px] font-medium text-[#16171C] whitespace-nowrap cursor-pointer"
            >
              自选
            </button>
          </div>
        }
      />
      <H5ContainerNotice label="WebView (H5) · 全部基金列表" />

      {/* Category Tabs (P0007-I001 verified) */}
      <div className="px-3 flex items-center gap-4 overflow-x-auto no-scrollbar border-b border-[#F2F3F5] shrink-0">
        {categories.map((cat) => {
          const active = activeCat === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`relative py-2.5 text-[14px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active ? 'text-[#16171C] font-bold' : 'text-[#666666]'
              }`}
            >
              {cat}
              {active && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2.5px] rounded-full bg-[#E31B23]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Tag Chips + Filter */}
      <div className="px-3 py-2 flex items-center justify-between gap-2 border-b border-[#F4F5F7] shrink-0">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {tagChips.map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(active ? null : tag)}
                className={`px-2.5 py-1 rounded text-[11.5px] whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FEEEEF] text-[#E31B23] font-medium'
                    : 'bg-[#F5F6F8] text-[#555964]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => nav.navigate('FUND_FILTER')}
          className="flex items-center gap-1 pl-2 border-l border-[#ECEEF1] text-[12px] text-[#33363F] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>筛选</span>
        </button>
      </div>

      {/* Sortable Column Headers (P0007-I003) */}
      <div className="px-3 py-2 grid grid-cols-[1.7fr_0.85fr_0.95fr_0.7fr] items-center text-[11px] text-[#8A8F99] bg-[#FAFBFD] border-b border-[#EFEFEF] shrink-0">
        <div className="text-[#4B4E57] font-medium">基金名称</div>
        <button
          type="button"
          onClick={() => handleSortClick('netValue')}
          className="text-right pr-2 cursor-pointer"
        >
          <span className={sortBy === 'netValue' ? 'text-[#E31B23] font-semibold' : 'text-[#4B4E57]'}>
            最新净值
          </span>
        </button>
        <button
          type="button"
          onClick={() => handleSortClick('return')}
          className="text-right pr-2 cursor-pointer"
        >
          <div className={sortBy === 'return' ? 'text-[#E31B23] font-semibold' : 'text-[#4B4E57]'}>
            涨跌幅 {sortBy === 'return' ? (sortDesc ? '▼' : '▲') : ''}
          </div>
          <div className="text-[10px]">{activePeriod}</div>
        </button>
        <button
          type="button"
          onClick={() => handleSortClick('sharpe')}
          className="text-right cursor-pointer"
        >
          <div className={sortBy === 'sharpe' ? 'text-[#E31B23] font-semibold' : 'text-[#4B4E57]'}>
            夏普比率
          </div>
          <div className="text-[10px]">近1年</div>
        </button>
      </div>

      {/* Fund List Rows (P0007-I004 verified -> Login Gate, P0008 blocked) */}
      <div className="flex-1 overflow-y-auto divide-y divide-[#F4F5F7]">
        {filtered.map((fund) => {
          const retStr = fund.returns[activePeriod];
          const isDown = retStr.startsWith('-');
          const isNeutral = retStr === '--';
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
              className="w-full px-3 py-3 grid grid-cols-[1.7fr_0.85fr_0.95fr_0.7fr] items-start text-left hover:bg-[#FAFAFB] active:bg-[#F5F6F8] cursor-pointer"
            >
              <div className="pr-2 min-w-0">
                <div className="text-[13.5px] font-semibold text-[#16171C] leading-snug">
                  {fund.name}
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#8A8F99] font-num">
                  <span>{fund.code}</span>
                  <PlusSquare className="w-3 h-3 text-[#B6BCC2]" />
                  {fund.mock && <span className="text-[10px] text-[#9B6B16]">[MOCK]</span>}
                </div>
                {fund.starRating && (
                  <div className="mt-1 inline-block text-[10px] text-[#E04338] bg-[#FFF0EE] px-1.5 py-0.5 rounded-xs">
                    {fund.starRating}
                  </div>
                )}
              </div>

              <div className="text-right pr-2 font-num">
                <div className="text-[13.5px] font-semibold text-[#16171C]">{fund.netValue}</div>
                <div className="text-[10.5px] text-[#8A8F99] mt-0.5">{fund.netDate}</div>
              </div>

              <div className="text-right pr-2 font-num">
                <span
                  className={`text-[14px] font-bold ${
                    isNeutral
                      ? 'text-[#8A8F99]'
                      : isDown
                      ? 'text-[#24AB27]'
                      : 'text-[#EE3F33]'
                  }`}
                >
                  {retStr}
                </span>
              </div>

              <div className="text-right font-num text-[13.5px] font-medium text-[#16171C]">
                {fund.sharpe}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Timeframe Bar (P0007-I005) */}
      <div className="px-3 py-2 bg-white border-t border-[#ECEEF1] flex items-center justify-between gap-1 shrink-0">
        {periods.map((p) => {
          const active = activePeriod === p;
          return (
            <button
              key={p}
              type="button"
              onClick={() => {
                setActivePeriod(p);
                nav.showToast(`切换统计区间：${p}（P0007-I005 未验证）`, 'unverified');
              }}
              className={`px-2.5 py-1.5 rounded-full text-[11.5px] whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-[#FEEEEF] text-[#E31B23] font-semibold'
                  : 'bg-[#F6F6F6] text-[#555964]'
              }`}
            >
              {p}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * P0020 搜索
 * ========================================================================== */
export const P0020Search: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [query, setQuery] = useState('');
  const hotKeywords = ['半导体', '华夏纯债债券', '黄金', '直销平台资产归集'];

  const handleSubmit = (q?: string) => {
    const finalQuery = (q ?? query).trim() || '半导体';
    nav.navigate('P0021', { keyword: finalQuery });
  };

  return (
    <div className="h-full w-full flex flex-col bg-white overflow-hidden">
      {/* Top Search Header (P0020-I001 / I002 verified) */}
      <div className="px-2.5 py-2.5 flex items-center gap-2 border-b border-[#F2F3F5] shrink-0">
        <button
          type="button"
          onClick={nav.goBack}
          aria-label="返回"
          className="w-9 h-9 flex items-center justify-center text-[#16171C] cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
        </button>

        <div className="flex-1 h-[36px] rounded-full bg-[#F5F6F8] px-3 flex items-center gap-2">
          <Search className="w-4 h-4 text-[#8A8F99] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="半导体"
            className="w-full bg-transparent text-[13.5px] text-[#16171C] placeholder:text-[#9AA0A8] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="清空输入"
              className="text-[#8A8F99] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => handleSubmit()}
          className="px-4 h-[34px] rounded-full bg-[#E31B23] text-white text-[13px] font-medium whitespace-nowrap shrink-0 active:opacity-85 cursor-pointer"
        >
          搜索
        </button>
      </div>

      {/* Hot Keyword Strip (P0020-I003 verified) */}
      <div className="px-3.5 py-2.5 flex items-center gap-3 overflow-x-auto no-scrollbar text-[12.5px] text-[#33363F] shrink-0">
        {hotKeywords.map((kw, i) => (
          <React.Fragment key={kw}>
            <button
              type="button"
              onClick={() => setQuery(kw)}
              className="whitespace-nowrap shrink-0 hover:text-[#E31B23] cursor-pointer"
            >
              {kw}
            </button>
            {i < hotKeywords.length - 1 && (
              <span className="text-[#E2E4E8]" aria-hidden="true">|</span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Hot Search Ranking Card (P0020-I004) */}
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        <div className="rounded-xl border border-[#FCE5E6] bg-gradient-to-b from-[#FFF5F5] via-white to-white overflow-hidden">
          <div className="px-3.5 pt-3 pb-2 flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-[#E31B23]" fill="#E31B23" />
            <h2 className="text-[14.5px] font-bold text-[#D91E24]">热门搜索</h2>
          </div>

          <div className="divide-y divide-[#F6F7F8]">
            {HOT_SEARCH_FUNDS.map((item) => {
              const isDown = item.change.startsWith('-');
              const rankColor =
                item.rank === 1
                  ? 'text-[#E31B23] font-bold'
                  : item.rank === 2
                  ? 'text-[#EB6A1E] font-bold'
                  : item.rank === 3
                  ? 'text-[#E89B25] font-bold'
                  : 'text-[#A0A5AE] font-semibold';

              return (
                <div
                  key={item.code}
                  onClick={() => handleSubmit(item.name.slice(0, 6))}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit(item.name.slice(0, 6))}
                  className="px-3.5 py-2.5 flex items-center justify-between gap-2 hover:bg-[#FAFAFB] active:bg-[#F5F6F8] cursor-pointer"
                >
                  <div className="flex items-start gap-2.5 min-w-0 flex-1">
                    <span className={`font-num text-[14px] w-4 text-center shrink-0 pt-0.5 ${rankColor}`}>
                      {item.rank}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[#16171C] leading-snug">
                        {item.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#8A8F99] font-num">
                        {item.code} · {item.type}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right">
                      <div
                        className={`font-num text-[14px] font-semibold ${
                          isDown ? 'text-[#24AB27]' : 'text-[#EE3F33]'
                        }`}
                      >
                        {item.change}
                      </div>
                      <div className="text-[10px] text-[#8A8F99]">{item.period}</div>
                    </div>
                    <button
                      type="button"
                      aria-label="加自选"
                      onClick={(e) => {
                        e.stopPropagation();
                        nav.triggerLoginGate('添加自选基金需先登录账号');
                      }}
                      className="p-1 text-[#D8DCE2] hover:text-[#E31B23] cursor-pointer"
                    >
                      <Heart className="w-4 h-4" fill="currentColor" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * P0021 搜索结果
 * ========================================================================== */
export const P0021SearchResult: React.FC<{ nav: NavActions; keyword?: string }> = ({
  nav,
  keyword = '半导体',
}) => {
  const [query, setQuery] = useState(keyword);
  const [showMore, setShowMore] = useState(false);

  const highlightText = (text: string) => {
    if (!query.trim()) return text;
    const parts = text.split(query.trim());
    if (parts.length === 1) return text;
    return parts.map((part, i) => (
      <React.Fragment key={i}>
        {part}
        {i < parts.length - 1 && <span className="text-[#E31B23]">{query.trim()}</span>}
      </React.Fragment>
    ));
  };

  const primaryFunds = [
    {
      name: '华夏上证科创板半导体材料设备主题ETF',
      code: '588170',
      type: '指数型',
      change: '+37.47%',
      period: '近1年涨跌幅',
    },
    {
      name: '华夏上证科创板半导体材料设备主题ETF发起式联接C',
      code: '024418',
      type: '指数型',
      change: '+33.96%',
      period: '近1年涨跌幅',
    },
    {
      name: '华夏中证半导体材料设备主题ETF',
      code: '562590',
      type: '指数型',
      change: '+33.27%',
      period: '近1年涨跌幅',
    },
    {
      name: '华夏半导体龙头混合发起式A',
      code: '016500',
      type: '混合型',
      change: '+31.75%',
      period: '近1年涨跌幅',
    },
    ...(showMore
      ? [
          {
            name: 'MOCK_示例黄金主题股票A',
            code: 'MOCK000003',
            type: 'MOCK_股票型',
            change: '+1.25%',
            period: '近1年涨跌幅 (MOCK)',
          },
        ]
      : []),
  ];

  const relatedIndices = [
    { name: '科创半导体材料设备', code: '950125.CSI', val: '估值过低', valLow: true, change: '+43.77%' },
    { name: '半导体材料设备', code: '931743.CSI', val: '估值偏高', valLow: false, change: '+38.82%' },
  ];

  return (
    <div className="h-full w-full flex flex-col bg-[#F6F7F8] overflow-hidden">
      {/* Top Search Bar */}
      <div className="px-2.5 py-2.5 bg-white flex items-center gap-2 border-b border-[#F2F3F5] shrink-0">
        <button
          type="button"
          onClick={nav.goBack}
          aria-label="返回"
          className="w-9 h-9 flex items-center justify-center text-[#16171C] cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
        </button>

        <div className="flex-1 h-[36px] rounded-full bg-[#F5F6F8] px-3 flex items-center gap-2">
          <Search className="w-4 h-4 text-[#8A8F99] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-[13.5px] text-[#16171C] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[#8A8F99] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => nav.showToast(`已刷新关键词「${query || '半导体'}」搜索结果`)}
          className="px-4 h-[34px] rounded-full bg-[#E31B23] text-white text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          搜索
        </button>
      </div>

      {/* Scrollable Result Groups */}
      <div className="flex-1 overflow-y-auto space-y-2.5 pb-5">
        {/* Related Funds */}
        <section className="bg-white px-4 py-3.5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15px] font-bold text-[#16171C]">相关基金</h2>
            <Info className="w-4 h-4 text-[#C5C9D0]" />
          </div>

          {/* Featured Fund Card with CTAs (P0021-I001 / P0021-I002 verified) */}
          <div className="pb-3.5 border-b border-[#F2F3F5]">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="text-[14.5px] font-semibold text-[#16171C] leading-snug">
                  {highlightText('华夏上证科创板半导体材料设备主题ETF发起式联接A')}
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#8A8F99]">
                  <span className="font-num">024417</span>
                  <span>·</span>
                  <span>满7天0赎回费</span>
                  <span className="text-[#E31B23] border border-[#F5B5B8] px-1 rounded-xs text-[10px]">
                    买入0费率
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-num text-[16px] font-bold text-[#24AB27]">-29.36%</div>
                <div className="text-[10.5px] text-[#8A8F99]">近6月涨跌幅</div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => nav.triggerLoginGate('加入自选需先登录账号（P0021-I001）')}
                className="h-[38px] rounded-lg bg-[#FFF1F1] text-[#E31B23] text-[13.5px] font-medium active:opacity-85 cursor-pointer"
              >
                加自选
              </button>
              <button
                type="button"
                onClick={() =>
                  nav.triggerLoginGate('0申购费买入触发登录拦截（P0021-I002 · B006 安全边界）')
                }
                className="h-[38px] rounded-lg bg-[#E31B23] text-white text-[13.5px] font-medium active:opacity-85 cursor-pointer"
              >
                0申购费买入
              </button>
            </div>
          </div>

          {/* Fund List */}
          <div className="divide-y divide-[#F4F5F7]">
            {primaryFunds.map((f) => (
              <div
                key={f.code}
                onClick={() =>
                  nav.navigate('FUND_DETAIL', {
                    fundCode: f.code,
                    fundName: f.name,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) =>
                  e.key === 'Enter' &&
                  nav.navigate('FUND_DETAIL', {
                    fundCode: f.code,
                    fundName: f.name,
                  })
                }
                className="py-3 flex items-center justify-between gap-2 cursor-pointer active:bg-[#FAFAFB]"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-medium text-[#16171C] leading-snug">
                    {highlightText(f.name)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#8A8F99] font-num">
                    {f.code} · {f.type}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="text-right">
                    <div className="font-num text-[14.5px] font-semibold text-[#EE3F33]">
                      {f.change}
                    </div>
                    <div className="text-[10px] text-[#8A8F99]">{f.period}</div>
                  </div>
                  <Heart className="w-4 h-4 text-[#D8DCE2]" fill="currentColor" />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setShowMore((v) => !v);
              nav.showToast('展开更多相关基金（P0021-I003 未验证交互）', 'unverified');
            }}
            className="w-full pt-2.5 text-center text-[12.5px] text-[#7A7D82] cursor-pointer"
          >
            {showMore ? '收起部分结果 «' : '查看更多 »'}
          </button>
        </section>

        {/* Related Indices (P0021-I004 verified -> P0022) */}
        <section className="bg-white px-4 py-3.5">
          <h2 className="text-[15px] font-bold text-[#16171C] mb-2">相关指数</h2>
          <div className="divide-y divide-[#F4F5F7]">
            {relatedIndices.map((idx) => (
              <button
                key={idx.code}
                type="button"
                onClick={() => nav.navigate('P0022', { indexCode: idx.code })}
                className="w-full py-3 flex items-center justify-between text-left active:bg-[#FAFAFB] cursor-pointer"
              >
                <div>
                  <div className="text-[14px] font-medium text-[#16171C]">
                    {highlightText(idx.name)}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="font-num text-[11px] text-[#8A8F99]">{idx.code}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-xs ${
                        idx.valLow
                          ? 'bg-[#E8F4E8] text-[#24AB27]'
                          : 'bg-[#FFF0EE] text-[#E04338]'
                      }`}
                    >
                      {idx.val}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="font-num text-[14.5px] font-semibold text-[#EE3F33]">
                      {idx.change}
                    </div>
                    <div className="text-[10px] text-[#8A8F99]">近1年涨跌幅</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#C5C9D0]" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Related Content (P0021-I005 unverified) */}
        <section className="bg-white px-4 py-3.5">
          <h2 className="text-[15px] font-bold text-[#16171C] mb-2">相关内容</h2>
          <button
            type="button"
            onClick={() => nav.navigate('ARTICLE_DETAIL')}
            className="w-full py-2 text-left active:opacity-80 cursor-pointer"
          >
            <div className="text-[13.5px] font-medium text-[#16171C] leading-snug">
              市场热点 · {query || '半导体'}产业链景气度跟踪与估值分位观察
            </div>
            <div className="mt-1 text-[11px] text-[#8A8F99]">华夏基金投研视角 · 11-27</div>
          </button>
        </section>
      </div>
    </div>
  );
};

/* ============================================================================
 * P0022 指数详情 (1:1 精细还原，独立模块 ./IndexDetailPage)
 * ========================================================================== */
export { P0022IndexDetail } from './IndexDetailPage';

