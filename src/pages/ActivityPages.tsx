import React, { useState } from 'react';
import {
  ChevronRight,
  Crown,
  Lock,
  ShieldCheck,
  Target,
  Calculator,
  RotateCw,
  CheckCircle2,
  Gift,
  Coffee,
  ShoppingBag,
  Car,
  ChevronLeft,
} from 'lucide-react';
import { NavActions } from '../types';
import { ChinaAmcLogo, H5ContainerNotice, TopHeader } from '../components/AppChrome';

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
 * P0012 目标投 (WebView H5 活动)
 * ========================================================================== */
export const P0012TargetInvest: React.FC<{ nav: NavActions }> = ({ nav }) => {
  return (
    <div className="h-full w-full flex flex-col bg-gradient-to-b from-[#EDF6FF] via-[#DCEEFF] to-[#CFE6FF] overflow-hidden">
      <TopHeader title="【目标投第19期】中证2000" onBack={nav.goBack} />
      <H5ContainerNotice label="WebView (H5活动) · 目标投第19期" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-6">
        {/* Top Row: Brand + Achieved Count */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <ChinaAmcLogo size={24} />
            <div className="leading-tight">
              <div className="text-[13px] font-bold text-[#16171C]">华夏基金</div>
              <div className="text-[7px] text-[#666666]">CHINA ASSET MANAGEMENT</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[15px] font-bold text-[#1B4EA3] italic">
              已止盈 <span className="text-[22px] text-[#E31B23] font-num">13</span> 期
            </div>
            <div className="text-[9px] text-[#E31B23] italic -mt-1">Good Achieved</div>
          </div>
        </div>

        {/* Hero Title Badge */}
        <div className="mt-5 text-center">
          <div className="text-[12px] tracking-[0.25em] text-[#28569C] font-medium mb-1">
            星 火 燎 原
          </div>
          <div className="inline-flex items-center justify-center gap-2 bg-white border-[3px] border-[#1E54AD] rounded-2xl px-6 py-3 shadow-md relative">
            <Target className="w-8 h-8 text-[#E31B23] shrink-0" />
            <span className="text-[34px] font-extrabold tracking-tight text-[#16171C]">目标</span>
            <span className="text-[34px] font-extrabold tracking-tight text-[#E31B23]">投</span>
            <span className="absolute -bottom-3 left-5 bg-[#1E54AD] text-white text-[12px] font-bold px-3 py-0.5 rounded-full">
              第19期
            </span>
          </div>
        </div>

        {/* Target Yield & Index */}
        <div className="mt-7 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="text-[12px] text-[#28569C] leading-tight text-right">
              目标止盈收益率
              <br />
              由您选定
            </span>
            <span className="font-num text-[34px] font-extrabold text-[#D91B22]">
              5% <span className="text-[16px] text-[#1E54AD] font-bold">至</span> 9%
            </span>
          </div>
          <div className="mt-1.5 text-[16px] font-bold text-[#D91B22]">
            本期推荐指数：<span className="text-[20px]">中证2000</span>
          </div>
        </div>

        {/* Primary CTA (P0012-I001 -> Login Gate) */}
        <div className="mt-5 flex flex-col items-center">
          <button
            type="button"
            onClick={() => nav.triggerLoginGate('开启目标投计划需先登录账号（P0012-I001）')}
            className="w-[82%] h-[46px] rounded-xl bg-gradient-to-b from-[#F45A5A] to-[#D91B22] text-white text-[17px] font-bold shadow-lg active:scale-[0.98] transition-transform cursor-pointer"
          >
            点击开启目标投
          </button>
          <div className="mt-2 text-[12.5px] font-semibold text-[#1E54AD]">
            起投时间：11月27日–12月2日
          </div>
        </div>

        {/* Index Highlights Card */}
        <div className="mt-6">
          <div className="bg-gradient-to-r from-[#E63535] via-[#DC1F26] to-[#E63535] text-white text-center py-2 rounded-t-xl font-bold text-[15px] tracking-widest shadow-xs">
            指数亮点
          </div>
          <div className="bg-white rounded-b-xl p-4 shadow-sm border border-[#E5EEF9] space-y-3">
            <div className="text-center text-[17px] font-bold text-[#D91B22]">中证2000</div>
            <p className="text-[13px] leading-relaxed text-[#33363F]">
              <span className="font-bold text-[#D91B22]">•【专精特新】</span>
              中证2000选取沪深两市2000只市值较小、流动性较优的证券作为样本，小微盘风格鲜明。相较其他宽基指数，中证2000中“专精特新”含量更高，机械设备、计算机、电子等占比靠前，成长潜力突出。
            </p>
            <p className="text-[13px] leading-relaxed text-[#33363F]">
              <span className="font-bold text-[#D91B22]">•【深度回调】</span>
              中证2000自2026年5月高点以来最大回撤-37%，在主要宽基中属于回撤居前，高弹性小微盘在估值、交易和流动性层面值得关注。
            </p>
            <p className="pt-2 border-t border-[#F2F3F5] text-[10.5px] text-[#8A8F99]">
              风险提示：目标止盈收益率仅为策略触发条件，不构成对收益的承诺或保证。市场有风险，投资需谨慎。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * P0013 养老专区 (WebView H5)
 * ========================================================================== */
export const P0013PensionZone: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [incomeWan, setIncomeWan] = useState('');

  const parsedIncome = parseFloat(incomeWan);
  const validIncome = !Number.isNaN(parsedIncome) && parsedIncome > 0;
  // Standard China personal pension annual quota 12,000 RMB * marginal tax rate estimate (clearly marked as simulation)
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

  return (
    <div className="h-full w-full flex flex-col bg-[#FFF7F0] overflow-hidden">
      {/* Custom Orange Hero Header */}
      <div className="bg-gradient-to-br from-[#DF401C] via-[#ED5B28] to-[#F99352] text-white shrink-0">
        <div className="h-12 px-2 flex items-center justify-between">
          <button
            type="button"
            onClick={nav.goBack}
            aria-label="返回"
            className="w-10 h-10 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <span className="px-3 py-1 rounded-full bg-white/20 text-[13px] font-semibold">
            华夏养老
          </span>
          <button
            type="button"
            onClick={() => nav.showToast('已刷新养老专区页面')}
            aria-label="刷新"
            className="w-10 h-10 flex items-center justify-center cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 pt-1 pb-5 flex items-center justify-between gap-2">
          <div>
            <h1 className="text-[22px] font-extrabold leading-tight">今日省税 布局未来</h1>
            <div className="mt-1 text-[13px] text-white/95">个人养老金基金再扩容</div>
            <div className="mt-2 inline-block px-3 py-1 rounded-full bg-[#7A0F05]/80 text-[#FFE5A3] text-[11.5px] font-medium">
              债券基金纳入Y份额
            </div>
          </div>
          <div className="w-20 h-20 rounded-2xl bg-white/15 border border-white/25 flex flex-col items-center justify-center shrink-0">
            <ShieldCheck className="w-9 h-9 text-[#FFE39A]" />
            <span className="text-[10px] mt-1 font-medium">养老规划</span>
          </div>
        </div>
      </div>

      <H5ContainerNotice label="WebView (H5) · 华夏养老专区" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-3.5 py-3.5 space-y-3.5">
        {/* Tax Savings Calculator Card (P0013-I001 / I002) */}
        <section className="bg-white rounded-2xl overflow-hidden shadow-xs border border-[#FCE5D4]">
          <div className="bg-gradient-to-r from-[#FCE0C8] to-[#FDEBD9] px-4 py-3 flex items-center justify-between">
            <div>
              <h2 className="text-[15.5px] font-bold text-[#5E2A0B]">个人养老金个税优惠计算器</h2>
              <div className="text-[11.5px] text-[#8E532D] mt-0.5">省多少税？快来算算</div>
            </div>
            <button
              type="button"
              onClick={() =>
                nav.showToast('详细测算弹窗（P0013-I002 未验证交互 · 模拟测算仅供参考）', 'unverified')
              }
              className="px-3 py-1 rounded-full bg-white/80 text-[#8E3C0D] text-[12px] font-medium flex items-center gap-0.5 cursor-pointer"
            >
              <span>详细测算</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4">
            <div className="text-center text-[12px] text-[#8E6A52] mb-3">
              从30岁持续投资到60岁（模拟测算）
            </div>

            <div className="flex items-center justify-between gap-2 bg-[#FAF7F5] rounded-xl px-3.5 py-2.5 border border-[#F0E6DE]">
              <label htmlFor="pension-income" className="text-[14px] font-medium text-[#33363F] shrink-0">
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
                  className="w-28 bg-white border border-[#E2D8D0] rounded-lg px-2.5 py-1.5 text-right text-[13.5px] font-num text-[#16171C] focus:outline-none focus:border-[#ED5B28]"
                />
                <span className="text-[13.5px] text-[#555964]">万</span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5 text-center">
              <div className="rounded-xl bg-[#FFF9F2] p-3 border border-[#FAEAD8]">
                <div className="text-[11px] text-[#666666]">参与个人养老金可减免税费约</div>
                <div className="mt-2 grid grid-cols-2 gap-1 font-num">
                  <div>
                    <div className="text-[10.5px] text-[#8A8F99]">今年</div>
                    <div className="text-[15px] font-bold text-[#E65D24] mt-0.5">
                      {annualSave !== null ? `¥${annualSave}` : '???'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10.5px] text-[#8A8F99]">累计</div>
                    <div className="text-[15px] font-bold text-[#E65D24] mt-0.5">
                      {total30YearSave !== null ? `¥${total30YearSave.toLocaleString()}` : '???'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#FFF5F2] p-3 border border-[#FADFD8]">
                <div className="text-[11px] text-[#666666]">参与个人养老金投资</div>
                <div className="text-[11px] text-[#666666] mt-0.5">累计可得约</div>
                <div className="mt-2 font-num text-[15px] font-bold text-[#E65D24]">
                  {estimatedAccumulated !== null ? `¥${estimatedAccumulated.toLocaleString()}` : '???'}
                </div>
              </div>
            </div>

            <p className="mt-2.5 text-[10.5px] text-[#9AA0A8]">
              您所输入的信息仅用于本地模拟测算并仅限本人可见（P0013-I001 未验证计算口径）。
            </p>
          </div>
        </section>

        {/* Guide Banner */}
        <button
          type="button"
          onClick={() => nav.showToast('个人养老金全流程操作指南（未验证交互）', 'unverified')}
          className="w-full rounded-xl bg-gradient-to-r from-[#67A6F5] to-[#3B7EE8] p-4 text-left text-white flex items-center justify-between shadow-xs cursor-pointer active:opacity-95"
        >
          <div>
            <div className="text-[17px] font-bold">个人养老金全流程操作指南</div>
            <p className="mt-1 text-[9.5px] text-white/80">
              注：“养老”的名称不代表收益保障或其他任何形式的收益承诺，市场有风险，投资需谨慎。
            </p>
          </div>
          <Calculator className="w-9 h-9 text-white/90 shrink-0 ml-2" />
        </button>

        {/* Start Investment Plan Card (P0013-I003 -> Login Gate) */}
        <section className="rounded-2xl bg-gradient-to-b from-[#FFE5CF] to-[#FFF2E6] p-4 border border-[#FAD8BA]">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15.5px] font-bold text-[#5E2A0B]">开启个人养老金投资计划</h2>
            <button
              type="button"
              onClick={() => nav.triggerLoginGate('开启个人养老金投资计划需先登录账号（P0013-I003）')}
              className="px-3.5 py-1.5 rounded-full bg-[#EE5422] text-white text-[12.5px] font-semibold active:opacity-90 cursor-pointer"
            >
              开启计划
            </button>
          </div>

          <div className="bg-white rounded-xl p-3.5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-[#FFF6EE] p-2.5 flex flex-col items-center justify-center">
              <div className="w-9 h-9 rounded-full bg-[#F5D0B5] text-[#6B3715] font-bold text-[14px] flex items-center justify-center">
                养
              </div>
              <div className="mt-1.5 text-[12px] font-bold text-[#6B3715]">我的养老</div>
            </div>
            <div className="p-2 flex flex-col items-center justify-center">
              <span className="w-5 h-5 rounded-full bg-[#D99B66] text-white text-[11px] font-bold flex items-center justify-center">
                1
              </span>
              <div className="mt-1.5 text-[11.5px] font-medium text-[#5E2A0B]">
                开通
                <br />
                个人养老金账户
              </div>
            </div>
            <div className="p-2 flex flex-col items-center justify-center">
              <span className="w-5 h-5 rounded-full bg-[#D99B66] text-white text-[11px] font-bold flex items-center justify-center">
                2
              </span>
              <div className="mt-1.5 text-[11.5px] font-medium text-[#5E2A0B]">
                享受
                <br />
                个人养老金投资
              </div>
            </div>
          </div>
        </section>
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
