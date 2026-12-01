import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { NavActions } from '../types';
import { ChinaAmcLogo, H5ContainerNotice, TopHeader } from '../components/AppChrome';
import { AGREEMENT_LIST } from '../data/appData';

/* ============================================================================
 * P0023 设置
 * ========================================================================== */
export const P0023Settings: React.FC<{ nav: NavActions }> = ({ nav }) => {
  return (
    <div className="h-full w-full flex flex-col bg-[#F6F7F8] overflow-hidden">
      <TopHeader title="设置" onBack={nav.goBack} />

      <div className="flex-1 overflow-y-auto pt-2.5 space-y-2.5">
        <div className="bg-white">
          <button
            type="button"
            onClick={() => nav.navigate('P0031')}
            className="w-full h-[54px] px-4 flex items-center justify-between text-[15px] text-[#16171C] active:bg-[#F8F9FA] cursor-pointer"
          >
            <span>长辈模式</span>
            <ChevronRight className="w-4 h-4 text-[#B6BCC2]" />
          </button>
        </div>

        <div className="bg-white">
          <button
            type="button"
            onClick={() => nav.navigate('P0032')}
            className="w-full h-[54px] px-4 flex items-center justify-between text-[15px] text-[#16171C] active:bg-[#F8F9FA] cursor-pointer"
          >
            <span>消息推送/个性化相关设置</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[13.5px] text-[#E31B23]">推送未开启</span>
              <ChevronRight className="w-4 h-4 text-[#B6BCC2]" />
            </div>
          </button>
        </div>

        <div className="bg-white">
          <button
            type="button"
            onClick={() => nav.navigate('P0029')}
            className="w-full h-[54px] px-4 flex items-center justify-between text-[15px] text-[#16171C] active:bg-[#F8F9FA] cursor-pointer"
          >
            <span>相关协议</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[13px] text-[#8A8F99]">隐私权政策协议可撤销</span>
              <ChevronRight className="w-4 h-4 text-[#B6BCC2]" />
            </div>
          </button>
        </div>

        <div className="bg-white divide-y divide-[#F2F3F5]">
          <button
            type="button"
            onClick={() => nav.showToast('跳转应用商店评分（P0023-I004 未验证交互）', 'unverified')}
            className="w-full h-[54px] px-4 flex items-center justify-between text-[15px] text-[#16171C] active:bg-[#F8F9FA] cursor-pointer"
          >
            <span>给个好评</span>
            <ChevronRight className="w-4 h-4 text-[#B6BCC2]" />
          </button>

          <button
            type="button"
            onClick={() => nav.navigate('P0024')}
            className="w-full h-[54px] px-4 flex items-center justify-between text-[15px] text-[#16171C] active:bg-[#F8F9FA] cursor-pointer"
          >
            <span>关于华夏基金管家</span>
            <ChevronRight className="w-4 h-4 text-[#B6BCC2]" />
          </button>
        </div>

        {nav.isLoggedIn && (
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                nav.logout();
                nav.goBack();
              }}
              className="w-full h-[52px] bg-white text-[15px] font-medium text-[#E52831] active:bg-[#FFF5F5] cursor-pointer"
            >
              退出登录
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * P0024 关于华夏基金管家
 * ========================================================================== */
export const P0024About: React.FC<{ nav: NavActions }> = ({ nav }) => {
  return (
    <div className="h-full w-full flex flex-col bg-white overflow-hidden">
      <TopHeader title="关于华夏基金管家" onBack={nav.goBack} variant="red" />

      <div className="flex-1 overflow-y-auto px-5 pt-7 pb-6 flex flex-col justify-between">
        <div>
          {/* Logo & Version (P0024-I001) */}
          <div className="flex flex-col items-center">
            <ChinaAmcLogo size={46} />
            <div className="mt-3 text-[16px] font-medium text-[#16171C]">华夏基金管家</div>
            <button
              type="button"
              onClick={() => nav.showToast('当前已是采集基准版本 V 7.0.2（P0024-I001 未验证）', 'unverified')}
              className="mt-1 font-num text-[13px] text-[#555964] cursor-pointer"
            >
              V 7.0.2
            </button>
          </div>

          {/* Check New Version Row (P0024-I002) */}
          <button
            type="button"
            onClick={() => nav.showToast('检查更新入口（P0024-I002 未验证交互）', 'unverified')}
            className="mt-6 w-full py-3.5 border-y border-[#F0F1F3] flex items-center justify-between text-[15px] text-[#33363F] active:bg-[#FAFBFD] cursor-pointer"
          >
            <span>发现新版本</span>
            <ChevronRight className="w-4 h-4 text-[#B6BCC2]" />
          </button>

          {/* QR Download Block */}
          <div className="py-5 border-b border-[#F0F1F3] flex items-center gap-4">
            <div className="w-[82px] h-[82px] shrink-0 border border-[#ECEEF1] rounded-md p-1.5 flex items-center justify-center bg-white relative">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                <rect x="2" y="2" width="16" height="16" fill="none" stroke="#16171C" strokeWidth="3.5" />
                <rect x="7" y="7" width="6" height="6" fill="#16171C" />
                <rect x="46" y="2" width="16" height="16" fill="none" stroke="#16171C" strokeWidth="3.5" />
                <rect x="51" y="7" width="6" height="6" fill="#16171C" />
                <rect x="2" y="46" width="16" height="16" fill="none" stroke="#16171C" strokeWidth="3.5" />
                <rect x="7" y="51" width="6" height="6" fill="#16171C" />
                <rect x="24" y="4" width="4" height="4" fill="#16171C" />
                <rect x="32" y="4" width="6" height="4" fill="#16171C" />
                <rect x="24" y="12" width="10" height="4" fill="#16171C" />
                <rect x="4" y="24" width="6" height="4" fill="#16171C" />
                <rect x="14" y="28" width="6" height="8" fill="#16171C" />
                <rect x="46" y="26" width="6" height="6" fill="#16171C" />
                <rect x="54" y="34" width="6" height="6" fill="#16171C" />
                <rect x="24" y="46" width="6" height="6" fill="#16171C" />
                <rect x="34" y="50" width="8" height="4" fill="#16171C" />
                <rect x="48" y="48" width="10" height="10" fill="#16171C" />
                <rect x="24" y="56" width="12" height="4" fill="#16171C" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-0.5 rounded-xs">
                  <ChinaAmcLogo size={16} />
                </div>
              </div>
            </div>
            <p className="text-[14px] text-[#4B4E57] leading-relaxed">
              请扫一扫二维码，您的朋友可以直接下载华夏基金管家客户端哦！
            </p>
          </div>

          {/* App Description */}
          <div className="pt-5 space-y-3 text-[13.5px] text-[#7A7D82] leading-[1.8]">
            <p>
              华夏基金管家是华夏基金管理有限公司推出的移动端基金理财工具，整合了活期通现金管理、基金交易和查询等多种实用功能。方便您随时随地进行基金交易，查询资产状况和损益，及时了解华夏基金的最新产品发售动态、理财活动等重要信息。
            </p>
            <p>
              打理您的华夏基金，从此更及时、更便捷，是您身边贴心的基金好管家。
            </p>
          </div>
        </div>

        {/* ICP & Copyright Footer */}
        <div className="pt-8 text-center space-y-1.5 text-[12px] text-[#7A7D82]">
          <div className="inline-flex items-center gap-1">
            <span>APP备案号：京ICP备05004296号-12A</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#B6BCC2]" />
          </div>
          <div>华夏基金管理有限公司 版权所有</div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * P0029 协议列表
 * ========================================================================== */
export const P0029Agreements: React.FC<{ nav: NavActions }> = ({ nav }) => {
  return (
    <div className="h-full w-full flex flex-col bg-[#F6F7F8] overflow-hidden">
      <TopHeader title="协议列表" onBack={nav.goBack} variant="red" />

      <div className="flex-1 overflow-y-auto bg-white divide-y divide-[#F2F3F5]">
        {AGREEMENT_LIST.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => nav.navigate('P0030', { agreementTitle: item.title })}
            className="w-full min-h-[54px] px-4 py-3 flex items-center justify-between gap-3 text-left text-[15px] text-[#16171C] active:bg-[#F8F9FA] cursor-pointer"
          >
            <span className="leading-snug">{item.title}</span>
            <ChevronRight className="w-4 h-4 text-[#B6BCC2] shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * P0030 协议详情H5 (CommonWebActivity)
 * ========================================================================== */
export const P0030AgreementDetailH5: React.FC<{
  nav: NavActions;
  agreementTitle?: string;
}> = ({ nav, agreementTitle = '华夏基金管理有限公司电子交易服务协议' }) => {
  const isObservedSample = agreementTitle.includes('电子交易服务协议');
  const shortHeader = agreementTitle.replace('华夏基金管理有限公司', '') || '协议详情';

  return (
    <div className="h-full w-full flex flex-col bg-white overflow-hidden">
      <TopHeader title={shortHeader} onBack={nav.goBack} variant="red" />
      <H5ContainerNotice label="WebView (CommonWebActivity) · 协议正文" />

      <div className="flex-1 overflow-y-auto px-4 py-5 text-[14px] text-[#22252A] leading-[1.85] space-y-4">
        <h2 className="text-center text-[17px] font-bold text-[#B11214]">
          {agreementTitle}
        </h2>

        {isObservedSample ? (
          <>
            <div className="space-y-1 text-[14px]">
              <div>甲方（委托方）：投资人</div>
              <div>乙方（受托方）：华夏基金管理有限公司</div>
            </div>

            <p>
              甲、乙双方依据法律法规的规定，本着公开、公平、自愿和诚实信用的原则，就甲方委托乙方提供电子交易服务达成如下协议：
            </p>

            <h3 className="font-bold text-[#16171C] text-[15px]">第一条 风险提示</h3>

            <p>1、甲方在申请使用乙方电子交易系统时，已完全了解以下内容：</p>

            <p>
              （1）证券投资基金（以下简称“基金”）是一种长期投资工具，其主要功能是分散投资，降低投资单一证券所带来的个别风险。基金不同于银行储蓄和债券等能够提供固定收益预期的金融工具，投资人购买基金，既可能按其持有份额分享基金投资所产生的收益，也可能承担基金投资所带来的损失。
            </p>
            <p>
              （2）基金在投资运作过程中可能面临各种风险，既包括市场风险，也包括基金自身的管理风险、技术风险和合规风险等。巨额赎回风险是开放式基金所特有的一种风险，即当单个交易日基金的净赎回申请超过基金总份额的百分之十时，投资人将可能无法及时赎回持有的全部基金份额。
            </p>
            <p>
              （3）基金分为股票基金、混合基金、债券基金、货币市场基金等不同类型，投资人投资不同类型的基金将获得不同的收益预期，也将承担不同程度的风险。一般来说，基金的收益预期越高，投资人承担的风险也越大。
            </p>
            <p>
              （4）投资人应当认真阅读《基金合同》、《招募说明书》等基金法律文件，了解基金的风险收益特征，并根据自身的投资目的、投资期限、投资经验、资产状况等判断基金是否和投资人的风险承受能力相适应。投资人在听取乙方适当性意见的基础上，根据自身能力审慎决策，独立承担投资风险。乙方的适当性匹配意见不表明其对产品或者服务的风险和收益做出实质性判断或保证。
            </p>
            <p>
              （5）投资人应当充分了解基金定期定额投资和零存整取等储蓄方式的区别。定期定额投资是引导投资人进行长期投资、平均投资成本的一种简单易行的投资方式。但是定期定额投资并不能规避基金投资所固有的风险，不能保证投资人获得收益，也不是替代储蓄的等效理财方式。
            </p>

            <div className="p-3 rounded-lg bg-[#FAFBFD] border border-[#ECEEF1] text-[12px] text-[#7A7D82]">
              说明：以上段落为采集截图实录内容，完整法律条文以华夏基金管理有限公司官方发布页面为准，本原型不编造后续未采集条款。
            </div>
          </>
        ) : (
          <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#ECEEF1] text-[13px] text-[#555964] leading-relaxed space-y-2">
            <p className="font-semibold text-[#16171C]">协议正文说明（未逐项采集）</p>
            <p>
              根据本仓库数据规范，《{agreementTitle}》仅采集了列表标题，正文内容须由官方在线接口加载，禁止在原型中虚构法律条款文本。
            </p>
            <p className="text-[12px] text-[#8A8F99]">
              您可返回上一页点击首条「华夏基金管理有限公司电子交易服务协议」（P0029-I001 已验证）查看完整采集示例。
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * P0031 长辈模式
 * ========================================================================== */
export const P0031ElderMode: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [simulatedActive, setSimulatedActive] = useState(false);

  return (
    <div className="h-full w-full flex flex-col bg-white overflow-hidden">
      <TopHeader title="长辈模式" onBack={nav.goBack} />

      <div className="flex-1 flex flex-col items-center justify-between px-8 pt-16 pb-20 text-center">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F7B529] to-[#F5C96B] flex items-center justify-center shadow-xs">
            <span className="text-white font-extrabold text-[28px] tracking-tighter">tT</span>
          </div>

          <h2 className="mt-7 text-[24px] font-bold text-[#16171C]">长辈模式</h2>
          <p className="mt-4 text-[15px] text-[#33363F] leading-relaxed">
            开启「长辈模式」后
            <br />
            部分页面文字和按钮会更大
          </p>

          {simulatedActive && (
            <p className="mt-4 px-3 py-2 rounded-lg bg-[#FFF8E8] text-[#9A6310] text-[12px]">
              提示：按验收标准（P0031-I001 未验证），此操作仅展示状态反馈，不改变全局默认字号。
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setSimulatedActive((v) => !v);
            nav.showToast('长辈模式切换（P0031-I001 未验证交互 · 不改变全局基准字号）', 'unverified');
          }}
          className="w-[74%] h-[46px] rounded-lg bg-[#DC2027] text-white text-[16px] font-medium active:opacity-90 cursor-pointer"
        >
          {simulatedActive ? '关闭' : '开启'}
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
 * P0032 推送设置
 * ========================================================================== */
export const P0032PushSettings: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [marketingPopup, setMarketingPopup] = useState(true);

  return (
    <div className="h-full w-full flex flex-col bg-[#F6F7F8] overflow-hidden">
      <TopHeader title="消息推送/个性化相关设置" onBack={nav.goBack} />

      <div className="flex-1 overflow-y-auto pt-2.5 space-y-2.5">
        {/* Out-of-app Push Card */}
        <div className="bg-white p-4">
          <button
            type="button"
            onClick={() => nav.showToast('需前往手机系统设置开启应用外推送')}
            className="w-full flex items-center justify-between text-left cursor-pointer"
          >
            <div>
              <div className="text-[15px] font-medium text-[#16171C]">应用外推送</div>
              <div className="text-[12px] text-[#8A8F99] mt-0.5">你可进入手机系统设置页面进行修改</div>
            </div>
            <div className="flex items-center gap-1 text-[#E31B23] text-[14px] shrink-0">
              <span>推送未开启</span>
              <ChevronRight className="w-4 h-4 text-[#B6BCC2]" />
            </div>
          </button>

          {/* Lockscreen Notification Mockup */}
          <div className="mt-4 rounded-xl bg-[#F4F5F7] px-6 pt-3 pb-4 flex justify-center">
            <div className="w-[220px] rounded-b-[24px] bg-[#2D3342] border-x-[4px] border-b-[4px] border-[#16181F] px-3 pt-4 pb-3 shadow-sm">
              <div className="rounded-xl bg-white/90 px-2.5 py-2 flex items-center gap-2 shadow-xs">
                <ChinaAmcLogo size={22} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-[#16171C]">华夏基金管家</span>
                    <span className="text-[#8A8F99] font-num">9:41</span>
                  </div>
                  <div className="text-[9.5px] text-[#4B4E57] truncate mt-0.5">
                    您的基金经理直播马上开始，去看看！
                  </div>
                </div>
              </div>
              <div className="mt-4 w-16 h-1 bg-white/40 rounded-full mx-auto" />
            </div>
          </div>
        </div>

        {/* Marketing Popup Toggle */}
        <div className="bg-white px-4 py-3.5 flex items-center justify-between gap-3">
          <div>
            <div className="text-[15px] font-medium text-[#16171C]">营销服务弹窗</div>
            <div className="text-[12px] text-[#8A8F99] mt-0.5">
              关闭后将无法接收，打开前请确认个性化推荐打开
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={marketingPopup}
            aria-label="切换营销服务弹窗"
            onClick={() => setMarketingPopup((v) => !v)}
            className={`w-12 h-7 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${
              marketingPopup ? 'bg-[#D91C22]' : 'bg-[#D4D7DD]'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full bg-white shadow-xs transition-transform ${
                marketingPopup ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
