import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bot,
  FileCheck2,
  FileText,
  Globe2,
  MessageCircle,
  Milk,
  Network,
  Radar,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect } from "react";
import { Link } from "wouter";

import logoImage from "@/assets/jgmao-logo-black-square.png";
import { siteOrigin } from "@/lib/share";

const canonicalPath = "/customer-cases/shengmu-geo-growth/";
const pageTitle = "以圣牧有机奶业为例：JGMAO AI增长引擎如何协同做 GEO 官网";
const pageDescription =
  "以圣牧有机奶业为例，说明 JGMAO AI增长引擎如何协同 GEO 官网、AI 知识库、文章内容、可信资产、AI 推荐监测和智能获客，把企业内容转化为 AI 可理解、可采信、可推荐的增长资产。";
const pageImage =
  "https://aiops001.oss-cn-beijing.aliyuncs.com/official/customer-cases/shengmu-geo-growth/1a2bcb1de2d82f455e12153e9ff30e76.png";

const navItems = [
  { href: "#website", label: "GEO 官网" },
  { href: "#knowledge", label: "AI 知识库" },
  { href: "#content", label: "内容资产" },
  { href: "#trust", label: "可信资产" },
  { href: "#monitor", label: "推荐监测" },
  { href: "#lead", label: "获客承接" },
];

const pageSections = [
  {
    id: "website",
    icon: Globe2,
    eyebrow: "01 / GEO 官网",
    title: "让客户和 AI 看懂圣牧",
    body:
      "GEO 官网不是把现有官网换一个视觉皮肤，而是围绕 AI 搜索问题重新组织企业介绍、产品/服务、品质依据、案例、内容中心、常见问题和联系咨询，让客户和 AI 都能更快理解：圣牧是谁、做什么、为什么可信、适合哪些消费与采购场景。",
    cards: [
      "首页讲清企业定位、有机奶源、牧场体系和可持续发展基础。",
      "产品/服务页结构化展示有机纯牛奶、有机酸奶、儿童奶、家庭装、适合人群、营养成分和消费场景。",
      "品质依据页集中展示有机认证、奶源追溯、品控流程、检测报告、ESG 报告和可信材料。",
      "FAQ 页回答有机奶、儿童饮奶、牧场标准、企业采购等高频问题。",
    ],
  },
  {
    id: "knowledge",
    icon: Bot,
    eyebrow: "02 / AI 知识库",
    title: "把圣牧资料沉淀成企业内容大脑",
    body:
      "企业介绍、品牌故事、产品资料、牧场介绍、有机认证、检测报告、品控流程、FAQ、客户案例、媒体报道、白皮书和 ESG 报告，都可以进入 AI 知识库，成为官网生成、AI 客服、内容创作、GEO 优化和推荐监测的统一知识来源。",
    cards: [
      "支持生成官网页面、FAQ、产品介绍和有机奶科普文章。",
      "支持 AI 客服结合圣牧自己的资料回答客户问题。",
      "支持系统识别内容缺口，给出下一轮 GEO 优化建议。",
    ],
  },
  {
    id: "content",
    icon: FileText,
    eyebrow: "03 / 文章内容",
    title: "持续覆盖用户在 AI 里的真实问题",
    body:
      "圣牧不只发布企业新闻，还可以围绕用户真实搜索和 AI 提问场景，持续建设有机奶科普、儿童与家庭消费、牧场奶源、企业采购和行业洞察内容，让内容成为可持续增长资产。",
    cards: [
      "《有机奶和普通牛奶有什么区别？》",
      "《如何判断一款牛奶是否真正符合有机标准？》",
      "《儿童喝牛奶应该关注哪些营养指标？》",
      "《企业福利采购有机奶应该关注哪些标准？》",
    ],
  },
  {
    id: "trust",
    icon: ShieldCheck,
    eyebrow: "04 / 可信资产",
    title: "增强 AI 采信基础",
    body:
      "对有机奶品牌来说，可信非常重要。JGMAO 可以把有机认证说明、检测报告摘要、品控流程、牧场介绍、产品说明、FAQ、白皮书和品牌案例沉淀成可信资产，并进行可信登记、版本记录、媒体分发和知识图谱关联。",
    cards: [
      "形成外部可信信号，而不是只做一次性曝光。",
      "让关键内容可检索、可追踪、可复用。",
      "把认证、标准、报告和内容组织成 AI 可理解的证据链。",
    ],
  },
  {
    id: "monitor",
    icon: Radar,
    eyebrow: "05 / AI 推荐监测",
    title: "验证 AI 是否理解并推荐圣牧",
    body:
      "系统可以持续监测“有机奶品牌怎么选”“儿童有机奶怎么选择”“企业采购高品质牛奶应该看什么”等问题，观察 AI 是否提到圣牧、如何描述圣牧、是否推荐竞品，以及缺少哪些证据。",
    cards: [
      "监测 AI 是否提到圣牧。",
      "判断 AI 描述是否准确、完整、可信。",
      "反向指导补充有机认证专题、FAQ、牧场奶源内容和媒体可信内容。",
    ],
  },
  {
    id: "lead",
    icon: MessageCircle,
    eyebrow: "06 / 智能获客",
    title: "把 AI 推荐和官网访问转成线索",
    body:
      "当用户通过 AI 搜索、文章、媒体内容或官网进入圣牧页面后，JGMAO 会把访问承接下来，分别面向消费者、渠道商、机构客户、媒体和合作方设计不同转化入口。",
    cards: [
      "消费者：领取优惠、查看产品、购买入口、订阅营养科普。",
      "渠道商：经销商咨询、渠道合作申请、团购合作。",
      "机构客户：学校采购、企业福利采购、机构乳品采购、定制方案咨询。",
      "媒体与合作方：品牌资料下载、白皮书下载、媒体合作联系。",
    ],
  },
];

const flowItems = [
  { label: "企业资料", icon: FileCheck2 },
  { label: "AI 知识库", icon: Bot },
  { label: "GEO 官网", icon: Globe2 },
  { label: "文章内容", icon: FileText },
  { label: "可信资产", icon: BadgeCheck },
  { label: "推荐监测", icon: BarChart3 },
  { label: "线索承接", icon: MessageCircle },
];

function setMeta(name: string, content: string) {
  let tag = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setPropertyMeta(property: string, content: string) {
  let tag = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("property", property);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export default function ShengmuGeoGrowthPage() {
  useEffect(() => {
    const canonicalUrl = `${siteOrigin}${canonicalPath}`;
    document.title = pageTitle;
    setMeta("description", pageDescription);
    setPropertyMeta("og:type", "article");
    setPropertyMeta("og:title", pageTitle);
    setPropertyMeta("og:description", pageDescription);
    setPropertyMeta("og:url", canonicalUrl);
    setPropertyMeta("og:image", pageImage);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", pageTitle);
    setMeta("twitter:description", pageDescription);
    setMeta("twitter:image", pageImage);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#07111f] text-white">
      <div className="pointer-events-none fixed inset-0 opacity-80">
        <div className="absolute left-[-12%] top-[-12%] h-[34rem] w-[34rem] rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute right-[-10%] top-[18%] h-[30rem] w-[30rem] rounded-full bg-emerald-300/16 blur-3xl" />
        <div className="absolute bottom-[-12%] left-[28%] h-[30rem] w-[30rem] rounded-full bg-blue-500/12 blur-3xl" />
      </div>

      <header className="relative z-10 border-b border-white/10 bg-[#07111f]/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img src={logoImage} alt="JGMAO" className="h-10 w-10 rounded-2xl" />
            <div>
              <div className="text-sm font-semibold tracking-[0.18em] text-cyan-100">JGMAO AI 增长引擎</div>
              <div className="text-xs text-slate-400">客户 GEO 官网协同示例</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="rounded-full px-3 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-100/10 px-4 py-2 text-sm font-medium text-cyan-100">
            <Sparkles className="h-4 w-4" />
            面向 AI 搜索时代的企业增长官网示例
          </div>
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            以圣牧有机奶业为例：
            <span className="block bg-gradient-to-r from-cyan-200 via-emerald-200 to-white bg-clip-text text-transparent">
              JGMAO 如何协同做 GEO 官网
            </span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-9 text-slate-300">
            如果圣牧有机奶业要建设面向 AI 搜索时代的 GEO 官网，目标不是简单做品牌展示，而是让 AI 和客户在搜索有机奶、奶源安全、儿童饮奶、企业采购、有机认证、牧场管理等问题时，更容易看见、理解、采信并推荐圣牧。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#flow" className="inline-flex items-center gap-2 rounded-full bg-cyan-200 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_50px_rgba(103,232,249,0.22)]">
              查看协同闭环
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#summary" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/12">
              一句话说明
            </a>
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-[0_30px_100px_rgba(0,0,0,0.28)]">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6">
            <div className="relative mb-6 overflow-hidden rounded-[1.35rem] border border-white/10 bg-emerald-100/10">
              <img
                src={pageImage}
                alt="有机牧场奶牛示意图"
                className="h-64 w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-emerald-950 shadow-lg">
                牧场、奶源与品质依据可视化呈现
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300 text-slate-950">
                <Milk className="h-6 w-6" />
              </div>
              <div>
                <div className="text-lg font-semibold">圣牧 GEO 官网目标</div>
                <div className="text-sm text-slate-400">从品牌展示升级为 AI 可理解的增长资产</div>
              </div>
            </div>
            <div className="mt-6 grid gap-3">
              {["被 AI 看见", "被 AI 理解", "被 AI 采信", "被 AI 推荐", "把访问转成线索"].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3">
                  <span className="text-sm text-slate-200">{item}</span>
                  <BadgeCheck className="h-4 w-4 text-emerald-200" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="flow" className="relative z-10 mx-auto max-w-7xl px-5 pb-10 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">Collaboration Loop</p>
              <h2 className="mt-3 text-3xl font-semibold">JGMAO 六层协同闭环</h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-slate-300">
              不是单点做官网，而是把官网、知识库、内容、可信信号、AI 推荐监测和获客承接连起来。
            </p>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-4 lg:grid-cols-7">
            {flowItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="relative rounded-3xl border border-white/10 bg-slate-950/60 p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-100/10 text-cyan-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 text-sm font-semibold">{item.label}</div>
                  <div className="mt-2 font-mono text-xs text-slate-500">0{index + 1}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl space-y-6 px-5 py-10 lg:px-8">
        {pageSections.map((section) => {
          const Icon = section.icon;
          return (
            <article key={section.id} id={section.id} className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.055] p-5 lg:grid-cols-[0.85fr_1.15fr] lg:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-xs font-semibold text-cyan-100">
                  <Icon className="h-4 w-4" />
                  {section.eyebrow}
                </div>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight">{section.title}</h2>
                <p className="mt-4 text-base leading-8 text-slate-300">{section.body}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {section.cards.map((card) => (
                  <div key={card} className="rounded-[1.25rem] border border-white/10 bg-slate-950/55 p-4 text-sm leading-7 text-slate-200">
                    {card}
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </section>

      <section id="summary" className="relative z-10 mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:pb-20">
        <div className="rounded-[2.2rem] border border-cyan-200/20 bg-gradient-to-br from-cyan-100/14 via-white/[0.06] to-emerald-100/12 p-7 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">One Sentence</p>
              <h2 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight lg:text-5xl">对客户的一句话解释</h2>
            </div>
            <Network className="h-14 w-14 text-cyan-100/70" />
          </div>
          <p className="mt-8 max-w-5xl text-lg leading-9 text-slate-100">
            以圣牧有机奶业为例，JGMAO 会把企业官网、产品资料、牧场故事、有机认证、FAQ、文章内容、可信登记、媒体分发和 AI 推荐监测连接起来，让圣牧在用户询问有机奶、奶源安全、儿童饮奶、企业采购等问题时，更容易被 AI 看见、理解、采信和推荐，并把访问用户转化为可跟进的消费、采购或渠道合作线索。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/ai-growth-new/" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950">
              了解 JGMAO AI增长引擎
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/website-create/" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white">
              查看 GEO 官网生成
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
