import React, { useRef, useState } from 'react';
import {
  ChevronRight,
  Crown,
  Lock,
  ShieldCheck,
  RotateCw,
  CheckCircle2,
  Gift,
  Coffee,
  ShoppingBag,
  Car,
  ChevronLeft,
  Share2,
  Play,
  Info,
  ArrowRight,
} from 'lucide-react';
import { NavActions } from '../types';
import { ChinaAmcLogo, H5ContainerNotice, TopHeader } from '../components/AppChrome';
import pensionHeroBg from '../assets/images/pension_hero_bg_1796199092456.webp';

/* ============================================================================
 * P0011 会员中心 (原生 RN Activity)
 * ========================================================================== */
export const P0011MemberCenter: React.FC<{ nav: NavActions }> = ({ nav }) => {
  return (
    <div className="relative h-full w-full flex flex-col bg-[#12141E] text-white overflow-hidden">
      <TopHeader title="华夏基金会员中心" onBack={nav.goBack} variant="dark" />

      <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
        {/* Brand Row */}
        <div className="px-4 pt-1 pb-3 flex items-center justify-center gap-2">
          <ChinaAmcLogo size={22} inverted />
          <span className="text-[13px] font-semibold tracking-wider">华夏基金</span>
          <span className="px-1.5 py-0.5 rounded-xs bg-white/15 text-[10px] text-white/90">
            官方出品
          </span>
        </div>

        {/* Immediate Login Trigger (P0011-I001 verified -> P0004) */}
        <div className="px-4 pb-3">
          <button
            type="button"
            onClick={() => nav.navigate('P0004')}
            className="text-left cursor-pointer active:opacity-80"
          >
            <div className="text-[18px] font-bold text-white">立即登录</div>
            <div className="mt-0.5 flex items-center gap-1 text-[12px] text-white/70">
              <span>会员中心期待您的加入，点击查看权益细则</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

        {/* Platinum Level Card */}
        <div className="px-4">
          <div className="rounded-2xl bg-gradient-to-br from-[#233273] via-[#1C2757] to-[#12183A] border border-[#4E64B5]/40 p-4 relative overflow-hidden shadow-lg">
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <div className="text-[12px] text-[#B9C5EB]">会员等级分</div>
                <div className="mt-1 font-num text-[24px] font-bold tracking-widest text-white">
                  ***
                </div>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex flex-col items-center justify-center">
                <Crown className="w-9 h-9 text-[#E1E8FF]" strokeWidth={1.6} />
                <span className="text-[10px] text-[#C8D4FF] font-semibold mt-0.5">铂金会员</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tier Stepper */}
        <div className="px-4 mt-5">
          <div className="text-center text-[14px] font-semibold text-white/95 mb-3">
            我的华夏基金会员等级
          </div>
          <div className="relative grid grid-cols-3 text-center">
            <div className="absolute top-3 left-10 right-10 h-[2px] bg-white/15" />
            {[
              { name: '黄金 10万' },
              { name: '铂金 50万' },
              { name: '钻石 100万' },
            ].map((tier) => (
              <div key={tier.name} className="relative z-10 flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-[#DCE3F5] text-[#1A2038] flex items-center justify-center">
                  <Lock className="w-3 h-3" />
                </div>
                <span className="mt-1.5 text-[11.5px] text-white/75 font-num">{tier.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Perks Section */}
        <div className="px-4 mt-5">
          <div className="rounded-2xl bg-[#1A1C26] border border-white/10 p-4">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="text-[15px] font-bold text-white">铂金会员，每月可领2项权益</h2>
              <button
                type="button"
                onClick={() => nav.triggerLoginGate('查看权益领取记录需先登录')}
                className="text-[12px] text-white/60 cursor-pointer"
              >
                领取记录
              </button>
            </div>

            {/* Perk Group 1 */}
            <div className="rounded-xl bg-[#222532] p-3 space-y-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded-xs bg-[#CBD5F0] text-[#1A1E2E] text-[10px] font-bold">
                    权益一
                  </span>
                  <span className="text-[14px] font-bold">元气补给</span>
                </div>
                <div className="mt-1 text-[11px] text-white/60">每月任选 1 件</div>
              </div>

              {[
                { name: '京东E卡30元', icon: <Gift className="w-5 h-5 text-[#FF8C8C]" />, bg: 'bg-[#5A1216]' },
                { name: '星巴克30元代金券', icon: <Coffee className="w-5 h-5 text-[#B5E2C3]" />, bg: 'bg-[#1D4933]' },
                { name: '淘宝闪购30元红包', sub: '到账后有效期【14天】', icon: <ShoppingBag className="w-5 h-5 text-[#FFD5AE]" />, bg: 'bg-[#8F370E]' },
              ].map((perk) => (
                <div key={perk.name} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-12 h-9 rounded-lg ${perk.bg} flex items-center justify-center shrink-0`}>
                      {perk.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-white truncate">{perk.name}</div>
                      {perk.sub && <div className="text-[10.5px] text-white/55">{perk.sub}</div>}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      nav.showToast(`查看「${perk.name}」细则（P0011-I002 未验证交互）`, 'unverified')
                    }
                    className="px-3 py-1 rounded-full border border-white/30 text-[11.5px] text-white/90 whitespace-nowrap shrink-0 cursor-pointer active:bg-white/10"
                  >
                    立即查看
                  </button>
                </div>
              ))}
            </div>

            {/* Perk Group 2 */}
            <div className="mt-3 rounded-xl bg-[#222532] p-3 space-y-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded-xs bg-[#CBD5F0] text-[#1A1E2E] text-[10px] font-bold">
                    权益二
                  </span>
                  <span className="text-[14px] font-bold">乐活轻享</span>
                </div>
                <div className="mt-1 text-[11px] text-white/60">每月任选 1 件</div>
              </div>

              {[
                { name: '京东E卡10元', icon: <Gift className="w-5 h-5 text-[#FF8C8C]" />, bg: 'bg-[#5A1216]' },
                { name: '滴滴快车10元代金券', icon: <Car className="w-5 h-5 text-[#FFD2A6]" />, bg: 'bg-[#873B10]' },
              ].map((perk) => (
                <div key={perk.name} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-12 h-9 rounded-lg ${perk.bg} flex items-center justify-center shrink-0`}>
                      {perk.icon}
                    </div>
                    <div className="text-[13px] font-medium text-white truncate">{perk.name}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      nav.showToast(`查看「${perk.name}」细则（P0011-I002 未验证交互）`, 'unverified')
                    }
                    className="px-3 py-1 rounded-full border border-white/30 text-[11.5px] text-white/90 whitespace-nowrap shrink-0 cursor-pointer active:bg-white/10"
                  >
                    立即查看
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Gold Login CTA */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#12141E] via-[#12141E]/95 to-transparent">
        <button
          type="button"
          onClick={() => nav.navigate('P0004')}
          className="w-full h-[44px] rounded-xl bg-gradient-to-r from-[#FCE0A6] via-[#F9CA7A] to-[#F3B95F] text-[#2B1D08] text-[15px] font-bold shadow-lg active:scale-[0.99] transition-transform cursor-pointer"
        >
          登录验证身份，享权益福利
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
 * P0012 目标投 (WebView H5 活动 — 1:1 真实活动长图 + 交互热区)
 * ========================================================================== */
export const P0012TargetInvest: React.FC<{ nav: NavActions }> = ({ nav }) => {
  return (
    <div className="h-full w-full flex flex-col bg-[#EBF5FF] overflow-hidden">
      <TopHeader title="【目标投第19期】中证2000" onBack={nav.goBack} />

      <div
        className="flex-1 overflow-y-auto overscroll-y-contain no-scrollbar"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <div className="relative w-full">
          <img
            src="/assets/ui/target-invest-poster.webp"
            alt="【目标投第19期】中证2000 活动页"
            className="w-full h-auto block select-none"
          />

          {/* Top CTA Hotspot: 点击开启目标投 (P0012-I001 -> Login Gate) */}
          <button
            type="button"
            aria-label="点击开启目标投"
            onClick={() => nav.triggerLoginGate('开启目标投计划需先登录账号（P0012-I001）')}
            className="absolute left-[14%] right-[14%] top-[16.2%] h-[2.4%] rounded-xl cursor-pointer active:bg-black/10 transition-colors"
          />

          {/* Mid Fund Link Hotspot: 华夏中证2000ETF发起式联接 A类 019891 */}
          <button
            type="button"
            aria-label="查看华夏中证2000ETF发起式联接A"
            onClick={() =>
              nav.navigate('FUND_DETAIL', {
                fundCode: '019891',
                fundName: '华夏中证2000ETF发起式联接A',
              })
            }
            className="absolute left-[8%] right-[8%] top-[37.4%] h-[2.4%] rounded-xl cursor-pointer active:bg-black/10 transition-colors"
          />

          {/* Bottom CTA Hotspot: 点击开启目标投 */}
          <button
            type="button"
            aria-label="点击开启目标投"
            onClick={() => nav.triggerLoginGate('开启目标投计划需先登录账号（P0012-I001）')}
            className="absolute left-[14%] right-[14%] top-[80.3%] h-[2.4%] rounded-xl cursor-pointer active:bg-black/10 transition-colors"
          />
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * P0013 养老专区 (WebView H5 — 1:1 高度还原图1/图2/图3)
 * ========================================================================== */
type PensionProductTab = '指数型' | '目标日期型' | '目标风险型' | '债券型';

interface PensionProductItem {
  code: string;
  name: string;
  rate: string;
  rateUp: boolean;
  rateLabel: string;
  highlight: string;
  meta: string;
}

const PENSION_TAB_NOTICES: Record<PensionProductTab, string> = {
  指数型: '专业编制，公开透明，低费率，可享受个税优惠',
  目标日期型: '按退休年份自动调整股债比例，一站式省心养老',
  目标风险型: '严控组合波动与风险等级，匹配不同风险偏好',
  债券型: '严选优质债券资产，波动较低，纳入Y份额享税优',
};

const PENSION_PRODUCTS_BY_TAB: Record<PensionProductTab, PensionProductItem[]> = {
  指数型: [
    {
      code: '022430',
      name: '华夏中证A500ETF联接Y',
      rate: '-8.56%',
      rateUp: false,
      rateLabel: '同一基金A份额近1年涨跌幅',
      highlight: '新一代旗舰宽基',
      meta: '中高风险R4 免申购费',
    },
    {
      code: '022901',
      name: '华夏沪深300指数增强Y',
      rate: '-0.63%',
      rateUp: false,
      rateLabel: '同一基金A份额近5年涨跌幅',
      highlight: '量化策略 力争更强',
      meta: '中高风险R4 免申购费',
    },
    {
      code: '022902',
      name: '华夏中证500指数增强Y',
      rate: '22.02%',
      rateUp: true,
      rateLabel: '同一基金A份额近5年涨跌幅',
      highlight: 'AI辅助策略 力争增强',
      meta: '中高风险R4 免申购费',
    },
  ],
  目标日期型: [
    {
      code: '017247',
      name: '华夏养老2040三年持有混合(FOF)Y',
      rate: '11.42%',
      rateUp: true,
      rateLabel: '同一基金A份额近5年涨跌幅',
      highlight: '适配2040年前后退休',
      meta: '中风险R3 免申购费',
    },
    {
      code: '017248',
      name: '华夏养老2045三年持有混合(FOF)Y',
      rate: '14.86%',
      rateUp: true,
      rateLabel: '同一基金A份额近5年涨跌幅',
      highlight: '下滑曲线 动态调仓',
      meta: '中风险R3 免申购费',
    },
    {
      code: '017249',
      name: '华夏养老2050五年持有混合(FOF)Y',
      rate: '16.35%',
      rateUp: true,
      rateLabel: '同一基金A份额近5年涨跌幅',
      highlight: '长期复利 权益占比更高',
      meta: '中风险R3 免申购费',
    },
  ],
  目标风险型: [
    {
      code: '017365',
      name: '华夏稳健养老一年持有混合(FOF)Y',
      rate: '9.84%',
      rateUp: true,
      rateLabel: '同一基金A份额近5年涨跌幅',
      highlight: '固收打底 稳中求进',
      meta: '中低风险R2 免申购费',
    },
    {
      code: '017366',
      name: '华夏保守养老一年持有混合(FOF)Y',
      rate: '12.18%',
      rateUp: true,
      rateLabel: '同一基金A份额近5年涨跌幅',
      highlight: '严控回撤 追求稳健',
      meta: '中低风险R2 免申购费',
    },
  ],
  债券型: [
    {
      code: '023108',
      name: '华夏纯债债券Y',
      rate: '4.62%',
      rateUp: true,
      rateLabel: '同一基金A份额近1年涨跌幅',
      highlight: '纯债配置 纳入Y份额',
      meta: '中低风险R2 免申购费',
    },
    {
      code: '023109',
      name: '华夏鼎利债券Y',
      rate: '5.89%',
      rateUp: true,
      rateLabel: '同一基金A份额近1年涨跌幅',
      highlight: '固收增强 兼顾弹性',
      meta: '中低风险R2 免申购费',
    },
  ],
};

export const P0013PensionZone: React.FC<{
  nav: NavActions;
  viewportWidth?: 375 | 390;
}> = ({ nav, viewportWidth = 375 }) => {
  const [incomeWan, setIncomeWan] = useState('');
  const [activeProductTab, setActiveProductTab] = useState<PensionProductTab>('指数型');
  const [selectedPersona, setSelectedPersona] = useState<'self' | 'partner' | 'child' | 'newgrad'>('self');
  const stickyHeaderBgRef = useRef<HTMLDivElement | null>(null);
  const stickyTitleRef = useRef<HTMLSpanElement | null>(null);

  const parsedIncome = parseFloat(incomeWan);
  const validIncome = !Number.isNaN(parsedIncome) && parsedIncome > 0;
  // Standard China personal pension annual quota 12,000 RMB * marginal tax rate estimate (simulation)
  const calcMarginalRate = (wan: number) => {
    if (wan <= 6) return 0;
    if (wan <= 9.6) return 0.03;
    if (wan <= 20.4) return 0.1;
    if (wan <= 36) return 0.2;
    if (wan <= 48) return 0.25;
    if (wan <= 72) return 0.3;
    if (wan <= 102) return 0.35;
    return 0.45;
  };

  const annualSave = validIncome ? Math.round(12000 * calcMarginalRate(parsedIncome)) : null;
  const total30YearSave = annualSave !== null ? annualSave * 30 : null;
  const estimatedAccumulated = validIncome ? Math.round(12000 * 30 * 1.45) : null;

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const top = e.currentTarget.scrollTop;
    const alpha = Math.max(0, Math.min(1, top / 42));
    if (stickyHeaderBgRef.current) {
      stickyHeaderBgRef.current.style.opacity = String(alpha);
    }
    if (stickyTitleRef.current) {
      stickyTitleRef.current.style.opacity = String(Math.max(0, Math.min(1, (top - 12) / 30)));
    }
  };

  const statusBarSpacerClass = viewportWidth === 390 ? 'h-0 lg:h-[47px]' : 'h-0 lg:h-[44px]';
  const heroTopPaddingClass = viewportWidth === 390 ? 'pt-[44px] lg:pt-[91px]' : 'pt-[44px] lg:pt-[88px]';
  const productTabs: PensionProductTab[] = ['指数型', '目标日期型', '目标风险型', '债券型'];
  const visibleProducts = PENSION_PRODUCTS_BY_TAB[activeProductTab];

  const personaConfig = {
    self: { label: '我的养老', img: '/assets/ui/pension-persona-self.webp' },
    partner: { label: '为伴侣', img: '/assets/ui/pension-persona-self.webp' },
    child: { label: '为子女', img: '/assets/ui/pension-persona-self.webp' },
    newgrad: { label: '职场新人', img: '/assets/ui/pension-persona-self.webp' },
  };

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F5F6F8] overflow-hidden">
      {/* ================= FROZEN TOP HEADER (Transparent at top -> Pure White + Black Text on scroll, Ref Fig 3) ================= */}
      <div className="absolute top-0 left-0 right-0 z-[35] pointer-events-none">
        <div
          ref={stickyHeaderBgRef}
          aria-hidden="true"
          className="absolute inset-0 bg-white border-b border-[#EFEFF2] shadow-[0_1px_8px_rgba(22,23,28,0.04)]"
          style={{ opacity: 0 }}
        />
        <div className={statusBarSpacerClass} />
        <header className="relative z-10 h-[44px] px-2 flex items-center justify-between text-[#1A1B1F] pointer-events-auto">
          <button
            type="button"
            onClick={nav.goBack}
            aria-label="返回"
            className="w-10 h-10 flex items-center justify-center active:opacity-60 cursor-pointer"
          >
            <ChevronLeft className="w-[23px] h-[23px]" strokeWidth={1.7} />
          </button>
          <span
            ref={stickyTitleRef}
            className="text-[16.5px] font-medium tracking-[0.02em] text-[#1A1B1F]"
            style={{ opacity: 0 }}
          >
            华夏养老
          </span>
          <button
            type="button"
            onClick={() => nav.showToast('已生成华夏养老专区分享卡片')}
            aria-label="分享"
            className="w-10 h-10 flex items-center justify-center active:opacity-60 cursor-pointer"
          >
            <Share2 className="w-[18px] h-[18px]" strokeWidth={1.7} />
          </button>
        </header>
      </div>

      {/* Main Scrollable Viewport with Seamless Full-Bleed 3D Hero Backdrop */}
      <div
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto overscroll-y-contain no-scrollbar relative"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {/* Full-Bleed 3D Artwork Extending Behind Black Status Bar & Transparent Header */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-[312px] lg:h-[348px] overflow-hidden">
          <img
            src={pensionHeroBg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-right-top select-none"
          />
          {/* Seamless bottom dissolve into #F5F6F8 page background */}
          <div
            className="absolute inset-x-0 bottom-0 h-[90px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(245,246,248,0) 0%, rgba(245,246,248,0.75) 62%, #F5F6F8 100%)',
            }}
          />
        </div>

        {/* ================= 1:1 HERO BANNER CONTENT (Ref Fig 1) ================= */}
        <div className={`relative z-10 px-4 ${heroTopPaddingClass} pb-4`}>
          <div className="pt-1.5 max-w-[66%]">
            {/* Frosted Glass Capsule Pill: 华夏养老 ▶ */}
            <button
              type="button"
              onClick={() => nav.showToast('正在播放《华夏养老品牌宣传片》')}
              className="inline-flex items-center gap-2 pl-3.5 pr-[5px] py-[4px] rounded-full bg-white/16 border border-white/55 text-white shadow-[0_2px_10px_rgba(165,36,8,0.14)] active:scale-[0.98] transition-transform cursor-pointer"
            >
              <span className="text-[14px] font-medium tracking-[0.04em] leading-none">
                华夏养老
              </span>
              <span className="w-[21px] h-[21px] rounded-full bg-white flex items-center justify-center shadow-2xs">
                <Play className="w-[10px] h-[10px] text-[#E65322] fill-[#E65322] ml-[1.5px]" />
              </span>
            </button>

            {/* Heavy Geometric Display Headline: 今日省税 布局未来 */}
            <h1
              className="mt-2.5 text-[24px] font-bold text-white leading-[1.18] tracking-[0.02em] drop-shadow-[0_2px_6px_rgba(168,36,8,0.2)]"
              style={{
                fontFamily: '"AlimamaShuHeiTi", "Noto Sans SC", "PingFang SC", sans-serif',
              }}
            >
              今日省税 布局未来
            </h1>

            {/* Subtitle: 个人养老金基金再扩容 */}
            <div className="mt-1.5 text-[14.5px] font-semibold text-white/95 tracking-[0.02em] drop-shadow-[0_1px_4px_rgba(168,36,8,0.16)]">
              个人养老金基金再扩容
            </div>

            {/* Dark Maroon Pill: 债券基金纳入Y份额 */}
            <div className="mt-2.5 inline-flex items-center px-3.5 py-[5px] rounded-full bg-[#780A04] border border-white/28 text-[#FFF0CE] text-[13px] font-medium tracking-[0.02em] shadow-[0_3px_10px_rgba(116,12,4,0.22)]">
              债券基金纳入Y份额
            </div>
          </div>

          {/* Bottom-Right Gently Floating 养老咨询 Capsule (上下微微浮动, Ref Fig 1) */}
          <button
            type="button"
            onClick={() => nav.showToast('正在连接华夏基金专属养老规划顾问…')}
            className="pension-consult-float absolute right-3 bottom-2 z-20 inline-flex items-center gap-1.5 pl-[3px] pr-3 py-[3px] rounded-full bg-[#9B4121]/84 backdrop-blur-[4px] border border-white/25 text-white shadow-[0_6px_14px_rgba(145,42,12,0.28)] active:opacity-85 cursor-pointer"
          >
            <img
              src="/assets/ui/pension-advisor-avatar.webp"
              alt="养老咨询顾问"
              className="w-[24px] h-[24px] rounded-full object-cover border border-white/70 shrink-0"
            />
            <span className="text-[12px] font-medium tracking-[0.02em] leading-none">
              养老咨询
            </span>
          </button>
        </div>

        {/* ================= MAIN CARDS STACK ================= */}
        <div className="relative z-10 px-3 pt-1 pb-7 space-y-3">
          {/* Card 1: 1:1 High-Texture Apricot-Peach Tax Savings Calculator (Ref Fig 2) */}
          <section className="rounded-[14px] overflow-hidden bg-white shadow-[0_4px_16px_rgba(180,110,68,0.08)] border border-white">
            {/* Warm Apricot-Peach Header with Subtle Pastel Calculator Key Watermark */}
            <div
              className="relative px-4 pt-3.5 pb-3 flex items-center justify-between overflow-hidden"
              style={{
                background: 'linear-gradient(96deg, #FDE8D2 0%, #FBDAC0 54%, #F8C9A6 100%)',
              }}
            >
              {/* Soft decorative embossed calculator keys (- / +) on right background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[18px] -bottom-[10px] flex items-end gap-1.5 opacity-35"
              >
                <div className="w-[34px] h-[34px] rounded-[9px] bg-[#F5B084] flex items-center justify-center shadow-inner">
                  <span className="w-4 h-[3px] rounded-full bg-white/80" />
                </div>
                <div className="w-[34px] h-[34px] rounded-[9px] bg-[#F3A192] flex items-center justify-center shadow-inner">
                  <span className="text-white/85 text-[18px] font-bold leading-none">+</span>
                </div>
              </div>

              <div className="relative z-10">
                <h2 className="text-[17px] font-bold text-[#612708] tracking-[-0.01em] leading-snug">
                  个人养老金个税优惠计算器
                </h2>
                <div className="text-[11.5px] text-[#8E4F28] mt-0.5">
                  省多少税？快来算算
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  nav.showToast('详细测算弹窗（P0013-I002 未验证交互 · 模拟测算仅供参考）', 'unverified')
                }
                className="relative z-10 px-3 py-[5px] rounded-full bg-white/58 backdrop-blur-[2px] border border-white/80 text-[#7A340E] text-[12px] font-medium inline-flex items-center gap-0.5 active:opacity-80 cursor-pointer shrink-0"
              >
                <span>详细测算</span>
                <ChevronRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            </div>

            {/* White Body with Top Center Warm Beige Trapezoid Pill */}
            <div className="px-3.5 pb-3.5">
              <div className="flex justify-center">
                <div
                  className="px-6 py-[5px] rounded-b-[12px] text-[12px] font-medium text-[#9A7459]"
                  style={{
                    background: 'linear-gradient(180deg, #FDF5EE 0%, #F9EFE6 100%)',
                  }}
                >
                  从30岁持续投资到60岁
                </div>
              </div>

              {/* Annual Income Input Row */}
              <div className="mt-3 flex items-center justify-between gap-2 bg-[#F8F6F4] rounded-[10px] px-3.5 py-2.5">
                <label
                  htmlFor="pension-income"
                  className="text-[14.5px] font-medium text-[#2E3038] shrink-0"
                >
                  税前年收入：
                </label>
                <div className="flex items-center gap-1.5 flex-1 justify-end">
                  <input
                    id="pension-income"
                    type="number"
                    min="0"
                    placeholder="请输入年收入"
                    value={incomeWan}
                    onChange={(e) => setIncomeWan(e.target.value)}
                    className="w-[126px] bg-white border border-[#E6E2DC] rounded-[6px] px-2.5 py-[6px] text-right text-[13.5px] font-num text-[#16171C] placeholder:text-[#A8AAB2] focus:outline-none focus:border-[#EE5B28]"
                  />
                  <span className="text-[14px] text-[#33363F]">万</span>
                </div>
              </div>

              {/* Two Soft Warm Pastel Result Cards */}
              <div className="mt-2.5 grid grid-cols-[1.28fr_1fr] gap-2.5 text-center">
                <div
                  className="rounded-[10px] py-3 px-2"
                  style={{
                    background: 'linear-gradient(180deg, #FFF9F2 0%, #FFF3E8 100%)',
                  }}
                >
                  <div className="text-[11.5px] text-[#5B524A] font-medium">
                    参与个人养老金可减免税费约
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-1 font-num">
                    <div>
                      <div className="text-[11px] text-[#8E8782]">今年</div>
                      <div
                        className={`mt-1 text-[16px] font-extrabold ${
                          annualSave !== null
                            ? 'text-[#E65522]'
                            : 'text-[#E5B89B] italic tracking-wider'
                        }`}
                      >
                        {annualSave !== null ? `¥${annualSave}` : '???'}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8E8782]">累计</div>
                      <div
                        className={`mt-1 text-[16px] font-extrabold ${
                          total30YearSave !== null
                            ? 'text-[#E65522]'
                            : 'text-[#E5B89B] italic tracking-wider'
                        }`}
                      >
                        {total30YearSave !== null ? `¥${total30YearSave.toLocaleString()}` : '???'}
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="rounded-[10px] py-3 px-2 flex flex-col justify-between"
                  style={{
                    background: 'linear-gradient(180deg, #FFF6F2 0%, #FFECE5 100%)',
                  }}
                >
                  <div>
                    <div className="text-[11.5px] text-[#5B524A] font-medium leading-snug">
                      参与个人养老金投资
                    </div>
                    <div className="text-[11.5px] text-[#5B524A] font-medium leading-snug mt-0.5">
                      累计可得约
                    </div>
                  </div>
                  <div
                    className={`mt-1.5 font-num text-[16px] font-extrabold ${
                      estimatedAccumulated !== null
                        ? 'text-[#E65522]'
                        : 'text-[#E5B89B] italic tracking-wider'
                    }`}
                  >
                    {estimatedAccumulated !== null
                      ? `¥${estimatedAccumulated.toLocaleString()}`
                      : '???'}
                  </div>
                </div>
              </div>

              <p className="mt-2.5 text-[10.5px] text-[#A2A5AD]">
                您所输入的信息仅用于测算并仅限本人可见
              </p>
            </div>
          </section>

          {/* Card 2: 1:1 Blue Glass Guide Banner with Cropped 3D Compass (Ref Fig 2) */}
          <button
            type="button"
            onClick={() => nav.showToast('个人养老金全流程操作指南（未验证交互）', 'unverified')}
            className="relative w-full rounded-[13px] overflow-hidden text-left shadow-[0_4px_14px_rgba(45,108,218,0.18)] active:opacity-95 cursor-pointer"
            style={{
              background: 'linear-gradient(92deg, #86B7FA 0%, #639CF3 55%, #3477E6 100%)',
            }}
          >
            <div className="relative z-10 px-4 pt-3.5 pb-2.5 pr-[96px]">
              <div className="text-[18px] font-extrabold text-white tracking-[0.02em] drop-shadow-[0_1.5px_2px_rgba(24,68,154,0.45)]">
                个人养老金全流程操作指南
              </div>
              <p className="mt-2 text-[8.5px] leading-snug text-white/85 whitespace-nowrap overflow-hidden text-ellipsis">
                注：“养老”的名称不代表收益保障或其他任何形式的收益承诺，市场有风险，投资需谨慎。
              </p>
            </div>
            {/* Authentic 3D Blue Glass Compass on Notebook */}
            <img
              src="/assets/ui/pension-guide-compass.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-[78px] h-[68px] object-contain select-none"
              style={{
                maskImage: 'radial-gradient(ellipse 76% 76% at 50% 50%, #000 68%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 76% 76% at 50% 50%, #000 68%, transparent 100%)',
              }}
            />
          </button>

          {/* Card 3: 1:1 Start Investment Plan Card with Real 3D Personas (Ref Fig 3) */}
          <section
            className="rounded-[16px] p-3 shadow-[0_4px_16px_rgba(195,128,82,0.1)]"
            style={{
              background: 'linear-gradient(180deg, #F9DCC2 0%, #F9D9BD 55%, #F9D8BB 100%)',
            }}
          >
            {/* Header Row */}
            <div className="flex items-center justify-between px-1 mb-2.5">
              <h2 className="text-[17px] font-bold text-[#632A08] tracking-[-0.01em]">
                开启个人养老金投资计划
              </h2>
              <button
                type="button"
                onClick={() =>
                  nav.triggerLoginGate('开启个人养老金投资计划需先登录账号（P0013-I003）')
                }
                className="px-4 py-[6px] rounded-full text-white text-[13px] font-semibold border border-white/80 shadow-[0_3px_10px_rgba(235,70,22,0.28)] active:scale-[0.98] transition-transform cursor-pointer"
                style={{
                  background: 'linear-gradient(90deg, #F7632A 0%, #EC4414 100%)',
                }}
              >
                开启计划
              </button>
            </div>

            {/* White Inner Flow Card with Top Center Notch */}
            <div className="relative bg-white rounded-[12px] pt-3.5 pb-3 px-2.5 shadow-2xs">
              {/* Subtle top-center downward peach triangle notch */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[5px] border-l-transparent border-r-transparent border-t-[#F9D9BD]"
              />

              <div className="flex items-center justify-between gap-1">
                {/* Left: 我的养老 3D Character Card */}
                <div className="w-[30%] shrink-0 flex flex-col items-center">
                  <div className="w-full rounded-[10px] overflow-hidden bg-[#FFF6EE] flex flex-col items-center">
                    <img
                      src={personaConfig[selectedPersona].img}
                      alt={personaConfig[selectedPersona].label}
                      className="w-full h-[64px] object-cover object-top select-none"
                    />
                    <div className="w-full py-1.5 text-center text-[13px] font-bold text-[#6E300C] bg-[#FFF4EA]">
                      {personaConfig[selectedPersona].label}
                    </div>
                  </div>
                </div>

                {/* Middle: Step 1 */}
                <div className="flex-1 flex flex-col items-center text-center">
                  <div className="relative flex flex-col items-center">
                    <div
                      className="w-[62px] h-[52px] rounded-[14px] flex items-center justify-center shadow-2xs"
                      style={{
                        background: 'linear-gradient(180deg, #FDE2C8 0%, #F7C79E 100%)',
                      }}
                    >
                      {/* Crisp White ID Card Icon */}
                      <div className="w-[26px] h-[18px] rounded-[3px] bg-white flex items-center px-[3px] gap-[3px] shadow-2xs">
                        <div className="flex flex-col items-center justify-center">
                          <span className="w-[5px] h-[5px] rounded-full bg-[#F1B27E]" />
                          <span className="w-[7px] h-[3.5px] rounded-t-full bg-[#F1B27E] mt-[1px]" />
                        </div>
                        <div className="flex-1 space-y-[2.5px]">
                          <div className="h-[2px] w-full rounded-full bg-[#F1B27E]" />
                          <div className="h-[2px] w-[70%] rounded-full bg-[#F1B27E]" />
                        </div>
                      </div>
                    </div>
                    <span className="-mt-[9px] w-[18px] h-[18px] rounded-full bg-[#E5A776] border-[1.5px] border-white text-white text-[10.5px] font-bold flex items-center justify-center leading-none">
                      1
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] leading-[1.35] font-medium text-[#6B300D]">
                    开通
                    <br />
                    个人养老金账户
                  </div>
                </div>

                {/* Connecting Thin Peach Arrow */}
                <ArrowRight className="w-3.5 h-3.5 text-[#F4CAA7] shrink-0 -mt-7" strokeWidth={2} />

                {/* Right: Step 2 */}
                <div className="flex-1 flex flex-col items-center text-center">
                  <div className="relative flex flex-col items-center">
                    <div
                      className="w-[62px] h-[52px] rounded-[14px] flex items-center justify-center shadow-2xs"
                      style={{
                        background: 'linear-gradient(180deg, #FDE2C8 0%, #F7C79E 100%)',
                      }}
                    >
                      {/* Crisp White ¥ Coin Circle Icon */}
                      <div className="w-[24px] h-[24px] rounded-full bg-white flex items-center justify-center text-[#EAA670] text-[14px] font-bold leading-none shadow-2xs">
                        ¥
                      </div>
                    </div>
                    <span className="-mt-[9px] w-[18px] h-[18px] rounded-full bg-[#E5A776] border-[1.5px] border-white text-white text-[10.5px] font-bold flex items-center justify-center leading-none">
                      2
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] leading-[1.35] font-medium text-[#6B300D]">
                    享受
                    <br />
                    个人养老金投资
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom 3-Persona Illustrated Cards Row: 为伴侣 / 为子女 / 职场新人 */}
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'partner', label: '为伴侣', img: '/assets/ui/pension-persona-partner.webp' },
                  { id: 'child', label: '为子女', img: '/assets/ui/pension-persona-child.webp' },
                  { id: 'newgrad', label: '职场新人', img: '/assets/ui/pension-persona-newgrad.webp' },
                ] as const
              ).map((p) => {
                const isActive = selectedPersona === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedPersona(isActive ? 'self' : p.id);
                      nav.showToast(`已切换「${isActive ? '我的养老' : p.label}」养老规划视角`);
                    }}
                    className={`rounded-[10px] overflow-hidden transition-transform active:scale-[0.97] cursor-pointer ${
                      isActive ? 'ring-[1.5px] ring-[#ED4D1C]' : ''
                    }`}
                  >
                    <img
                      src={p.img}
                      alt={p.label}
                      className="w-full h-auto block select-none"
                    />
                  </button>
                );
              })}
            </div>
          </section>

          {/* Card 4: 1:1 个人养老金产品 Interactive Y-Share Product Shelf (Ref Fig 3) */}
          <section className="rounded-[16px] overflow-hidden bg-white shadow-[0_2px_12px_rgba(22,23,28,0.04)]">
            {/* Soft Warm Peach-to-White Header */}
            <div
              className="px-4 pt-3.5 pb-2.5 flex items-center justify-between"
              style={{
                background: 'linear-gradient(180deg, #FFF1E6 0%, #FFFFFF 100%)',
              }}
            >
              <div className="flex items-center gap-1.5">
                <h2 className="text-[17px] font-bold text-[#1B1C20]">个人养老金产品</h2>
                <button
                  type="button"
                  aria-label="产品说明"
                  onClick={() =>
                    nav.showToast('个人养老金Y份额免申购费并享管理费/托管费率优惠，支持个税抵扣')
                  }
                  className="text-[#C8CCD4] active:opacity-70 cursor-pointer"
                >
                  <Info className="w-[15px] h-[15px]" strokeWidth={2} />
                </button>
              </div>
              <button
                type="button"
                onClick={() => nav.navigate('P0007')}
                className="inline-flex items-center gap-0.5 text-[12.5px] text-[#7D818A] active:opacity-70 cursor-pointer"
              >
                <span>更多</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 4 Category Tabs */}
            <div className="px-4 flex items-center justify-between border-b border-[#F3F4F6]">
              {productTabs.map((tab) => {
                const isActive = activeProductTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveProductTab(tab)}
                    className={`relative py-2.5 text-[13.5px] transition-colors cursor-pointer ${
                      isActive
                        ? 'font-bold text-[#1B1C20]'
                        : 'font-normal text-[#7D818A]'
                    }`}
                  >
                    <span>{tab}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[20px] h-[2.5px] rounded-full bg-[#E31B23]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Cream Feature Notice Strip */}
            <div className="mx-3.5 mt-3 px-3 py-2 rounded-[6px] bg-[#FAF4EC] text-[#B86E2B] text-[12px] leading-snug">
              {PENSION_TAB_NOTICES[activeProductTab]}
            </div>

            {/* Y-Share Fund Rows */}
            <div className="px-4 divide-y divide-[#F2F3F5]">
              {visibleProducts.map((fund) => (
                <button
                  key={fund.code}
                  type="button"
                  onClick={() =>
                    nav.navigate('FUND_DETAIL', {
                      fundCode: fund.code,
                      fundName: fund.name,
                    })
                  }
                  className="w-full py-4 text-left active:bg-[#FAFAFC] transition-colors cursor-pointer"
                >
                  <div className="text-[15.5px] font-medium text-[#1B1C20] leading-snug">
                    {fund.name}
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-3 items-start">
                    <div>
                      <div
                        className={`font-num text-[19px] font-bold leading-none ${
                          fund.rateUp ? 'text-[#E31B23]' : 'text-[#16A358]'
                        }`}
                      >
                        {fund.rate}
                      </div>
                      <div className="mt-1.5 text-[11px] text-[#8E939E] leading-tight">
                        {fund.rateLabel}
                      </div>
                    </div>
                    <div>
                      <div className="text-[14.5px] font-medium text-[#1B1C20] leading-tight">
                        {fund.highlight}
                      </div>
                      <div className="mt-1.5 text-[11px] text-[#8E939E] leading-tight">
                        {fund.meta}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * P0037 稳健理财H5 (CommonWebActivity)
 * ========================================================================== */
export const P0037SteadyWealthH5: React.FC<{ nav: NavActions }> = ({ nav }) => {
  return (
    <div className="h-full w-full flex flex-col bg-[#F7F8FA] overflow-hidden">
      <TopHeader
        title="追求稳健专区"
        onBack={nav.goBack}
        variant="pink"
        rightSlot={
          <button
            type="button"
            onClick={() => nav.showToast('已刷新稳健理财专区')}
            aria-label="刷新"
            className="w-9 h-9 flex items-center justify-center text-[#16171C] cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        }
      />
      <H5ContainerNotice label="WebView (CommonWebActivity) · 追求稳健专区" />

      {/* Scrollable Content (P0037-I002 verified) */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
        {/* Soft Pink Hero */}
        <div className="bg-gradient-to-b from-[#FDECEF] to-[#F7F8FA] px-4 pt-3 pb-4 flex items-center justify-between">
          <div>
            <h2 className="text-[22px] font-extrabold text-[#4E1116]">追求稳健专区</h2>
            <div className="mt-1.5 flex items-center gap-2.5 text-[12px] text-[#6B3B3F]">
              <span className="inline-flex items-center gap-0.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8A4E52]" /> 精挑细选
              </span>
              <span className="inline-flex items-center gap-0.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8A4E52]" /> 理财升级
              </span>
              <span className="inline-flex items-center gap-0.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8A4E52]" /> 追求稳健
              </span>
            </div>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF7B7F] to-[#F4464D] flex items-center justify-center shadow-md shrink-0">
            <ShieldCheck className="w-9 h-9 text-white" />
          </div>
        </div>

        <div className="px-3.5 space-y-3">
          {/* Featured Product Card: 华夏鼎茂债券A (P0037-I001 -> Login Gate) */}
          <section
            onClick={() =>
              nav.triggerLoginGate('查看「华夏鼎茂债券A」详情（P0008）需先登录账号（P0037-I001）')
            }
            role="button"
            tabIndex={0}
            onKeyDown={(e) =>
              e.key === 'Enter' &&
              nav.triggerLoginGate('查看「华夏鼎茂债券A」详情（P0008）需先登录账号（P0037-I001）')
            }
            className="bg-white rounded-2xl p-4 shadow-xs border border-[#F0F1F3] cursor-pointer active:opacity-95"
          >
            {/* Visual Stability Curve Banner */}
            <div className="rounded-xl bg-gradient-to-br from-[#FFF6F6] to-[#FFFDFD] border border-[#FCEBEB] p-3 mb-3">
              <div className="flex items-center justify-between text-[11px] text-[#8A8F99] mb-1.5">
                <span>稳健债基净值表现参考</span>
                <span className="font-num text-[#EE3F33] font-semibold">长期向好</span>
              </div>
              <svg viewBox="0 0 280 56" className="w-full h-14">
                <defs>
                  <linearGradient id="steadyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#EE3F33" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#EE3F33" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 48 Q45 45 80 39 T160 28 T235 16 T280 8 L280 56 L0 56 Z"
                  fill="url(#steadyGrad)"
                />
                <path
                  d="M0 48 Q45 45 80 39 T160 28 T235 16 T280 8"
                  fill="none"
                  stroke="#EE3F33"
                  strokeWidth="2"
                />
              </svg>
              <p className="mt-1.5 text-[10px] text-[#9AA0A8]">
                注：数据来自基金各定期报告，经托管行复核，截至2025.12.31。
              </p>
            </div>

            <div className="text-[16px] font-bold text-[#16171C]">华夏鼎茂债券A</div>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-4">
                <div>
                  <div className="font-num text-[20px] font-bold text-[#EE3F33]">+3.98%</div>
                  <div className="text-[11px] text-[#8A8F99]">近1年涨跌幅</div>
                </div>
                <div>
                  <div className="text-[13.5px] font-semibold text-[#16171C]">银河五星评级</div>
                  <div className="text-[11px] text-[#8A8F99]">中低风险R2</div>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nav.triggerLoginGate('0申购费买入「华夏鼎茂债券A」需先登录账号');
                }}
                className="px-3.5 py-2 rounded-lg bg-[#E31B23] text-white text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                0申购费买入
              </button>
            </div>
          </section>

          {/* Cash Management Card */}
          <section className="bg-white rounded-2xl overflow-hidden shadow-xs border border-[#F0F1F3]">
            <div className="bg-gradient-to-r from-[#FFF3E3] to-[#FFFDF9] px-4 py-2.5 flex items-center gap-2">
              <span className="text-[15px] font-bold text-[#7A4B11]">现金管理</span>
              <span className="text-[#D8C5AD]">|</span>
              <span className="text-[12px] text-[#7A6A58]">买入取现免费 货基帮您攒钱</span>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2">
                <span className="text-[16px] font-bold text-[#16171C]">活期通</span>
                <span className="text-[10.5px] px-1.5 py-0.5 rounded-xs bg-[#FFF0EE] text-[#E04338]">
                  智能零钱账户
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-6">
                <div>
                  <div className="font-num text-[18px] font-bold text-[#EE3F33]">+1.188%</div>
                  <div className="text-[11px] text-[#8A8F99]">最高七日年化</div>
                </div>
                <div>
                  <div className="text-[13.5px] font-semibold text-[#16171C]">最高10万快赎额度/日</div>
                  <div className="text-[11px] text-[#8A8F99]">低风险R1 · 随取随买</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => nav.navigate('P0007')}
                className="mt-3 pt-2.5 border-t border-[#F4F5F7] w-full flex items-center justify-center gap-1 text-[12.5px] text-[#666666] cursor-pointer"
              >
                <span>更多货基优选</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>

          {/* Cash PLUS Card */}
          <section className="bg-white rounded-2xl overflow-hidden shadow-xs border border-[#F0F1F3]">
            <div className="bg-gradient-to-r from-[#FFEFEF] to-[#FFFDFD] px-4 py-2.5 flex items-center gap-2">
              <span className="text-[15px] font-bold text-[#6E1A1F]">
                现金<span className="text-[#E31B23] italic">PLUS</span>
              </span>
              <span className="text-[#E0C2C4]">|</span>
              <span className="text-[12px] text-[#7A5B5D]">主投短债 给小钱钱加油</span>
            </div>
            <div
              onClick={() => nav.triggerLoginGate('查看「华夏安益短债债券A」详情需先登录账号')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === 'Enter' &&
                nav.triggerLoginGate('查看「华夏安益短债债券A」详情需先登录账号')
              }
              className="p-4 cursor-pointer active:bg-[#FAFAFB]"
            >
              <div className="text-[15.5px] font-bold text-[#16171C]">华夏安益短债债券A</div>
              <div className="mt-2 flex items-center gap-6">
                <div>
                  <div className="font-num text-[18px] font-bold text-[#EE3F33]">+2.17%</div>
                  <div className="text-[11px] text-[#8A8F99]">近1年涨跌幅</div>
                </div>
                <div>
                  <div className="text-[13.5px] font-semibold text-[#16171C]">主投高评级短债</div>
                  <div className="text-[11px] text-[#8A8F99]">中低风险R2 · 持有7天免赎回费</div>
                </div>
              </div>
              <div className="mt-3 px-3 py-1.5 rounded-lg bg-[#F7F8FA] flex items-center justify-between text-[11px] text-[#666666] font-num">
                <span>近3年涨跌幅 <strong className="text-[#16171C]">+3.87%</strong></span>
                <span>成立以来涨跌幅 --</span>
              </div>
            </div>
          </section>

          <p className="pt-2 text-[10.5px] text-[#9AA0A8] leading-relaxed">
            风险提示：本页面为稳健理财专区 H5 还原示例。业绩比较基准及历史收益率不代表未来表现，基金管理人承诺以诚实信用、勤勉尽责的原则管理和运用基金资产，但不保证本基金一定盈利，也不保证最低收益。
          </p>
        </div>
      </div>
    </div>
  );
};
