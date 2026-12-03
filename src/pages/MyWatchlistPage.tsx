import React, { useState } from 'react';
import { ChevronLeft, Plus, Trash2, X } from 'lucide-react';
import { NavActions } from '../types';

export const MyWatchlistPage: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [showImportSheet, setShowImportSheet] = useState(false);

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F7F8FA] overflow-hidden">
      {/* Top White Navigation Header (1:1 Reference Image 1) */}
      <header className="sticky top-0 z-30 h-[44px] bg-white px-2 flex items-center justify-between border-b border-[#F2F3F5] shrink-0">
        <button
          type="button"
          onClick={nav.goBack}
          aria-label="返回上一页"
          className="w-10 h-10 flex items-center justify-center text-[#1A1B1E] active:opacity-65 cursor-pointer"
        >
          <ChevronLeft className="w-[23px] h-[23px]" strokeWidth={1.7} />
        </button>

        <h1 className="text-[17px] font-medium text-[#1A1B1E] tracking-tight">我的自选</h1>

        <button
          type="button"
          onClick={() => setShowImportSheet(true)}
          className="px-2.5 h-9 flex items-center justify-center text-[14px] text-[#222429] active:opacity-65 cursor-pointer whitespace-nowrap"
        >
          导入持仓
        </button>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {nav.watchlist.length === 0 ? (
          /* 1:1 Empty Watchlist State matching Reference Image 1 */
          <div className="pt-[110px] px-6 flex flex-col items-center">
            {/* Soft Translucent Folded Document + Magnifier Illustration */}
            <svg
              width="96"
              height="112"
              viewBox="0 0 96 112"
              fill="none"
              aria-hidden="true"
              className="select-none"
            >
              <defs>
                <linearGradient id="watchlistDocBody" x1="48" y1="6" x2="48" y2="108" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D7DCE5" stopOpacity="0.92" />
                  <stop offset="58%" stopColor="#E6E9F0" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#F7F8FA" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="watchlistDocFold" x1="12" y1="6" x2="34" y2="28" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#EDF0F5" />
                  <stop offset="100%" stopColor="#DFE3EC" />
                </linearGradient>
              </defs>
              {/* Main sheet with top-left folded notch */}
              <path
                d="M34 6H82C83.6569 6 85 7.34315 85 9V106H11V29L34 6Z"
                fill="url(#watchlistDocBody)"
              />
              {/* Top-left folded corner triangle */}
              <path d="M34 6V27C34 28.1046 33.1046 29 32 29H11L34 6Z" fill="url(#watchlistDocFold)" />
              {/* Center Magnifying Glass */}
              <circle
                cx="47"
                cy="55"
                r="14.5"
                stroke="#CFD4DF"
                strokeWidth="4.2"
                fill="none"
              />
              <path
                d="M58 66L66.5 74.5"
                stroke="#CFD4DF"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-4 text-[15px] text-[#9EA3AD] font-normal tracking-wide">
              暂无自选基金
            </p>

            <button
              type="button"
              onClick={() => nav.navigate('WATCHLIST_ADD_FUND')}
              className="mt-9 h-[44px] px-7 rounded-full bg-white border border-[#DE282E] flex items-center justify-center gap-2 text-[#DE282E] text-[15.5px] font-normal active:bg-[#FFF5F5] transition-colors cursor-pointer"
            >
              <span className="w-[18px] h-[18px] rounded-full border border-[#DE282E] flex items-center justify-center">
                <Plus className="w-3 h-3" strokeWidth={2.1} />
              </span>
              <span>添加自选基金</span>
            </button>
          </div>
        ) : (
          /* Populated Watchlist State when user adds funds via 基金详情 or 导入持仓 */
          <div className="p-3 space-y-2.5">
            <div className="rounded-[12px] bg-white overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.025)]">
              <div className="px-3.5 py-2.5 border-b border-[#F3F4F6] grid grid-cols-[1.8fr_0.8fr_0.85fr_28px] items-center text-[11.5px] text-[#8E9198]">
                <span>基金名称</span>
                <span className="text-right">单位净值</span>
                <span className="text-right">日涨跌幅</span>
                <span />
              </div>

              <div className="divide-y divide-[#F4F5F7]">
                {nav.watchlist.map((item) => (
                  <div
                    key={item.code}
                    className="px-3.5 py-3 grid grid-cols-[1.8fr_0.8fr_0.85fr_28px] items-center gap-1 hover:bg-[#FAFBFD]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        nav.navigate('FUND_DETAIL', {
                          fundCode: item.code,
                          fundName: item.name,
                        })
                      }
                      className="text-left min-w-0 pr-1 cursor-pointer"
                    >
                      <div className="text-[13.5px] font-medium text-[#1A1B1E] truncate">
                        {item.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#8E9198] font-num">
                        {item.code}
                        {item.category ? ` · ${item.category}` : ''}
                      </div>
                    </button>

                    <div className="text-right font-num text-[14px] font-medium text-[#1A1B1E]">
                      {item.unitNav}
                    </div>

                    <div
                      className={`text-right font-num text-[14px] font-semibold ${
                        item.dayChangeUp ? 'text-[#E52831]' : 'text-[#24A462]'
                      }`}
                    >
                      {item.dayChange}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        nav.toggleWatchlist(item);
                        nav.showToast(`已将「${item.name}」移出自选`, 'default');
                      }}
                      aria-label={`移出${item.name}`}
                      className="w-7 h-7 flex items-center justify-end text-[#B6BCC2] hover:text-[#DE1B22] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => nav.navigate('WATCHLIST_ADD_FUND')}
                className="h-[40px] px-6 rounded-full bg-white border border-[#DE282E] flex items-center justify-center gap-1.5 text-[#DE282E] text-[14px] active:bg-[#FFF5F5] cursor-pointer"
              >
                <span className="w-[16px] h-[16px] rounded-full border border-[#DE282E] flex items-center justify-center">
                  <Plus className="w-2.5 h-2.5" strokeWidth={2.2} />
                </span>
                <span>添加自选基金</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Simulated Import Holdings Bottom Sheet */}
      {showImportSheet && (
        <div
          className="absolute inset-0 z-50 bg-black/45 flex items-end"
          onClick={() => setShowImportSheet(false)}
        >
          <div
            className="w-full rounded-t-[16px] bg-white px-4 pt-4 pb-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#F2F3F5]">
              <span className="text-[15.5px] font-semibold text-[#1A1B1E]">导入持仓基金</span>
              <button
                type="button"
                onClick={() => setShowImportSheet(false)}
                aria-label="关闭弹窗"
                className="w-7 h-7 flex items-center justify-center text-[#8E9198] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-3 text-[13px] text-[#666A73] leading-relaxed">
              可将当前演示持仓中的基金一键同步至「我的自选」，便于实时跟踪净值与涨跌幅（原型本地模拟，不读取真实账户数据）。
            </p>
            <div className="mt-4 flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowImportSheet(false)}
                className="flex-1 h-[42px] rounded-full border border-[#E2E4E8] text-[14px] text-[#555964] cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => {
                  nav.importHoldingsToWatchlist();
                  setShowImportSheet(false);
                }}
                className="flex-1 h-[42px] rounded-full bg-[#DE1B22] text-white text-[14px] font-medium active:opacity-90 cursor-pointer"
              >
                一键导入演示持仓
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
