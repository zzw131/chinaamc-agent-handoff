import React, { useState } from 'react';
import { ChevronRight, MessageSquareText, ThumbsUp, X } from 'lucide-react';
import { NavActions } from '../types';
import { BottomNavBar } from '../components/AppChrome';
import xiaoxiaAvatar from '../assets/images/manager_live_avatar_1_1796020411248.webp';
import managerMaleAvatar from '../assets/images/manager_live_avatar_2_1796020411698.webp';
import managerFemaleAvatar from '../assets/images/manager_live_avatar_3_1796020413849.webp';
import managerYoungMaleAvatar from '../assets/images/manager_avatar_male_young_1796021861522.webp';
import managerStudioFemaleAvatar from '../assets/images/manager_avatar_female_studio_1796021861995.webp';

const QA_CATEGORIES = ['新能源', '消费', '医药', '精选', '科技', '红利', '半导体', '更多'] as const;

interface RecommendedManager {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
}

const RECOMMENDED_MANAGERS: RecommendedManager[] = [
  { id: 'rm-1', name: '金安达', avatar: managerYoungMaleAvatar, verified: true },
  { id: 'rm-2', name: '司帆', avatar: managerMaleAvatar, verified: true },
  { id: 'rm-3', name: '汤明真', avatar: managerYoungMaleAvatar, verified: true },
  { id: 'rm-4', name: '徐恒', avatar: managerMaleAvatar, verified: false },
  { id: 'rm-5', name: '郭琨研', avatar: managerStudioFemaleAvatar, verified: false },
  { id: 'rm-6', name: '王欣薇', avatar: managerFemaleAvatar, verified: true },
];

interface FollowedFeedPost {
  id: string;
  author: string;
  tag: string;
  dept: string;
  avatar: string;
  date: string;
  title: string;
  preview: string;
  fullText: string;
  comments: number;
  likes: number;
}

const FOLLOWED_FEED_POSTS: FollowedFeedPost[] = [
  {
    id: 'fp-1',
    author: '赵宗庭',
    tag: '我的基金经理',
    dept: '华夏基金数量投资部...',
    avatar: managerMaleAvatar,
    date: '2026年07月06日',
    title: '半导体行情持续上涨，还能上车吗？',
    preview:
      '2026年上半年，半导体行业在AI驱动下演绎出极致的“冰与火之歌”。AI算力全链条（算力芯片、高端存储、先进封装）量价齐升，订单爆满，夯实的基',
    fullText:
      '2026年上半年，半导体行业在AI驱动下演绎出极致的“冰与火之歌”。AI算力全链条（算力芯片、高端存储、先进封装）量价齐升，订单爆满，夯实的基本面为板块提供了较强的业绩支撑。对于中长期投资者而言，可结合估值分位采取分批定投方式平滑短期波动。',
    comments: 0,
    likes: 12,
  },
  {
    id: 'fp-2',
    author: '赵宗庭',
    tag: '我的基金经理',
    dept: '华夏基金数量投资部...',
    avatar: managerMaleAvatar,
    date: '2026年07月01日',
    title: '【市场观点】AI算力爆发，“韬定律”重构芯片国产替代',
    preview:
      '大家好，我是华夏国证半导体芯片ETF联接基金经理赵宗庭，和大家分享下近期市场观点，并分享一下最新的定投扣款截图。截至2026.6.25，我已定',
    fullText:
      '大家好，我是华夏国证半导体芯片ETF联接基金经理赵宗庭，和大家分享下近期市场观点，并分享一下最新的定投扣款截图。截至2026.6.25，我已定投满36期，始终坚持与持有人共进退。国产算力芯片与晶圆制造设备在推理集群落地浪潮下正迎来结构性加速期。',
    comments: 10,
    likes: 81,
  },
  {
    id: 'fp-3',
    author: '赵宗庭',
    tag: '我的基金经理',
    dept: '华夏基金数量投资部...',
    avatar: managerMaleAvatar,
    date: '2026年05月28日',
    title: '【市场观点】AI与国产替代双轮驱动，半导体景气度持续攀升',
    preview:
      '近期海内外大厂资本开支指引持续上修，高端算力芯片与HBM存储供需紧平衡，叠加国内晶圆厂扩产周期推进，半导体产业链核心环节订单能见度明',
    fullText:
      '近期海内外大厂资本开支指引持续上修，高端算力芯片与HBM存储供需紧平衡，叠加国内晶圆厂扩产周期推进，半导体产业链核心环节订单能见度明显改善，行业整体步入新一轮景气上行通道。',
    comments: 6,
    likes: 43,
  },
];

interface QaItem {
  id: string;
  category: string;
  question: string;
  answerPreview: string;
  answerFull: string;
  managerName: string;
  avatar: string;
  date: string;
  likes: number;
}

const QA_LIST: QaItem[] = [
  {
    id: 'qa-1',
    category: '新能源',
    question: '新能源行业近期有哪些新变化？未来的增长动力主要来自哪里？',
    answerPreview:
      '2026年三季度，新能源行业呈现出总量平稳、结构分化的特点。国内汽车消费受到前期需求释放、补贴退坡等因素影响，乘用车销量同比承压。但结构性亮点依...',
    answerFull:
      '2026年三季度，新能源行业呈现出总量平稳、结构分化的特点。国内汽车消费受到前期需求释放、补贴退坡等因素影响，乘用车销量同比承压。但结构性亮点依然突出：海外储能装机高增、固态电池中试加速以及高阶智驾渗透率提升正成为下一阶段的核心增长动力。',
    managerName: '杨宇',
    avatar: managerMaleAvatar,
    date: '2026/11/06',
    likes: 7,
  },
  {
    id: 'qa-2',
    category: '科技',
    question: '国产算力与AI应用进入落地期，现阶段应该更关注硬件还是软件？',
    answerPreview:
      '从产业节奏看，基础设施层的算力与光通信业绩兑现度依然领先，同时推理成本快速下降正推动垂类Agent应用加速商业化，建议均衡把握产业链核心环节...',
    answerFull:
      '从产业节奏看，基础设施层的算力与光通信业绩兑现度依然领先，同时推理成本快速下降正推动垂类Agent应用加速商业化，建议均衡把握产业链核心环节，重点跟踪资本开支与单Token产出效率指标。',
    managerName: '周克平',
    avatar: managerYoungMaleAvatar,
    date: '2026/11/14',
    likes: 19,
  },
  {
    id: 'qa-3',
    category: '红利',
    question: '当前利率环境下，红利低波策略是否仍具长期底仓配置价值？',
    answerPreview:
      '在无风险利率维持低位、险资等中长期资金持续入市的背景下，高股息、现金流稳健的优质资产具备较强防御属性，适合作为组合的压舱石分批配置...',
    answerFull:
      '在无风险利率维持低位、险资等中长期资金持续入市的背景下，高股息、现金流稳健的优质资产具备较强防御属性，适合作为组合的压舱石分批配置，并与科技成长板块形成良好互补。',
    managerName: '林晓雯',
    avatar: managerStudioFemaleAvatar,
    date: '2026/11/18',
    likes: 14,
  },
  {
    id: 'qa-4',
    category: '半导体',
    question: '半导体材料与设备板块近期涨幅明显，后续景气度能否持续？',
    answerPreview:
      '晶圆厂扩产周期叠加先进制程自主可控需求，使国产设备与关键材料订单能见度持续提升。短期波动难免，建议结合估值分位采用定投方式平滑成本...',
    answerFull:
      '晶圆厂扩产周期叠加先进制程自主可控需求，使国产设备与关键材料订单能见度持续提升。短期波动难免，建议结合估值分位采用定投方式平滑成本，聚焦研发壁垒高、验证进展快的龙头企业。',
    managerName: '杨宇',
    avatar: managerMaleAvatar,
    date: '2026/11/22',
    likes: 26,
  },
];

interface FeedPost {
  id: string;
  author: string;
  subtitle: string;
  avatar: string;
  date: string;
  title: string;
  relatedIndexName: string;
  relatedIndexCode: string;
  excerpt: string;
  fullText: string;
}

const MANAGER_FEED_POSTS: FeedPost[] = [
  {
    id: 'post-1',
    author: '小夏',
    subtitle: '华夏基金服务号',
    avatar: xiaoxiaAvatar,
    date: '2026年11月20日',
    title: '【市场热点】国产AI产业比拼或走向“Token产出效率”',
    relatedIndexName: 'CS人工智能',
    relatedIndexCode: '930851.CSI',
    excerpt: '伴随Agent智能体规模化落地，AI产业竞争逻辑正从单纯的算力堆叠转向单位成本下的Token产出效率...',
    fullText:
      '伴随Agent智能体规模化落地，AI产业竞争逻辑正从单纯的算力堆叠转向单位成本下的Token产出效率。国产大模型与算力芯片在推理优化、MoE稀疏架构及云端协同部署方面持续突破，带动上游云计算与半导体设备环节迎来新一轮景气共振。',
  },
  {
    id: 'post-2',
    author: '杨宇',
    subtitle: '华夏新能源车龙头基金经理',
    avatar: managerMaleAvatar,
    date: '2026年11月18日',
    title: '【深度观察】半导体材料设备国产替代进入加速兑现期',
    relatedIndexName: '科创半导体材料设备',
    relatedIndexCode: '950125.CSI',
    excerpt: '国内晶圆代工产线资本开支保持韧性，刻蚀、薄膜沉积及关键光刻材料国产化率稳步攀升...',
    fullText:
      '国内晶圆代工产线资本开支保持韧性，刻蚀、薄膜沉积及关键光刻材料国产化率稳步攀升。从三季报财务数据来看，板块头部企业合同负债与研发投入同步创新高，具备中长期成长确定性。',
  },
  {
    id: 'post-3',
    author: '林晓雯',
    subtitle: '华夏红利低波ETF联接基金经理',
    avatar: managerFemaleAvatar,
    date: '2026年11月15日',
    title: '【配置笔记】震荡市如何搭建“核心红利 + 成长卫星”组合',
    relatedIndexName: '上证指数',
    relatedIndexCode: '000001.SH',
    excerpt: '面对行业轮动加快的市场环境，单纯押注单一赛道容易放大净值波动，哑铃型配置思路值得参考...',
    fullText:
      '面对行业轮动加快的市场环境，单纯押注单一赛道容易放大净值波动，哑铃型配置思路值得参考：左侧以低估值高股息宽基与红利低波产品打底，右侧配置半导体、机器人等硬科技主题把握弹性机会。',
  },
];

export const ManagerTalkPage: React.FC<{ nav: NavActions }> = ({ nav }) => {
  const [topTab, setTopTab] = useState<'关注' | '全部'>('全部');
  const [showRecommendBar, setShowRecommendBar] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('新能源');
  const [expandedQaIds, setExpandedQaIds] = useState<Record<string, boolean>>({});
  const [likedQaIds, setLikedQaIds] = useState<Record<string, boolean>>({});
  const [qaLikeBurst, setQaLikeBurst] = useState<Record<string, number>>({});
  const [followedAuthors, setFollowedAuthors] = useState<Record<string, boolean>>({});
  const [expandedPostIds, setExpandedPostIds] = useState<Record<string, boolean>>({});
  const [likedFollowPostIds, setLikedFollowPostIds] = useState<Record<string, boolean>>({});
  const [showMoreQa, setShowMoreQa] = useState(false);

  const primaryQa =
    QA_LIST.find((q) => q.category === activeCategory) || QA_LIST[0];
  const visibleQaList = showMoreQa
    ? [primaryQa, ...QA_LIST.filter((q) => q.id !== primaryQa.id).slice(0, 1)]
    : [primaryQa];

  return (
    <div className="relative h-full w-full flex flex-col bg-[#F6F7F9] overflow-hidden">
      {/* Top 2-Tab Header: 关注 | 全部 */}
      <header className="sticky top-0 z-30 h-[46px] bg-white px-4 flex items-center justify-center gap-8 border-b border-[#F2F3F5] shrink-0">
        {(['关注', '全部'] as const).map((tab) => {
          const active = topTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setTopTab(tab)}
              className={`relative h-full flex items-center text-[16.5px] cursor-pointer transition-colors ${
                active ? 'text-[#1A1B1E] font-semibold' : 'text-[#8C9098] font-normal'
              }`}
            >
              <span>{tab}</span>
              {active && (
                <span className="absolute bottom-[4px] left-1/2 -translate-x-1/2 w-[26px] h-[3px] rounded-full bg-[#E52831]" />
              )}
            </button>
          );
        })}
      </header>

      {/* Main Feed Scroll Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-4">
        {topTab === '关注' ? (
          <div>
            {/* Recommended Fund Managers Strip (1:1 Reference Image 1) */}
            {showRecommendBar && (
              <div
                className="relative flex items-stretch border-b border-[#EFECE6]"
                style={{
                  background:
                    'linear-gradient(90deg, #F4EFE6 0%, #FDFBF7 24%, #FFFFFF 100%)',
                }}
              >
                {/* Left Vertical 推荐 Tag */}
                <div className="w-[24px] shrink-0 bg-[#EFE9DF] flex flex-col items-center justify-center text-[10.5px] text-[#9A856D] leading-[1.25] font-medium select-none">
                  <span>推</span>
                  <span>荐</span>
                </div>

                {/* Scrollable Manager Avatars */}
                <div className="flex-1 overflow-x-auto no-scrollbar py-2.5 pl-2.5 pr-8 flex items-center gap-3.5">
                  {RECOMMENDED_MANAGERS.map((mgr) => {
                    const isFollowing = !!followedAuthors[mgr.name];
                    return (
                      <button
                        key={mgr.id}
                        type="button"
                        onClick={() => {
                          setFollowedAuthors((prev) => ({
                            ...prev,
                            [mgr.name]: !prev[mgr.name],
                          }));
                          nav.showToast(
                            isFollowing
                              ? `已取消关注基金经理「${mgr.name}」`
                              : `已关注基金经理「${mgr.name}」`,
                            'default'
                          );
                        }}
                        className="flex flex-col items-center gap-1 shrink-0 active:scale-95 transition-transform cursor-pointer"
                      >
                        <div className="relative w-[38px] h-[38px]">
                          <img
                            src={mgr.avatar}
                            alt={mgr.name}
                            referrerPolicy="no-referrer"
                            className={`w-[38px] h-[38px] rounded-full object-cover bg-[#ECEEF2] ${
                              isFollowing ? 'ring-2 ring-[#E52831]' : 'ring-1 ring-black/5'
                            }`}
                          />
                          {mgr.verified && (
                            <span className="absolute right-0 bottom-0 w-[12px] h-[12px] rounded-full bg-[#3A82F6] text-white text-[7px] font-bold flex items-center justify-center border border-white">
                              V
                            </span>
                          )}
                        </div>
                        <span className="text-[11.5px] text-[#222429] whitespace-nowrap leading-none">
                          {mgr.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Close Button */}
                <button
                  type="button"
                  onClick={() => setShowRecommendBar(false)}
                  aria-label="收起推荐基金经理"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-[18px] h-[18px] rounded-full bg-[#DCDFE4]/90 text-white flex items-center justify-center cursor-pointer active:opacity-75"
                >
                  <X className="w-3 h-3" strokeWidth={2.2} />
                </button>
              </div>
            )}

            {/* Followed Feed Cards (Inset rounded cards consistent with 全部 tab) */}
            <div className="mt-3 space-y-2.5">
              {FOLLOWED_FEED_POSTS.map((post) => {
                const isExpanded = !!expandedPostIds[post.id];
                const isLiked = !!likedFollowPostIds[post.id];
                return (
                  <article
                    key={post.id}
                    className="mx-3.5 rounded-[12px] bg-white px-3.5 pt-3.5 pb-1 shadow-[0_2px_10px_rgba(0,0,0,0.025)]"
                  >
                    {/* Author Row */}
                    <div
                      onClick={() => nav.navigate('MANAGER_PROFILE', { managerName: post.author })}
                      className="flex items-center gap-2.5 cursor-pointer"
                    >
                      <div className="relative w-[42px] h-[42px] shrink-0">
                        <img
                          src={post.avatar}
                          alt={post.author}
                          referrerPolicy="no-referrer"
                          className="w-[42px] h-[42px] rounded-full object-cover bg-[#ECEEF2]"
                        />
                        <span className="absolute right-0 bottom-0 w-[14px] h-[14px] rounded-full bg-[#2E82F6] text-white text-[8px] font-bold flex items-center justify-center border-[1.5px] border-white">
                          V
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[15.5px] font-medium text-[#1A1B1E] leading-tight">
                            {post.author}
                          </span>
                          <span className="px-1.5 py-[2px] rounded-[4px] bg-[#F7F1EA] text-[#B68959] text-[10.5px] leading-none">
                            {post.tag}
                          </span>
                        </div>
                        <div className="mt-1 text-[11.5px] text-[#9FA2A9] flex items-center gap-2 truncate">
                          <span className="font-num shrink-0">{post.date}</span>
                          <span className="truncate">{post.dept}</span>
                        </div>
                      </div>
                    </div>

                    {/* Post Title */}
                    <h3 className="mt-3 text-[16px] font-semibold text-[#1A1B1E] leading-[1.45]">
                      {post.title}
                    </h3>

                    {/* Post Excerpt with Inline Fade + 全文 Button */}
                    <div className="mt-2 relative text-[14px] text-[#2D3036] leading-[1.62]">
                      {isExpanded ? (
                        <p>
                          {post.fullText}{' '}
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedPostIds((prev) => ({
                                ...prev,
                                [post.id]: false,
                              }))
                            }
                            className="text-[#2E7BF6] text-[13.5px] cursor-pointer"
                          >
                            收起
                          </button>
                        </p>
                      ) : (
                        <p className="relative">
                          <span>{post.preview}</span>
                          <span className="inline-flex items-center pl-1 bg-gradient-to-r from-white/50 via-white to-white">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedPostIds((prev) => ({
                                  ...prev,
                                  [post.id]: true,
                                }))
                              }
                              className="text-[#2E7BF6] text-[13.5px] cursor-pointer"
                            >
                              全文
                            </button>
                          </span>
                        </p>
                      )}
                    </div>

                    {/* Footer Action Bar: Comment | Like */}
                    <div className="mt-3 border-t border-[#F3F4F6] grid grid-cols-2 py-2.5 text-[12.5px] text-[#666A73]">
                      <button
                        type="button"
                        onClick={() =>
                          nav.navigate('ARTICLE_DETAIL', {
                            articleTitle: post.title,
                            articleAuthor: post.author,
                          })
                        }
                        className="flex items-center justify-center gap-1.5 cursor-pointer active:opacity-70"
                      >
                        <MessageSquareText className="w-[15px] h-[15px]" strokeWidth={1.6} />
                        <span className="font-num">{post.comments}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setLikedFollowPostIds((prev) => ({
                            ...prev,
                            [post.id]: !prev[post.id],
                          }))
                        }
                        className={`flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                          isLiked ? 'text-[#E52831]' : 'text-[#666A73]'
                        }`}
                      >
                        <ThumbsUp className="w-[15px] h-[15px]" strokeWidth={1.6} />
                        <span className="font-num">{post.likes + (isLiked ? 1 : 0)}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          <>
            <section className="px-3.5 pt-4">
              {/* Section Title: 基金经理在回答 */}
              <div className="flex items-center justify-between">
                <h2 className="text-[17px] font-semibold text-[#1A1B1E] tracking-tight">
                  基金经理在回答
                </h2>
                <button
                  type="button"
                  onClick={() => setShowMoreQa((v) => !v)}
                  className="flex items-center gap-0.5 text-[12px] text-[#8E9198] cursor-pointer active:opacity-70"
                >
                  <span>查看全部</span>
                  <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
              </div>

              {/* Warm Cream Highlight Banner */}
              <div className="mt-2.5 rounded-[6px] bg-[#FFF9EB] px-3 py-2 text-[12px] text-[#A2742B]">
                精选基金经理每日在讨论区回答的优质问题。
              </div>

              {/* Q&A White Card */}
              <div className="mt-2.5 rounded-[12px] bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.025)]">
                {/* 4x2 Category Filter Grid */}
                <div className="grid grid-cols-4 gap-2">
                  {QA_CATEGORIES.map((cat) => {
                    const active = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveCategory(cat)}
                        className={`py-[6px] rounded-[6px] text-[12.5px] transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FDF0F0] text-[#E13B35] font-medium'
                            : 'bg-[#F5F6F8] text-[#5C5F66] font-normal'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Question & Answer Items */}
                <div className="mt-4 divide-y divide-[#F2F3F5]">
                  {visibleQaList.map((qa) => {
                    const isExpanded = !!expandedQaIds[qa.id];
                    const isLiked = !!likedQaIds[qa.id];
                    return (
                      <div key={qa.id} className="first:pt-0 pt-3.5 pb-3 last:pb-0">
                        <h3
                          onClick={() =>
                            nav.navigate('QA_DETAIL', {
                              qaQuestion: qa.question,
                              qaManager: qa.managerName,
                            })
                          }
                          className="text-[15.5px] font-medium text-[#1A1B1E] leading-[1.45] cursor-pointer"
                        >
                          {qa.question}
                        </h3>

                        <div className="mt-2.5 rounded-[8px] bg-[#F7F8FA] p-3">
                          <div className="text-[12.5px] text-[#7A7E86] leading-[1.6]">
                            <span className="inline-flex items-center justify-center w-[15px] h-[15px] rounded-[3px] bg-[#DF3731] text-white text-[9.5px] font-medium mr-1.5 align-text-bottom">
                              答
                            </span>
                            <span>{isExpanded ? qa.answerFull : qa.answerPreview}</span>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedQaIds((prev) => ({ ...prev, [qa.id]: !prev[qa.id] }))
                              }
                              className="ml-1 text-[#3B7BF2] text-[12px] cursor-pointer"
                            >
                              {isExpanded ? '收起' : '展开'}
                            </button>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            <div
                              onClick={() =>
                                nav.navigate('MANAGER_PROFILE', { managerName: qa.managerName })
                              }
                              className="flex items-center gap-2 cursor-pointer"
                            >
                              <div className="relative w-[22px] h-[22px] shrink-0">
                                <img
                                  src={qa.avatar}
                                  alt={qa.managerName}
                                  referrerPolicy="no-referrer"
                                  className="w-[22px] h-[22px] rounded-full object-cover"
                                />
                                <span className="absolute -right-0.5 -bottom-0.5 w-[10px] h-[10px] rounded-full bg-[#3A82F6] text-white text-[6.5px] font-bold flex items-center justify-center border border-white">
                                  V
                                </span>
                              </div>
                              <span className="text-[12px] text-[#1D1E22] font-normal">
                                {qa.managerName}
                              </span>
                              <span className="font-num text-[11.5px] text-[#9FA2A9]">
                                {qa.date}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const nextLiked = !likedQaIds[qa.id];
                                setLikedQaIds((prev) => ({ ...prev, [qa.id]: nextLiked }));
                                if (nextLiked) {
                                  setQaLikeBurst((prev) => ({
                                    ...prev,
                                    [qa.id]: (prev[qa.id] || 0) + 1,
                                  }));
                                }
                              }}
                              className={`relative flex items-center gap-1 font-num text-[12px] cursor-pointer transition-colors active:scale-95 ${
                                isLiked ? 'text-[#E52831]' : 'text-[#8E9198]'
                              }`}
                            >
                              <span
                                key={isLiked ? `cnt-${qaLikeBurst[qa.id] || 0}` : 'cnt-off'}
                                className={isLiked && qaLikeBurst[qa.id] ? 'like-count-bump font-medium' : ''}
                              >
                                {qa.likes + (isLiked ? 1 : 0)}
                              </span>
                              <span className="relative inline-flex items-center justify-center w-[16px] h-[16px]">
                                {isLiked && qaLikeBurst[qa.id] ? (
                                  <span
                                    key={`burst-${qaLikeBurst[qa.id]}`}
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                                  >
                                    <span className="like-burst-ring absolute w-[16px] h-[16px] rounded-full border-[1.5px] border-[#E52831]" />
                                    {[0, 60, 120, 180, 240, 300].map((angle, idx) => (
                                      <span
                                        key={angle}
                                        className={`like-spark-dot absolute w-[3.5px] h-[3.5px] rounded-full ${
                                          idx % 2 === 0 ? 'bg-[#E52831]' : 'bg-[#FF9F43]'
                                        }`}
                                        style={
                                          {
                                            '--spark-angle': `${angle}deg`,
                                          } as React.CSSProperties
                                        }
                                      />
                                    ))}
                                    <span className="like-plus-one absolute -top-[4px] left-1/2 text-[10px] font-bold text-[#E52831] leading-none whitespace-nowrap">
                                      +1
                                    </span>
                                  </span>
                                ) : null}
                                <ThumbsUp
                                  key={isLiked ? `thumb-${qaLikeBurst[qa.id] || 0}` : 'thumb-off'}
                                  className={`w-3.5 h-3.5 transition-colors ${
                                    isLiked
                                      ? 'fill-[#E52831] text-[#E52831] like-thumb-pop'
                                      : ''
                                  }`}
                                  strokeWidth={1.6}
                                />
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setShowMoreQa((v) => !v)}
                  className="mt-3 pt-2.5 border-t border-[#F4F5F7] w-full text-center text-[12.5px] text-[#7A7E86] cursor-pointer active:opacity-70"
                >
                  {showMoreQa ? '收起更多' : '查看更多'}
                </button>
              </div>
            </section>

            {/* Section 2: 基金经理说 Feed */}
            <section className="mt-4">
              <div className="px-3.5 mb-2.5">
                <h2 className="text-[17px] font-semibold text-[#1A1B1E] tracking-tight">
                  基金经理说
                </h2>
              </div>

              <div className="space-y-2.5">
                {MANAGER_FEED_POSTS.map((post) => {
                  const isFollowed = !!followedAuthors[post.author];
                  const isExpanded = !!expandedPostIds[post.id];
                  return (
                    <article
                      key={post.id}
                      className="mx-3.5 rounded-[12px] bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.025)]"
                    >
                      {/* Author Row */}
                      <div className="flex items-center justify-between gap-2">
                        <div
                          onClick={() =>
                            nav.navigate('MANAGER_PROFILE', { managerName: post.author })
                          }
                          className="flex items-center gap-2.5 min-w-0 cursor-pointer"
                        >
                          <div className="relative w-[42px] h-[42px] shrink-0">
                            <img
                              src={post.avatar}
                              alt={post.author}
                              referrerPolicy="no-referrer"
                              className="w-[42px] h-[42px] rounded-full object-cover"
                            />
                            <span className="absolute right-0 bottom-0 w-[14px] h-[14px] rounded-full bg-[#2E82F6] text-white text-[8px] font-bold flex items-center justify-center border-[1.5px] border-white">
                              V
                            </span>
                          </div>
                          <div className="min-w-0">
                            <div className="text-[15px] font-medium text-[#1A1B1E] leading-tight">
                              {post.author}
                            </div>
                            <div className="mt-1 text-[11.5px] text-[#9FA2A9] flex items-center gap-2 truncate">
                              <span className="font-num">{post.date}</span>
                              <span className="truncate">{post.subtitle}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setFollowedAuthors((prev) => ({
                              ...prev,
                              [post.author]: !prev[post.author],
                            }));
                            nav.showToast(
                              isFollowed ? `已取消关注「${post.author}」` : `已关注「${post.author}」`,
                              'default'
                            );
                          }}
                          className={`px-4 py-[4.5px] rounded-full text-[12.5px] shrink-0 transition-colors cursor-pointer ${
                            isFollowed
                              ? 'bg-[#F4F5F7] text-[#7A7E86] border border-transparent'
                              : 'bg-white text-[#E13B35] border border-[#ECABA9]'
                          }`}
                        >
                          {isFollowed ? '已关注' : '关注'}
                        </button>
                      </div>

                      {/* Article Headline */}
                      <h3
                        onClick={() =>
                          nav.navigate('ARTICLE_DETAIL', {
                            articleTitle: post.title,
                            articleAuthor: post.author,
                          })
                        }
                        className="mt-3 text-[16px] font-medium text-[#1A1B1E] leading-[1.45] cursor-pointer"
                      >
                        {post.title}
                      </h3>

                      {/* Related Index Link */}
                      <div className="mt-2.5 flex items-center gap-1.5 text-[13.5px]">
                        <span className="text-[#1D1E22] font-medium">相关指数：</span>
                        <span className="text-[#33363F]">{post.relatedIndexName}</span>
                        <button
                          type="button"
                          onClick={() => nav.navigate('P0022', { indexCode: post.relatedIndexCode })}
                          className="text-[#2E7BF6] ml-1 cursor-pointer active:opacity-75"
                        >
                          点击查看&gt;
                        </button>
                      </div>

                      {/* Body Preview / Full Text */}
                      <p className="mt-2.5 text-[14px] text-[#4C4E54] leading-[1.6]">
                        {isExpanded ? post.fullText : post.excerpt}{' '}
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedPostIds((prev) => ({
                              ...prev,
                              [post.id]: !prev[post.id],
                            }))
                          }
                          className="text-[#2E7BF6] font-normal cursor-pointer"
                        >
                          {isExpanded ? '收起' : '全文'}
                        </button>
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>

      <BottomNavBar activePage="MANAGER_TALK" nav={nav} />
    </div>
  );
};
