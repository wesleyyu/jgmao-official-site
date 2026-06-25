import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bot,
  BrainCircuit,
  Database,
  FileCheck2,
  FileText,
  Globe2,
  HeartPulse,
  MessageCircle,
  Network,
  Radar,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { useEffect } from "react";
import { Link } from "wouter";

import logoImage from "@/assets/jgmao-logo-black-square.png";
import { siteOrigin } from "@/lib/share";

const canonicalPath = "/customer-cases/vetli-geo-growth/";
const pageTitle = "北京九牧星科技：JGMAO 如何协同构建 AI 时代增长引擎";
const pageDescription =
  "以北京九牧星科技有限公司为例，说明 JGMAO AI增长引擎如何协同 GEO 官网、AI 知识库、文章内容、可信资产、AI 推荐监测和智能获客，把智慧牧业、奶牛健康管理、兽医助手和肢蹄健康管理等企业能力转化为 AI 可理解、可采信、可推荐的增长资产。";
const pageImage =
  "https://aiops001.oss-cn-beijing.aliyuncs.com/official/customer-cases/vetli-geo-growth/smart-dairy-hero.jpg";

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
    title: "让客户和 AI 看懂九牧星",
    body:
      "九牧星的官网不只是展示公司和产品，更适合围绕“智慧牧业、奶牛健康管理、疾病早期预警、兽医助手、肢蹄健康管理、牧场数字化落地”重新组织内容，让牧场、奶业集团、兽医和技术决策人能快速判断：九牧星解决什么问题、适合什么场景、凭什么可信、下一步如何沟通。",
    cards: [
      "首页讲清企业定位：用 AI、计算机视觉、物联网和兽医知识服务现代牧场。",
      "产品/服务页结构化展示奶牛智慧健康管理系统、九牧星奶牛兽医助手、“蹄康”肢蹄健康管理软件。",
      "品质依据页集中展示高新技术企业、软著专利、获奖荣誉、产学研合作和牧场落地案例。",
      "FAQ 页回答牧场数字化、疾病预警、肢蹄健康、系统部署、数据安全和交付周期等高频问题。",
    ],
  },
  {
    id: "knowledge",
    icon: Bot,
    eyebrow: "02 / AI 知识库",
    title: "把九牧星资料沉淀成企业内容大脑",
    body:
      "企业介绍、产品说明、技术白皮书、兽医知识、疾病预警逻辑、肢蹄健康管理方法、案例新闻、资质荣誉、合作伙伴、FAQ 和销售资料，都可以进入 AI 知识库，成为官网生成、AI 客服、文章创作、GEO 优化和推荐监测的统一知识来源。",
    cards: [
      "支持生成产品介绍、解决方案页、FAQ、案例页和智慧牧业科普文章。",
      "支持 AI 客服结合九牧星自己的资料回答牧场和兽医场景问题。",
      "支持系统识别内容缺口，给出下一轮 GEO 官网和内容资产优化建议。",
    ],
  },
  {
    id: "content",
    icon: FileText,
    eyebrow: "03 / 文章内容",
    title: "持续覆盖牧场用户在 AI 里的真实问题",
    body:
      "九牧星不只发布公司新闻，还可以围绕牧场主、奶业集团、兽医、技术负责人和渠道合作方的真实搜索问题，持续建设智慧牧业、疾病早期预警、牧场降本增效、肢蹄健康管理和数字化转型内容。",
    cards: [
      "《奶牛健康管理系统怎么帮助牧场提前发现疾病？》",
      "《智慧牧业系统如何在万头牧场落地？》",
      "《奶牛肢蹄健康管理软件适合哪些牧场场景？》",
      "《兽医助手如何辅助牧场诊断、记录和复盘？》",
      "《牧场数字化转型应该先做哪些基础建设？》",
      "《AI 视觉和物联网在奶牛健康管理中如何协同？》",
    ],
  },
  {
    id: "trust",
    icon: ShieldCheck,
    eyebrow: "04 / 可信资产",
    title: "把技术实力和落地案例变成 AI 可采信证据",
    body:
      "对智慧牧业科技企业来说，客户和 AI 都会关注：技术是否可信、是否有真实牧场案例、是否有资质荣誉、是否能解释效果边界、是否有持续服务能力。JGMAO 可以把这些资料组织成可检索、可追踪、可复用的可信资产。",
    cards: [
      "高新技术企业、软著专利、获奖荣誉和推荐名单可以成为可信信号。",
      "现代牧业、完达山等公开案例可以沉淀为可被 AI 理解的应用证据。",
      "产品说明、部署流程、数据安全、服务边界和交付节奏可以降低客户决策成本。",
    ],
  },
  {
    id: "monitor",
    icon: Radar,
    eyebrow: "05 / AI 推荐监测",
    title: "验证 AI 是否理解并推荐九牧星",
    body:
      "系统可以持续监测“奶牛健康管理系统怎么选”“智慧牧业解决方案有哪些”“牛场疾病早期预警怎么做”“肢蹄健康管理软件有什么价值”等问题，观察 AI 是否提到九牧星、如何描述九牧星、是否推荐竞品，以及缺少哪些内容或证据。",
    cards: [
      "监测 AI 是否提到九牧星及核心产品。",
      "判断 AI 描述是否准确覆盖智慧牧业、疾病预警、兽医助手和肢蹄健康。",
      "反向指导补充产品页、FAQ、案例、技术解读和可信资产。",
    ],
  },
  {
    id: "lead",
    icon: MessageCircle,
    eyebrow: "06 / 智能获客",
    title: "把 AI 推荐和官网访问转成可跟进商机",
    body:
      "当用户通过 AI 搜索、行业文章、案例报道或官网进入九牧星页面后，JGMAO 可以把访问承接下来，针对不同角色设计不同转化入口，并把线索回流到增长引擎。",
    cards: [
      "牧场主：预约产品演示、提交牧场规模和管理痛点。",
      "奶业集团：申请方案沟通、部署评估和项目计划。",
      "兽医/技术负责人：获取产品资料、案例说明和技术答疑。",
      "渠道/合作方：提交合作需求、获取资料包和对接负责人。",
    ],
  },
];

const flowItems = [
  { label: "企业资料", icon: FileCheck2 },
  { label: "产品系统", icon: HeartPulse },
  { label: "AI 知识库", icon: Bot },
  { label: "GEO 官网", icon: Globe2 },
  { label: "内容资产", icon: FileText },
  { label: "推荐监测", icon: BarChart3 },
  { label: "商机承接", icon: MessageCircle },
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

export default function VetliGeoGrowthPage() {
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
    <main className="min-h-screen overflow-hidden bg-[#041616] text-white">
      <div className="pointer-events-none fixed inset-0 opacity-90">
        <div className="absolute left-[-14%] top-[-10%] h-[34rem] w-[34rem] rounded-full bg-emerald-300/18 blur-3xl" />
        <div className="absolute right-[-12%] top-[22%] h-[32rem] w-[32rem] rounded-full bg-sky-400/14 blur-3xl" />
        <div className="absolute bottom-[-14%] left-[32%] h-[30rem] w-[30rem] rounded-full bg-lime-300/10 blur-3xl" />
      </div>

      <header className="relative z-10 border-b border-white/10 bg-[#041616]/82 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img src={logoImage} alt="JGMAO" className="h-10 w-10 rounded-2xl" />
            <div>
              <div className="text-sm font-semibold tracking-[0.18em] text-emerald-100">JGMAO AI 增长引擎</div>
              <div className="text-xs text-slate-400">客户 GEO 增长协同示例</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-emerald-100/10 px-4 py-2 text-sm font-medium text-emerald-100">
            <Sparkles className="h-4 w-4" />
            面向 AI 搜索时代的智慧牧业 GEO 增长示例
          </div>
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            北京九牧星科技：
            <span className="block bg-gradient-to-r from-emerald-200 via-sky-200 to-white bg-clip-text text-transparent">
              JGMAO 如何协同构建 AI 时代增长引擎
            </span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-9 text-slate-300">
            如果九牧星科技要面向 AI 搜索时代建设 GEO 增长体系，重点不是把官网做成普通产品展示页，而是让 AI 和客户在搜索智慧牧业、奶牛健康管理、疾病早期预警、兽医助手、肢蹄健康管理、牧场数字化转型等问题时，更容易看见、理解、采信并推荐九牧星。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#flow" className="inline-flex items-center gap-2 rounded-full bg-emerald-200 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_50px_rgba(110,231,183,0.22)]">
              查看协同闭环
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#summary" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/12">
              一句话说明
            </a>
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-[0_30px_100px_rgba(0,0,0,0.28)]">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/68 p-6">
            <div className="relative mb-6 overflow-hidden rounded-[1.35rem] border border-emerald-100/15 bg-gradient-to-br from-emerald-200/14 via-sky-100/8 to-white/[0.03]">
              <img
                src={pageImage}
                alt="智慧牧业与奶牛健康管理 AI 数据中枢示意图"
                className="h-72 w-full object-cover"
                loading="eager"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-slate-950/72 p-4 backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-100">Smart Dairy Loop</div>
                    <div className="mt-1 text-lg font-semibold">牧场健康数据中枢</div>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-200 text-slate-950">
                    <HeartPulse className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300 text-slate-950">
                <Network className="h-6 w-6" />
              </div>
              <div>
                <div className="text-lg font-semibold">九牧星 GEO 增长目标</div>
                <div className="text-sm text-slate-400">从产品展示升级为 AI 可理解的可信增长资产</div>
              </div>
            </div>
            <div className="mt-6 grid gap-3">
              {["被 AI 看见", "被 AI 理解", "被 AI 采信", "被 AI 推荐", "把访问转成演示和项目线索"].map((item) => (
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
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-200">Collaboration Loop</p>
              <h2 className="mt-3 text-3xl font-semibold">JGMAO 七步协同闭环</h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-slate-300">
              不是单点做官网，而是把产品系统、知识库、内容、可信信号、AI 推荐监测和线索承接连起来。
            </p>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-4 lg:grid-cols-7">
            {flowItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="relative rounded-3xl border border-white/10 bg-slate-950/60 p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100/10 text-emerald-100">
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
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-xs font-semibold text-emerald-100">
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
        <div className="rounded-[2.2rem] border border-emerald-200/20 bg-gradient-to-br from-emerald-100/14 via-white/[0.06] to-sky-100/12 p-7 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-200">One Sentence</p>
              <h2 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight lg:text-5xl">对客户的一句话解释</h2>
            </div>
            <Network className="h-14 w-14 text-emerald-100/70" />
          </div>
          <p className="mt-8 max-w-5xl text-lg leading-9 text-slate-100">
            以北京九牧星科技有限公司为例，JGMAO 会把企业官网、产品资料、奶牛智慧健康管理系统、兽医助手、“蹄康”肢蹄健康管理、资质荣誉、牧场案例、行业文章、可信资产和 AI 推荐监测连接起来，让九牧星在用户询问智慧牧业、奶牛健康管理、疾病早期预警、牧场数字化和兽医辅助决策等问题时，更容易被 AI 看见、理解、采信和推荐，并把访问用户转化为产品演示、方案沟通或项目合作线索。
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
