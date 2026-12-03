import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CreditCard,
  Info,
  MessageSquareMore,
  RefreshCw,
  Share2,
  ThumbsUp,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { NavActions } from '../types';
import xiaoxiaAvatar from '../assets/images/manager_live_avatar_1_1796020411248.webp';
import managerMaleAvatar from '../assets/images/manager_live_avatar_2_1796020411698.webp';
import managerFemaleAvatar from '../assets/images/manager_live_avatar_3_1796020413849.webp';
import managerYoungMaleAvatar from '../assets/images/manager_avatar_male_young_1796021861522.webp';
import managerStudioFemaleAvatar from '../assets/images/manager_avatar_female_studio_1796021861995.webp';

/* ============================================================================
 * 1. FUND_TRADING_RULES: 交易信息（费率、买入卖出规则）
 *    1:1 restored from P0034_交易信息_费率规则_001.png & scroll_001.png
 * ========================================================================== */
export const FundTradingRulesPage: React.FC<{ nav: NavActions; fundName?: string }> = ({
  nav,
}) => {
  return (
    <div className="relative h-full w-full flex flex-col bg-[#F5F6F8] overflow-hidden">
      <header className="sticky top-0 z-30 h-[46px] bg-white px-2 flex items-center justify-between border-b border-[#F0F1F4] shrink-0">
        <button
          type="button"
          onClick={() => nav.goBack()}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center text-[#1A1B1E] active:opacity-65 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
        </button>
        <h1 className="text-[16.5px] font-medium text-[#1A1B1E]">交易信息</h1>
        <div className="w-10" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-8 space-y-2.5">
        {/* Section 1: 买入(申购)流程 */}
        <section className="bg-white px-4 pt-4 pb-4">
          <h2 className="text-[16px] font-medium text-[#1A1B1E] pb-3 border-b border-[#F3F4F6]">
            买入(申购)流程
          </h2>

          <div className="mt-4">
            <div className="grid grid-cols-3 text-[13.5px] text-[#222429]">
              <span className="text-left">买入</span>
              <span className="text-center">确认份额</span>
              <span className="text-right">查询盈亏</span>
            </div>

            <div className="mt-2.5 relative flex items-center justify-between px-1">
              <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-[2px] bg-[#F5B041]" />
              <span className="relative z-10 w-[10px] h-[10px] rounded-full bg-white border-[2.5px] border-[#F5B041]" />
              <span className="relative z-10 w-[10px] h-[10px] rounded-full bg-white border-[2.5px] border-[#F5B041]" />
              <span className="relative z-10 w-[10px] h-[10px] rounded-full bg-white border-[2.5px] border-[#F5B041]" />
            </div>

            <div className="mt-2 grid grid-cols-3 text-[12px] text-[#8E9198] font-num">
              <span className="text-left">今日15点后</span>
              <span className="text-center">12-02(周三)</span>
              <span className="text-right">12-03(周四)晚</span>
            </div>
          </div>

          <div className="mt-4 rounded-[6px] bg-[#F8F8FA] px-3 py-2.5 text-[12px] text-[#666A73] leading-[1.6]">
            以交易日的15：00为界限，15：00后的交易将视作下一交易日的申请。周末及法定假日不属于交易日。基金份额确认当天产生盈亏。
          </div>
        </section>

        {/* Section 2: 卖出（赎回）流程 */}
        <section className="bg-white px-4 pt-4 pb-4">
          <h2 className="text-[16px] font-medium text-[#1A1B1E] pb-3">卖出（赎回）流程</h2>

          <div className="space-y-3">
            {/* Subcard 1: 到账活期通 */}
            <div className="rounded-[8px] bg-[#FAFAFB] px-3.5 py-3.5">
              <div className="flex items-center justify-between text-[14px] text-[#1A1B1E]">
                <span>卖出申请</span>
                <span>到账活期通</span>
              </div>

              <div className="mt-2.5 flex items-center gap-2">
                <Upload className="w-[18px] h-[18px] text-[#F5B041] shrink-0" strokeWidth={1.8} />
                <div className="flex-1 h-[2px] bg-[#F5B041]" />
                <span className="text-[11px] font-semibold italic text-[#E69D28] shrink-0 leading-none">
                  活期通
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-[12px] text-[#8E9198] font-num">
                <span>今日15点后</span>
                <span>12-02(周三)</span>
              </div>

              <p className="mt-2.5 text-[12px] text-[#666A73] leading-[1.6]">
                赎回至活期通后再快速取现，资金（10万以内）最快T+1下午16点后到账
                <Info className="inline-block w-3.5 h-3.5 text-[#C8CBD2] ml-1 align-text-bottom" />
              </p>
            </div>

            {/* Subcard 2: 到账银行卡 */}
            <div className="rounded-[8px] bg-[#FAFAFB] px-3.5 py-3.5">
              <div className="flex items-center justify-between text-[14px] text-[#1A1B1E]">
                <span>卖出申请</span>
                <span>到账银行卡</span>
              </div>

              <div className="mt-2.5 flex items-center gap-2">
                <Upload className="w-[18px] h-[18px] text-[#F5B041] shrink-0" strokeWidth={1.8} />
                <div className="flex-1 h-[2px] bg-[#F5B041]" />
                <CreditCard className="w-[18px] h-[18px] text-[#F5B041] shrink-0" strokeWidth={1.8} />
              </div>

              <div className="mt-2 flex items-center justify-between text-[12px] text-[#8E9198] font-num">
                <span>今日15点后</span>
                <span>12-04(周五)</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: 基金申购费率 */}
        <section className="bg-white px-4 pt-4 pb-4">
          <h2 className="text-[16px] font-medium text-[#1A1B1E] pb-3 border-b border-[#F3F4F6]">
            基金申购费率
          </h2>

          <div className="mt-3.5 border border-[#E5E7EB] rounded-[4px] overflow-hidden text-[12px] text-[#33363F]">
            <div className="grid grid-cols-[74px_1fr_92px]">
              <div className="row-span-5 bg-[#FAFAFB] border-r border-[#E5E7EB] flex items-center justify-center text-[#555964]">
                前端收费
              </div>
              <div className="bg-[#FAFAFB] py-2.5 text-center text-[#555964] border-b border-r border-[#E5E7EB]">
                条件
              </div>
              <div className="bg-[#FAFAFB] py-2.5 text-center text-[#555964] border-b border-[#E5E7EB]">
                费率
              </div>

              {[
                { cond: '申购金额 ≥ 1,000 万元', rate: '1000.00元/笔' },
                { cond: '500 万元 ≤ 申购金额 < 1,000 万元', rate: '0.10%' },
                { cond: '100 万元 ≤ 申购金额 < 500 万元', rate: '0.30%' },
                { cond: '申购金额 < 100 万元', rate: '0.60%' },
              ].map((row, idx, arr) => (
                <React.Fragment key={row.cond}>
                  <div
                    className={`py-2.5 px-2 text-center font-num border-r border-[#E5E7EB] ${
                      idx < arr.length - 1 ? 'border-b' : ''
                    }`}
                  >
                    {row.cond}
                  </div>
                  <div
                    className={`py-2.5 px-2 text-center font-num ${
                      idx < arr.length - 1 ? 'border-b border-[#E5E7EB]' : ''
                    }`}
                  >
                    {row.rate}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: 基金赎回费率 */}
        <section className="bg-white px-4 pt-4 pb-4">
          <h2 className="text-[16px] font-medium text-[#1A1B1E] pb-3 border-b border-[#F3F4F6]">
            基金赎回费率
          </h2>

          <div className="mt-3.5 border border-[#E5E7EB] rounded-[4px] overflow-hidden text-[12px] text-[#33363F]">
            <div className="grid grid-cols-[74px_1fr_92px]">
              <div className="row-span-4 bg-[#FAFAFB] border-r border-[#E5E7EB] flex items-center justify-center text-[#555964]">
                赎回费率
              </div>
              <div className="bg-[#FAFAFB] py-2.5 text-center text-[#555964] border-b border-r border-[#E5E7EB]">
                条件
              </div>
              <div className="bg-[#FAFAFB] py-2.5 text-center text-[#555964] border-b border-[#E5E7EB]">
                费率
              </div>

              {[
                { cond: '持有期限 ≥ 30 日', rate: '0.00%' },
                { cond: '7 日 ≤ 持有期限 < 30 日', rate: '0.50%' },
                { cond: '持有期限 < 7 日', rate: '1.50%' },
              ].map((row, idx, arr) => (
                <React.Fragment key={row.cond}>
                  <div
                    className={`py-2.5 px-2 text-center font-num border-r border-[#E5E7EB] ${
                      idx < arr.length - 1 ? 'border-b' : ''
                    }`}
                  >
                    {row.cond}
                  </div>
                  <div
                    className={`py-2.5 px-2 text-center font-num ${
                      idx < arr.length - 1 ? 'border-b border-[#E5E7EB]' : ''
                    }`}
                  >
                    {row.rate}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: 基金运作费 */}
        <section className="bg-white px-4 pt-4 pb-4">
          <h2 className="text-[16px] font-medium text-[#1A1B1E] pb-3 border-b border-[#F3F4F6]">
            基金运作费
          </h2>

          <div className="mt-3.5 border border-[#E5E7EB] rounded-[4px] overflow-hidden text-[12.5px] text-[#33363F]">
            {[
              { label: '基金管理费', val: '0.15%' },
              { label: '基金托管费', val: '0.05%' },
              { label: '销售服务费', val: '--' },
            ].map((row, idx, arr) => (
              <div
                key={row.label}
                className={`grid grid-cols-[106px_1fr] ${
                  idx < arr.length - 1 ? 'border-b border-[#E5E7EB]' : ''
                }`}
              >
                <div className="bg-[#FAFAFB] py-2.5 px-3 text-center text-[#555964] border-r border-[#E5E7EB]">
                  {row.label}
                </div>
                <div className="py-2.5 px-3.5 text-right font-num text-[#1A1B1E]">{row.val}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. FUND_ARCHIVE: 基金档案（基金概况 / 公告 / 分红记录）
 *    1:1 restored from P0034_基金档案_基金概况/公告/分红记录 screenshots & XML
 * ========================================================================== */
export const FundArchivePage: React.FC<{
  nav: NavActions;
  initialTab?: 'overview' | 'notice' | 'dividend';
  fundCode?: string;
  fundName?: string;
}> = ({ nav, initialTab = 'overview', fundCode, fundName }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'notice' | 'dividend'>(initialTab);

  const displayName = fundName || '华夏中证红利低波动ETF发起式联接A';
  const displayCode = fundCode || '021482';
  const shortTitle = displayName.replace(/发起式联接[AC]$/, '发起式联接基金');

  const notices = [
    {
      title: `【公告】${shortTitle}2026年第3季度报告`,
      date: '2026-10-27',
    },
    {
      title: `【公告】${shortTitle}2026年中期报告`,
      date: '2026-08-31',
    },
    {
      title: `【公告】${shortTitle}2026年第2季度报告`,
      date: '2026-07-21',
    },
    {
      title: `【公告】${displayCode}_${displayCode}_${shortTitle}(${displayName})基金产品资料概要更新(2026-05-29)`,
      date: '2026-05-29',
    },
    {
      title: `【公告】${displayCode}_${shortTitle}招募说明书更新（2026年5月29日公告）`,
      date: '2026-05-29',
    },
    {
      title: `【公告】${shortTitle}2026年第1季度报告`,
      date: '2026-04-22',
    },
  ];

  const dividends = [
    { regDate: '2026-09-09', perUnit: '0.0120元/份', payDate: '2026-09-11' },
    { regDate: '2026-03-18', perUnit: '0.0105元/份', payDate: '2026-03-20' },
  ];

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F5F6F8] overflow-hidden">
      <header className="sticky top-0 z-30 bg-white shrink-0">
        <div className="h-[46px] px-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => nav.goBack()}
            aria-label="返回上一页"
            className="w-10 h-10 flex items-center justify-center text-[#1A1B1E] active:opacity-65 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
          </button>
          <h1 className="text-[16.5px] font-medium text-[#1A1B1E]">基金档案</h1>
          <div className="w-10" />
        </div>

        {/* 3-Tab Switcher matching screenshot 1:1 */}
        <div className="grid grid-cols-3 border-b border-[#F1F2F4]">
          {(
            [
              { key: 'overview', label: '基金概况' },
              { key: 'notice', label: '公告' },
              { key: 'dividend', label: '分红记录' },
            ] as const
          ).map((t) => {
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key)}
                className={`relative py-2.5 text-[14.5px] text-center cursor-pointer transition-colors ${
                  active ? 'text-[#E1252C] font-medium' : 'text-[#1D1E22] font-normal'
                }`}
              >
                {t.label}
                {active && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[26px] h-[2.5px] rounded-full bg-[#E1252C]" />
                )}
              </button>
            );
          })}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {activeTab === 'overview' && (
          <div className="mt-2 bg-white px-4 divide-y divide-[#F2F3F5] text-[13.5px]">
            {[
              { label: '基金全称', value: shortTitle },
              { label: '基金代码', value: displayCode, mono: true },
              { label: '基金类别', value: '指数型' },
              { label: '基金经理', value: '杨斯琪', linkManager: true },
              { label: '成立日期', value: '2024-07-02', mono: true },
              { label: '托管银行', value: '中国建设银行' },
              { label: '首次募集规模', value: '45,542,289.41份', mono: true },
              { label: '最新基金规模', value: '4.77亿元 (2026-09-30)', mono: true },
            ].map((row) => (
              <div
                key={row.label}
                className="py-3.5 flex items-start justify-between gap-4"
              >
                <span className="text-[#8E9198] shrink-0 w-[92px]">{row.label}</span>
                {row.linkManager ? (
                  <button
                    type="button"
                    onClick={() => nav.navigate('MANAGER_PROFILE', { managerName: row.value })}
                    className="text-right text-[#2F7AF6] flex items-center gap-0.5 cursor-pointer"
                  >
                    <span>{row.value}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <span
                    className={`text-right text-[#1A1B1E] leading-relaxed ${
                      row.mono ? 'font-num' : ''
                    }`}
                  >
                    {row.value}
                  </span>
                )}
              </div>
            ))}

            <div className="py-3.5">
              <div className="text-[#8E9198]">业绩比较标准</div>
              <p className="mt-2 text-[13px] text-[#33363F] leading-[1.65]">
                中证红利低波动指数收益率×95%+人民币活期存款税后利率×5%
              </p>
            </div>
          </div>
        )}

        {activeTab === 'notice' && (
          <div className="mt-2 bg-white divide-y divide-[#F2F3F5]">
            {notices.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() =>
                  nav.showToast(`已打开公告全文预览：${item.title.slice(0, 18)}...`, 'default')
                }
                className="w-full px-4 py-4 text-left active:bg-[#FAFAFB] cursor-pointer block"
              >
                <div className="text-[14.5px] text-[#1A1B1E] leading-[1.55]">{item.title}</div>
                <div className="mt-2 text-right font-num text-[12px] text-[#8E9198]">
                  {item.date}
                </div>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'dividend' && (
          <div className="mt-2">
            <div className="bg-white px-4 py-3 grid grid-cols-3 text-[12.5px] text-[#7A7E86] border-b border-[#F2F3F5]">
              <span>权益登记日</span>
              <span className="text-center">每份分红</span>
              <span className="text-right">分红发放日</span>
            </div>
            <div className="bg-white divide-y divide-[#F2F3F5]">
              {dividends.map((d) => (
                <div
                  key={d.regDate}
                  className="px-4 py-3.5 grid grid-cols-3 text-[13px] font-num text-[#1A1B1E]"
                >
                  <span>{d.regDate}</span>
                  <span className="text-center text-[#E1252C] font-medium">{d.perUnit}</span>
                  <span className="text-right text-[#555964]">{d.payDate}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. MANAGER_PROFILE (P0041): 基金经理主页
 *    1:1 restored from P0041_基金经理主页_default_001.xml & scroll_001.png
 * ========================================================================== */
const MANAGER_DIRECTORY: Record<
  string,
  {
    name: string;
    title: string;
    avatar: string;
    ip: string;
    totalScale: string;
    investors: string;
    bioShort: string;
    bioFull: string;
    managedCount: number;
  }
> = {
  荣膺: {
    name: '荣膺',
    title: '华夏基金数量投资部总监',
    avatar: managerStudioFemaleAvatar,
    ip: '北京',
    totalScale: '1382.63亿元',
    investors: '348.9万',
    bioShort:
      '北京大学光华管理学院会计学硕士。2010年7月加入华夏基金管理有限公司，曾任研究发展部高级产品经理，数量投资部研究员、...',
    bioFull:
      '北京大学光华管理学院会计学硕士。2010年7月加入华夏基金管理有限公司，曾任研究发展部高级产品经理，数量投资部研究员、投资经理、基金经理助理等。现任华夏上证科创板50成份ETF、华夏黄金ETF等多只旗舰指数基金经理。',
    managedCount: 31,
  },
  杨斯琪: {
    name: '杨斯琪',
    title: '华夏基金数量投资部基金经理',
    avatar: managerStudioFemaleAvatar,
    ip: '北京',
    totalScale: '186.42亿元',
    investors: '92.4万',
    bioShort:
      '杨斯琪女士，硕士。2018年7月加入华夏基金管理有限公司，历任数量投资部研究员、基金经理助理，华夏创业板...',
    bioFull:
      '杨斯琪女士，硕士。2018年7月加入华夏基金管理有限公司，历任数量投资部研究员、基金经理助理，现任华夏中证红利低波动ETF发起式联接、华夏创业板动量成长ETF等基金经理。',
    managedCount: 14,
  },
  赵宗庭: {
    name: '赵宗庭',
    title: '华夏基金数量投资部高级副总裁',
    avatar: managerMaleAvatar,
    ip: '北京',
    totalScale: '624.18亿元',
    investors: '215.6万',
    bioShort:
      '对外经济贸易大学经济学硕士。2016年11月加入华夏基金管理有限公司，长期深耕半导体芯片、沪深300等核心宽基与科技ETF...',
    bioFull:
      '对外经济贸易大学经济学硕士。2016年11月加入华夏基金管理有限公司，长期深耕半导体芯片、沪深300等核心宽基与科技赛道指数管理，现任华夏国证半导体芯片ETF联接等基金经理。',
    managedCount: 19,
  },
  杨宇: {
    name: '杨宇',
    title: '华夏基金新能源主题基金经理',
    avatar: managerYoungMaleAvatar,
    ip: '北京',
    totalScale: '142.85亿元',
    investors: '78.3万',
    bioShort:
      '清华大学硕士。长期专注新能源车、光伏储能及高端制造产业链研究，坚持景气度与估值性价比并重的成长投资框架...',
    bioFull:
      '清华大学硕士。长期专注新能源车、光伏储能及高端制造产业链研究，坚持景气度与估值性价比并重的成长投资框架，现任华夏新能源车龙头混合等基金经理。',
    managedCount: 6,
  },
};

const MANAGED_FUNDS_LIST = [
  {
    name: '华夏科创50指数增强A',
    code: '018177',
    tags: ['指数型', '中高风险'],
    ret: '+69.62%',
    label: '近3年净值增长率',
    date: '2026-11-27',
  },
  {
    name: '华夏科创50指数增强C',
    code: '018178',
    tags: ['指数型', '中高风险'],
    ret: '+67.62%',
    label: '近3年净值增长率',
    date: '2026-11-27',
  },
  {
    name: '华夏黄金ETF',
    code: '518850',
    tags: ['指数型'],
    ret: '+64.87%',
    label: '近3年净值增长率',
    date: '2026-11-27',
  },
  {
    name: '华夏黄金ETF联接A',
    code: '008701',
    tags: ['指数型', '中风险'],
    ret: '+57.46%',
    label: '近3年净值增长率',
    date: '2026-11-27',
  },
  {
    name: '华夏上证科创板50成份ETF',
    code: '588000',
    tags: ['指数型', '中高风险'],
    ret: '+52.18%',
    label: '近3年净值增长率',
    date: '2026-11-27',
  },
];

export const ManagerProfilePage: React.FC<{ nav: NavActions; managerName?: string }> = ({
  nav,
  managerName,
}) => {
  const info =
    (managerName && MANAGER_DIRECTORY[managerName]) || {
      ...MANAGER_DIRECTORY['荣膺'],
      name: managerName || '荣膺',
    };

  const [followed, setFollowed] = useState(false);
  const [bioExpanded, setBioExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'动态' | '在管基金'>('在管基金');

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F5F6F8] overflow-hidden">
      {/* Top White Sticky Nav */}
      <header className="sticky top-0 z-30 h-[46px] bg-white px-2 flex items-center justify-between border-b border-[#F2F3F5] shrink-0">
        <button
          type="button"
          onClick={() => nav.goBack()}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center text-[#1A1B1E] active:opacity-65 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
        </button>
        <h1 className="text-[16.5px] font-medium text-[#1A1B1E]">{info.name}</h1>
        <button
          type="button"
          onClick={() => nav.showToast(`已复制「${info.name}」主页分享链接`, 'default')}
          aria-label="分享主页"
          className="w-10 h-10 flex items-center justify-center text-[#1A1B1E] active:opacity-65 cursor-pointer"
        >
          <Share2 className="w-[18px] h-[18px]" strokeWidth={1.8} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
        {/* Manager Header & Scale Summary */}
        <section className="bg-white px-4 pt-4 pb-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-[54px] h-[54px] shrink-0">
                <img
                  src={info.avatar}
                  alt={info.name}
                  referrerPolicy="no-referrer"
                  className="w-[54px] h-[54px] rounded-full object-cover border border-[#ECEEF2]"
                />
                <span className="absolute right-0 bottom-0 w-[16px] h-[16px] rounded-full bg-[#2E82F6] text-white text-[9px] font-bold flex items-center justify-center border-[1.5px] border-white">
                  V
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-[18px] font-semibold text-[#1A1B1E] leading-tight">
                  {info.name}
                </div>
                <div className="mt-1 text-[12px] text-[#666A73] truncate">{info.title}</div>
                <div className="mt-0.5 text-[11px] text-[#9FA2A9]">IP属地 {info.ip}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setFollowed((v) => !v);
                nav.showToast(
                  followed ? `已取消关注「${info.name}」` : `已关注基金经理「${info.name}」`,
                  'default'
                );
              }}
              className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium shrink-0 cursor-pointer transition-colors ${
                followed
                  ? 'bg-[#F3F4F6] text-[#7A7E86]'
                  : 'bg-[#E1252C] text-white'
              }`}
            >
              {followed ? '已关注' : '+ 关注'}
            </button>
          </div>

          {/* 2 Soft Grey Metric Cards matching P0041_scroll_001.png 1:1 */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-[8px] bg-[#F7F8FA] px-3 py-3">
              <div className="font-num text-[17px] font-semibold text-[#1A1B1E] leading-tight">
                {info.totalScale}
              </div>
              <div className="mt-1.5 flex items-center gap-1 text-[11px] text-[#7A7E86]">
                <span className="truncate">现任所有基金资产总规模</span>
                <Info className="w-3 h-3 text-[#C4C7CE] shrink-0" />
              </div>
            </div>

            <div className="rounded-[8px] bg-[#F7F8FA] px-3 py-3">
              <div className="font-num text-[17px] font-semibold text-[#1A1B1E] leading-tight">
                {info.investors}
              </div>
              <div className="mt-1.5 flex items-center gap-1 text-[11px] text-[#7A7E86]">
                <span className="truncate">现任所有基金投资人数</span>
                <Info className="w-3 h-3 text-[#C4C7CE] shrink-0" />
              </div>
            </div>
          </div>

          {/* Expandable Bio */}
          <p className="mt-3 text-[12.5px] text-[#666A73] leading-[1.6]">
            {bioExpanded ? info.bioFull : info.bioShort}
          </p>
          <button
            type="button"
            onClick={() => setBioExpanded((v) => !v)}
            aria-label={bioExpanded ? '收起简介' : '展开简介'}
            className="mt-1 w-full flex items-center justify-center text-[#B0B4BC] cursor-pointer active:opacity-70"
          >
            {bioExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </section>

        {/* Sticky Tabs: 动态 | 在管基金(31) */}
        <div className="mt-2.5 bg-white border-b border-[#F2F3F5] grid grid-cols-2">
          <button
            type="button"
            onClick={() => setActiveTab('动态')}
            className={`relative py-3 text-[15px] text-center cursor-pointer ${
              activeTab === '动态'
                ? 'text-[#1A1B1E] font-semibold'
                : 'text-[#666A73] font-normal'
            }`}
          >
            动态
            {activeTab === '动态' && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[26px] h-[2.5px] rounded-full bg-[#E1252C]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('在管基金')}
            className={`relative py-3 text-[15px] flex items-center justify-center gap-1 cursor-pointer ${
              activeTab === '在管基金'
                ? 'text-[#1A1B1E] font-semibold'
                : 'text-[#666A73] font-normal'
            }`}
          >
            <span>在管基金({info.managedCount})</span>
            <Info className="w-3.5 h-3.5 text-[#C4C7CE]" />
            {activeTab === '在管基金' && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[26px] h-[2.5px] rounded-full bg-[#E1252C]" />
            )}
          </button>
        </div>

        {/* Tab Body */}
        {activeTab === '在管基金' ? (
          <div className="bg-white divide-y divide-[#F2F3F5]">
            {MANAGED_FUNDS_LIST.map((f) => (
              <button
                key={f.code}
                type="button"
                onClick={() =>
                  nav.navigate('FUND_DETAIL', { fundCode: f.code, fundName: f.name })
                }
                className="w-full px-4 py-4 text-left active:bg-[#FAFAFB] cursor-pointer block"
              >
                <div className="text-[16px] font-medium text-[#1A1B1E]">{f.name}</div>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="font-num text-[12.5px] text-[#33363F]">{f.code}</span>
                  {f.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-1.5 py-[1px] rounded-[2px] bg-[#F3F4F6] text-[10.5px] text-[#666A73]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <div className="font-num text-[18px] font-semibold text-[#E53A2E] leading-tight">
                      {f.ret}
                    </div>
                    <div className="mt-1 text-[11.5px] text-[#8E9198]">{f.label}</div>
                  </div>
                  <span className="font-num text-[12px] text-[#9FA2A9]">{f.date}</span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="p-3 space-y-2.5">
            {[
              {
                date: '2026年11月20日',
                title: `【季度思考】${info.name}：震荡行情中如何善用宽基与红利工具`,
                body: '从历史估值周期来看，在行业轮动提速阶段，利用低费率ETF联接基金进行纪律化定投，有助于平滑波动并提升长期持有体验...',
              },
              {
                date: '2026年10月28日',
                title: '三季报核心观察：科技成长与黄金避险资产的均衡配置思路',
                body: '全球宏观利率预期与产业景气周期交织，建议投资者根据自身风险承受能力合理分配底仓资产与高弹性赛道仓位...',
              },
            ].map((post) => (
              <button
                key={post.title}
                type="button"
                onClick={() =>
                  nav.navigate('ARTICLE_DETAIL', {
                    articleTitle: post.title,
                    articleAuthor: info.name,
                  })
                }
                className="w-full rounded-[12px] bg-white p-3.5 text-left shadow-[0_2px_10px_rgba(0,0,0,0.025)] cursor-pointer active:opacity-90 block"
              >
                <div className="font-num text-[11.5px] text-[#9FA2A9]">{post.date}</div>
                <div className="mt-1.5 text-[15px] font-medium text-[#1A1B1E] leading-snug">
                  {post.title}
                </div>
                <p className="mt-1.5 text-[13px] text-[#666A73] leading-relaxed">{post.body}</p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. FUND_FILTER: 基金筛选（目标筛选 / 经典筛选 + 已选指标抽屉）
 *    1:1 restored from P0007_基金筛选_经典筛选_001.png & 已选指标面板_001.png
 * ========================================================================== */
const CLASSIC_FILTER_GROUPS = [
  {
    title: '基金属性',
    items: ['股票型', '混合型', '指数型', '债券型', 'QDII全球', '银河五星'],
  },
  {
    title: '收益能力',
    items: ['净值增长率', '净值增长率\n同类排名', '夏普比率\n同类排名'],
  },
  {
    title: '风险波动',
    items: ['最大回撤', '最大回撤\n同类排名', '波动率\n同类排名'],
  },
  {
    title: '基金经理',
    items: ['从业年限'],
  },
];

const GOAL_FILTER_PRESETS = [
  { id: 'g1', title: '稳健打底', desc: '低波动纯债与固收+优选', count: 168 },
  { id: 'g2', title: '红利低波', desc: '高股息现金流核心底仓', count: 42 },
  { id: 'g3', title: '硬科技弹性', desc: '半导体、AI算力与科创主线', count: 86 },
  { id: 'g4', title: '长期定投优选', desc: '近3年夏普比率同类前25%', count: 124 },
];

export const FundFilterPage: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [filterTab, setFilterTab] = useState<'目标筛选' | '经典筛选'>('经典筛选');
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
  const [showSelectedSheet, setShowSelectedSheet] = useState(false);

  const toggleMetric = (label: string) => {
    const clean = label.replace('\n', '');
    setSelectedMetrics((prev) =>
      prev.includes(clean) ? prev.filter((item) => item !== clean) : [...prev, clean]
    );
  };

  const matchedCount = Math.max(12, 1015 - selectedMetrics.length * 143);

  return (
    <div className="relative h-full w-full flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white shrink-0">
        <div className="h-[46px] px-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => nav.goBack()}
            aria-label="返回上一页"
            className="w-10 h-10 flex items-center justify-center text-[#1A1B1E] active:opacity-65 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
          </button>
          <h1 className="text-[16.5px] font-medium text-[#1A1B1E]">基金筛选</h1>
          <div className="w-10" />
        </div>

        {/* 2-Tab Bar: 目标筛选 | 经典筛选 */}
        <div className="grid grid-cols-2 border-b border-[#F2F3F5]">
          {(['目标筛选', '经典筛选'] as const).map((tab) => {
            const active = filterTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterTab(tab)}
                className={`relative py-2.5 text-[15px] text-center cursor-pointer ${
                  active ? 'text-[#1A1B1E] font-semibold' : 'text-[#5C5F66] font-normal'
                }`}
              >
                {tab}
                {active && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[26px] h-[2.5px] rounded-full bg-[#E1252C]" />
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Scrollable Filter Groups */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-6">
        {filterTab === '经典筛选' ? (
          <div className="space-y-5">
            {CLASSIC_FILTER_GROUPS.map((group) => (
              <section key={group.title}>
                <h2 className="text-[14.5px] font-semibold text-[#1A1B1E] mb-2.5">
                  {group.title}
                </h2>
                <div className="grid grid-cols-3 gap-2.5">
                  {group.items.map((item) => {
                    const clean = item.replace('\n', '');
                    const active = selectedMetrics.includes(clean);
                    return (
                      <button
                        key={clean}
                        type="button"
                        onClick={() => toggleMetric(item)}
                        className={`min-h-[46px] px-2 py-2 rounded-[5px] text-[12.5px] leading-snug whitespace-pre-line flex items-center justify-center text-center transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FDF0F0] text-[#DE1B22] font-medium ring-1 ring-[#F2B5B3]'
                            : 'bg-[#F5F6F7] text-[#33363F] font-normal'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}

            {/* Exact Compliance Notes from P0007_基金筛选_经典筛选_001.png */}
            <div className="pt-2 space-y-2.5 text-[11.5px] text-[#8E9198] leading-[1.65]">
              <p>
                注：净值数据来自华夏基金，每交易日更新（每交易日17点查询截止当日最新数据）。排名数据及同类分类来自银河证券，每周更新（每交易日17点查询截止当日最新数据）。
              </p>
              <p>
                估值数据来自wind，每交易日更新（每交易日19点查询截至当日的最新数据）。营业收入同比增长率数据来自wind，每季度更新（定期报告全部披露后更新截至上一季度末的最新数据），营业收入同比增长率数据的具体时间范围为：截止日前上一个滚动年及上上个滚动年。
              </p>
              <p>
                行业主题的筛选范围包括行业主题指数基金及行业主题型主动权益基金，其中主动权益基金的行业分类以基金合同为准，若合同中仅规定基金可投向某行业，而未明确规定必定投向该行业，则不进行相应的行业归类。
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {GOAL_FILTER_PRESETS.map((preset) => {
              const active = selectedMetrics.includes(preset.title);
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => toggleMetric(preset.title)}
                  className={`w-full rounded-[10px] p-3.5 text-left flex items-center justify-between transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FFF5F5] border border-[#F2B5B3]'
                      : 'bg-[#F7F8FA] border border-transparent'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[15px] font-medium ${
                        active ? 'text-[#DE1B22]' : 'text-[#1A1B1E]'
                      }`}
                    >
                      {preset.title}
                    </div>
                    <div className="mt-1 text-[12px] text-[#7A7E86]">{preset.desc}</div>
                  </div>
                  <span className="font-num text-[12px] text-[#8E9198]">{preset.count}只</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Sticky Bottom Bar matching P0007_基金筛选_经典筛选_001.png 1:1 */}
      <div className="sticky bottom-0 z-30 h-[58px] bg-white border-t border-[#F0F1F4] px-4 flex items-center justify-between gap-3 shrink-0">
        <button
          type="button"
          onClick={() => setShowSelectedSheet((v) => !v)}
          className="flex items-center gap-1 text-[14px] text-[#1A1B1E] cursor-pointer active:opacity-75"
        >
          <span>已选择{selectedMetrics.length}个指标</span>
          {showSelectedSheet ? (
            <ChevronDown className="w-4 h-4 text-[#555964]" />
          ) : (
            <ChevronUp className="w-4 h-4 text-[#555964]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            nav.showToast(
              selectedMetrics.length > 0
                ? `已按 ${selectedMetrics.length} 个指标筛选出 ${matchedCount} 只基金`
                : '已展示全部 1015 只基金',
              'default'
            );
            nav.goBack();
          }}
          className="h-[40px] px-6 rounded-[6px] bg-[#E1252C] text-white text-[14.5px] font-medium font-num active:opacity-90 cursor-pointer"
        >
          {showSelectedSheet ? `确定(${matchedCount}只基金)` : `查看(${matchedCount}只基金)`}
        </button>
      </div>

      {/* Selected Metrics Bottom Drawer (P0007_基金筛选_已选指标面板_001.png) */}
      {showSelectedSheet && (
        <div
          className="absolute inset-0 bottom-[58px] z-20 bg-black/48 flex flex-col justify-end"
          onClick={() => setShowSelectedSheet(false)}
        >
          <div
            className="w-full rounded-t-[16px] bg-white min-h-[270px] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[48px] px-4 border-b border-[#F2F3F5] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedMetrics([])}
                className="flex items-center gap-1 text-[12.5px] text-[#8E9198] cursor-pointer active:opacity-70"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>一键清除</span>
              </button>
              <span className="text-[15.5px] font-medium text-[#1A1B1E]">已选指标</span>
              <button
                type="button"
                onClick={() => setShowSelectedSheet(false)}
                aria-label="关闭已选指标面板"
                className="text-[#9FA2A9] cursor-pointer active:opacity-70"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedMetrics.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-10 text-center">
                <svg width="64" height="58" viewBox="0 0 64 58" fill="none" aria-hidden="true">
                  <rect x="20" y="6" width="24" height="24" fill="url(#emptyBoxGrad)" />
                  <path d="M12 28H52V52H12V28Z" fill="#E6E8EC" />
                  <path d="M6 20H58L52 28H12L6 20Z" fill="#F2F3F6" />
                  <defs>
                    <linearGradient id="emptyBoxGrad" x1="32" y1="6" x2="32" y2="30" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#CBCED4" />
                      <stop offset="1" stopColor="#F2F3F5" />
                    </linearGradient>
                  </defs>
                </svg>
                <p className="mt-3 text-[13.5px] text-[#8E9198]">当前筛选条件下没有产品</p>
              </div>
            ) : (
              <div className="p-4 flex flex-wrap gap-2">
                {selectedMetrics.map((m) => (
                  <span
                    key={m}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FDF0F0] text-[#DE1B22] text-[12.5px]"
                  >
                    <span>{m}</span>
                    <button
                      type="button"
                      onClick={() => toggleMetric(m)}
                      className="cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 5. ARTICLE_DETAIL: 资讯详情页
 *    1:1 restored from P0021_资讯详情_scroll_001.png & default_001.xml
 * ========================================================================== */
export const ArticleDetailPage: React.FC<{
  nav: NavActions;
  articleTitle?: string;
  articleAuthor?: string;
}> = ({ nav, articleTitle, articleAuthor }) => {
  const [largeFont, setLargeFont] = useState(false);
  const [followed, setFollowed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [comments, setComments] = useState<Array<{ id: string; user: string; text: string }>>([]);

  const title = articleTitle || '【市场热点】避险情绪与流动性提振黄金股';
  const author = articleAuthor || '小夏';

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed) return;
    setComments((prev) => [
      { id: String(Date.now()), user: nav.userName || '邹志伟', text: trimmed },
      ...prev,
    ]);
    setCommentInput('');
    nav.showToast('评论发布成功', 'default');
  };

  return (
    <div className="relative h-full w-full flex flex-col bg-white overflow-hidden">
      {/* Top Crimson Bar matching P0021_资讯详情_scroll_001.png */}
      <header className="sticky top-0 z-30 h-[46px] bg-[#E1252C] px-2 flex items-center justify-between text-white shrink-0">
        <button
          type="button"
          onClick={() => nav.goBack()}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center active:opacity-70 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
        </button>
        <h1 className="text-[16.5px] font-medium">详情</h1>
        <div className="flex items-center gap-2 pr-1">
          <button
            type="button"
            onClick={() => {
              setLargeFont((v) => !v);
              nav.showToast(largeFont ? '已切换标准字号' : '已切换大字阅读模式', 'default');
            }}
            className="px-1.5 py-1 text-[13px] font-semibold tracking-tighter active:opacity-70 cursor-pointer"
            aria-label="切换字号"
          >
            T<span className="text-[15px]">T</span>
          </button>
          <button
            type="button"
            onClick={() => nav.showToast('资讯内容已刷新', 'default')}
            aria-label="刷新页面"
            className="w-8 h-8 flex items-center justify-center active:opacity-70 cursor-pointer"
          >
            <RefreshCw className="w-[17px] h-[17px]" strokeWidth={1.8} />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-6">
        {/* Author Row */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => nav.navigate('MANAGER_PROFILE', { managerName: author })}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="relative w-[40px] h-[40px] shrink-0">
              <img
                src={author === '小夏' ? xiaoxiaAvatar : managerMaleAvatar}
                alt={author}
                referrerPolicy="no-referrer"
                className="w-[40px] h-[40px] rounded-full object-cover"
              />
              <span className="absolute right-0 bottom-0 w-[13px] h-[13px] rounded-full bg-[#2E82F6] text-white text-[7.5px] font-bold flex items-center justify-center border border-white">
                V
              </span>
            </div>
            <div>
              <div className="text-[15px] font-medium text-[#1A1B1E]">{author}</div>
              <div className="text-[11.5px] text-[#9FA2A9] font-num">
                2026年08月26日 华夏基金服务号
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setFollowed((v) => !v)}
            className={`px-3.5 py-1 rounded-full text-[12px] cursor-pointer ${
              followed
                ? 'bg-[#F3F4F6] text-[#7A7E86]'
                : 'border border-[#ECABA9] text-[#E1252C]'
            }`}
          >
            {followed ? '已关注' : '关注'}
          </button>
        </div>

        {/* Title */}
        <h2 className="mt-4 text-[18px] font-semibold text-[#1A1B1E] leading-[1.45]">{title}</h2>

        {/* Related Index */}
        <div className="mt-2.5 flex items-center gap-1.5 text-[13px]">
          <span className="font-medium text-[#1A1B1E]">相关指数：</span>
          <span className="text-[#33363F]">SSH黄金股票</span>
          <button
            type="button"
            onClick={() => nav.navigate('P0022', { indexCode: '000001.SH' })}
            className="text-[#2F7AF6] cursor-pointer"
          >
            点击查看&gt;
          </button>
        </div>

        {/* Editorial Body */}
        <div
          className={`mt-4 space-y-4 text-[#222429] leading-[1.78] ${
            largeFont ? 'text-[16.5px]' : 'text-[14.5px]'
          }`}
        >
          <p>
            在市场避险情绪升温与资金回流的双重作用下，黄金或正重新成为焦点。
          </p>
          <p>
            跟踪SSH黄金股票指数的黄金股ETF获得资金青睐。8月以来，6只黄金股ETF合计净流入17.53亿元。受益于金价上行，6只黄金股ETF月内均上涨超19%。
            <span className="text-[12px] text-[#7A7E86] ml-1">
              （来源：Wind，统计区间2026.8.1-2026.8.24）
            </span>
          </p>
          <h3 className="font-semibold text-[#1A1B1E] pt-1">多重驱动力共振</h3>
          <p>从深层逻辑看，本轮金价加速突破或是多重因素共振的结果。</p>
          <p>
            首先，美国经济数据走弱为金价提供了宏观支撑。7月美国非农就业数据意外大幅降温，叠加通胀数据偏温和，市场对美联储加息的预期降温，利多金银价格。
          </p>
          <p>
            其次，美国财政部加大长期美债回购力度成为行情催化剂。8月19日，美国财政部宣布扩大长期国债流动性支持回购规模，带动长期美债收益率回落及美元指数走弱。黄金作为无息资产，在收益率下行环境中吸引力提升，叠加美元走弱的计价优势，推动金价上涨。
          </p>
          <p>
            此外，全球央行逢低加速购金，或持续凸显了长期配置价值。2026年二季度全球央行购金288吨，年化维持约1100吨历史高位。中国央行尤为关键：截至2026年6月已连续20个月增持，且在3-6月金价回调期间逐月加速，7月更创下20吨新高。
          </p>
        </div>

        {/* Risk Disclaimer */}
        <p className="mt-5 text-[11.5px] text-[#8E9198] leading-[1.65]">
          风险提示：黄金及黄金股价格波动大，相关产品投资风险较高，投资者应结合自身风险承受能力与投资目标审慎决策。市场有风险，投资需谨慎。
        </p>

        {/* Related Fund Link */}
        <div className="mt-4 pt-3.5 border-t border-[#F2F3F5]">
          <div className="text-[12.5px] text-[#8E9198] mb-2">相关产品：</div>
          <button
            type="button"
            onClick={() =>
              nav.navigate('FUND_DETAIL', {
                fundCode: '008701',
                fundName: '华夏中证沪深港黄金产业股票ETF联接A',
              })
            }
            className="w-full rounded-[8px] bg-[#F7F8FA] px-3 py-2.5 flex items-center justify-between text-left cursor-pointer active:opacity-80"
          >
            <span className="text-[13.5px] font-medium text-[#1A1B1E] truncate">
              华夏中证沪深港黄金产业股票ETF联接A
            </span>
            <ChevronRight className="w-4 h-4 text-[#9FA2A9] shrink-0" />
          </button>
        </div>

        {/* Comments Section */}
        <div className="mt-5 pt-4 border-t border-[#F2F3F5]">
          <div className="text-[14px] font-medium text-[#1A1B1E] font-num">
            评论 ({comments.length})
          </div>
          {comments.length === 0 ? (
            <div className="py-8 text-center text-[12.5px] text-[#A2A6AE]">
              暂无评论，快来发表你的观点吧
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              {comments.map((c) => (
                <div key={c.id} className="rounded-[8px] bg-[#F7F8FA] px-3 py-2.5">
                  <div className="text-[12px] font-medium text-[#555964]">{c.user}</div>
                  <div className="mt-1 text-[13px] text-[#1A1B1E]">{c.text}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Comment + ThumbsUp Bar matching P0021_资讯详情_scroll_001.png */}
      <form
        onSubmit={handleSubmitComment}
        className="sticky bottom-0 z-30 h-[54px] bg-white border-t border-[#F0F1F4] px-3.5 flex items-center gap-3 shrink-0"
      >
        <input
          type="text"
          value={commentInput}
          onChange={(e) => setCommentInput(e.target.value)}
          placeholder="写评论"
          className="flex-1 h-[34px] rounded-full bg-[#F5F6F8] px-4 text-[13px] text-[#1A1B1E] placeholder:text-[#9FA2A9] outline-none"
        />
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          className="relative w-[36px] h-[36px] rounded-full bg-[#FFF2EE] border border-[#F5D6CE] flex items-center justify-center cursor-pointer active:scale-95 transition-transform shrink-0"
          aria-label="点赞"
        >
          <ThumbsUp
            className={`w-[17px] h-[17px] ${liked ? 'text-[#E1252C]' : 'text-[#F19A53]'}`}
            strokeWidth={1.9}
          />
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 px-1.5 rounded-full bg-[#B2B6BE] text-white font-num text-[9px] leading-[14px]">
            {69 + (liked ? 1 : 0)}
          </span>
        </button>
      </form>
    </div>
  );
};

/* ============================================================================
 * 6. MESSAGE_CENTER: 消息中心
 *    1:1 restored from design/guanjia/references/screens/message-center/reply-notice.png
 * ========================================================================== */
export const MessageCenterPage: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [allRead, setAllRead] = useState(false);

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F4F5F7] overflow-hidden">
      {/* Top Crimson Bar */}
      <header className="sticky top-0 z-30 h-[46px] bg-[#DE3142] px-2 flex items-center justify-between text-white shrink-0">
        <button
          type="button"
          onClick={() => nav.goBack()}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center active:opacity-70 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
        </button>
        <h1 className="text-[16.5px] font-medium">消息中心</h1>
        <button
          type="button"
          onClick={() => {
            setAllRead(true);
            nav.showToast('已将全部消息标记为已读', 'default');
          }}
          aria-label="一键已读"
          className="w-10 h-10 flex items-center justify-center active:opacity-70 cursor-pointer"
        >
          <MessageSquareMore className="w-[19px] h-[19px]" strokeWidth={1.8} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
        {/* 我的消息 Row */}
        <button
          type="button"
          onClick={() => nav.showToast('当前共有 3 条系统与基金经理消息', 'default')}
          className="w-full bg-white px-4 py-3.5 flex items-center justify-between border-b border-[#EFEFF2] cursor-pointer active:bg-[#FAFAFB]"
        >
          <div className="flex items-center gap-2">
            <span className="text-[15.5px] text-[#1A1B1E] font-normal">我的消息</span>
            {!allRead && <span className="w-2 h-2 rounded-full bg-[#DE3142]" />}
          </div>
          <ChevronRight className="w-4 h-4 text-[#8E9198]" />
        </button>

        <div className="px-3.5 pt-3.5 space-y-3.5">
          {/* Card 1: Manager Reply Notice -> QA_DETAIL */}
          <button
            type="button"
            onClick={() => nav.navigate('QA_DETAIL')}
            className="w-full rounded-[12px] bg-white px-4 py-3.5 text-left shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer active:opacity-90 block"
          >
            <div className="text-[14.5px] font-medium text-[#1A1B1E] pb-2.5 border-b border-[#F1F2F4]">
              你的提问已收到基金经理的回复，快来查看 &gt;
            </div>
            <p className="mt-2.5 text-[13px] text-[#8E9198] leading-[1.55]">
              目前对2026年整体的投资风向是如何看的？整体行情来说会变得比去年更好吗？想知道您关...
            </p>
            <div className="mt-2 font-num text-[11px] text-[#A2A6AE]">03/09 12:11</div>
          </button>

          {/* Card 2: New Fund Launch Promo */}
          <div className="rounded-[10px] bg-white overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)] border-t-[3px] border-[#4B97E8]">
            <div className="px-3.5 pt-3 pb-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-[#1A1B1E]">
                  【今日开售】华夏行业甄选混合
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#C83737] text-white text-[10px] leading-none">
                  •••
                </span>
              </div>
              <div className="mt-1 font-num text-[11.5px] text-[#9FA2A9]">
                2026-03-06 08:56:33
              </div>

              <div
                className="mt-2.5 rounded-[6px] p-3 flex items-center justify-between gap-2 overflow-hidden"
                style={{
                  background:
                    'linear-gradient(125deg, #EEF3FA 0%, #DCE6F7 60%, #E7EEF9 100%)',
                }}
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[14.5px] font-bold text-[#1D4E89] leading-snug">
                    行业优选大师李彦再出基
                  </div>
                  <div className="mt-1 text-[11.5px] text-[#3B5980]">
                    代表作近2、3、5年排名均居同类{' '}
                    <span className="text-[#DE1B22] font-bold text-[13px]">前3</span>
                  </div>
                  <div className="mt-1 text-[12px] font-medium text-[#1A1B1E]">
                    华夏行业甄选混合
                  </div>
                </div>
                <img
                  src={managerMaleAvatar}
                  alt="基金经理"
                  referrerPolicy="no-referrer"
                  className="w-[54px] h-[54px] rounded-full object-cover border-2 border-white shrink-0"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                nav.navigate('FUND_DETAIL', {
                  fundCode: '017600',
                  fundName: '华夏行业甄选混合A',
                })
              }
              className="w-full px-3.5 py-2.5 border-t border-[#F2F3F5] flex items-center justify-between text-[13px] text-[#33363F] cursor-pointer active:bg-[#FAFAFB]"
            >
              <span>查看详情</span>
              <ChevronRight className="w-4 h-4 text-[#9FA2A9]" />
            </button>
          </div>

          {/* Card 3: Pension Tax Refund Guide */}
          <div className="rounded-[10px] bg-white overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)] border-t-[3px] border-[#DE3142]">
            <div className="px-3.5 pt-3 pb-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-[#1A1B1E]">
                  三步轻松搞定个人养老金退税申报
                </span>
                <span className="w-5 h-5 rounded-full bg-[#C83737] text-white text-[10px] flex items-center justify-center">
                  ⊞
                </span>
              </div>
              <div className="mt-1 font-num text-[11.5px] text-[#9FA2A9]">
                2026-03-01 19:46:04
              </div>

              <div
                className="mt-2.5 rounded-[6px] p-3.5 text-white"
                style={{
                  background:
                    'linear-gradient(110deg, #F5A34C 0%, #F7BF72 58%, #FAD79F 100%)',
                }}
              >
                <div className="text-[14px] font-bold drop-shadow-[0_1px_1px_rgba(160,70,10,0.25)]">
                  “退钱”开始啦！
                </div>
                <div className="mt-0.5 text-[13px] font-semibold">
                  三步轻松搞定个人养老金退税申报
                </div>
                <span className="mt-2 inline-block px-2.5 py-0.5 rounded bg-white text-[#E07F24] text-[10.5px] font-semibold">
                  点击查看
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => nav.navigate('P0013')}
              className="w-full px-3.5 py-2.5 border-t border-[#F2F3F5] flex items-center justify-between text-[13px] text-[#33363F] cursor-pointer active:bg-[#FAFAFB]"
            >
              <span>查看详情</span>
              <ChevronRight className="w-4 h-4 text-[#9FA2A9]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 7. QA_DETAIL: 问答详情
 *    1:1 restored from design/guanjia/references/screens/manager-qa/answer-detail.png
 * ========================================================================== */
export const QaDetailPage: React.FC<{
  nav: NavActions;
  qaQuestion?: string;
  qaManager?: string;
}> = ({ nav, qaQuestion, qaManager }) => {
  const [followed, setFollowed] = useState(false);
  const [liked, setLiked] = useState(false);

  const question =
    qaQuestion || '新能车进入价格战后，对整个新能车板块的影响究竟是好是坏？你们怎么看待这件事情？';
  const manager = qaManager || '杨宇';

  const relatedFunds = [
    { name: '华夏核心成长混合C', code: '012704' },
    { name: '华夏节能环保股票C', code: '016658' },
    { name: '华夏低碳经济一年持有混合C', code: '015230' },
    { name: '华夏节能环保股票A', code: '004640' },
    { name: '华夏低碳经济一年持有混合A', code: '015229' },
    { name: '华夏核心成长混合A', code: '012703' },
  ];

  return (
    <div className="relative h-full w-full flex flex-col bg-white overflow-hidden">
      <header className="sticky top-0 z-30 h-[46px] bg-white px-2 flex items-center justify-between border-b border-[#F2F3F5] shrink-0">
        <button
          type="button"
          onClick={() => nav.goBack()}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center text-[#1A1B1E] active:opacity-65 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
        </button>
        <h1 className="text-[16.5px] font-medium text-[#1A1B1E]">问答详情</h1>
        <div className="w-10" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-10">
        {/* Question Headline */}
        <h2 className="text-[16.5px] font-semibold text-[#1A1B1E] leading-[1.48]">{question}</h2>

        <div className="mt-2.5">
          <span className="inline-block px-1.5 py-[1px] rounded-[2px] border border-[#F3B082] text-[#E67E32] text-[10.5px]">
            新能源车
          </span>
        </div>

        <div className="mt-2 pb-3 border-b border-[#F2F3F5] flex items-center justify-between text-[11.5px] text-[#9FA2A9]">
          <span>来自子木的提问</span>
          <span className="font-num">2026-06-29</span>
        </div>

        {/* Manager Row */}
        <div className="mt-3.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => nav.navigate('MANAGER_PROFILE', { managerName: manager })}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <img
              src={manager === '杨宇' ? managerYoungMaleAvatar : managerFemaleAvatar}
              alt={manager}
              referrerPolicy="no-referrer"
              className="w-[38px] h-[38px] rounded-full object-cover border border-[#ECEEF2]"
            />
            <div>
              <div className="text-[14.5px] font-medium text-[#1A1B1E]">{manager}</div>
              <div className="text-[11px] text-[#9FA2A9]">
                <span className="font-num mr-1.5">03月07日</span>华夏新能源车龙头基金经理
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setFollowed((v) => !v)}
            className={`px-3 py-1 rounded-full text-[12px] cursor-pointer ${
              followed
                ? 'bg-[#F3F4F6] text-[#7A7E86]'
                : 'border border-[#ECABA9] text-[#E1252C]'
            }`}
          >
            {followed ? '已关注' : '+ 关注'}
          </button>
        </div>

        {/* Answer Paragraphs */}
        <div className="mt-3.5 space-y-3.5 text-[14px] text-[#2B2E34] leading-[1.72]">
          <p>
            新能源汽车市场的激烈竞争也使得新能源车企的利润空间越来越小。在价格战中，新能源车企只能通过压缩自身的利润来降低售价，以取得销售量上的优势。然而，过度压缩售价会使得新能源车企的利润更加微薄，甚至可能出现亏损的情况。
          </p>
          <p>
            从目前情况来看，“价格战”可能只是“虚张声势”。具体来看，新能源车企降价有不少套路。比如，宣传最高优惠幅度，但实际上只针对少数车型或者地区，而“价格战”中最具吸引力的专项补贴普遍有限人、限时、限地、限品牌的特征，消费者实际选择的空间并不大。
          </p>
          <p>
            值得一提的是，新能源车企看似让利实则消化库存车。随着年底市场回暖以及消费潜力释放，中长期看具备核心智能化与出海竞争力的头部车企及锂电龙头仍将受益于行业出清与集中度提升。
          </p>
        </div>

        {/* Risk Notice */}
        <div className="mt-5 pt-3 border-t border-[#F4F5F7] text-[11px] text-[#8E9198] leading-[1.6] space-y-1">
          <div className="font-medium text-[#666A73]">风险提示：</div>
          <p>
            1. 本基金为股票/混合基金，其预期风险和收益高于债券与货币市场基金，具体风险评级以基金管理人和销售机构提供的评级结果为准。
          </p>
          <p>
            2. 本资料仅为服务信息，观点仅供参考，不构成对投资人的任何实质性建议或承诺。基金过往业绩不预示未来表现，市场有风险，投资需谨慎。
          </p>
        </div>

        {/* Related Products Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-[12px] text-[#8E9198]">相关产品：</span>
          {relatedFunds.map((f) => (
            <button
              key={f.code}
              type="button"
              onClick={() => nav.navigate('FUND_DETAIL', { fundCode: f.code, fundName: f.name })}
              className="px-2.5 py-1 rounded-[4px] bg-[#F4F6F9] text-[11.5px] text-[#3C4B64] cursor-pointer active:opacity-75"
            >
              {f.name}
            </button>
          ))}
        </div>

        {/* Bottom Centered Like Circle with 959 Badge */}
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            className="relative w-[46px] h-[46px] rounded-full bg-[#FFF2EE] border border-[#F5D6CE] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            aria-label="为回答点赞"
          >
            <ThumbsUp
              className={`w-[20px] h-[20px] ${liked ? 'text-[#E1252C]' : 'text-[#F19A53]'}`}
              strokeWidth={1.9}
            />
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 rounded-full bg-[#E1252C] text-white font-num text-[10px] leading-[15px]">
              {959 + (liked ? 1 : 0)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
