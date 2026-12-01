import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Info, RotateCw, X } from 'lucide-react';
import { NavActions } from '../types';
import { ChinaAmcLogo } from '../components/AppChrome';
import lionDetectiveImg from '../assets/images/lion_detective_icon_1796020408565.jpg';
import pointsUserAvatarImg from '../assets/images/points_user_avatar_1796020412710.jpg';

interface RewardItem {
  id: string;
  amount: string;
  title: string;
  remaining: number;
  points: number;
  status: '未开始' | '去兑换';
}

const REWARD_ITEMS: RewardItem[] = [
  { id: 'r1', amount: '0.3', title: '0.3元微信红包', remaining: 0, points: 30, status: '未开始' },
  { id: 'r2', amount: '1', title: '1元微信红包', remaining: 0, points: 88, status: '未开始' },
  { id: 'r3', amount: '2', title: '2元微信红包', remaining: 0, points: 168, status: '未开始' },
  { id: 'r4', amount: '5', title: '5元微信红包', remaining: 0, points: 398, status: '未开始' },
];

const CHECKIN_DAYS = [
  { day: 1, reward: 1, label: '+1' },
  { day: 2, reward: 1, label: '+1' },
  { day: 3, reward: 2, label: '+2' },
  { day: 4, reward: 1, label: '+1' },
  { day: 5, reward: 3, label: '+3' },
];

/* Custom ChinaAMC Heritage Loading Screen (Upgrading simple blue 97% loader) */
const ChinaAmcPointsLoader: React.FC<{
  progress: number;
  onBack: () => void;
}> = ({ progress, onBack }) => {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress / 100);

  const stageLabel =
    progress < 38
      ? '正在连接华夏基金会员权益中心…'
      : progress < 76
      ? '正在同步您的成长值与可用积分…'
      : '权益礼遇已就绪，即将进入…';

  return (
    <div className="h-full w-full flex flex-col overflow-hidden bg-[#B81416]">
      {/* Consistent Red Top Bar */}
      <header className="h-[44px] bg-[#E31C23] px-2 flex items-center justify-between text-white shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center active:opacity-70 cursor-pointer"
        >
          <ChevronLeft className="w-[22px] h-[22px]" strokeWidth={1.8} />
        </button>
        <h1 className="text-[16px] font-medium tracking-tight">积分中心</h1>
        <div className="w-10" />
      </header>

      {/* Branded ChinaAMC Crimson-Gold Loading Canvas */}
      <div
        className="relative flex-1 flex flex-col items-center justify-center px-6 overflow-hidden select-none"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, #E62F24 0%, #C4181A 52%, #8F0D11 100%)',
        }}
      >
        {/* Subtle Architectural Seal Rings Background */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 360"
          className="pointer-events-none absolute w-[350px] h-[350px] opacity-[0.14]"
        >
          <circle cx="180" cy="180" r="168" stroke="#F8D89B" strokeWidth="1" fill="none" strokeDasharray="4 6" />
          <circle cx="180" cy="180" r="132" stroke="#F8D89B" strokeWidth="0.9" fill="none" />
          <circle cx="180" cy="180" r="96" stroke="#F8D89B" strokeWidth="0.7" fill="none" strokeDasharray="2 5" />
          {/* Traditional subtle diamond compass ticks */}
          <path d="M180 12V30M180 330V348M12 180H30M330 180H348" stroke="#F8D89B" strokeWidth="1.2" />
        </svg>

        {/* Central Animated Emblem + Gilded Circular Progress Gauge */}
        <div className="relative w-[134px] h-[134px] flex items-center justify-center">
          {/* Outer Soft Golden Aura */}
          <div
            className="absolute inset-1 rounded-full opacity-30"
            style={{
              background: 'radial-gradient(circle, rgba(255,222,158,0.65) 0%, rgba(255,222,158,0) 72%)',
            }}
          />

          {/* Progress Ring SVG */}
          <svg width="134" height="134" viewBox="0 0 134 134" className="absolute inset-0 -rotate-90">
            <defs>
              <linearGradient id="chinaamc-gold-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF0C4" />
                <stop offset="50%" stopColor="#F4C76E" />
                <stop offset="100%" stopColor="#D99B38" />
              </linearGradient>
            </defs>
            <circle
              cx="67"
              cy="67"
              r={radius}
              fill="rgba(128, 12, 16, 0.32)"
              stroke="rgba(255, 229, 180, 0.22)"
              strokeWidth="3.5"
            />
            <circle
              cx="67"
              cy="67"
              r={radius}
              fill="none"
              stroke="url(#chinaamc-gold-ring)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              style={{ transition: 'stroke-dashoffset 80ms linear' }}
            />
          </svg>

          {/* Orbiting Gold Coin Accent */}
          <div
            className="absolute inset-0"
            style={{
              transform: `rotate(${progress * 3.6}deg)`,
              transition: 'transform 80ms linear',
            }}
          >
            <span className="absolute top-[11px] left-1/2 -translate-x-1/2 w-[10px] h-[10px] rounded-full bg-[#FFF2C9] shadow-[0_0_10px_#FFD67C]" />
          </div>

          {/* Center ChinaAMC Mark */}
          <div className="relative z-10 w-[78px] h-[78px] rounded-full bg-gradient-to-b from-[#D51F1F] to-[#A60F14] border border-[#F8D89B]/45 shadow-[0_8px_22px_rgba(68,4,8,0.4)] flex flex-col items-center justify-center">
            <ChinaAmcLogo size={42} inverted />
          </div>
        </div>

        {/* Brand Lockup */}
        <div className="mt-6 text-center">
          <div className="text-[19px] font-medium text-white tracking-[0.06em]">
            华夏基金 · 积分中心
          </div>
          <div className="mt-1.5 text-[12px] text-[#FCE2B3]/90 tracking-[0.22em]">
            为信任奉献回报
          </div>
        </div>

        {/* Live Percentage + Refined Gold Progress Track */}
        <div className="mt-7 w-[210px] flex flex-col items-center">
          <div className="font-num text-[32px] font-light text-white leading-none tracking-tight">
            {progress}
            <span className="text-[16px] text-[#F9D99B] ml-0.5">%</span>
          </div>

          <div className="mt-3 w-full h-[3.5px] rounded-full bg-white/18 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #F6CF7E 0%, #FFF1C9 100%)',
                transition: 'width 80ms linear',
              }}
            />
          </div>

          <p className="mt-2.5 text-[11.5px] text-white/75 tracking-wide">{stageLabel}</p>
        </div>

        {/* Bottom Subtle Heritage Signature */}
        <div className="absolute bottom-7 flex items-center gap-2 text-[10.5px] text-[#FCE2B3]/65 tracking-[0.14em]">
          <span>CHINAAMC</span>
          <span>·</span>
          <span>会员礼遇专属通道</span>
        </div>
      </div>
    </div>
  );
};

/* Crisp 3D-Styled WeChat Red Packet Illustration with ChinaAMC Emblem Seal */
const RedPacketGraphic: React.FC<{ amount: string }> = ({ amount }) => (
  <div className="relative w-[108px] h-[94px] mx-auto flex items-end justify-center select-none">
    {/* Back Red Envelope Shell */}
    <div className="relative w-[94px] h-[78px] rounded-[10px] bg-gradient-to-b from-[#FF5449] to-[#F22929] shadow-[0_6px_14px_rgba(235,55,48,0.22)]">
      {/* Inner White Voucher Card Rising Out */}
      <div className="absolute -top-[14px] left-[7px] right-[7px] h-[64px] rounded-[8px] bg-gradient-to-b from-[#FFFFFF] to-[#FFF6F5] shadow-[0_2px_6px_rgba(180,30,30,0.08)] flex flex-col items-center pt-2">
        <span className="text-[10.5px] font-normal text-[#E26A63] leading-none">微信红包</span>
        <div className="mt-1 font-num text-[#EE392B] leading-none flex items-baseline">
          <span className="text-[22px] font-semibold tracking-tight">{amount}</span>
          <span className="text-[11px] font-normal ml-0.5">元</span>
        </div>
      </div>

      {/* Curved Red Envelope Front Flap */}
      <svg
        viewBox="0 0 94 34"
        className="absolute bottom-0 left-0 right-0 w-full h-[34px] rounded-b-[10px]"
        preserveAspectRatio="none"
      >
        <path d="M0 4 Q47 22 94 4 L94 34 L0 34 Z" fill="url(#packet-front-grad)" />
        <path d="M0 4 Q47 22 94 4" fill="none" stroke="#FFE3C2" strokeWidth="1.2" opacity="0.8" />
        <defs>
          <linearGradient id="packet-front-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF5247" />
            <stop offset="100%" stopColor="#EC2326" />
          </linearGradient>
        </defs>
      </svg>

      {/* Golden ChinaAMC Circular Coin Seal */}
      <div className="absolute bottom-[13px] left-1/2 -translate-x-1/2 w-[26px] h-[26px] rounded-full bg-gradient-to-b from-[#FFE6B5] to-[#F4BC67] p-[2px] shadow-[0_2px_5px_rgba(145,20,18,0.28)] flex items-center justify-center">
        <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
          <ChinaAmcLogo size={16} />
        </div>
      </div>
    </div>
  </div>
);

/* Warm Cream Star-Medal Task Icon matching 图6 */
const DailyQuizMedalIcon: React.FC = () => (
  <div className="w-[50px] h-[50px] rounded-[12px] bg-[#FCEBD5] flex items-center justify-center shrink-0">
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="7" y="4" width="14" height="3.2" rx="1.2" fill="#F29438" />
      <path d="M9.5 7.2H18.5L16.8 11.2H11.2L9.5 7.2Z" fill="#F7AF5C" />
      <circle cx="14" cy="17.2" r="7.2" fill="#F39537" />
      <path
        d="M14 13.1L15.15 15.45L17.75 15.82L15.87 17.65L16.32 20.23L14 19.01L11.68 20.23L12.13 17.65L10.25 15.82L12.85 15.45L14 13.1Z"
        fill="#FFF5E6"
      />
    </svg>
  </div>
);

export const PointsCenterPage: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(12);
  const [reloadNonce, setReloadNonce] = useState(0);

  const [points, setPoints] = useState(269);
  const [todayEarned, setTodayEarned] = useState(1);
  const [signedDays, setSignedDays] = useState(1); // Day 1 (+1) already signed
  const [countdownSec, setCountdownSec] = useState(3 * 3600 + 35 * 60 + 34);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [quizAnswered, setQuizAnswered] = useState(false);

  // Smooth ChinaAMC branded loading progress animation (0 -> 100% over ~1.35s)
  useEffect(() => {
    setLoading(true);
    setLoadProgress(8);
    let current = 8;
    const stepTimer = window.setInterval(() => {
      current += current < 65 ? 11 : current < 92 ? 6 : 4;
      if (current >= 100) {
        setLoadProgress(100);
        window.clearInterval(stepTimer);
        window.setTimeout(() => setLoading(false), 180);
      } else {
        setLoadProgress(current);
      }
    }, 85);

    return () => window.clearInterval(stepTimer);
  }, [reloadNonce]);

  // Live ticking countdown for 18点场倒计时
  useEffect(() => {
    const t = window.setInterval(() => {
      setCountdownSec((s) => (s > 0 ? s - 1 : 3 * 3600 + 35 * 60 + 34));
    }, 1000);
    return () => window.clearInterval(t);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');
  const hh = pad(Math.floor(countdownSec / 3600));
  const mm = pad(Math.floor((countdownSec % 3600) / 60));
  const ss = pad(countdownSec % 60);

  const maskedName =
    nav.userName && nav.userName.length >= 2
      ? `**${nav.userName.slice(-1)}`
      : '**伟';

  const handleSignInDay = (day: number, reward: number) => {
    if (day <= signedDays) {
      nav.showToast(`第 ${day} 天已签到领取 +${reward} 积分`, 'default');
      return;
    }
    if (day === signedDays + 1) {
      setSignedDays(day);
      setPoints((p) => p + reward);
      setTodayEarned((e) => e + reward);
      nav.showToast(`连续签到第 ${day} 天成功，获得 +${reward} 积分！`, 'default');
    } else {
      nav.showToast(`请先完成第 ${signedDays + 1} 天签到`, 'default');
    }
  };

  if (loading) {
    return <ChinaAmcPointsLoader progress={loadProgress} onBack={nav.goBack} />;
  }

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F6F7F9] overflow-hidden">
      {/* Top Red System App Header */}
      <header className="h-[44px] bg-[#E31C23] px-2 flex items-center justify-between text-white shrink-0">
        <button
          type="button"
          onClick={nav.goBack}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center active:opacity-70 cursor-pointer"
        >
          <ChevronLeft className="w-[22px] h-[22px]" strokeWidth={1.8} />
        </button>
        <h1 className="text-[16px] font-medium tracking-tight">积分中心</h1>
        <div className="w-10" />
      </header>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F6F7F9]">
        {/* Crimson-Vermilion Hero Section matching 图6 1:1 */}
        <div
          className="text-white pb-6"
          style={{
            background: 'linear-gradient(180deg, #EC3B27 0%, #E12A1F 68%, #D8231D 100%)',
          }}
        >
          {/* H5 Sub-Header Row (< 积分中心 Refresh) */}
          <div className="px-2.5 h-[40px] flex items-center justify-between">
            <button
              type="button"
              onClick={nav.goBack}
              aria-label="返回"
              className="w-9 h-9 flex items-center justify-center active:opacity-70 cursor-pointer"
            >
              <ChevronLeft className="w-[19px] h-[19px]" strokeWidth={1.8} />
            </button>
            <span className="text-[15.5px] font-medium">积分中心</span>
            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              aria-label="刷新积分中心"
              className="w-9 h-9 flex items-center justify-center active:opacity-70 cursor-pointer"
            >
              <RotateCw className="w-[17px] h-[17px]" strokeWidth={1.8} />
            </button>
          </div>

          {/* User Profile & Growth / Detail Row */}
          <div className="px-4 pt-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={pointsUserAvatarImg}
                alt="用户头像"
                referrerPolicy="no-referrer"
                className="w-[46px] h-[46px] rounded-full object-cover border-[2px] border-white/85 shrink-0 bg-[#EDEFF6]"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[16px] font-medium leading-none">{maskedName}</span>
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-[2px] rounded-[4px] bg-[#F4E6CE] text-[#8F6128] text-[10.5px] font-semibold leading-none font-num">
                    <span className="w-[11px] h-[11px] rounded-full bg-[#D9A760] text-white text-[7.5px] flex items-center justify-center">
                      V
                    </span>
                    <span>LV.3</span>
                  </span>
                </div>
                <div className="mt-2 font-num text-[12px] text-white/95 whitespace-nowrap">
                  <span className="font-medium text-[13px]">{points}</span> 积分
                  <span className="mx-1.5 opacity-60">|</span>
                  今日赚取积分: {todayEarned}
                </div>
              </div>
            </div>

            <div className="text-right text-[11.5px] text-white/90 space-y-1.5 shrink-0">
              <button
                type="button"
                onClick={() => nav.navigate('P0011')}
                className="flex items-center justify-end gap-0.5 font-num cursor-pointer active:opacity-75"
              >
                <span>成长值 | 1.09万/5万</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-80" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={() => nav.showToast('兑换与积分收支明细（演示数据）', 'default')}
                className="flex items-center justify-end gap-0.5 w-full cursor-pointer active:opacity-75"
              >
                <span>兑换/积分明细</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-80" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Speech-Bubble Expiry Pill */}
          <div className="px-4 mt-2.5 flex items-center">
            <button
              type="button"
              onClick={() => nav.showToast('159 积分将于 2027年1月1日 0点过期，可在下方兑换区使用', 'default')}
              className="relative ml-[52px] inline-flex items-center px-3 py-[4px] rounded-full bg-[#FBEBD4] text-[#6A4A23] text-[11.5px] cursor-pointer active:opacity-90"
            >
              <span
                aria-hidden="true"
                className="absolute -top-[4px] left-[22px] w-[8px] h-[8px] bg-[#FBEBD4] rotate-45"
              />
              <span>
                您有 <span className="font-num font-semibold text-[#E24829]">159</span> 积分即将过期，去使用&gt;
              </span>
            </button>
          </div>

          {/* Check-in Section Header */}
          <div className="px-4 mt-4 flex items-center justify-between text-[12.5px]">
            <span className="font-normal text-white/95">连续签到赚积分</span>
            <button
              type="button"
              onClick={() => nav.showToast('每日连续签到可阶梯领取 +1/+2/+3 积分，5日一循环', 'default')}
              className="flex items-center gap-1 text-white/90 text-[12px] cursor-pointer active:opacity-75"
            >
              <span>积分中心规则</span>
              <Info className="w-3.5 h-3.5" strokeWidth={1.7} />
            </button>
          </div>

          {/* 5 Connected Check-in Pill Nodes */}
          <div className="px-4 mt-3 relative flex items-center justify-between">
            <div
              aria-hidden="true"
              className="absolute left-8 right-24 top-1/2 -translate-y-1/2 h-[1.5px] bg-white/45"
            />
            <div className="relative z-10 flex items-center gap-2.5">
              {CHECKIN_DAYS.map((d) => {
                const signed = d.day <= signedDays;
                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => handleSignInDay(d.day, d.reward)}
                    className={`w-[44px] h-[24px] rounded-full font-num text-[12.5px] font-medium flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
                      signed
                        ? 'bg-[#F08C83] text-white/95'
                        : 'bg-white text-[#1E1F23] shadow-[0_2px_6px_rgba(140,16,12,0.18)]'
                    }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* White Rounded Main Sheet */}
        <div className="-mt-3 rounded-t-[16px] bg-white px-3.5 pt-4 pb-6 min-h-[520px]">
          {/* 做任务赚积分 */}
          <h2 className="text-[16px] font-semibold text-[#1A1B1E] mb-3">做任务赚积分</h2>

          <div className="space-y-2.5">
            {/* Task 1: 快来找大狮 */}
            <div className="rounded-[12px] bg-[#F7F8FA] px-3.5 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={lionDetectiveImg}
                  alt="快来找大狮"
                  referrerPolicy="no-referrer"
                  className="w-[50px] h-[50px] rounded-[12px] object-cover shrink-0 bg-[#F7F8FA]"
                />
                <div className="min-w-0">
                  <div className="text-[15px] font-normal text-[#1A1B1E] leading-snug">
                    快来找大狮
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-[#DA4D3D] leading-[1.45]">
                    找到页面中的福利大狮可以获得积分
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPoints((p) => p + 5);
                  setTodayEarned((e) => e + 5);
                  nav.showToast('发现福利大狮！恭喜获得 +5 积分', 'default');
                }}
                className="px-4 py-[7px] rounded-[6px] bg-[#DC2424] text-white text-[12.5px] font-normal shrink-0 active:opacity-85 cursor-pointer"
              >
                去看看
              </button>
            </div>

            {/* Task 2: 每日答题 */}
            <div className="rounded-[12px] bg-[#F7F8FA] px-3.5 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <DailyQuizMedalIcon />
                <div className="min-w-0">
                  <div className="text-[15px] font-normal text-[#1A1B1E] leading-snug">
                    每日答题
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-[#DA4D3D] leading-[1.45]">
                    每日答题获取积分
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowQuizModal(true)}
                className="px-4 py-[7px] rounded-[6px] bg-[#DC2424] text-white text-[12.5px] font-normal shrink-0 active:opacity-85 cursor-pointer"
              >
                {quizAnswered ? '已完成' : '去看看'}
              </button>
            </div>
          </div>

          {/* 兑换区 */}
          <div className="mt-5">
            <div className="flex items-center gap-2 overflow-hidden">
              <h2 className="text-[16px] font-semibold text-[#1A1B1E] shrink-0">兑换区</h2>
              <span className="text-[#D4D6DC] shrink-0">|</span>
              <span className="text-[11.5px] text-[#9FA2A9] truncate">
                18点、20点和21点整开始限量兑换，先兑先得，兑完即止
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {REWARD_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[10px] bg-white border border-[#F2F3F5] shadow-[0_2px_10px_rgba(0,0,0,0.03)] overflow-hidden flex flex-col"
                >
                  {/* Top Blush Preview + Diagonal 限时 Ribbon */}
                  <div className="relative pt-5 pb-3 bg-gradient-to-b from-[#FFF3F3] to-[#FFF9F9] overflow-hidden">
                    <span className="absolute top-[9px] -right-[22px] w-[72px] rotate-45 bg-[#E62727] text-white text-[9.5px] text-center py-[1.5px] font-normal tracking-wider shadow-xs">
                      限时
                    </span>
                    <RedPacketGraphic amount={item.amount} />
                  </div>

                  {/* Countdown Strip */}
                  <div className="bg-[#A2A5AC] text-white px-2 py-[4.5px] flex items-center justify-center gap-1 text-[10px] font-num">
                    <span>18点场倒计时</span>
                    <span className="bg-white text-[#222] px-1 py-[0.5px] rounded-[2px] leading-tight">
                      {hh}
                    </span>
                    <span>:</span>
                    <span className="bg-white text-[#222] px-1 py-[0.5px] rounded-[2px] leading-tight">
                      {mm}
                    </span>
                    <span>:</span>
                    <span className="bg-white text-[#222] px-1 py-[0.5px] rounded-[2px] leading-tight">
                      {ss}
                    </span>
                  </div>

                  {/* Bottom Details + 未开始 Button */}
                  <div className="p-2.5 flex items-end justify-between gap-1.5">
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[#1A1B1E] truncate">
                        {item.title}
                      </div>
                      <div className="mt-1 text-[11px] font-medium text-[#1D1E22] font-num">
                        14点场剩余：{item.remaining}
                      </div>
                      <div className="mt-1.5 font-num text-[13px] font-semibold text-[#E52831]">
                        {item.points} <span className="text-[11px] font-normal">积分</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        nav.showToast(`「${item.title}」将于 18:00 限量开抢（需 ${item.points} 积分）`, 'default')
                      }
                      className="px-2.5 py-1 rounded-[4px] border border-[#E5B8B8] text-[#D88C8C] text-[11.5px] font-normal shrink-0 cursor-pointer active:opacity-75"
                    >
                      {item.status}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Daily Quiz Modal */}
      {showQuizModal && (
        <div className="absolute inset-0 z-50 bg-black/50 flex items-center justify-center p-5">
          <div className="w-full rounded-[14px] bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[15.5px] font-semibold text-[#1A1B1E]">每日理财答题</h3>
              <button
                type="button"
                onClick={() => setShowQuizModal(false)}
                aria-label="关闭"
                className="p-1 text-[#8E9198] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-2.5 text-[13px] text-[#33363F] leading-relaxed">
              华夏基金的品牌理念是什么？答对即可获得 +10 积分奖励。
            </p>
            <div className="mt-3 space-y-2">
              {['A. 为信任奉献回报', 'B. 短期高频追涨杀跌'].map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (idx === 0) {
                      if (!quizAnswered) {
                        setQuizAnswered(true);
                        setPoints((p) => p + 10);
                        setTodayEarned((e) => e + 10);
                      }
                      setShowQuizModal(false);
                      nav.showToast('回答正确！已发放 +10 积分', 'default');
                    } else {
                      nav.showToast('再想想哦～提示：以长期信任为核心', 'default');
                    }
                  }}
                  className="w-full py-2.5 px-3 rounded-[8px] bg-[#F7F8FA] hover:bg-[#FFF2F2] text-left text-[13px] text-[#1D1E22] cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
