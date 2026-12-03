export type PageId =
  | 'P0001'
  | 'P0002'
  | 'P0003'
  | 'P0004'
  | 'P0005'
  | 'P0007'
  | 'P0011'
  | 'P0012'
  | 'P0013'
  | 'P0020'
  | 'P0021'
  | 'P0022'
  | 'P0023'
  | 'P0024'
  | 'P0029'
  | 'P0030'
  | 'P0031'
  | 'P0032'
  | 'P0033'
  | 'P0035'
  | 'P0037'
  | 'POINTS_CENTER'
  | 'MANAGER_TALK'
  | 'ASSETS'
  | 'FUND_DETAIL'
  | 'FUND_TRADING_RULES'
  | 'FUND_ARCHIVE'
  | 'MANAGER_PROFILE'
  | 'FUND_FILTER'
  | 'ARTICLE_DETAIL'
  | 'MESSAGE_CENTER'
  | 'QA_DETAIL'
  | 'MY_WATCHLIST'
  | 'WATCHLIST_ADD_FUND'
  | 'MEMBER_PUSH_SETTINGS'
  | 'FUND_ADVISORY';

export type MemberTier = 'gold' | 'platinum' | 'diamond';

export interface RouteEntry {
  pageId: PageId;
  params?: {
    keyword?: string;
    indexCode?: string;
    fundCode?: string;
    fundName?: string;
    archiveTab?: 'overview' | 'notice' | 'dividend';
    managerName?: string;
    articleTitle?: string;
    articleAuthor?: string;
    qaQuestion?: string;
    qaManager?: string;
    agreementTitle?: string;
    loginReason?: string;
  };
}

export interface PageMeta {
  id: PageId;
  name: string;
  module: string;
  level: number;
  type: string;
  status: 'captured' | 'captured_partial';
  loginRequired: boolean;
  isH5?: boolean;
  isSecure?: boolean;
  verifiedCount: number;
  unverifiedCount: number;
}

export interface IndexRowItem {
  name: string;
  code: string;
  category: string;
  valuationLabel: '过低' | '偏低' | '适中' | '偏高';
  changePercent: string;
  changeNum: number;
  pe: string;
  pePercentile: string;
  pb: string;
  pbPercentile: string;
  peg: string;
  lastPrice: string;
  sparkline: number[];
  mock?: boolean;
}

export interface FundListItem {
  code: string;
  name: string;
  type: '股票型' | '混合型' | '指数型' | '债券型' | '货币型';
  tags: string[];
  netValue: string;
  netDate: string;
  returns: {
    '近6月': string;
    '今年以来': string;
    '近1年': string;
    '近3年': string;
    '近5年': string;
  };
  sharpe: string;
  starRating?: string;
  riskLevel?: string;
  mock?: boolean;
}

export interface WatchlistFundItem {
  code: string;
  name: string;
  unitNav: string;
  dayChange: string;
  dayChangeUp: boolean;
  category?: string;
}

export interface NavActions {
  navigate: (pageId: PageId, params?: RouteEntry['params']) => void;
  replace: (pageId: PageId, params?: RouteEntry['params']) => void;
  goBack: () => void;
  triggerLoginGate: (reason: string) => void;
  showToast: (message: string, variant?: 'default' | 'unverified' | 'safety') => void;
  isLoggedIn: boolean;
  userName: string | null;
  loginSuccess: (name?: string) => void;
  logout: () => void;
  watchlist: WatchlistFundItem[];
  isInWatchlist: (code: string) => boolean;
  toggleWatchlist: (item: WatchlistFundItem) => boolean;
  importHoldingsToWatchlist: () => void;
}
