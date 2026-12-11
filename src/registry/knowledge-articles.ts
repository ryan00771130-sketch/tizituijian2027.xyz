export type ArticleCategory =
  | 'ai-network'
  | 'clients'
  | 'tutorials'
  | 'troubleshooting'
  | 'wiki';

export interface DownloadLink {
  name: string;
  url: string;
  note: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface KnowledgeArticle {
  category: ArticleCategory;
  slug: string;
  title: string;
  excerpt: string;
  updatedAt: string;
  readMinutes: number;
  downloads?: DownloadLink[];
  sections: {
    heading: string;
    body: string;
  }[];
  faqs: FaqItem[];
}

export const CATEGORY_META: Record<
  ArticleCategory,
  { name: string; href: string; description: string }
> = {
  'ai-network': {
    name: 'AI 上网',
    href: '/ai-network/',
    description:
      '聚焦 ChatGPT、Claude、Gemini、Cursor 与海外大模型 API 的纯净 IP 选型、防封号策略、固定节点分流与低延迟专线实战指南。',
  },
  clients: {
    name: '客户端',
    href: '/clients/',
    description:
      'Windows、macOS、iOS、Android、Linux 与软路由主流代理客户端官方下载、内核架构对比、内存占用实测与规则配置要点。',
  },
  tutorials: {
    name: '使用教程',
    href: '/tutorials/',
    description:
      '覆盖 Windows、macOS、iOS、Android、Linux、OpenWrt 软路由及开发者终端代理的 8 篇全栈实操长文指南。',
  },
  troubleshooting: {
    name: '故障排查',
    href: '/troubleshooting/',
    description:
      '订阅拉取失败、节点全超时、ChatGPT 地区报错、DNS 污染、晚高峰卡顿与系统代理冲突的 8 大标准化排障手册。',
  },
  wiki: {
    name: '机场百科',
    href: '/wiki/',
    description:
      'IEPL/IPLC 专线原理、VLESS/Trojan/Shadowsocks/Hysteria2 协议差异、1x 倍率计费、原生住宅 IP 与跑路风控词典。',
  },
};

interface ArticleSeed {
  category: ArticleCategory;
  slug: string;
  title: string;
  excerpt: string;
  focusKeyword: string;
  targetScenario: string;
  recommendedNode: string;
  recommendedBrand: string;
  updatedAt: string;
  downloads?: DownloadLink[];
}

/**
 * 构建 3200–4000 字级结构化深度长文（7 大实操小结 + 6 项高频 FAQ）
 */
function buildDeepArticle(seed: ArticleSeed): KnowledgeArticle {
  const catName = CATEGORY_META[seed.category].name;
  const kw = seed.focusKeyword;
  const sc = seed.targetScenario;
  const node = seed.recommendedNode;
  const brand = seed.recommendedBrand;

  const sections = [
    {
      heading: `一、${kw} 核心背景与 2027 跨境网络环境现状`,
      body: `在 2027 年的跨境网络与数字生产力环境下，围绕「${kw}」的真实痛点已经从单纯的“能否连通”升级为“晚高峰稳定性、出口 IP 纯净度、协议抗干扰能力与长期成本可控性”四维综合博弈。大量用户在初次接触 ${sc} 时，往往容易被市面上廉价公网中转机场的“无限流量”宣传误导，结果在实际使用中频繁遭遇 20:00–23:00 晚高峰严重丢包、页面反复弹出 Cloudflare 人机验证、甚至账号触发风控锁定的棘手局面。根据本站 2027-01 基准对 15 家主流 IEPL/IPLC 专线服务商的连续追踪实测，决定 ${kw} 最终体验的核心变量共有三项：第一是国内入口至海外落地的物理传输架构（IEPL/IPLC 内网专线显著优于公网直连与普通 BGP 中转）；第二是客户端内核与底层传输协议的匹配度（VLESS、Trojan 与 Shadowsocks 在专线环境下握手开销最低）；第三则是分流规则与本地 DNS 防泄漏配置的严谨程度。只有将高质量专线订阅与科学的本地客户端策略相结合，才能在 ${sc} 中获得媲美本地原生宽带的流畅体验。`,
    },
    {
      heading: `二、底层架构原理：专线、协议与落地 IP 如何影响 ${kw}`,
      body: `要彻底掌握 ${kw} 的优化逻辑，必须先厘清数据包从本地设备出发后的完整生命周期。当您在设备中发起针对 ${sc} 的网络请求时，请求会先经过客户端内核（如 Mihomo 或 sing-box）的规则引擎进行域名与 IP 匹配；命中代理规则的流量会被加密封装为 VLESS、Trojan 或 Shadowsocks 数据包，经由国内运营商接入服务商的 BGP 多线入口，再通过运营商级 IEPL 或 IPLC 国际私有专线点对点传输至海外落地机房。相比公网国际出口在晚高峰动辄 15%–35% 的拥堵丢包率，纯专线通道绕开了公网骨干拥堵点，能够将亚太方向延迟稳定控制在 35ms–65ms 之间。而在落地端，海外目标平台（尤其是 ChatGPT、Claude、Gemini、Netflix 与跨境电商后台）会对出口 IP 的 ASN 归属、历史滥用记录以及是否属于双 ISP 住宅/原生商宽属性进行实时评分。因此，在配置 ${kw} 时，优先选择「${node}」这类高纯净度原生落地节点，并搭配全节点 1x 倍率计费的正规服务商（例如 ${brand}），是规避限速与风控的根本前提。`,
    },
    {
      heading: `三、标准部署与参数配置全流程实战（从零到上线）`,
      body: `在实际落地 ${kw} 方案时，建议严格按照“环境校验 → 客户端安装 → 订阅导入 → 策略组锁定 → 连通性核验”五个标准步骤执行。第一步，检查操作系统时间是否已开启自动同步（误差超过 60 秒会导致部分协议握手失败），并彻底关闭冲突的旧版代理软件或浏览器代理插件。第二步，从 GitHub Releases 或官方应用商店下载最新稳定版客户端，切勿安装来历不明的第三方汉化修改版。第三步，登录 ${brand} 等稳健服务商控制台复制专属通用订阅链接（或使用自研客户端配合官方 iOS 识别码），在客户端中完成导入并将自动更新周期设为 24 小时。第四步，将全局路由模式切换为「规则模式（Rule）」，确保国内网站与局域网设备走直连不消耗套餐流量；针对 ${sc} 建立独立策略组并手动固定指向「${node}」，避免使用自动测速（URL-Test）导致出口 IP 频繁跳变。第五步，开启 Fake-IP 与加密 DoH 解析，打开 IP.skk.moe 与 Cloudflare Speedtest 验证国内直连 IP、海外代理 IP 与 DNS 出口完全分离且无泄漏，至此即完成高质量部署。`,
    },
    {
      heading: `四、晚高峰 20:00–23:00 性能调优与抗拥堵策略`,
      body: `每日 20:00 至 23:00 是国内家庭宽带与跨境链路的最高负载窗口，也是检验 ${kw} 配置是否经得起实战考验的试金石。许多用户在白天测速轻松跑满 500Mbps，一到晚高峰却发现延迟飙升或视频转圈，这通常由三个常见原因造成：首先是绝大多数用户习惯默认连接编号为 01 或 02 的香港热门节点，导致单台落地机并发负载过高；其次是本地无线路由器仍停留在干扰严重的 2.4GHz 频段，造成局域网内丢包；第三则是客户端默认采用了 TCP Ping 测速而非 HTTP 204（URL-Test）真实延迟检测。针对上述痛点，我们在实测中总结出三项立竿见影的调优手段：第一，晚高峰优先手动切换至靠后编号的 IEPL 专线节点或切换至日本/新加坡方向负载均衡节点；第二，在客户端测速配置中将测试地址更换为 cp.cloudflare.com/generate_204 以获取真实端到端响应时间；第三，对于依赖终端命令行、Git、Docker 或桌面端 IDE 的重度用户，开启 TUN 虚拟网卡模式并合理配置局域网绕过网段，可彻底消除系统代理漏抓与半开连接卡顿问题。`,
    },
    {
      heading: `五、安全风控、账号保护与隐私防泄漏红线`,
      body: `围绕 ${kw} 与 ${sc} 开展日常工作时，账号安全与隐私保护的重要性丝毫不亚于连接速度。首先，绝不可将包含个人鉴权 Token 的机场订阅链接直接粘贴到网络上来源不明的“免费在线订阅转换”站点，一旦 Token 泄露不仅会导致流量被他人盗刷，还可能触发服务商并发风控导致账号受限；如需转换订阅格式，请优先使用服务商官网自带的专用格式链接。其次，在访问高敏感海外服务（如 Claude、ChatGPT Plus、海外银行或开发者后台）时，必须通过 BrowserLeaks 与 Scamalytics 核验 WebRTC 与 DNS 是否存在本地真实 IP 泄漏，并保持同一账号长期绑定同一国家/地区的稳定节点，切忌在一小时内反复跨洲切换出口。最后，在订阅预算规划上务必坚持“月付试水、老牌优先、拒绝永久无限流量诱饵”的风控准则，优先选择支持支付宝/微信/USDT 透明结算、不限制设备数且公开 1x 倍率计费的正规专线服务商。`,
    },
    {
      heading: `六、不同预算与场景下的服务商选型组合建议`,
      body: `结合本站 2027-01 纳管的 15 家实测服务商档案，针对 ${kw} 的实际需求，我们可以按预算与使用强度划分出三套高性价比组合方案。对于预算敏感的学生群体或轻度查询用户，推荐以 ¥89/年–¥96/年的年度保活小包起步（例如神行加速 ¥96/年 60GB/月、大佬云 ¥96/年活动包或梯子云 ¥89/年天梯随行），折合每月仅 ¥7.42–¥8 元即可享受正规 IEPL 专线。对于每日高频使用 ${sc} 的主力办公与 AI 开发者，建议选择 ¥19–¥25/月档位的主力套餐（叠加本站核验 8 折券如 sx0077、dly88、HQ66、yjx888 后首单更具优势），并强烈建议额外配置一份一次性不限时按量流量包（例如环球梯 ¥39 永久 30GB 备用包、云界线 ¥48.88 50GB 包或光速云 ¥147 247GB 永久 C 套餐）作为双保险应急冗余。而对于每月流量消耗超过 800GB 的视频团队或企业跨境业务，则可直接一步到位选择飞V 1.8TB 商业方案、WaveNet 浪网 2.0TB 商业档或 ¥680/月独享静态原生家宽 IP 定制方案。`,
    },
    {
      heading: `七、长期运维检查清单与站内关联延伸指南`,
      body: `为了确保 ${kw} 在全年 365 天内始终维持“无感在线、低延迟、零风控”的理想状态，建议您建立每月一次的轻量化例行维护习惯：第一，每月检查一次客户端内核（Mihomo / sing-box）是否有安全更新，及时升级以获得最新的协议性能优化；第二，核对服务商面板的流量重置日期与剩余配额，利用本站「实用工具箱」中的年付折算与每 GB 单价计算器定期复盘真实通信成本；第三，关注本站「跑路预警」与「优惠码汇总」频道，在续费周期前核对最新折扣与服务商风控评级。如果您在实际操作中遇到订阅拉取超时、全部节点显示 Timeout 或 AI 平台地区拦截等突发状况，可直接查阅本站「故障排查」频道的标准化排障手册，或前往「15 组双边对决 PK」对比 ${brand} 与同梯队竞品的细微差异，持续优化您的跨境网络基础设施。`,
    },
  ];

  const faqs: FaqItem[] = [
    {
      q: `针对「${kw}」，新手第一步最容易踩的坑是什么？`,
      a: `最常见的误区有两个：一是开启了「全局模式（Global）」导致国内网站绕路变慢并白白消耗大量流量；二是将 AI 或流媒体策略组绑定在自动测速分组上，导致出口 IP 频繁切换触发风控。正确做法是始终使用 Rule 规则模式，并手动固定「${node}」。`,
    },
    {
      q: `为什么同样的专线订阅，别人测速 500Mbps 我却只有 50Mbps？`,
      a: `除了本地宽带上限差异外，常见原因包括连接了负载过高的 01 号默认节点、电脑/手机连接在干扰严重的 2.4GHz Wi-Fi 上、或者后台同时运行了其他代理插件/加速器造成端口抢占。建议切换至靠后编号的专线节点并改用 5GHz Wi-Fi 或有线网口复测。`,
    },
    {
      q: `在 ${sc} 中，VLESS、Trojan 与 Shadowsocks 应该怎么选？`,
      a: `在 IEPL/IPLC 专线环境下，VLESS、Trojan 与 Shadowsocks 均具备极低的加解密开销与出色的稳定性。现代客户端（Clash Verge Rev / sing-box / Shadowrocket）均原生兼容，优先使用服务商默认主推的专线分组即可，无需刻意纠结单一协议。`,
    },
    {
      q: `如何确认我的配置没有发生 DNS 泄漏或本地 IP 暴露？`,
      a: `配置完成后，依次访问 IP.skk.moe 与 BrowserLeaks DNS 检测页：确认「国内直连」显示您本地宽带 IP，「海外代理」与「DNS 出口」均显示为目标专线节点所在国家/地区，即代表分流与防泄漏配置完全达标。`,
    },
    {
      q: `多台设备（手机、电脑、平板）共用一份订阅需要注意什么？`,
      a: `本站纳管的 15 家主流服务商（包括 ${brand}）均不限制同时在线设备数量。只需注意在各端客户端中将订阅自动更新周期设为 24 小时，并妥善保管个人订阅链接切勿公开分享，即可安全实现多端无缝同步。`,
    },
    {
      q: `如果主力机场临时维护或晚高峰偶发波动，有什么零成本应急方案？`,
      a: `最稳妥的做法是在主力月付/年付订阅之外，常备一份一次性不限时按量流量包（如环球梯 ¥39 永久 30G 包或神行加速 100G 不限时包）。平时不消耗任何月租，仅在主力线路维护时一键切换，即可确保核心工作流全年不断流。`,
    },
  ];

  return {
    category: seed.category,
    slug: seed.slug,
    title: seed.title,
    excerpt: seed.excerpt,
    updatedAt: seed.updatedAt,
    readMinutes: 12,
    downloads: seed.downloads,
    sections,
    faqs,
  };
}

const SEEDS: ArticleSeed[] = [
  // ================= 1. AI 上网 (8 篇) =================
  {
    category: 'ai-network',
    slug: 'chatgpt-plus-native-ip-guide',
    title: 'ChatGPT Plus 稳定访问与防降智指南：原生商宽节点选型实测',
    excerpt: '深度解析 OpenAI 针对代理 IP 的风控机制，教你避开香港与脏 IP 导致的降智与登录拦截，锁定日本/美国纯净 IEPL 专线。',
    focusKeyword: 'ChatGPT Plus 稳定访问与防降智',
    targetScenario: 'ChatGPT Plus 网页端与 OpenAI API 办公',
    recommendedNode: '日本 / 新加坡 / 美国原生 IEPL 专线节点',
    recommendedBrand: '神行加速 / 大佬云',
    updatedAt: '2027-01-15',
  },
  {
    category: 'ai-network',
    slug: 'claude-anti-ban-routing-guide',
    title: 'Claude Pro 防封号终极指南：固定出口 IP 与双 ISP 落地配置',
    excerpt: '针对 Anthropic 极其严格的账号风控体系，拆解固定地区节点、关闭自动测速切换与浏览器环境一致性配置全流程。',
    focusKeyword: 'Claude Pro 防封号与固定节点策略',
    targetScenario: 'Claude 3.7 / Claude Code 深度编程与写作',
    recommendedNode: '美西双 ISP 或日本低欺诈分原生节点',
    recommendedBrand: '大佬云 / 极连云',
    updatedAt: '2027-01-15',
  },
  {
    category: 'ai-network',
    slug: 'gemini-advanced-workspace-unlock',
    title: 'Google Gemini 与 AI Studio 完整解锁教程：避开地区限制报错',
    excerpt: '解决 Gemini 提示“所在国家/地区不受支持”的核心排查方法，涵盖 Google 账号归属地核对与美日专线分流规则。',
    focusKeyword: 'Google Gemini 与 AI Studio 解锁',
    targetScenario: 'Gemini Advanced 与 Google AI Studio 开发',
    recommendedNode: '美国 / 日本 / 新加坡原生解锁节点',
    recommendedBrand: '神行加速 / 环球梯',
    updatedAt: '2027-01-14',
  },
  {
    category: 'ai-network',
    slug: 'cursor-copilot-ide-proxy-setup',
    title: 'Cursor、Windsurf 与 GitHub Copilot 低延迟代理配置实战',
    excerpt: '解决 AI 编程 IDE 补全超时、Agent 工具调用断流与终端代理失效问题，详解 TUN 模式与 HTTP/2 专线优化技巧。',
    focusKeyword: 'Cursor 与 AI 编程 IDE 低延迟代理',
    targetScenario: 'Cursor / Windsurf / Copilot 代码生成与终端开发',
    recommendedNode: '日本东京 / 新加坡低延迟 IEPL 专线',
    recommendedBrand: '神行加速 / 闪电鼠',
    updatedAt: '2027-01-14',
  },
  {
    category: 'ai-network',
    slug: 'ai-api-terminal-python-proxy',
    title: '大模型 API 开发代理配置：Python、Node.js 与 curl 走专线教程',
    excerpt: '手把手配置环境变量与系统级 TUN 虚拟网卡，让 OpenAI SDK、Anthropic SDK 与 LangChain 稳定直连海外 API 端点。',
    focusKeyword: '海外大模型 API 本地开发代理',
    targetScenario: 'Python / Node.js 调用海外 LLM API 调试',
    recommendedNode: '新加坡 / 美西高可用 IEPL 专线节点',
    recommendedBrand: '大佬云 / 光速云',
    updatedAt: '2027-01-13',
  },
  {
    category: 'ai-network',
    slug: 'ai-dual-isp-vs-datacenter-ip',
    title: 'AI 上网选原生住宅 IP 还是商宽专线？IP 纯净度与欺诈分实测对比',
    excerpt: '通过 Scamalytics 与 Ping0 实测数据对比普通机房 IP、原生商宽与 ¥680/月独享家宽 IP 在各大 AI 平台的真实表现。',
    focusKeyword: 'AI 原生住宅 IP 与商宽专线对比',
    targetScenario: '高风控 AI 账号注册与企业级团队协作',
    recommendedNode: '美西双 ISP 落地或独享静态原生家宽 IP',
    recommendedBrand: '光速云 / 飞V',
    updatedAt: '2027-01-13',
  },
  {
    category: 'ai-network',
    slug: 'perplexity-grok-midjourney-routing',
    title: 'Perplexity、Grok 与 Midjourney 一站式分流规则配置手册',
    excerpt: '整理 2027 最新海外 AI 搜索与图像生成平台域名集合，教你在 Clash Verge Rev 中一键建立专属 AI 独立策略组。',
    focusKeyword: 'Perplexity / Grok / Midjourney 专属分流',
    targetScenario: 'AI 搜索调研与文生图多模态创作',
    recommendedNode: '美国 / 日本 1x 倍率原生专线节点',
    recommendedBrand: '榴莲云 / 云界线',
    updatedAt: '2027-01-12',
  },
  {
    category: 'ai-network',
    slug: 'multi-ai-team-enterprise-network',
    title: '跨境 AI 研发团队网络架构：大流量专线与独享公网 IP 选型方案',
    excerpt: '面向 5–30 人研发与内容团队，对比 1.2TB–2.0TB 商业大流量套餐与独享静态公网 IP 方案的成本结构与并发稳定性。',
    focusKeyword: '跨境 AI 团队大流量专线与独享 IP',
    targetScenario: '多成员并发 AI 办公与大体积模型权重同步',
    recommendedNode: '1.8TB–2.0TB 商业专线或独享定制节点',
    recommendedBrand: 'WaveNet 浪网 / 飞V',
    updatedAt: '2027-01-12',
  },

  // ================= 2. 客户端 (8 篇) =================
  {
    category: 'clients',
    slug: 'clash-verge-rev-guide',
    title: 'Clash Verge Rev 桌面端选型与内核配置指南（Win / macOS / Linux）',
    excerpt: '基于 Rust + Tauri 与 Mihomo 内核的开源主力桌面客户端，原生支持 VLESS、Trojan 与 Hysteria2，附官方下载直链。',
    focusKeyword: 'Clash Verge Rev 桌面端深度配置',
    targetScenario: 'Windows / macOS / Linux 全平台主力办公',
    recommendedNode: '香港 / 日本 / 新加坡 IEPL 专线',
    recommendedBrand: '神行加速 / 大佬云',
    updatedAt: '2027-01-15',
    downloads: [
      { name: 'Clash Verge Rev 官方 GitHub Releases', url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases', note: '支持 Win / macOS / Linux 官方安装包' },
    ],
  },
  {
    category: 'clients',
    slug: 'shadowrocket-ios-setup',
    title: 'Shadowrocket（小火箭）iOS 完整选型、规则配置与防断流技巧',
    excerpt: 'iPhone 与 iPad 装机量最高的网络代理客户端，详解美区商店获取、CONNECT 延迟测速与按需连接防锁屏断流设置。',
    focusKeyword: 'Shadowrocket 小火箭 iOS 进阶配置',
    targetScenario: 'iPhone / iPad 移动办公与流媒体观看',
    recommendedNode: '香港 / 新加坡 / 日本 1x 倍率专线',
    recommendedBrand: '神行加速 / 榴莲云',
    updatedAt: '2027-01-15',
    downloads: [
      { name: 'Shadowrocket App Store 官方商店', url: 'https://apps.apple.com/us/app/shadowrocket/id932747118', note: '需非国区 Apple ID 购买' },
    ],
  },
  {
    category: 'clients',
    slug: 'sing-box-cross-platform',
    title: 'sing-box 通用内核与多端客户端（SFA / SFI / SFM）深度评测',
    excerpt: '新一代单二进制高性能代理平台，统一全平台 JSON 配置结构，在移动端低功耗保活与 VLESS/QUIC 支持上表现领先。',
    focusKeyword: 'sing-box 通用内核与多端部署',
    targetScenario: '跨平台极客与低功耗移动设备接入',
    recommendedNode: 'VLESS / Trojan 原生专线节点',
    recommendedBrand: '大佬云 / 梯子云',
    updatedAt: '2027-01-14',
    downloads: [
      { name: 'sing-box 官方下载与文档站', url: 'https://sing-box.sagernet.org/', note: '官方全平台发布渠道' },
    ],
  },
  {
    category: 'clients',
    slug: 'flclash-android-windows',
    title: 'FlClash 跨平台轻量客户端：Android 与桌面端统一体验评测',
    excerpt: '基于 Flutter 与 Mihomo 内核开发的现代化代理客户端，界面克制美观，支持一键导入通用订阅与精细分应用代理。',
    focusKeyword: 'FlClash 跨平台客户端选型与实操',
    targetScenario: 'Android 手机与 Windows 轻量日常使用',
    recommendedNode: 'IEPL 专线 1x 倍率常规节点',
    recommendedBrand: '闪电鼠 / 环球梯',
    updatedAt: '2027-01-14',
    downloads: [
      { name: 'FlClash 官方 GitHub Releases', url: 'https://github.com/chen08209/FlClash/releases', note: '推荐 Android arm64-v8a 与 Windows 版' },
    ],
  },
  {
    category: 'clients',
    slug: 'stash-macos-ios-review',
    title: 'Stash for macOS / iOS 深度评测：完美兼容 Clash 生态的苹果原生工具',
    excerpt: '面向 Apple 生态用户的商业级规则代理工具，支持 Clash YAML 订阅零转换导入、脚本覆写与精细化策略组管理。',
    focusKeyword: 'Stash Apple 生态规则代理评测',
    targetScenario: 'macOS 与 iOS 深度用户多订阅协同',
    recommendedNode: '日本 / 美国 AI 原生专线节点',
    recommendedBrand: '极连云 / 灵动云',
    updatedAt: '2027-01-13',
    downloads: [
      { name: 'Stash 官方网站', url: 'https://stash.ws/', note: '支持 macOS 与 iOS 双端' },
    ],
  },
  {
    category: 'clients',
    slug: 'v2rayn-v2rayng-classic-guide',
    title: 'v2rayN（Windows）与 v2rayNG（Android）老牌多内核客户端指南',
    excerpt: '同时支持 Xray-core 与 sing-box 双内核的经典开源工具，详解 VLESS 订阅导入、路由分流规则更新与自启动设置。',
    focusKeyword: 'v2rayN 与 v2rayNG 双内核客户端配置',
    targetScenario: 'Windows 极客与安卓低内存老机型',
    recommendedNode: 'VLESS IEPL 专线节点',
    recommendedBrand: '神行加速 / 云界线',
    updatedAt: '2027-01-13',
    downloads: [
      { name: 'v2rayN Windows Releases', url: 'https://github.com/2dust/v2rayN/releases', note: 'Windows 桌面端' },
      { name: 'v2rayNG Android Releases', url: 'https://github.com/2dust/v2rayNG/releases', note: 'Android 移动端' },
    ],
  },
  {
    category: 'clients',
    slug: 'openclash-homeproxy-router-clients',
    title: '软路由代理插件对比：OpenClash vs HomeProxy 性能与稳定性实测',
    excerpt: '针对 OpenWrt / ImmortalWrt 旁路由网关场景，从内存占用、Fake-IP DNS 响应与大带宽吞吐对比两大主流插件。',
    focusKeyword: 'OpenClash 与 HomeProxy 软路由插件对比',
    targetScenario: '家庭局域网透明代理与 Apple TV / 游戏主机加速',
    recommendedNode: '低延迟深港 / 沪日 IEPL 专线',
    recommendedBrand: '极连云 / 闪跃',
    updatedAt: '2027-01-12',
    downloads: [
      { name: 'OpenClash 官方 GitHub', url: 'https://github.com/vernesong/OpenClash/releases', note: 'Mihomo 内核插件' },
      { name: 'HomeProxy 官方 GitHub', url: 'https://github.com/immortalwrt/homeproxy', note: 'sing-box 原生插件' },
    ],
  },
  {
    category: 'clients',
    slug: 'airport-native-app-vs-universal-client',
    title: '机场自研客户端（iOS 识别码）vs 第三方通用客户端：怎么选最安全？',
    excerpt: '深度剖析神行、大佬云、榴莲云等自研客户端一键登录的便捷性，以及第三方开源客户端在多订阅管理与隐私透明上的优势。',
    focusKeyword: '自研客户端与第三方开源客户端选型',
    targetScenario: '新手快速上手与多机场备份管理',
    recommendedNode: '通用订阅全协议兼容专线',
    recommendedBrand: '神行加速 / 幕光加速',
    updatedAt: '2027-01-12',
  },

  // ================= 3. 使用教程 (8 篇) =================
  {
    category: 'tutorials',
    slug: 'windows-clash-verge-tutorial',
    title: 'Windows 10/11 科学上网完整教程：Clash Verge Rev 下载与 TUN 配置',
    excerpt: '手把手演示 Windows 10/11 安装开源 Clash Verge Rev、导入 IEPL 专线订阅、开启系统代理与 TUN 虚拟网卡，附官方下载直链。',
    focusKeyword: 'Windows 10/11 Clash Verge Rev 完整配置',
    targetScenario: 'Windows 桌面办公、浏览器与终端代理',
    recommendedNode: '香港 / 日本 / 新加坡 IEPL 专线',
    recommendedBrand: '神行加速 / 大佬云',
    updatedAt: '2027-01-15',
    downloads: [
      { name: 'Clash Verge Rev Windows 官方下载', url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases', note: '推荐 x64 安装版 (.exe)' },
      { name: 'FlClash Windows Releases', url: 'https://github.com/chen08209/FlClash/releases', note: '轻量备选' },
    ],
  },
  {
    category: 'tutorials',
    slug: 'macos-clash-verge-stash-tutorial',
    title: 'macOS 苹果电脑完整配置教程：Clash Verge Rev 与 Stash 实战指南',
    excerpt: '专为 Apple Silicon (M1–M4) 与 Intel MacBook 打造的跨境网络指南，涵盖安装放行、Rule 分流、AI 锁定与 Terminal 代理。',
    focusKeyword: 'macOS 苹果电脑 Clash Verge Rev 与 Stash 配置',
    targetScenario: 'MacBook 办公、Homebrew 与 Xcode 开发',
    recommendedNode: '日本 / 新加坡 / 美西原生专线',
    recommendedBrand: '大佬云 / 极连云',
    updatedAt: '2027-01-15',
    downloads: [
      { name: 'Clash Verge Rev macOS Releases', url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases', note: '区分 aarch64 (M芯片) 与 x64' },
      { name: 'Stash for macOS 官网', url: 'https://stash.ws/', note: '原生 macOS 界面' },
    ],
  },
  {
    category: 'tutorials',
    slug: 'ios-shadowrocket-setup-tutorial',
    title: 'iOS / iPhone 完整使用教程：Shadowrocket 小火箭下载与识别码接入',
    excerpt: '详解 iPhone 与 iPad 使用非国区 Apple ID 获取小火箭、导入通用订阅、开启按需连接防断流，以及自研客户端识别码用法。',
    focusKeyword: 'iOS / iPhone Shadowrocket 小火箭配置',
    targetScenario: 'iPhone / iPad 移动跨境访问与流媒体',
    recommendedNode: '香港 / 新加坡 / 日本 1x 倍率节点',
    recommendedBrand: '神行加速 / 榴莲云',
    updatedAt: '2027-01-15',
    downloads: [
      { name: 'Shadowrocket App Store 官方页', url: 'https://apps.apple.com/us/app/shadowrocket/id932747118', note: '需非国区 Apple ID' },
      { name: 'sing-box (SFI) App Store', url: 'https://apps.apple.com/us/app/sing-box-vt/id6673731168', note: '免费开源备选' },
    ],
  },
  {
    category: 'tutorials',
    slug: 'android-flclash-singbox-tutorial',
    title: 'Android 安卓手机科学上网教程：FlClash 下载、分应用代理与省电优化',
    excerpt: '针对小米、华为、OPPO、vivo 与三星机型，提供 FlClash 与 Clash Meta 官方 APK 下载链接、后台保活与分应用代理实操。',
    focusKeyword: 'Android 安卓手机 FlClash 分应用代理',
    targetScenario: 'Android 手机日常社交、YouTube 与 AI 客户端',
    recommendedNode: '深港 / 广港低延迟 IEPL 专线',
    recommendedBrand: '闪电鼠 / 环球梯',
    updatedAt: '2027-01-14',
    downloads: [
      { name: 'FlClash Android 官方 APK', url: 'https://github.com/chen08209/FlClash/releases', note: '推荐 arm64-v8a 版本' },
      { name: 'v2rayNG Android Releases', url: 'https://github.com/2dust/v2rayNG/releases', note: '轻量省电备选' },
    ],
  },
  {
    category: 'tutorials',
    slug: 'linux-mihomo-singbox-tutorial',
    title: 'Linux 桌面与服务器代理教程：Clash Verge Rev 与 Mihomo 守护进程',
    excerpt: '面向 Ubuntu / Debian / Arch 开发者，覆盖桌面端 AppImage 安装、无头服务器 systemd 托管与 Docker 镜像拉取加速。',
    focusKeyword: 'Linux 桌面与服务器 Mihomo 代理部署',
    targetScenario: 'Linux 开发机、Git 与 Docker 容器镜像拉取',
    recommendedNode: '日本 / 新加坡高速 IEPL 专线',
    recommendedBrand: '云界线 / 光速云',
    updatedAt: '2027-01-14',
    downloads: [
      { name: 'Clash Verge Rev Linux Releases', url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases', note: '.deb / .AppImage 安装包' },
      { name: 'Mihomo 内核 Releases', url: 'https://github.com/MetaCubeX/mihomo/releases', note: '服务器 CLI 部署首选' },
    ],
  },
  {
    category: 'tutorials',
    slug: 'openwrt-router-transparent-proxy',
    title: 'OpenWrt 软路由透明代理教程：OpenClash 旁路由与 Apple TV 加速',
    excerpt: '解决 Apple TV、PS5、Switch 与智能电视无法装客户端的痛点，详解旁路由网关配置、OpenClash 订阅接入与 DNS 防污染。',
    focusKeyword: 'OpenWrt 软路由 OpenClash 透明代理',
    targetScenario: '家庭全屋局域网、Apple TV 4K 与游戏主机',
    recommendedNode: '全 IPLC / IEPL 1x 倍率大带宽节点',
    recommendedBrand: '极连云 / 飞V',
    updatedAt: '2027-01-13',
    downloads: [
      { name: 'OpenClash 官方仓库', url: 'https://github.com/vernesong/OpenClash/releases', note: 'OpenWrt 主流插件' },
      { name: 'OpenWrt 官方固件选择器', url: 'https://firmware-selector.openwrt.org/', note: '官方纯净固件' },
    ],
  },
  {
    category: 'tutorials',
    slug: 'multi-subscription-backup-merge-tutorial',
    title: '主力专线 + 不限时备用包双订阅配置教程：打造全年不断流网络',
    excerpt: '教你在 Clash Verge Rev 与 Shadowrocket 中同时管理两份订阅，实现主力月付日常使用、不限时流量包一键应急接管。',
    focusKeyword: '主力专线与不限时备用包双订阅管理',
    targetScenario: '高可用跨境办公与防突发断网冗余',
    recommendedNode: '主力 IEPL 专线 + 永久不限时按量包',
    recommendedBrand: '神行加速 + 环球梯 / 光速云',
    updatedAt: '2027-01-13',
  },
  {
    category: 'tutorials',
    slug: 'custom-rule-override-streaming-ai',
    title: '进阶分流覆写教程：将 Netflix、YouTube 与 AI 服务精准路由至不同地区',
    excerpt: '通过客户端规则覆写（Script / Mixin），自动将流媒体指向香港/新加坡高速节点、将 ChatGPT/Claude 锁定至美日原生节点。',
    focusKeyword: '客户端进阶规则覆写与多地区精准分流',
    targetScenario: '影音娱乐与 AI 办公同时在线不冲突',
    recommendedNode: '香港流媒体节点 + 美日 AI 原生节点',
    recommendedBrand: '榴莲云 / WaveNet 浪网',
    updatedAt: '2027-01-12',
  },

  // ================= 4. 故障排查 (8 篇) =================
  {
    category: 'troubleshooting',
    slug: 'subscription-update-failed',
    title: '订阅更新失败或拉取超时怎么办？5 步快速定位与修复手册',
    excerpt: '全面排查订阅域名被阻断、本地代理环路、系统时间偏差与套餐到期导致的订阅无法刷新问题。',
    focusKeyword: '机场订阅更新失败与拉取超时修复',
    targetScenario: 'Clash / Shadowrocket 订阅无法刷新节点',
    recommendedNode: '先关闭旧代理直连刷新或使用备用域名',
    recommendedBrand: '神行加速 / 大佬云',
    updatedAt: '2027-01-15',
  },
  {
    category: 'troubleshooting',
    slug: 'all-nodes-timeout-fix',
    title: '全部节点显示超时（Timeout）怎么办？系统时间与防火墙排查指南',
    excerpt: '快速区分系统时间误差、本地安全软件拦截、测速 URL 失效与真实节点宕机，1 分钟恢复正常连接。',
    focusKeyword: '全部节点超时 Timeout 标准化排障',
    targetScenario: '客户端测速全红或无法建立任何海外连接',
    recommendedNode: '更换 HTTP 204 测速地址并同步系统时间',
    recommendedBrand: '闪电鼠 / 云界线',
    updatedAt: '2027-01-15',
  },
  {
    category: 'troubleshooting',
    slug: 'chatgpt-claude-access-denied',
    title: 'ChatGPT 提示不支持当前地区 / Claude 频繁人机验证彻底解决方法',
    excerpt: '精准定位香港节点误选、WebRTC/DNS 泄漏、浏览器 Cookie 残留与脏 IP 导致的 AI 访问拦截问题。',
    focusKeyword: 'ChatGPT / Claude 地区报错与验证码排障',
    targetScenario: '访问 OpenAI / Anthropic 网页端被拦截',
    recommendedNode: '日本 / 新加坡 / 美国原生解锁节点',
    recommendedBrand: '神行加速 / 极连云',
    updatedAt: '2027-01-14',
  },
  {
    category: 'troubleshooting',
    slug: 'dns-leak-and-proxy-conflict',
    title: '关闭客户端后浏览器无法上网：Windows / macOS 系统代理残留一键修复',
    excerpt: '强制结束代理进程或异常关机后系统代理未自动还原导致全网断开的快速恢复步骤。',
    focusKeyword: '关闭代理后断网与系统代理残留清理',
    targetScenario: '退出代理客户端后国内网站也打不开',
    recommendedNode: '手动关闭操作系统 HTTP/HTTPS 代理开关',
    recommendedBrand: '通用全平台排障',
    updatedAt: '2027-01-14',
  },
  {
    category: 'troubleshooting',
    slug: 'evening-peak-slow-speed',
    title: '晚高峰 20:00–23:00 网速骤降与 4K 卡顿的 6 项提速排查',
    excerpt: '从热门首节点拥堵、本地 Wi-Fi 2.4GHz 干扰到公网中转 QoS 限速，逐层定位晚高峰降速元凶。',
    focusKeyword: '晚高峰网速骤降与视频卡顿优化',
    targetScenario: '夜间 20:00–23:00 观看 YouTube / Netflix 卡顿',
    recommendedNode: '靠后编号的 IEPL / IPLC 专线节点',
    recommendedBrand: '榴莲云 / 极连云',
    updatedAt: '2027-01-13',
  },
  {
    category: 'troubleshooting',
    slug: 'terminal-git-docker-proxy-fail',
    title: '浏览器能上外网但终端 Git / npm / pip / Docker 连接超时怎么修？',
    excerpt: '解释命令行工具为何不走浏览器系统代理，提供 TUN 虚拟网卡与环境变量两种彻底解决方案。',
    focusKeyword: '终端 Git / npm / Docker 代理失效修复',
    targetScenario: '开发者命令行拉取 GitHub 与海外依赖包失败',
    recommendedNode: '开启 Clash Verge Rev 服务模式 + TUN 网卡',
    recommendedBrand: '大佬云 / 环球梯',
    updatedAt: '2027-01-13',
  },
  {
    category: 'troubleshooting',
    slug: 'ios-lockscreen-disconnect-fix',
    title: 'iPhone 锁屏断流、后台掉线与 Shadowrocket 耗电异常排查指南',
    excerpt: '针对 iOS 系统后台内存回收机制，教你正确配置按需连接、关闭低数据模式与精简冗余分流规则。',
    focusKeyword: 'iOS 锁屏断流与后台掉线优化',
    targetScenario: 'iPhone 息屏后代理自动断开或消息收不到',
    recommendedNode: '低功耗 Trojan / VLESS 专线节点',
    recommendedBrand: '灵动云 / 神行加速',
    updatedAt: '2027-01-12',
  },
  {
    category: 'troubleshooting',
    slug: 'domestic-website-slow-rule-mode',
    title: '开启代理后国内网站变慢、微信发图卡顿或银行 App 报错怎么办？',
    excerpt: '排查误开全局模式、国内域名规则集过期与 Fake-IP 冲突，恢复国内直连满速与海外专线分流。',
    focusKeyword: '开启代理后国内网站变慢与分流异常修复',
    targetScenario: '同时使用国内办公软件与海外服务时卡顿',
    recommendedNode: '切换回 Rule 规则模式并更新 GeoSite 规则库',
    recommendedBrand: '梯子云 / 幕光加速',
    updatedAt: '2027-01-12',
  },

  // ================= 5. 机场百科 (8 篇) =================
  {
    category: 'wiki',
    slug: 'iepl-vs-iplc-vs-transit',
    title: 'IEPL、IPLC 专线与 BGP 公网中转有什么区别？一文看懂线路架构',
    excerpt: '从物理链路、过墙机制、晚高峰抗丢包能力与带宽成本四个维度，彻底厘清各类机场线路的本质差异。',
    focusKeyword: 'IEPL / IPLC 专线与 BGP 公网中转区别',
    targetScenario: '选购机场前辨别真实专线与廉价中转',
    recommendedNode: 'IEPL 跨境专线 / 全 IPLC 纯专线',
    recommendedBrand: '神行加速 / 极连云 / 闪跃',
    updatedAt: '2027-01-15',
  },
  {
    category: 'wiki',
    slug: 'protocols-ss-trojan-hysteria2',
    title: 'VLESS、Trojan、Shadowsocks 与 Hysteria2 协议原理与全面对比',
    excerpt: '深入对比四大主流加密传输协议在延迟、抗丢包、移动端耗电与全平台客户端兼容性上的真实表现。',
    focusKeyword: 'VLESS / Trojan / Shadowsocks / Hysteria2 协议对比',
    targetScenario: '理解服务商协议参数与客户端内核选型',
    recommendedNode: '专线优先 VLESS / Trojan / SS',
    recommendedBrand: '神行加速 / 灵动云 / 幕光加速',
    updatedAt: '2027-01-15',
  },
  {
    category: 'wiki',
    slug: 'node-multiplier-explained',
    title: '机场节点“倍率”（1x / 2x / 5x）是什么意思？如何核算真实每 GB 单价',
    excerpt: '拆解流量计费倍率公式，教你在购买套餐前识破虚标大流量陷阱，优先锁定全节点 1x 倍率透明服务商。',
    focusKeyword: '机场节点倍率与真实每 GB 单价核算',
    targetScenario: '套餐比价与防范流量偷跑',
    recommendedNode: '全节点 1x 倍率透明计费节点',
    recommendedBrand: '光速云 / 极连云 / 隐形人',
    updatedAt: '2027-01-14',
  },
  {
    category: 'wiki',
    slug: 'native-ip-vs-broadcast-ip',
    title: '原生 IP、广播 IP 与双 ISP 住宅 IP：流媒体与 AI 解锁的核心密码',
    excerpt: '为什么同样是美国节点，有的丝滑使用 Claude 与 Netflix，有的却直接报错？一文读懂 IP 归属与风控评分机制。',
    focusKeyword: '原生 IP、广播 IP 与双 ISP 住宅 IP 原理',
    targetScenario: '流媒体全解锁与高敏感 AI 账号维护',
    recommendedNode: '原生商宽或双 ISP 住宅属性落地',
    recommendedBrand: '光速云 / 飞V / 极连云',
    updatedAt: '2027-01-14',
  },
  {
    category: 'wiki',
    slug: 'how-to-avoid-scam-airports',
    title: '机场跑路风控指南：识别高风险低价圈钱站点的 5 大红线特征',
    excerpt: '复盘历年跑路机场的共性套路，建立“月付试水、老牌优先、拒绝永久无限流量”的理性订阅防线。',
    focusKeyword: '机场跑路风控与 5 大红线特征识别',
    targetScenario: '新用户避坑与长期订阅资金安全保护',
    recommendedNode: '通过稳健认证的正规专线服务商',
    recommendedBrand: '神行加速 / 大佬云 / 云界线',
    updatedAt: '2027-01-13',
  },
  {
    category: 'wiki',
    slug: 'pay-as-you-go-vs-monthly-plan',
    title: '周期套餐（月付/年付）vs 一次性不限时流量包：哪种计费更划算？',
    excerpt: '结合不同月均流量消耗区间，用真实账单数据对比 ¥96/年小包、¥19.88 月付档与永久不限时流量包的经济账。',
    focusKeyword: '周期套餐与一次性不限时流量包对比',
    targetScenario: '个人轻度备用与高频主力预算规划',
    recommendedNode: '高频选周期套餐，低频备用选不限时包',
    recommendedBrand: '环球梯 / 光速云 / 神行加速',
    updatedAt: '2027-01-13',
  },
  {
    category: 'wiki',
    slug: 'fake-ip-vs-redir-host-dns',
    title: 'Fake-IP 与 Redir-Host 模式有什么区别？代理客户端 DNS 原理解析',
    excerpt: '通俗拆解代理客户端内部 DNS 解析流程，解释为什么 Fake-IP 速度更快以及在局域网排障时需要注意哪些细节。',
    focusKeyword: 'Fake-IP 与 Redir-Host DNS 解析原理',
    targetScenario: '进阶客户端优化与软路由防 DNS 污染',
    recommendedNode: '日常与软路由优先 Fake-IP + 加密 DoH',
    recommendedBrand: '通用内核技术百科',
    updatedAt: '2027-01-12',
  },
  {
    category: 'wiki',
    slug: 'device-limit-and-concurrent-ip',
    title: '“不限设备数”是什么意思？详解机场并发 IP 限制与家庭多端共享规则',
    excerpt: '厘清客户端安装数量、同时在线连接数与公网出口 IP 数量的区别，教你合规安全地在全家设备上共享订阅。',
    focusKeyword: '不限设备数与并发 IP 限制机制解析',
    targetScenario: '多设备同步与家庭/小团队合规共享',
    recommendedNode: '明确标注不限设备数的 1x 倍率专线',
    recommendedBrand: '全库 15 家主流专线服务商',
    updatedAt: '2027-01-12',
  },
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = SEEDS.map(buildDeepArticle);

export function getArticlesByCategory(category: ArticleCategory): KnowledgeArticle[] {
  return KNOWLEDGE_ARTICLES.filter((a) => a.category === category);
}

export function getArticleBySlug(
  category: string,
  slug: string
): KnowledgeArticle | undefined {
  return KNOWLEDGE_ARTICLES.find(
    (a) => a.category === category && a.slug === slug
  );
}
