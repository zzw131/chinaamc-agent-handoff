import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Headphones,
  Info,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { NavActions } from '../types';
import { BottomNavBar } from '../components/AppChrome';
import memberWelfareBanner from '../assets/images/mine_member_welfare_banner_1796017446796.jpg';

const CHANNEL_OPTIONS = ['全渠道', '华夏直销', '代销渠道'] as const;

interface HeldAssetItem {
  id: string;
  name: string;
  code: string;
  amount: string;
  dayProfit: string;
  holdProfit: string;
  dayUp: boolean;
  holdUp: boolean;
}

const HELD_ASSET_FUNDS: HeldAssetItem[] = [
  {
    id: 'ha-1',
    name: '华夏中证细分食品饮料产业主题ETF联接A',
    code: '013125',
    amount: '1.28',
    dayProfit: '+0.06',
    holdProfit: '-0.12',
    dayUp: true,
    holdUp: false,
  },
  {
    id: 'ha-2',
    name: '华夏中证新能源汽车ETF联接A',
    code: '013013',
    amount: '1.05',
    dayProfit: '+0.09',
    holdProfit: '-0.18',
    dayUp: true,
    holdUp: false,
  },
  {
    id: 'ha-3',
    name: '华夏国证半导体芯片ETF联接C',
    code: '008888',
    amount: '1.14',
    dayProfit: '+0.14',
    holdProfit: '+0.07',
    dayUp: true,
    holdUp: true,
  },
  {
    id: 'ha-4',
    name: '华夏中证动漫游戏ETF联接C',
    code: '012769',
    amount: '0.96',
    dayProfit: '+0.05',
    holdProfit: '-0.16',
    dayUp: true,
    holdUp: false,
  },
  {
    id: 'ha-5',
    name: '华夏中证农业主题ETF联接C',
    code: '016078',
    amount: '0.91',
    dayProfit: '+0.02',
    holdProfit: '-0.09',
    dayUp: true,
    holdUp: false,
  },
  {
    id: 'ha-6',
    name: '华夏中证生物科技主题ETF联接C',
    code: '017437',
    amount: '1.02',
    dayProfit: '+0.04',
    holdProfit: '-0.16',
    dayUp: true,
    holdUp: false,
  },
  {
    id: 'ha-7',
    name: '华夏中证红利低波动ETF联接A',
    code: '021482',
    amount: '1.00',
    dayProfit: '+0.02',
    holdProfit: '+0.00',
    dayUp: true,
    holdUp: true,
  },
];

/* Custom Coral-Red Quick Action Icons matching Reference Image 2 */
const SipQuickIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="assetsCoral1" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF7565" />
        <stop offset="100%" stopColor="#E6262C" />
      </linearGradient>
    </defs>
    <rect x="11.5" y="4.2" width="9" height="2.4" rx="1.2" fill="url(#assetsCoral1)" />
    <circle cx="16" cy="17.5" r="10.2" fill="url(#assetsCoral1)" />
    <path
      d="M11.6 18.2C12.5 20.4 14.1 21.5 16 21.5C17.9 21.5 19.5 20.4 20.4 18.2"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

const ProfitDetailQuickIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="assetsCoral2" x1="5" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF7565" />
        <stop offset="100%" stopColor="#E6262C" />
      </linearGradient>
    </defs>
    <circle cx="16" cy="16.5" r="10.6" fill="url(#assetsCoral2)" />
    <path
      d="M10.4 20.2L14.1 15.8L17.1 18.2L21.5 12.8"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.6 12.5H21.8V15.7"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TradeRecordQuickIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="assetsCoral3" x1="6" y1="5" x2="26" y2="27" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF7565" />
        <stop offset="100%" stopColor="#E6262C" />
      </linearGradient>
    </defs>
    <rect x="11" y="5.2" width="10" height="2.4" rx="1.2" fill="url(#assetsCoral3)" />
    <rect x="6.5" y="9.4" width="19" height="17.2" rx="3.4" fill="url(#assetsCoral3)" />
    <path
      d="M12.6 13.6L16 17.6L19.4 13.6M16 17.6V22.8M12.8 18.8H19.2M12.8 21.1H19.2"
      stroke="#FFFFFF"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DiagnosisQuickIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="assetsCoral4" x1="5" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF7565" />
        <stop offset="100%" stopColor="#E6262C" />
      </linearGradient>
    </defs>
    <path
      d="M15.4 6.2C9.8 6.5 5.4 11.1 5.4 16.8C5.4 22.7 10.2 27.4 16.1 27.4C21.7 27.4 26.3 23.1 26.6 17.6H15.4V6.2Z"
      fill="url(#assetsCoral4)"
    />
    <path
      d="M18.2 5.4V14.8H27.4C27.1 9.8 23.2 5.8 18.2 5.4Z"
      fill="url(#assetsCoral4)"
      opacity="0.72"
    />
  </svg>
);

export const AssetsPage: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [hideAmount, setHideAmount] = useState(false);
  const [channel, setChannel] = useState<(typeof CHANNEL_OPTIONS)[number]>('全渠道');
  const [showChannelMenu, setShowChannelMenu] = useState(false);
  const [activeTab, setActiveTab] = useState<'全部产品' | '账户类型'>('全部产品');
  const [showNotice, setShowNotice] = useState(true);
  const [expandFunds, setExpandFunds] = useState(false);

  const displayName = nav.userName || '邹志伟';
  const mask = (val: string) => (hideAmount ? '****' : val);

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F7F7F9] overflow-hidden">
      {/* Main Scroll Viewport */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-5">
        {/* Top Crimson Hero Area curving behind Total Assets Card */}
        <div className="relative">
          <div
            className="h-[118px] w-full"
            style={{
              background:
                'linear-gradient(180deg, #DE1920 0%, #E51E25 65%, #F23A40 100%)',
              borderBottomLeftRadius: '18px',
              borderBottomRightRadius: '18px',
            }}
          >
            {/* Header Bar: Avatar + Name | 全渠道 ▾ | Search + Support */}
            <div className="px-3.5 pt-2 pb-2.5 flex items-center justify-between text-white">
              <button
                type="button"
                onClick={() => nav.replace('P0005')}
                className="flex items-center gap-2 cursor-pointer active:opacity-80"
              >
                <div className="w-[27px] h-[27px] rounded-full bg-white flex items-center justify-center shrink-0 shadow-[0_1px_4px_rgba(140,12,16,0.18)]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="8.5" r="3.6" stroke="#F08A8A" strokeWidth="1.6" />
                    <path
                      d="M5.8 19.2C6.4 15.9 8.9 14.2 12 14.2C15.1 14.2 17.6 15.9 18.2 19.2"
                      stroke="#F08A8A"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span className="text-[14.5px] font-normal tracking-tight">{displayName}</span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowChannelMenu((v) => !v)}
                  className="flex items-center gap-1 text-[16px] font-medium text-white cursor-pointer active:opacity-80"
                >
                  <span>{channel}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      showChannelMenu ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2.2}
                  />
                </button>
                {showChannelMenu && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-8 z-30 w-[108px] rounded-[10px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.14)] border border-[#F0F1F4] py-1 text-center">
                    {CHANNEL_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setChannel(opt);
                          setShowChannelMenu(false);
                          nav.showToast(`已切换至「${opt}」资产视图`, 'default');
                        }}
                        className={`w-full py-2 text-[12.5px] cursor-pointer ${
                          channel === opt
                            ? 'text-[#E52831] font-medium bg-[#FFF6F6]'
                            : 'text-[#33363F] hover:bg-[#F7F8FA]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => nav.navigate('P0020')}
                  aria-label="搜索基金"
                  className="active:opacity-75 cursor-pointer"
                >
                  <Search className="w-[19px] h-[19px]" strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  onClick={() => nav.showToast('在线客服助手已就绪（原型模拟）', 'default')}
                  aria-label="在线客服"
                  className="active:opacity-75 cursor-pointer"
                >
                  <Headphones className="w-[19px] h-[19px]" strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </div>

          {/* Floating Total Assets Card */}
          <div className="mx-3 -mt-[68px] relative z-10 rounded-[12px] bg-white shadow-[0_4px_16px_rgba(170,22,26,0.07)] overflow-hidden">
            {/* Upper Row: 总资产 (元) + Eye | 7.36 > */}
            <div
              className="px-4 pt-3.5 pb-3 flex items-center justify-between border-b border-[#F5F5F7]"
              style={{
                background: 'linear-gradient(180deg, #FFF7F7 0%, #FFFFFF 100%)',
              }}
            >
              <div className="flex items-center gap-2">
                <span className="text-[13.5px] text-[#666A73] font-normal">总资产 (元)</span>
                <button
                  type="button"
                  onClick={() => setHideAmount((v) => !v)}
                  aria-label={hideAmount ? '显示资产金额' : '隐藏资产金额'}
                  className="text-[#8E9198] active:opacity-70 cursor-pointer"
                >
                  {hideAmount ? (
                    <EyeOff className="w-4 h-4" strokeWidth={1.7} />
                  ) : (
                    <Eye className="w-4 h-4" strokeWidth={1.7} />
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => nav.showToast('总资产明细（原型模拟数据）', 'default')}
                className="flex items-center gap-1 cursor-pointer active:opacity-75"
              >
                <span className="font-num text-[21px] font-semibold text-[#1A1B1E] tracking-tight">
                  {mask(channel === '代销渠道' ? '0.00' : '7.36')}
                </span>
                <ChevronRight className="w-4 h-4 text-[#8E9198]" strokeWidth={1.8} />
              </button>
            </div>

            {/* Lower Row: 11-27收益 | 持有收益 | 累计收益 */}
            <div className="px-4 py-3 grid grid-cols-3 bg-white">
              <div className="text-left">
                <div className="text-[11.5px] text-[#8E9198]">11-27收益</div>
                <div className="mt-1 font-num text-[14.5px] font-medium text-[#E52831]">
                  {mask(channel === '代销渠道' ? '--' : '0.42')}
                </div>
              </div>
              <div className="text-center">
                <div className="text-[11.5px] text-[#8E9198]">持有收益</div>
                <div className="mt-1 font-num text-[14.5px] font-medium text-[#1FA14B]">
                  {mask(channel === '代销渠道' ? '--' : '-0.64')}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11.5px] text-[#8E9198]">累计收益</div>
                <div className="mt-1 font-num text-[14.5px] font-medium text-[#1FA14B]">
                  {mask(channel === '代销渠道' ? '--' : '-1.63')}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Quick Action Card */}
        <div className="mx-3 mt-2.5 rounded-[12px] bg-white px-2 py-3.5 grid grid-cols-4 gap-1 shadow-[0_2px_10px_rgba(0,0,0,0.025)]">
          <button
            type="button"
            onClick={() => nav.navigate('P0012')}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
          >
            <SipQuickIcon />
            <span className="text-[12px] text-[#2C2E33] font-normal">我的定投</span>
          </button>

          <button
            type="button"
            onClick={() => nav.showToast('收益明细日历（原型模拟展示）', 'default')}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
          >
            <ProfitDetailQuickIcon />
            <span className="text-[12px] text-[#2C2E33] font-normal">收益明细</span>
          </button>

          <button
            type="button"
            onClick={() => nav.showToast('交易记录列表（原型模拟展示）', 'default')}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
          >
            <TradeRecordQuickIcon />
            <span className="text-[12px] text-[#2C2E33] font-normal">交易记录</span>
          </button>

          <button
            type="button"
            onClick={() => nav.showToast('账户资产诊断报告（原型模拟展示）', 'default')}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
          >
            <DiagnosisQuickIcon />
            <span className="text-[12px] text-[#2C2E33] font-normal">资产诊断</span>
          </button>
        </div>

        {/* Member Exclusive Black-Gold Banner */}
        <div className="mx-3 mt-2.5">
          <button
            type="button"
            onClick={() => nav.navigate('P0011')}
            className="w-full rounded-[10px] overflow-hidden shadow-[0_3px_10px_rgba(20,16,12,0.12)] active:opacity-95 cursor-pointer block"
          >
            <img
              src={memberWelfareBanner}
              alt="华夏基金会员专享 京东E卡、打车券等多重权益 每月可领"
              className="w-full h-[76px] object-cover object-center block"
            />
          </button>
        </div>

        {/* Segmented Tabs: 全部产品 | 账户类型 */}
        <div className="mt-3 bg-white border-b border-[#F2F3F5] grid grid-cols-2">
          {(['全部产品', '账户类型'] as const).map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative py-3 text-[15px] text-center cursor-pointer transition-colors ${
                  active ? 'text-[#1A1B1E] font-medium' : 'text-[#5C5F66] font-normal'
                }`}
              >
                <span>{tab}</span>
                {active && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[28px] h-[2.5px] rounded-full bg-[#E52831]" />
                )}
              </button>
            );
          })}
        </div>

        {activeTab === '全部产品' ? (
          <div>
            {/* Section 1: 活期通资产 */}
            <section
              className="px-3.5 pt-4 pb-4 border-b border-[#F1F2F4]"
              style={{
                background: 'linear-gradient(180deg, #FFF7F6 0%, #FFFFFF 36%, #FFFFFF 100%)',
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-[3px] h-[13px] rounded-full bg-[#E52831]" />
                  <h2 className="text-[16.5px] font-medium text-[#1A1B1E]">活期通资产</h2>
                  <button
                    type="button"
                    onClick={() =>
                      nav.showToast('活期通支持快速取现与基金转换（原型模拟说明）', 'default')
                    }
                    aria-label="活期通说明"
                    className="text-[#C4C7CE] active:opacity-70 cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5" strokeWidth={1.8} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => nav.navigate('P0037')}
                  className="flex items-center gap-1 rounded-full bg-[#FFF6E5] border border-[#FCE8C3] px-2.5 py-[3px] cursor-pointer active:opacity-80"
                >
                  <span className="w-[14px] h-[14px] rounded-full bg-gradient-to-br from-[#FCD678] to-[#E8A229] text-white text-[9px] font-bold flex items-center justify-center">
                    ¥
                  </span>
                  <span className="text-[11.5px] font-medium text-[#7A5116]">闲钱升级</span>
                </button>
              </div>

              {/* 3-Column Cash Metrics */}
              <div className="mt-4 grid grid-cols-3">
                <div className="text-left">
                  <div className="text-[12px] text-[#8E9198]">资产</div>
                  <div className="mt-1.5 font-num text-[15px] font-medium text-[#1A1B1E]">
                    {mask('0.00')}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-[12px] text-[#8E9198]">最新日收益</div>
                  <div className="mt-1.5 font-num text-[15px] font-medium text-[#1A1B1E]">
                    {mask('--')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[12px] text-[#8E9198]">持有收益</div>
                  <div className="mt-1.5 font-num text-[15px] font-medium text-[#1A1B1E]">
                    {mask('--')}
                  </div>
                </div>
              </div>

              {/* Action Buttons: 买入 | 取现 + 工资定投 */}
              <div className="mt-4 flex items-center gap-2.5">
                <div className="flex-1 flex h-[38px] rounded-[7px] overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      nav.triggerLoginGate('活期通买入涉及真实资金交易，原型仅做安全拦截')
                    }
                    className="flex-1 bg-[#DE1B22] text-white text-[14px] font-medium active:opacity-90 cursor-pointer"
                  >
                    买入
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      nav.triggerLoginGate('活期通取现涉及真实资金交易，原型仅做安全拦截')
                    }
                    className="flex-1 bg-[#F9EAE8] text-[#DE1B22] text-[14px] font-medium active:opacity-85 cursor-pointer"
                  >
                    取现
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => nav.navigate('P0012')}
                  className="w-[104px] h-[38px] rounded-[7px] bg-[#F9EAE8] text-[#DE1B22] text-[13.5px] font-medium flex items-center justify-center gap-1.5 active:opacity-85 cursor-pointer shrink-0"
                >
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="2.5" y="4.5" width="15" height="11.5" rx="2.2" fill="#DE1B22" />
                    <path
                      d="M7.6 7.5L10 10.3L12.4 7.5M10 10.3V13.8M7.8 11.2H12.2"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>工资定投</span>
                </button>
              </div>

              {/* Dismissible Fast-Redemption Notice Bar */}
              {showNotice && (
                <div className="mt-3 rounded-[6px] bg-white border border-[#F1EAEA] px-2.5 py-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Volume2 className="w-3.5 h-3.5 text-[#DE1B22] shrink-0" strokeWidth={1.8} />
                    <span className="text-[11.5px] text-[#555964] truncate">
                      活期通智能快取最高10万/日，最快10秒钟到账，7*24小时无休
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowNotice(false)}
                    aria-label="关闭提示"
                    className="text-[#9FA2A9] shrink-0 cursor-pointer active:opacity-70"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.8} />
                  </button>
                </div>
              )}
            </section>

            {/* Section 2: 基金资产（共7只） */}
            <section
              className="mt-2.5 px-3.5 pt-4 pb-3"
              style={{
                background: 'linear-gradient(180deg, #FFF7F4 0%, #FFFFFF 32%, #FFFFFF 100%)',
              }}
            >
              <div className="flex items-center gap-2">
                <span className="w-[3px] h-[13px] rounded-full bg-[#F18E33]" />
                <h2 className="text-[16.5px] font-medium text-[#1A1B1E]">基金资产（共7只）</h2>
                <button
                  type="button"
                  onClick={() =>
                    nav.showToast('统计口径包含已确认份额及在途申购基金（原型模拟）', 'default')
                  }
                  aria-label="基金资产说明"
                  className="text-[#C4C7CE] active:opacity-70 cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5" strokeWidth={1.8} />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3">
                <div className="text-left">
                  <div className="text-[12px] text-[#8E9198]">资产</div>
                  <div className="mt-1.5 font-num text-[15px] font-medium text-[#1A1B1E]">
                    {mask('7.36')}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-[12px] text-[#8E9198]">11-27收益</div>
                  <div className="mt-1.5 font-num text-[15px] font-medium text-[#E52831]">
                    {mask('0.42')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[12px] text-[#8E9198]">持有收益</div>
                  <div className="mt-1.5 font-num text-[15px] font-medium text-[#1FA14B]">
                    {mask('-0.64')}
                  </div>
                </div>
              </div>

              {/* Expandable Held Funds List */}
              {expandFunds && (
                <div className="mt-3.5 pt-2.5 border-t border-[#F3F4F6] divide-y divide-[#F4F5F7]">
                  {HELD_ASSET_FUNDS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() =>
                        nav.navigate('FUND_DETAIL', {
                          fundCode: f.code,
                          fundName: f.name,
                        })
                      }
                      className="w-full py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer active:bg-[#FAFAFB]"
                    >
                      <div className="min-w-0 flex-1 pr-2">
                        <div className="text-[13px] text-[#1A1B1E] truncate">{f.name}</div>
                        <div className="mt-0.5 font-num text-[11px] text-[#9FA2A9]">{f.code}</div>
                      </div>
                      <div className="w-[54px] text-right font-num text-[13px] text-[#1A1B1E] shrink-0">
                        {mask(f.amount)}
                      </div>
                      <div className="w-[58px] text-right shrink-0">
                        <div
                          className={`font-num text-[12.5px] ${
                            f.dayUp ? 'text-[#E52831]' : 'text-[#1FA14B]'
                          }`}
                        >
                          {mask(f.dayProfit)}
                        </div>
                        <div
                          className={`font-num text-[11px] ${
                            f.holdUp ? 'text-[#E52831]' : 'text-[#1FA14B]'
                          }`}
                        >
                          {mask(f.holdProfit)}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Bottom Expand / Collapse Chevron */}
              <button
                type="button"
                onClick={() => setExpandFunds((v) => !v)}
                aria-label={expandFunds ? '收起持有基金明细' : '展开持有基金明细'}
                className="mt-3 w-full py-1 flex items-center justify-center text-[#9FA2A9] cursor-pointer active:opacity-70"
              >
                {expandFunds ? (
                  <ChevronUp className="w-4 h-4" strokeWidth={1.8} />
                ) : (
                  <ChevronDown className="w-4 h-4" strokeWidth={1.8} />
                )}
              </button>
            </section>
          </div>
        ) : (
          /* Account Type Tab View */
          <div className="p-3 space-y-2.5">
            {[
              {
                title: '华夏基金直销账户',
                tag: '主账户',
                amount: '7.36',
                dayProfit: '+0.42',
                holdProfit: '-0.64',
              },
              {
                title: '个人养老金专属账户',
                tag: '享税优',
                amount: '0.00',
                dayProfit: '--',
                holdProfit: '--',
              },
              {
                title: '基金投顾组合账户',
                tag: '未开通',
                amount: '0.00',
                dayProfit: '--',
                holdProfit: '--',
              },
            ].map((acc) => (
              <div
                key={acc.title}
                className="rounded-[12px] bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.025)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[14.5px] font-medium text-[#1A1B1E]">{acc.title}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[#FFF4F3] text-[#DE1B22]">
                    {acc.tag}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 text-[12px]">
                  <div>
                    <div className="text-[#8E9198]">总资产</div>
                    <div className="mt-1 font-num text-[14px] font-medium text-[#1A1B1E]">
                      {mask(acc.amount)}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#8E9198]">最新日收益</div>
                    <div className="mt-1 font-num text-[14px] font-medium text-[#E52831]">
                      {mask(acc.dayProfit)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#8E9198]">持有收益</div>
                    <div className="mt-1 font-num text-[14px] font-medium text-[#1FA14B]">
                      {mask(acc.holdProfit)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNavBar activePage="ASSETS" nav={nav} />
    </div>
  );
};
