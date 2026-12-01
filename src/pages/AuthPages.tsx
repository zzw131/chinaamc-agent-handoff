import React, { useState } from 'react';
import { ChevronDown, ChevronLeft, Check, ShieldAlert } from 'lucide-react';
import { NavActions } from '../types';
import { FlagSecureBanner, TopHeader } from '../components/AppChrome';

/* ============================================================================
 * P0004 登录（按真机 iOS 截图 1:1 还原 · 金融安全边界模拟）
 * ========================================================================== */
const LoginAvatarIcon: React.FC = () => (
  <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    {/* Head circle */}
    <circle cx="18" cy="13.2" r="5.6" stroke="#D57A76" strokeWidth="1.9" />
    {/* Subtle smile inside head */}
    <path
      d="M15.4 13.7C16.1 15 17 15.5 18 15.5C19 15.5 19.9 15 20.6 13.7"
      stroke="#D57A76"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Shoulders arc */}
    <path
      d="M8.8 26.8C9.7 22.6 13.4 20.2 18 20.2C22.6 20.2 26.3 22.6 27.2 26.8"
      stroke="#D57A76"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

const WeChatIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M9.6 4.5C5.9 4.5 3 7 3 10.1C3 11.9 4 13.5 5.6 14.5L4.9 16.5L7.2 15.4C8 15.6 8.8 15.7 9.6 15.7C9.9 15.7 10.2 15.7 10.5 15.6C10.3 15 10.2 14.4 10.2 13.7C10.2 10.7 12.9 8.4 16.3 8.4C16.5 8.4 16.7 8.4 16.9 8.4C16.3 6.2 13.3 4.5 9.6 4.5Z"
      fill="#07C160"
    />
    <circle cx="7.4" cy="9.2" r="0.95" fill="white" />
    <circle cx="11.7" cy="9.2" r="0.95" fill="white" />
    <path
      d="M16.3 9.4C13.3 9.4 10.9 11.4 10.9 13.9C10.9 16.4 13.3 18.4 16.3 18.4C17 18.4 17.7 18.3 18.3 18.1L20.1 19L19.6 17.4C20.9 16.6 21.7 15.3 21.7 13.9C21.7 11.4 19.3 9.4 16.3 9.4Z"
      fill="#07C160"
    />
    <circle cx="14.5" cy="13.2" r="0.82" fill="white" />
    <circle cx="18.1" cy="13.2" r="0.82" fill="white" />
  </svg>
);

const RedPhoneIcon: React.FC = () => (
  <svg width="20" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true">
    <rect
      x="4.25"
      y="1.75"
      width="11.5"
      height="18.5"
      rx="2.3"
      stroke="#E52831"
      strokeWidth="1.5"
    />
    <line
      x1="8.2"
      y1="17.4"
      x2="11.8"
      y2="17.4"
      stroke="#E52831"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

const AppleLogoIcon: React.FC = () => (
  <svg width="19" height="22" viewBox="0 0 20 24" fill="none" aria-hidden="true">
    <path
      d="M16.46 12.66C16.44 9.95 18.67 8.64 18.77 8.58C17.51 6.74 15.56 6.49 14.87 6.41C13.22 6.24 11.63 7.38 10.79 7.38C9.95 7.38 8.66 6.43 7.29 6.46C5.5 6.49 3.84 7.5 2.92 9.1C1.04 12.35 2.44 17.16 4.26 19.79C5.15 21.08 6.21 22.52 7.6 22.47C8.94 22.41 9.45 21.6 11.08 21.6C12.71 21.6 13.17 22.47 14.58 22.44C16.03 22.41 16.94 21.13 17.82 19.84C18.85 18.34 19.27 16.88 19.29 16.8C19.26 16.78 16.49 15.72 16.46 12.66ZM13.8 4.65C14.54 3.75 15.04 2.51 14.9 1.25C13.83 1.29 12.52 1.96 11.76 2.86C11.08 3.64 10.48 4.91 10.64 6.14C11.84 6.23 13.06 5.53 13.8 4.65Z"
      fill="#1D1E20"
    />
  </svg>
);

export const P0004Login: React.FC<{ nav: NavActions; loginReason?: string }> = ({ nav }) => {
  const [mode, setMode] = useState<'remembered' | 'other'>('remembered');
  const [otherAccount, setOtherAccount] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [protocolModal, setProtocolModal] = useState<'none' | 'forgot' | 'login'>('none');
  const [showSwitchSheet, setShowSwitchSheet] = useState(false);

  const canSubmit =
    mode === 'remembered'
      ? password.trim().length > 0
      : otherAccount.trim().length > 0 && password.trim().length > 0;

  const handleLogin = () => {
    const displayName = mode === 'other' && otherAccount.trim() ? otherAccount.trim() : '邹志伟';
    setAgreed(true);
    nav.loginSuccess(displayName);
  };

  const handleForgot = () => {
    if (!agreed) {
      setProtocolModal('forgot');
      return;
    }
    nav.navigate('P0035');
  };

  const handleModalAgree = () => {
    setAgreed(true);
    const pending = protocolModal;
    setProtocolModal('none');
    if (pending === 'forgot') {
      nav.navigate('P0035');
    } else if (pending === 'login') {
      const displayName = mode === 'other' && otherAccount.trim() ? otherAccount.trim() : '邹志伟';
      nav.loginSuccess(displayName);
    }
  };

  return (
    <div className="relative h-full w-full flex flex-col bg-white overflow-hidden">
      {/* Top Bar: Minimal Back Chevron + 切换账户 */}
      <header className="h-[44px] px-3.5 flex items-center justify-between shrink-0 bg-white">
        <button
          type="button"
          onClick={nav.goBack}
          aria-label="返回"
          className="w-8 h-8 -ml-1 flex items-center justify-center text-[#222222] active:opacity-60 cursor-pointer"
        >
          <ChevronLeft className="w-[24px] h-[24px]" strokeWidth={1.65} />
        </button>

        <button
          type="button"
          onClick={() => {
            if (mode === 'other') {
              setMode('remembered');
              setPassword('');
            } else {
              setShowSwitchSheet(true);
            }
          }}
          className="text-[13.5px] font-normal text-[#262626] px-1 py-1 active:opacity-60 cursor-pointer"
        >
          {mode === 'other' ? '返回原账户' : '切换账户'}
        </button>
      </header>

      {/* Main Content Area (Balanced top form + bottom third-party login) */}
      <div className="flex-1 flex flex-col justify-between overflow-y-auto no-scrollbar px-5">
        {/* Upper Identity & Password Form */}
        <div>
          {/* Centered Avatar + Name */}
          <div className="mt-5 flex flex-col items-center">
            <div className="w-[62px] h-[62px] rounded-full bg-[#FBEAE9] flex items-center justify-center">
              <LoginAvatarIcon />
            </div>
            <h1 className="mt-3.5 text-[21px] font-semibold text-[#1D1E20] tracking-[0.02em] leading-tight">
              {mode === 'remembered' ? '邹志伟' : '账户登录'}
            </h1>
          </div>

          {/* Form Inputs */}
          <div className="mt-6 space-y-3">
            {mode === 'other' && (
              <div className="h-[46px] rounded-[8px] bg-[#F5F5F7] px-4 flex items-center">
                <label
                  htmlFor="login-other-account"
                  className="w-[68px] text-[14.5px] text-[#66686E] font-normal shrink-0"
                >
                  账号
                </label>
                <input
                  id="login-other-account"
                  type="text"
                  value={otherAccount}
                  onChange={(e) => setOtherAccount(e.target.value)}
                  placeholder="请输入手机号或证件号码"
                  className="flex-1 min-w-0 bg-transparent text-[14.5px] text-[#1D1E20] placeholder:text-[#C0C2C8] focus:outline-none"
                />
              </div>
            )}

            {/* Password Input Field (Matches Screenshot 1:1) */}
            <div className="h-[46px] rounded-[8px] bg-[#F5F5F7] px-4 flex items-center">
              <label
                htmlFor="login-password"
                className="w-[68px] text-[14.5px] text-[#66686E] font-normal shrink-0"
              >
                密码
              </label>
              <input
                id="login-password"
                type="password"
                maxLength={16}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入6-8位数字与字母组合"
                className="flex-1 min-w-0 bg-transparent text-[14.5px] text-[#1D1E20] placeholder:text-[#C0C2C8] focus:outline-none"
              />
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={handleForgot}
              className="text-[12.5px] text-[#55575D] active:opacity-65 cursor-pointer"
            >
              忘记密码?
            </button>
          </div>

          {/* Login CTA Button (Soft pink #FBCAD0 when empty, ChinaAMC red #E52831 when ready) */}
          <div className="mt-4">
            <button
              type="button"
              onClick={handleLogin}
              className={`w-full h-[46px] rounded-[6px] text-white text-[15.5px] font-medium tracking-wider transition-colors duration-200 cursor-pointer ${
                canSubmit
                  ? 'bg-[#E52831] active:bg-[#CC1F27]'
                  : 'bg-[#FBCAD0] active:bg-[#F7BCC4]'
              }`}
            >
              登录
            </button>
          </div>

          {/* Privacy Policy & User Agreement Checkbox */}
          <div className="mt-4 flex items-start gap-2">
            <button
              type="button"
              role="checkbox"
              aria-checked={agreed}
              aria-label="同意隐私权政策和用户协议"
              onClick={() => setAgreed((v) => !v)}
              className={`mt-[3px] w-[14px] h-[14px] rounded-[2px] border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                agreed
                  ? 'bg-[#E52831] border-[#E52831] text-white'
                  : 'border-[#8E9096] bg-white'
              }`}
            >
              {agreed && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
            </button>
            <p className="text-[11.5px] leading-[1.6] text-[#7D8087]">
              我已阅读并同意{' '}
              <button
                type="button"
                onClick={() => nav.navigate('P0029')}
                className="text-[#2F7AF8] active:opacity-75 cursor-pointer"
              >
                《华夏基金管理有限公司隐私权政策》
              </button>{' '}
              和{' '}
              <button
                type="button"
                onClick={() => nav.navigate('P0029')}
                className="text-[#2F7AF8] active:opacity-75 cursor-pointer"
              >
                《华夏基金管理有限公司用户协议》
              </button>
            </p>
          </div>
        </div>

        {/* Bottom Other Login Methods (WeChat / Phone / Apple) */}
        <div className="pt-10 pb-5 flex flex-col items-center shrink-0">
          <div className="text-center text-[13px] leading-[1.65] text-[#7A7C82]">
            <div>使用其他方式登录</div>
            <div>可能跳转第三方应用</div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-12">
            <button
              type="button"
              aria-label="微信登录"
              onClick={() =>
                nav.showToast('微信授权登录（P0004-I006 未验证 · 不接入第三方授权）', 'unverified')
              }
              className="w-[42px] h-[42px] rounded-full bg-white border border-[#F0F1F4] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            >
              <WeChatIcon />
            </button>

            <button
              type="button"
              aria-label="本机号码快捷登录"
              onClick={() =>
                nav.showToast('本机号码快捷登录（P0004-I007 未验证 · 不接入真实号码）', 'unverified')
              }
              className="w-[42px] h-[42px] rounded-full bg-white border border-[#F0F1F4] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            >
              <RedPhoneIcon />
            </button>

            <button
              type="button"
              aria-label="通过 Apple 登录"
              onClick={() =>
                nav.showToast('Apple ID 快捷登录（模拟安全边界 · 不接入第三方授权）', 'unverified')
              }
              className="w-[42px] h-[42px] rounded-full bg-white border border-[#F0F1F4] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            >
              <AppleLogoIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Switch Account iOS Action Sheet */}
      {showSwitchSheet && (
        <div
          className="absolute inset-0 z-40 bg-black/40 flex flex-col justify-end p-3"
          onClick={() => setShowSwitchSheet(false)}
        >
          <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
            <div className="bg-white/95 backdrop-blur-md rounded-[14px] overflow-hidden divide-y divide-[#ECEEF1]">
              <button
                type="button"
                onClick={() => {
                  setMode('other');
                  setPassword('');
                  setShowSwitchSheet(false);
                }}
                className="w-full h-[50px] text-[15px] text-[#1D1E20] active:bg-[#F5F5F7] cursor-pointer"
              >
                使用其他账号登录
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSwitchSheet(false);
                  nav.navigate('P0033');
                }}
                className="w-full h-[50px] text-[15px] text-[#E52831] font-medium active:bg-[#FFF5F5] cursor-pointer"
              >
                还没有账户，去注册
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowSwitchSheet(false)}
              className="w-full h-[50px] bg-white rounded-[14px] text-[15px] font-medium text-[#55575D] active:bg-[#F5F5F7] cursor-pointer"
            >
              取消
            </button>
          </div>
        </div>
      )}

      {/* Protocol Confirmation Modal (P0004-I008 & P0004-I009 verified) */}
      {protocolModal !== 'none' && (
        <div className="absolute inset-0 z-40 bg-black/50 flex items-center justify-center p-6">
          <div className="w-full bg-white rounded-2xl overflow-hidden shadow-xl">
            <div className="px-5 pt-5 pb-4">
              <h3 className="text-[16px] font-bold text-[#16171C] text-center">服务协议及隐私保护</h3>
              <p className="mt-3 text-[13px] text-[#555964] leading-relaxed">
                在继续操作前，请阅读并同意《华夏基金管理有限公司隐私权政策》及《华夏基金管理有限公司用户协议》。
              </p>
            </div>
            <div className="grid grid-cols-2 border-t border-[#ECEEF1]">
              <button
                type="button"
                onClick={() => setProtocolModal('none')}
                className="h-[46px] text-[14px] text-[#666666] border-r border-[#ECEEF1] active:bg-[#F6F7F8] cursor-pointer"
              >
                不同意
              </button>
              <button
                type="button"
                onClick={handleModalAgree}
                className="h-[46px] text-[14.5px] font-semibold text-[#E52831] active:bg-[#FFF5F5] cursor-pointer"
              >
                同意并继续
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * P0033 注册 (FLAG_SECURE · UI 层级还原)
 * ========================================================================== */
export const P0033Register: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [phone, setPhone] = useState('');
  const [smsCode, setSmsCode] = useState('');
  const [requiredAgreed, setRequiredAgreed] = useState(false);
  const [citicAgreed, setCiticAgreed] = useState(false);

  return (
    <div className="h-full w-full flex flex-col bg-white overflow-hidden">
      <TopHeader title="注册" onBack={nav.goBack} />

      <div className="flex-1 overflow-y-auto no-scrollbar pb-8">
        <FlagSecureBanner pageId="P0033" />

        <div className="px-6 pt-6 pb-4">
          <h2 className="text-[20px] font-bold text-[#16171C]">手机号注册</h2>
          <p className="text-[12px] text-[#8A8F99] mt-1">注册华夏基金直销账户，享全平台 0 申购费</p>
        </div>

        <div className="px-6 space-y-4">
          {/* Phone Input (P0033-I001) */}
          <div className="border-b border-[#ECEEF1] pb-2.5 flex items-center gap-3">
            <span className="font-num text-[14.5px] font-medium text-[#16171C] pr-2 border-r border-[#E2E4E8]">
              +86
            </span>
            <input
              type="tel"
              maxLength={11}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="请输入手机号码（模拟）"
              className="flex-1 bg-transparent text-[14.5px] font-num text-[#16171C] placeholder:text-[#B6BCC2] focus:outline-none"
            />
          </div>

          {/* SMS Code Input + Button (P0033-I002 safety boundary) */}
          <div className="border-b border-[#ECEEF1] pb-2.5 flex items-center gap-2">
            <input
              type="text"
              maxLength={6}
              value={smsCode}
              onChange={(e) => setSmsCode(e.target.value)}
              placeholder="请输入短信验证码"
              className="flex-1 bg-transparent text-[14.5px] font-num text-[#16171C] placeholder:text-[#B6BCC2] focus:outline-none"
            />
            <button
              type="button"
              onClick={() =>
                nav.showToast(
                  '安全边界拦截：不发送真实短信验证码，不伪造发送成功态（P0033-I002 · B010）',
                  'safety'
                )
              }
              className="text-[13px] font-medium text-[#E31B23] whitespace-nowrap shrink-0 px-2 py-1 active:opacity-75 cursor-pointer"
            >
              获取验证码
            </button>
          </div>

          {/* Required Agreement Checkbox (P0033-I003 verified) */}
          <div className="pt-1 space-y-2.5">
            <div className="flex items-start gap-2">
              <button
                type="button"
                role="checkbox"
                aria-checked={requiredAgreed}
                onClick={() => setRequiredAgreed((v) => !v)}
                className={`mt-0.5 w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 cursor-pointer ${
                  requiredAgreed ? 'bg-[#E31B23] border-[#E31B23] text-white' : 'border-[#B6BCC2] bg-white'
                }`}
              >
                {requiredAgreed && <Check className="w-3 h-3" strokeWidth={3} />}
              </button>
              <p className="text-[12px] text-[#555964] leading-relaxed">
                <span className="text-[#E31B23]">*</span> 我已阅读并同意{' '}
                <button
                  type="button"
                  onClick={() => nav.navigate('P0029')}
                  className="text-[#2366D1] hover:underline cursor-pointer"
                >
                  《华夏基金管理有限公司隐私权政策》
                </button>{' '}
                及{' '}
                <button
                  type="button"
                  onClick={() => nav.navigate('P0029')}
                  className="text-[#2366D1] hover:underline cursor-pointer"
                >
                  《用户协议》
                </button>
              </p>
            </div>

            {/* Optional CITIC Wealth Plaza Checkbox */}
            <div className="flex items-start gap-2">
              <button
                type="button"
                role="checkbox"
                aria-checked={citicAgreed}
                onClick={() => setCiticAgreed((v) => !v)}
                className={`mt-0.5 w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 cursor-pointer ${
                  citicAgreed ? 'bg-[#E31B23] border-[#E31B23] text-white' : 'border-[#B6BCC2] bg-white'
                }`}
              >
                {citicAgreed && <Check className="w-3 h-3" strokeWidth={3} />}
              </button>
              <p className="text-[12px] text-[#8A8F99] leading-relaxed">
                （可选）同步开通中信财富广场账户服务
              </p>
            </div>
          </div>

          {/* Submit Register Button (P0033-I004 safety boundary) */}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                if (!requiredAgreed) {
                  nav.showToast('请先勾选必选隐私权政策与用户协议');
                  return;
                }
                nav.showToast('安全边界拦截：不提交真实注册请求（P0033-I004 · B010）', 'safety');
              }}
              className="w-full h-[46px] rounded-xl bg-[#E31B23] text-white text-[15.5px] font-semibold active:opacity-90 cursor-pointer"
            >
              注册
            </button>
          </div>

          {/* Existing Account -> Login (P0033-I005 verified -> P0004) */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => nav.replace('P0004')}
              className="text-[13.5px] text-[#555964] hover:text-[#E31B23] cursor-pointer"
            >
              已有账号，去登录
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * P0035 找回密码 (FLAG_SECURE · UI 层级还原)
 * ========================================================================== */
export const P0035ForgotPassword: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [realName, setRealName] = useState('');
  const [idType, setIdType] = useState<'身份证' | '护照' | '港澳居民来往内地通行证'>('身份证');
  const [showIdMenu, setShowIdMenu] = useState(false);
  const [idNumber, setIdNumber] = useState('');

  return (
    <div className="h-full w-full flex flex-col bg-white overflow-hidden">
      <TopHeader title="找回密码" onBack={nav.goBack} />

      <div className="flex-1 overflow-y-auto no-scrollbar pb-8">
        <FlagSecureBanner pageId="P0035" />

        <div className="px-6 pt-6 pb-4">
          <h2 className="text-[19px] font-bold text-[#16171C]">验证个人身份信息</h2>
          <p className="text-[12px] text-[#8A8F99] mt-1">
            为保障账户资金安全，找回密码前需核实开户身份信息
          </p>
        </div>

        <div className="px-6 space-y-4">
          {/* Real Name (P0035-I001) */}
          <div className="border-b border-[#ECEEF1] pb-2.5 flex items-center">
            <label htmlFor="fp-name" className="w-24 text-[14.5px] text-[#33363F] shrink-0">
              真实姓名
            </label>
            <input
              id="fp-name"
              type="text"
              value={realName}
              onChange={(e) => setRealName(e.target.value)}
              placeholder="请勿填写真实姓名（安全边界）"
              className="flex-1 bg-transparent text-[14px] text-[#16171C] placeholder:text-[#B6BCC2] focus:outline-none"
            />
          </div>

          {/* ID Type Selector (P0035-I002) */}
          <div className="relative border-b border-[#ECEEF1] pb-2.5 flex items-center">
            <span className="w-24 text-[14.5px] text-[#33363F] shrink-0">证件类型</span>
            <button
              type="button"
              onClick={() => setShowIdMenu((v) => !v)}
              className="flex-1 flex items-center justify-between text-[14.5px] font-medium text-[#16171C] cursor-pointer"
            >
              <span>{idType}</span>
              <ChevronDown className="w-4 h-4 text-[#8A8F99]" />
            </button>
            {showIdMenu && (
              <div className="absolute right-0 top-10 z-20 w-56 bg-white rounded-xl shadow-lg border border-[#ECEEF1] overflow-hidden">
                {(['身份证', '护照', '港澳居民来往内地通行证'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setIdType(item);
                      setShowIdMenu(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-[13px] text-[#16171C] hover:bg-[#F6F7F8] flex items-center justify-between cursor-pointer"
                  >
                    <span>{item}</span>
                    {idType === item && <Check className="w-4 h-4 text-[#E31B23]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ID Number (P0035-I003) */}
          <div className="border-b border-[#ECEEF1] pb-2.5 flex items-center">
            <label htmlFor="fp-id" className="w-24 text-[14.5px] text-[#33363F] shrink-0">
              证件号码
            </label>
            <input
              id="fp-id"
              type="text"
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value)}
              placeholder="请勿填写真实证件号（安全边界）"
              className="flex-1 bg-transparent text-[14px] font-num text-[#16171C] placeholder:text-[#B6BCC2] focus:outline-none"
            />
          </div>

          {/* Identity Verification Warning */}
          <div className="rounded-xl bg-[#FAFBFD] border border-[#ECEEF1] p-3 flex items-start gap-2.5 text-[11.5px] text-[#666666] leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
            <span>
              身份核实提示：涉及真实姓名与证件号码提交属于金融安全边界（B007），本页面仅展示 UI 层级结构，不执行信息校验或提交。
            </span>
          </div>

          {/* Next Button (P0035-I004 safety boundary) */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() =>
                nav.showToast(
                  '安全边界拦截：身份核实流程（P0035-I004 · B007）不执行提交，不伪造通过态',
                  'safety'
                )
              }
              className="w-full h-[46px] rounded-xl bg-[#E31B23] text-white text-[15.5px] font-semibold active:opacity-90 cursor-pointer"
            >
              下一步
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
