import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { NavActions } from '../types';

interface AdvisoryPortfolio {
  id: string;
  name: string;
  subtitle: string;
}

interface AdvisorySeries {
  id: string;
  title: string;
  subtitle: string;
  headerBg: string;
  artworkSrc: string;
  artworkMask: string;
  portfolios: AdvisoryPortfolio[];
}

const ADVISORY_SERIES: AdvisorySeries[] = [
  {
    id: 'target-profit',
    title: '止盈智投系列',
    subtitle: '设置目标 达标自动止盈',
    headerBg: 'linear-gradient(100deg, #0445E6 0%, #0535E3 56%, #0B45EE 100%)',
    artworkSrc: '/assets/ui/advisory-banner-1.webp',
    artworkMask: 'linear-gradient(90deg, transparent 0%, #000 12%, #000 100%)',
    portfolios: [
      {
        id: 'xiaochangle-015',
        name: '小常乐目标盈015期',
        subtitle: '目标年化收益率6.5% 达标即止盈',
      },
    ],
  },
  {
    id: 'selected',
    title: '优选智投系列',
    subtitle: '攻守兼备 紧跟市场行情',
    headerBg: 'linear-gradient(100deg, #F1413F 0%, #EA393C 54%, #E3313B 100%)',
    artworkSrc: '/assets/ui/advisory-banner-2.webp',
    artworkMask: 'linear-gradient(90deg, transparent 0%, #000 8%, #000 100%)',
    portfolios: [
      {
        id: 'money-plus',
        name: '货币增强组合',
        subtitle: '组合出击 升级您的零钱包',
      },
      {
        id: 'fixed-income-plus',
        name: '固收增强组合',
        subtitle: '稳健理财 追求资产增强',
      },
      {
        id: 'equity-select',
        name: '权益优选组合',
        subtitle: '灵活配置 掘金超额收益',
      },
      {
        id: 'index-rotation',
        name: '指数轮动组合',
        subtitle: '紧跟市场 做聪明投资者',
      },
    ],
  },
  {
    id: 'education',
    title: '教育智投系列',
    subtitle: '起点选择 决定人生高度',
    headerBg: 'linear-gradient(100deg, #0056F3 0%, #0054F6 54%, #0548E8 100%)',
    artworkSrc: '/assets/ui/advisory-banner-3.webp',
    artworkMask: 'linear-gradient(90deg, transparent 0%, #000 12%, #000 100%)',
    portfolios: [
      {
        id: 'edu-domestic',
        name: '国内培优教育金组合',
        subtitle: '通才教育理财规划',
      },
      {
        id: 'edu-ivy',
        name: '常青藤教育金组合',
        subtitle: '海外留学理财规划',
      },
    ],
  },
  {
    id: 'pension-tdf',
    title: '养老智投系列',
    subtitle: '基于TDF 打造时代专属',
    headerBg: 'linear-gradient(100deg, #001A46 0%, #01285B 56%, #012758 100%)',
    artworkSrc: '/assets/ui/advisory-banner-4.webp',
    artworkMask: 'linear-gradient(90deg, transparent 0%, #000 14%, #000 100%)',
    portfolios: [
      {
        id: 'tdf-60s',
        name: '60后 智享财富组合',
        subtitle: '从容淡定 挖掘人生更多可能',
      },
      {
        id: 'tdf-70s',
        name: '70后 智赢人生组合',
        subtitle: '挥洒自如 追逐生活更高境界',
      },
      {
        id: 'tdf-80s',
        name: '80后 智领未来组合',
        subtitle: '护航人生 应对挑战游刃有余',
      },
      {
        id: 'tdf-90s',
        name: '90后 智享自由组合',
        subtitle: '活出精彩 享受现在拥抱未来',
      },
    ],
  },
];

export const FundAdvisoryPage: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [selectedPortfolio, setSelectedPortfolio] = useState<{
    seriesTitle: string;
    portfolio: AdvisoryPortfolio;
  } | null>(null);

  if (selectedPortfolio) {
    return (
      <div className="h-full w-full flex flex-col bg-[#F3F3F3] overflow-hidden">
        <header className="h-[44px] bg-[#E01E26] px-2 flex items-center justify-between text-white shrink-0">
          <button
            type="button"
            onClick={() => setSelectedPortfolio(null)}
            aria-label="返回基金投顾"
            className="w-10 h-10 flex items-center justify-center active:opacity-70 cursor-pointer"
          >
            <ChevronLeft className="w-[22px] h-[22px]" strokeWidth={1.8} />
          </button>
          <h1 className="text-[16px] font-medium tracking-tight truncate px-2">
            {selectedPortfolio.portfolio.name}
          </h1>
          <div className="w-10 shrink-0" />
        </header>

        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-16 text-center">
          <div className="w-[68px] h-[68px] rounded-full bg-white shadow-[0_4px_16px_rgba(22,23,28,0.06)] flex items-center justify-center">
            <Lock className="w-[28px] h-[28px] text-[#9A9EA6]" strokeWidth={1.7} />
          </div>

          <h2 className="mt-5 text-[18px] font-semibold text-[#1B1C20]">
            暂未开放
          </h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#7A7E86] max-w-[260px]">
            「{selectedPortfolio.portfolio.name}」详情与签约服务暂未开放，敬请期待。
          </p>
          <div className="mt-1.5 text-[12px] text-[#A2A6AE]">
            {selectedPortfolio.seriesTitle} · 基金投顾服务由华夏财富提供
          </div>

          <button
            type="button"
            onClick={() => setSelectedPortfolio(null)}
            className="mt-7 min-h-[44px] px-8 rounded-full bg-[#E01E26] text-white text-[14px] font-medium shadow-[0_6px_16px_rgba(224,30,38,0.22)] active:scale-[0.98] transition-transform cursor-pointer"
          >
            返回基金投顾
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col bg-[#F3F3F3] overflow-hidden">
      {/* Top Crimson Navigation Header matching Reference 1:1 */}
      <header className="h-[44px] bg-[#E01E26] px-2 flex items-center justify-between text-white shrink-0">
        <button
          type="button"
          onClick={nav.goBack}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center active:opacity-70 cursor-pointer"
        >
          <ChevronLeft className="w-[22px] h-[22px]" strokeWidth={1.8} />
        </button>
        <h1 className="text-[16.5px] font-medium tracking-tight">基金投顾</h1>
        <div className="w-10 shrink-0" />
      </header>

      {/* Scrollable Main Content */}
      <div
        className="flex-1 overflow-y-auto overscroll-y-contain no-scrollbar px-[15px] pt-[14px] pb-7"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {/* Top Provider Disclaimer Capsule */}
        <div className="flex justify-center">
          <div className="px-[18px] py-[5.5px] rounded-full bg-[#BEBEBE] text-white text-[12.5px] font-normal leading-none tracking-[0.02em] select-none">
            基金投顾服务由华夏财富提供
          </div>
        </div>

        {/* Four Advisory Strategy Series Cards */}
        <div className="mt-[14px] space-y-[14px]">
          {ADVISORY_SERIES.map((series) => (
            <section
              key={series.id}
              className="rounded-[12px] bg-white overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
            >
              {/* Illustrated Colored Series Header */}
              <div
                className="relative h-[82px] px-[16px] flex flex-col justify-center overflow-hidden select-none"
                style={{ background: series.headerBg }}
              >
                <img
                  src={series.artworkSrc}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-[54%] object-cover object-right scale-[1.02] origin-bottom-left"
                  style={{
                    maskImage: series.artworkMask,
                    WebkitMaskImage: series.artworkMask,
                  }}
                />

                <div className="relative z-10 max-w-[62%]">
                  <h2 className="text-[19px] font-bold text-white leading-[1.2] tracking-[0.01em] drop-shadow-[0_1px_2px_rgba(0,0,0,0.12)]">
                    {series.title}
                  </h2>
                  <p className="mt-[7px] text-[12.5px] font-normal text-white/92 leading-none tracking-[0.01em]">
                    {series.subtitle}
                  </p>
                </div>
              </div>

              {/* Portfolio Rows */}
              <div className="divide-y divide-[#F0F1F3]">
                {series.portfolios.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setSelectedPortfolio({
                        seriesTitle: series.title,
                        portfolio: item,
                      })
                    }
                    className="w-full px-[16px] py-[15px] min-h-[68px] flex items-center justify-between gap-3 text-left active:bg-[#F7F8FA] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-[16px] font-semibold text-[#1B1C20] leading-[1.3] truncate">
                        {item.name}
                      </div>
                      <div className="mt-[5px] text-[12.5px] font-normal text-[#7A7E86] leading-[1.35] truncate">
                        {item.subtitle}
                      </div>
                    </div>
                    <ChevronRight
                      className="w-[18px] h-[18px] text-[#7E828A] shrink-0"
                      strokeWidth={1.6}
                    />
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
