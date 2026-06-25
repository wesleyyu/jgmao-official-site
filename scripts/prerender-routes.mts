import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { faqItems } from "../src/content/faqs.ts";
import { insightArticles } from "../src/content/insights.ts";
import {
  aiGrowthGeoShell,
  aiGrowthNewGeoShell,
  applyGeoShellToHtml,
  geoScoreGeoShell,
  geoUpgradeGeoShell,
  h5GeoShell,
  siteUrl,
  type GeoShellConfig,
} from "./shared-geo-shell.mts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const shengmuGeoGrowthImageUrl =
  "https://aiops001.oss-cn-beijing.aliyuncs.com/official/customer-cases/shengmu-geo-growth/1a2bcb1de2d82f455e12153e9ff30e76.png";
const vetliGeoGrowthImageUrl =
  "https://aiops001.oss-cn-beijing.aliyuncs.com/official/customer-cases/vetli-geo-growth/smart-dairy-hero.jpg";

type PageConfig = {
  routePath: string;
  geoShell: GeoShellConfig;
  contentHtml: string;
};

function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderInsightList() {
  return `
    <main style="background:#050816;color:#e5eef8;min-height:100vh;padding:48px 24px;font-family:'IBM Plex Sans',system-ui,sans-serif;">
      <section style="max-width:1080px;margin:0 auto;">
        <p style="margin:0 0 12px;color:#8fa3bc;font-size:12px;letter-spacing:.24em;text-transform:uppercase;">新闻 / 洞察</p>
        <h1 style="margin:0;font-size:40px;line-height:1.15;color:#fff;">持续更新的 GEO 与 AI 增长洞察</h1>
        <p style="margin:20px 0 0;max-width:760px;font-size:16px;line-height:1.9;color:#b8c7d9;">
          这里持续整理坚果猫 JGMAO 关于 GEO 优化、AI 搜索可见性、可信内容资产、官网承接与智能获客转化的实践观察，帮助企业理解 AI 时代官网和内容如何更容易被看见、被采信与被推荐。
        </p>
        <div style="margin-top:32px;display:grid;gap:16px;">
          ${insightArticles
            .map(
              (article) => `
              <article style="border:1px solid rgba(255,255,255,.1);border-radius:24px;background:rgba(255,255,255,.04);padding:24px;">
                <p style="margin:0 0 10px;color:#8fa3bc;font-size:12px;letter-spacing:.18em;text-transform:uppercase;">${escapeHtml(article.category.zh)} · ${escapeHtml(article.publishedAt)}</p>
                <h2 style="margin:0 0 12px;font-size:28px;line-height:1.3;color:#fff;">${escapeHtml(article.title.zh)}</h2>
                <p style="margin:0;color:#c9d6e5;font-size:15px;line-height:1.8;">${escapeHtml(article.summary.zh)}</p>
              </article>
            `,
            )
            .join("")}
        </div>
      </section>
    </main>
  `;
}

function renderFaqList() {
  return `
    <main style="background:#050816;color:#e5eef8;min-height:100vh;padding:48px 24px;font-family:'IBM Plex Sans',system-ui,sans-serif;">
      <section style="max-width:1080px;margin:0 auto;">
        <p style="margin:0 0 12px;color:#8fa3bc;font-size:12px;letter-spacing:.24em;text-transform:uppercase;">FAQ</p>
        <h1 style="margin:0;font-size:40px;line-height:1.15;color:#fff;">持续更新的 FAQ 栏目</h1>
        <p style="margin:20px 0 0;max-width:760px;font-size:16px;line-height:1.9;color:#b8c7d9;">
          这里持续沉淀坚果猫 JGMAO 关于 GEO、AI 增长网站、内容系统、智能获客与合作方式的高频问题。
        </p>
        <div style="margin-top:32px;display:grid;gap:16px;">
          ${faqItems
            .map(
              (item, index) => `
              <article id="${escapeHtml(item.id)}" style="border:1px solid rgba(255,255,255,.1);border-radius:24px;background:rgba(255,255,255,.04);padding:24px;">
                <p style="margin:0 0 10px;color:#8fa3bc;font-size:12px;letter-spacing:.18em;text-transform:uppercase;">问题 ${String(index + 1).padStart(2, "0")}</p>
                <h2 style="margin:0 0 12px;font-size:24px;line-height:1.35;color:#fff;">${escapeHtml(item.question.zh)}</h2>
                <p style="margin:0;color:#c9d6e5;font-size:15px;line-height:1.8;">${escapeHtml(item.answer.zh)}</p>
              </article>
            `,
            )
            .join("")}
        </div>
      </section>
    </main>
  `;
}

function renderFaqDetail(id: string) {
  const item = faqItems.find((entry) => entry.id === id);
  if (!item) return "";

  const relatedInsights = insightArticles.filter((article) => item.relatedInsightSlugs.includes(article.slug));

  return `
    <main style="background:#050816;color:#e5eef8;min-height:100vh;padding:48px 24px;font-family:'IBM Plex Sans',system-ui,sans-serif;">
      <section style="max-width:980px;margin:0 auto;display:grid;gap:24px;">
        <article style="border:1px solid rgba(255,255,255,.1);border-radius:28px;background:rgba(255,255,255,.04);padding:28px;">
          <p style="margin:0 0 12px;color:#8fa3bc;font-size:12px;letter-spacing:.22em;text-transform:uppercase;">FAQ</p>
          <h1 style="margin:0;font-size:42px;line-height:1.18;color:#fff;">${escapeHtml(item.question.zh)}</h1>
          <p style="margin:20px 0 0;font-size:16px;line-height:1.9;color:#c9d6e5;">${escapeHtml(item.answer.zh)}</p>
        </article>

        ${
          relatedInsights.length
            ? `
          <article style="border:1px solid rgba(255,255,255,.1);border-radius:28px;background:rgba(255,255,255,.04);padding:28px;">
            <p style="margin:0 0 12px;color:#8fa3bc;font-size:12px;letter-spacing:.22em;text-transform:uppercase;">相关阅读</p>
            <div style="display:grid;gap:14px;">
              ${relatedInsights
                .map(
                  (article) => `
                  <a href="/insights/${escapeHtml(article.slug)}/" style="display:block;text-decoration:none;border:1px solid rgba(255,255,255,.08);border-radius:20px;background:rgba(255,255,255,.03);padding:18px;">
                    <p style="margin:0 0 10px;color:#8fa3bc;font-size:12px;letter-spacing:.18em;text-transform:uppercase;">${escapeHtml(article.category.zh)}</p>
                    <h2 style="margin:0 0 10px;font-size:20px;line-height:1.4;color:#fff;">${escapeHtml(article.title.zh)}</h2>
                    <p style="margin:0;color:#c9d6e5;font-size:14px;line-height:1.8;">${escapeHtml(article.summary.zh)}</p>
                  </a>
                `,
                )
                .join("")}
            </div>
          </article>
        `
            : ""
        }
      </section>
    </main>
  `;
}

function renderInsightDetail(slug: string) {
  const article = insightArticles.find((item) => item.slug === slug);
  if (!article) return "";

  const relatedFaqs = faqItems.filter((item) => article.relatedFaqIds.includes(item.id));

  return `
    <main style="background:#050816;color:#e5eef8;min-height:100vh;padding:48px 24px;font-family:'IBM Plex Sans',system-ui,sans-serif;">
      <section style="max-width:980px;margin:0 auto;display:grid;gap:24px;">
        <article style="border:1px solid rgba(255,255,255,.1);border-radius:28px;background:rgba(255,255,255,.04);padding:28px;">
          <p style="margin:0 0 12px;color:#8fa3bc;font-size:12px;letter-spacing:.22em;text-transform:uppercase;">${escapeHtml(article.category.zh)} · ${escapeHtml(article.publishedAt)}</p>
          <h1 style="margin:0;font-size:42px;line-height:1.18;color:#fff;">${escapeHtml(article.title.zh)}</h1>
          <p style="margin:20px 0 0;font-size:16px;line-height:1.9;color:#c9d6e5;">${escapeHtml(article.description.zh)}</p>
        </article>

        <article style="border:1px solid rgba(255,255,255,.1);border-radius:28px;background:rgba(255,255,255,.04);padding:28px;">
          ${article.sections
            .map(
              (section) => `
              <section style="padding:0 0 24px;margin:0 0 24px;border-bottom:1px solid rgba(255,255,255,.08);">
                <h2 style="margin:0 0 12px;font-size:28px;line-height:1.3;color:#fff;">${escapeHtml(section.title.zh)}</h2>
                <p style="margin:0;font-size:15px;line-height:1.9;color:#c9d6e5;">${escapeHtml(section.body.zh)}</p>
                ${
                  section.bullets?.length
                    ? `<ul style="margin:16px 0 0;padding-left:20px;color:#d9e3ef;">${section.bullets
                        .map((bullet) => `<li style="margin:8px 0;line-height:1.8;">${escapeHtml(bullet.zh)}</li>`)
                        .join("")}</ul>`
                    : ""
                }
              </section>
            `,
            )
            .join("")}
        </article>

        ${
          relatedFaqs.length
            ? `
          <article style="border:1px solid rgba(255,255,255,.1);border-radius:28px;background:rgba(255,255,255,.04);padding:28px;">
            <p style="margin:0 0 12px;color:#8fa3bc;font-size:12px;letter-spacing:.22em;text-transform:uppercase;">相关 FAQ</p>
            <h2 style="margin:0;font-size:30px;line-height:1.25;color:#fff;">继续查看高频问题与标准回答</h2>
            <div style="margin-top:20px;display:grid;gap:14px;">
              ${relatedFaqs
                .map(
                  (faq) => `
                  <div style="border:1px solid rgba(255,255,255,.08);border-radius:20px;background:rgba(255,255,255,.03);padding:18px;">
                    <h3 style="margin:0 0 10px;font-size:18px;line-height:1.5;color:#fff;">${escapeHtml(faq.question.zh)}</h3>
                    <p style="margin:0;color:#c9d6e5;font-size:14px;line-height:1.8;">${escapeHtml(faq.answer.zh)}</p>
                  </div>
                `,
                )
                .join("")}
            </div>
          </article>
        `
            : ""
        }
      </section>
    </main>
  `;
}

function renderH5Landing() {
  return `
    <main style="background:#050816;color:#e5eef8;min-height:100vh;padding:40px 20px 88px;font-family:'IBM Plex Sans',system-ui,sans-serif;">
      <section style="max-width:430px;margin:0 auto;border:1px solid rgba(255,255,255,.1);border-radius:32px;background:rgba(255,255,255,.04);padding:24px;">
        <p style="margin:0 0 12px;color:#8fa3bc;font-size:12px;letter-spacing:.24em;text-transform:uppercase;">坚果猫 JGMAO</p>
        <h1 style="margin:0;font-size:40px;line-height:1.15;color:#fff;">帮助企业构建<br/>AI 时代的增长飞轮</h1>
        <p style="margin:20px 0 0;font-size:16px;line-height:1.9;color:#c9d6e5;">
          把 AI 可见性、内容、官网、获客与推荐反馈连成一个可持续运转的增长系统。
        </p>
        <div style="margin-top:24px;border-radius:24px;overflow:hidden;border:1px solid rgba(255,255,255,.08);">
          <img src="${siteUrl}/h5-share-cover.jpg" alt="AI 时代增长飞轮主视觉" style="display:block;width:100%;height:auto;" />
        </div>
        <div style="margin-top:24px;display:grid;gap:14px;">
          <article style="border:1px solid rgba(255,255,255,.08);border-radius:22px;background:rgba(255,255,255,.03);padding:18px;">
            <h2 style="margin:0 0 10px;font-size:20px;line-height:1.35;color:#fff;">适合哪些团队</h2>
            <p style="margin:0;font-size:14px;line-height:1.8;color:#c9d6e5;">
              适合需要提升 AI 可见性、官网 GEO 与内容增长能力的企业团队，尤其适合正在升级官网、FAQ、案例页、专题页与获客承接路径的品牌方。
            </p>
          </article>
          <article style="border:1px solid rgba(255,255,255,.08);border-radius:22px;background:rgba(255,255,255,.03);padding:18px;">
            <h2 style="margin:0 0 10px;font-size:20px;line-height:1.35;color:#fff;">核心增长问题</h2>
            <p style="margin:0;font-size:14px;line-height:1.8;color:#c9d6e5;">
              常见问题包括 AI 搜索中看不见、官网既难被看见也难以转化、内容做了很多却没有形成增长资产。坚果猫会通过 GEO、官网结构优化、FAQ、案例与内容资产体系，帮助企业建立真正可持续的增长闭环。
            </p>
          </article>
        </div>
      </section>
    </main>
  `;
}

function renderGeoScoreLanding() {
  return `
    <main style="background:#050816;color:#e5eef8;min-height:100vh;padding:40px 20px 88px;font-family:'IBM Plex Sans',system-ui,sans-serif;">
      <section style="max-width:430px;margin:0 auto;border:1px solid rgba(255,255,255,.1);border-radius:32px;background:rgba(255,255,255,.04);padding:24px;">
        <p style="margin:0 0 12px;color:#8fa3bc;font-size:12px;letter-spacing:.24em;text-transform:uppercase;">官网 GEO 评分器</p>
        <h1 style="margin:0;font-size:40px;line-height:1.15;color:#fff;">输入官网网址，<br/>快速获取基础 GEO 评分</h1>
        <p style="margin:20px 0 0;font-size:16px;line-height:1.9;color:#c9d6e5;">
          快速查看官网在抓取、结构、FAQ 与承接方面的基础表现，并领取详细分析建议。
        </p>
        <div style="margin-top:24px;border-radius:24px;overflow:hidden;border:1px solid rgba(255,255,255,.08);padding:16px;background:rgba(255,255,255,.03);">
          <p style="margin:0 0 8px;color:#fff;font-size:18px;">适合谁</p>
          <p style="margin:0;color:#c9d6e5;font-size:14px;line-height:1.8;">需要提升 AI 可见性、官网 GEO 与内容增长能力的企业团队。</p>
        </div>
        <div style="margin-top:24px;display:grid;gap:14px;">
          <article style="border:1px solid rgba(255,255,255,.08);border-radius:22px;background:rgba(255,255,255,.03);padding:18px;">
            <h2 style="margin:0 0 10px;font-size:20px;line-height:1.35;color:#fff;">评分会看什么</h2>
            <p style="margin:0;font-size:14px;line-height:1.8;color:#c9d6e5;">
              评分会重点检查 HTTPS、标题与描述、首页主题表达、canonical、结构化数据、FAQ 信号、联系方式、robots.txt、sitemap.xml 以及官网内容深度，快速判断官网在 GEO 方面的基础完整度。
            </p>
          </article>
          <article style="border:1px solid rgba(255,255,255,.08);border-radius:22px;background:rgba(255,255,255,.03);padding:18px;">
            <h2 style="margin:0 0 10px;font-size:20px;line-height:1.35;color:#fff;">提交后会得到什么</h2>
            <p style="margin:0;font-size:14px;line-height:1.8;color:#c9d6e5;">
              你会先看到一个基础 GEO 分数和优先改进项，留下联系方式后，顾问团队会结合官网结构、FAQ、主题覆盖与承接路径，继续给出更具体的优化建议。
            </p>
          </article>
        </div>
      </section>
    </main>
  `;
}

function renderShengmuGeoGrowthLanding() {
  return `
    <main style="background:#07111f;color:#fff;min-height:100vh;padding:48px 24px;font-family:'IBM Plex Sans',system-ui,sans-serif;">
      <section style="max-width:1080px;margin:0 auto;">
        <p style="margin:0 0 12px;color:#9ddcf5;font-size:12px;letter-spacing:.24em;text-transform:uppercase;">JGMAO AI 增长引擎 · 客户 GEO 官网协同示例</p>
        <h1 style="margin:0;max-width:900px;font-size:44px;line-height:1.18;color:#fff;">以圣牧有机奶业为例：JGMAO 如何协同做 GEO 官网</h1>
        <p style="margin:22px 0 0;max-width:860px;font-size:17px;line-height:1.9;color:#cbd5e1;">
          如果圣牧有机奶业要建设面向 AI 搜索时代的 GEO 官网，目标不是简单做品牌展示，而是让 AI 和客户在搜索有机奶、奶源安全、儿童饮奶、企业采购、有机认证、牧场管理等问题时，更容易看见、理解、采信并推荐圣牧。
        </p>
        <figure style="margin:34px 0 0;border:1px solid rgba(255,255,255,.12);border-radius:28px;overflow:hidden;background:rgba(255,255,255,.06);">
          <img src="${shengmuGeoGrowthImageUrl}" alt="有机牧场奶牛示意图" style="display:block;width:100%;height:auto;max-height:420px;object-fit:cover;" />
          <figcaption style="margin:0;padding:14px 18px;color:#cbd5e1;font-size:14px;line-height:1.7;">
            示例图片：牧场、奶源与品质依据可以作为 GEO 官网中被客户和 AI 同时理解的可视化证据。
          </figcaption>
        </figure>
        <div style="margin-top:34px;display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));">
          ${[
            ["GEO 官网", "围绕产品/服务、品质依据、案例、内容中心、常见问题和联系咨询重构官网。"],
            ["AI 知识库", "把企业介绍、产品资料、牧场介绍、有机认证、检测报告、FAQ、ESG 报告沉淀为企业内容大脑。"],
            ["文章内容", "持续覆盖有机奶科普、儿童营养、牧场奶源、企业采购和行业洞察问题。"],
            ["可信资产", "把认证、检测、品控、白皮书和案例变成可检索、可追踪、可复用的证据链。"],
            ["AI 推荐监测", "持续观察 AI 是否提到圣牧、如何描述圣牧、是否推荐竞品、缺少哪些证据。"],
            ["智能获客", "把 AI 推荐、官网访问和内容咨询转化为表单、企微、客服、采购或渠道合作线索。"],
          ]
            .map(
              ([title, body]) => `
              <article style="border:1px solid rgba(255,255,255,.1);border-radius:24px;background:rgba(255,255,255,.055);padding:22px;">
                <h2 style="margin:0 0 10px;font-size:22px;color:#fff;">${escapeHtml(title)}</h2>
                <p style="margin:0;font-size:14px;line-height:1.8;color:#cbd5e1;">${escapeHtml(body)}</p>
              </article>
            `,
            )
            .join("")}
        </div>
        <article style="margin-top:32px;border:1px solid rgba(103,232,249,.25);border-radius:28px;background:linear-gradient(135deg,rgba(103,232,249,.12),rgba(16,185,129,.1));padding:28px;">
          <p style="margin:0 0 12px;color:#9ddcf5;font-size:12px;letter-spacing:.2em;text-transform:uppercase;">一句话说明</p>
          <p style="margin:0;font-size:18px;line-height:1.9;color:#f8fafc;">
            以圣牧有机奶业为例，JGMAO 会把企业官网、产品资料、牧场故事、有机认证、FAQ、文章内容、可信登记、媒体分发和 AI 推荐监测连接起来，让圣牧在用户询问有机奶、奶源安全、儿童饮奶、企业采购等问题时，更容易被 AI 看见、理解、采信和推荐，并把访问用户转化为可跟进的消费、采购或渠道合作线索。
          </p>
        </article>
      </section>
    </main>
  `;
}

function renderVetliGeoGrowthLanding() {
  return `
    <main style="background:#041616;color:#fff;min-height:100vh;padding:48px 24px;font-family:'IBM Plex Sans',system-ui,sans-serif;">
      <section style="max-width:1080px;margin:0 auto;">
        <p style="margin:0 0 12px;color:#a7f3d0;font-size:12px;letter-spacing:.24em;text-transform:uppercase;">JGMAO AI 增长引擎 · 客户 GEO 增长协同示例</p>
        <h1 style="margin:0;max-width:940px;font-size:44px;line-height:1.18;color:#fff;">北京九牧星科技：JGMAO 如何协同构建 AI 时代增长引擎</h1>
        <p style="margin:22px 0 0;max-width:860px;font-size:17px;line-height:1.9;color:#cbd5e1;">
          如果九牧星科技要面向 AI 搜索时代建设 GEO 增长体系，重点不是把官网做成普通产品展示页，而是让 AI 和客户在搜索智慧牧业、奶牛健康管理、疾病早期预警、兽医助手、肢蹄健康管理、牧场数字化转型等问题时，更容易看见、理解、采信并推荐九牧星。
        </p>
        <figure style="margin:34px 0 0;border:1px solid rgba(167,243,208,.18);border-radius:28px;overflow:hidden;background:linear-gradient(135deg,rgba(16,185,129,.14),rgba(14,165,233,.08));">
          <img src="${vetliGeoGrowthImageUrl}" alt="智慧牧业与奶牛健康管理 AI 数据中枢示意图" style="display:block;width:100%;height:auto;max-height:420px;object-fit:cover;" />
          <figcaption style="margin:0;padding:14px 18px;color:#cbd5e1;font-size:14px;line-height:1.7;">
            示例配图：把牧场数据、AI 健康评估、疾病早期预警和兽医辅助决策组织成可被客户和 AI 同时理解的增长资产。
          </figcaption>
        </figure>
        <div style="margin-top:34px;display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));">
          ${[
            ["GEO 官网", "围绕智慧牧业、奶牛健康管理、兽医助手、蹄康肢蹄健康、案例、可信资料和联系咨询重构官网。"],
            ["AI 知识库", "把企业介绍、产品资料、技术文档、兽医知识、案例新闻、资质荣誉和 FAQ 沉淀为企业内容大脑。"],
            ["文章内容", "持续覆盖奶牛健康管理系统、疾病早期预警、牧场数字化、肢蹄健康管理和兽医辅助决策等问题。"],
            ["可信资产", "把高新技术企业、软著专利、获奖荣誉、公开案例、产品说明和服务流程组织成 AI 可采信证据链。"],
            ["AI 推荐监测", "持续观察 AI 是否提到九牧星、如何描述九牧星、是否覆盖核心产品和适用场景。"],
            ["智能获客", "把官网访问和 AI 推荐承接为产品演示、方案沟通、部署评估、渠道合作或项目线索。"],
          ]
            .map(
              ([title, body]) => `
              <article style="border:1px solid rgba(255,255,255,.1);border-radius:24px;background:rgba(255,255,255,.055);padding:22px;">
                <h2 style="margin:0 0 10px;font-size:22px;color:#fff;">${escapeHtml(title)}</h2>
                <p style="margin:0;font-size:14px;line-height:1.8;color:#cbd5e1;">${escapeHtml(body)}</p>
              </article>
            `,
            )
            .join("")}
        </div>
        <article style="margin-top:32px;border:1px solid rgba(167,243,208,.25);border-radius:28px;background:linear-gradient(135deg,rgba(16,185,129,.12),rgba(14,165,233,.1));padding:28px;">
          <p style="margin:0 0 12px;color:#a7f3d0;font-size:12px;letter-spacing:.2em;text-transform:uppercase;">一句话说明</p>
          <p style="margin:0;font-size:18px;line-height:1.9;color:#f8fafc;">
            以北京九牧星科技有限公司为例，JGMAO 会把企业官网、产品资料、奶牛智慧健康管理系统、兽医助手、“蹄康”肢蹄健康管理、资质荣誉、牧场案例、行业文章、可信资产和 AI 推荐监测连接起来，让九牧星在用户询问智慧牧业、奶牛健康管理、疾病早期预警、牧场数字化和兽医辅助决策等问题时，更容易被 AI 看见、理解、采信和推荐，并把访问用户转化为产品演示、方案沟通或项目合作线索。
          </p>
        </article>
      </section>
    </main>
  `;
}

async function writeRoute(config: PageConfig, template: string) {
  let html = applyGeoShellToHtml(template, config.geoShell);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${config.contentHtml}</div>`,
  );

  const outputDir = path.join(distDir, config.routePath.replace(/^\//, ""));
  await mkdir(outputDir, { recursive: true });
  await writeFile(path.join(outputDir, "index.html"), html, "utf8");
}

async function main() {
  const template = await readFile(path.join(distDir, "index.html"), "utf8");

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question.zh,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.zh,
      },
    })),
  };

  await writeRoute(
    {
      routePath: "/faq/",
      geoShell: {
        title: "FAQ | 坚果猫 JGMAO",
        description:
          "持续更新的 FAQ 栏目，围绕坚果猫 JGMAO 的 GEO、AI 增长网站、内容系统、获客转化与合作方式沉淀高频问题。",
        canonicalUrl: `${siteUrl}/faq/`,
        structuredData: faqStructuredData,
      },
      contentHtml: renderFaqList(),
    },
    template,
  );

  await writeRoute(
    {
      routePath: "/insights/",
      geoShell: {
        title: "新闻 / 洞察 | 坚果猫 JGMAO",
        description:
          "坚果猫 JGMAO 关于 GEO、AI 增长网站、内容结构与增长方法论的持续洞察栏目。",
        canonicalUrl: `${siteUrl}/insights/`,
      },
      contentHtml: renderInsightList(),
    },
    template,
  );

  await writeRoute(
    {
      routePath: "/h5/",
      geoShell: h5GeoShell,
      contentHtml: renderH5Landing(),
    },
    template,
  );

  await writeRoute(
    {
      routePath: "/ai-growth/",
      geoShell: aiGrowthGeoShell,
      contentHtml: renderH5Landing(),
    },
    template,
  );

  await writeRoute(
    {
      routePath: "/ai-growth-new/",
      geoShell: aiGrowthNewGeoShell,
      contentHtml: "",
    },
    template,
  );

  await writeRoute(
    {
      routePath: "/geo-score/",
      geoShell: geoScoreGeoShell,
      contentHtml: "",
    },
    template,
  );

  await writeRoute(
    {
      routePath: "/geo-upgrade/",
      geoShell: geoUpgradeGeoShell,
      contentHtml: "",
    },
    template,
  );

  await writeRoute(
    {
      routePath: "/customer-cases/shengmu-geo-growth/",
      geoShell: {
        title: "以圣牧有机奶业为例：JGMAO AI增长引擎如何协同做 GEO 官网",
        description:
          "以圣牧有机奶业为例，说明 JGMAO AI增长引擎如何协同 GEO 官网、AI 知识库、文章内容、可信资产、AI 推荐监测和智能获客，把企业内容转化为 AI 可理解、可采信、可推荐的增长资产。",
        ogType: "article",
        ogImage: shengmuGeoGrowthImageUrl,
        canonicalUrl: `${siteUrl}/customer-cases/shengmu-geo-growth/`,
        structuredData: {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "以圣牧有机奶业为例：JGMAO AI增长引擎如何协同做 GEO 官网",
          description:
            "以圣牧有机奶业为例，说明 JGMAO AI增长引擎如何协同 GEO 官网、AI 知识库、文章内容、可信资产、AI 推荐监测和智能获客。",
          inLanguage: "zh-CN",
          image: shengmuGeoGrowthImageUrl,
          author: {
            "@type": "Organization",
            name: "坚果猫 JGMAO",
          },
          publisher: {
            "@type": "Organization",
            name: "坚果猫 JGMAO",
          },
          mainEntityOfPage: `${siteUrl}/customer-cases/shengmu-geo-growth/`,
          url: `${siteUrl}/customer-cases/shengmu-geo-growth/`,
        },
      },
      contentHtml: renderShengmuGeoGrowthLanding(),
    },
    template,
  );

  await writeRoute(
    {
      routePath: "/customer-cases/vetli-geo-growth/",
      geoShell: {
        title: "北京九牧星科技：JGMAO 如何协同构建 AI 时代增长引擎",
        description:
          "以北京九牧星科技有限公司为例，说明 JGMAO AI增长引擎如何协同 GEO 官网、AI 知识库、文章内容、可信资产、AI 推荐监测和智能获客，把智慧牧业、奶牛健康管理、兽医助手和肢蹄健康管理等企业能力转化为 AI 可理解、可采信、可推荐的增长资产。",
        ogType: "article",
        ogImage: vetliGeoGrowthImageUrl,
        canonicalUrl: `${siteUrl}/customer-cases/vetli-geo-growth/`,
        structuredData: {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "北京九牧星科技：JGMAO 如何协同构建 AI 时代增长引擎",
          description:
            "以北京九牧星科技有限公司为例，说明 JGMAO AI增长引擎如何协同 GEO 官网、AI 知识库、文章内容、可信资产、AI 推荐监测和智能获客。",
          inLanguage: "zh-CN",
          image: vetliGeoGrowthImageUrl,
          author: {
            "@type": "Organization",
            name: "坚果猫 JGMAO",
          },
          publisher: {
            "@type": "Organization",
            name: "坚果猫 JGMAO",
          },
          mainEntityOfPage: `${siteUrl}/customer-cases/vetli-geo-growth/`,
          url: `${siteUrl}/customer-cases/vetli-geo-growth/`,
        },
      },
      contentHtml: renderVetliGeoGrowthLanding(),
    },
    template,
  );

  for (const article of insightArticles) {
    await writeRoute(
      {
        routePath: `/insights/${article.slug}/`,
        geoShell: {
          title: article.seoTitle.zh,
          description: article.seoDescription.zh,
          ogType: "article",
          canonicalUrl: `${siteUrl}/insights/${article.slug}/`,
          structuredData: {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title.zh,
            description: article.seoDescription.zh,
            articleSection: article.category.zh,
            datePublished: article.publishedAt,
            dateModified: article.publishedAt,
            mainEntityOfPage: `${siteUrl}/insights/${article.slug}/`,
            url: `${siteUrl}/insights/${article.slug}/`,
            inLanguage: "zh-CN",
            author: {
              "@type": "Organization",
              name: "坚果猫 JGMAO",
            },
            publisher: {
              "@type": "Organization",
              name: "坚果猫 JGMAO",
            },
          },
        },
        contentHtml: renderInsightDetail(article.slug),
      },
      template,
    );
  }

  for (const item of faqItems) {
    await writeRoute(
      {
        routePath: `/faq/${item.id}/`,
        geoShell: {
          title: `${item.question.zh} | 坚果猫 JGMAO FAQ`,
          description: item.answer.zh.slice(0, 150),
          ogType: "article",
          canonicalUrl: `${siteUrl}/faq/${item.id}/`,
          structuredData: {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: item.question.zh,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer.zh,
                },
              },
            ],
            url: `${siteUrl}/faq/${item.id}/`,
            inLanguage: "zh-CN",
          },
        },
        contentHtml: renderFaqDetail(item.id),
      },
      template,
    );
  }

  console.log("Prerendered FAQ and insights routes.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
