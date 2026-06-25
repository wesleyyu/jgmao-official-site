#!/usr/bin/env node

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const faqsPath = path.join(rootDir, "src/content/faqs.ts");

function usage() {
  console.log(`Usage:
  npm run insight:publish-approved -- article-slug

Optional env:
  SERVER_HOST=8.130.11.205
  SERVER_USER=root
  SERVER_KEY=$HOME/Downloads/Y-001.pem
  INSIGHT_PUBLISH_TASK_DIR=/tmp/jgmao-insight-publish-tasks
`);
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd || rootDir,
    encoding: "utf8",
    stdio: options.capture ? ["ignore", "pipe", "pipe"] : "inherit",
  });

  if (result.status !== 0) {
    const details = [result.stdout, result.stderr].filter(Boolean).join("\n");
    throw new Error(`${command} ${args.join(" ")} failed${details ? `:\n${details}` : ""}`);
  }

  return result.stdout || "";
}

function sshArgs(remoteCommand) {
  const host = process.env.SERVER_HOST || "8.130.11.205";
  const user = process.env.SERVER_USER || "root";
  const key = (process.env.SERVER_KEY || "$HOME/Downloads/Y-001.pem").replace("$HOME", process.env.HOME || "");
  return ["-i", key, "-o", "StrictHostKeyChecking=no", `${user}@${host}`, remoteCommand];
}

function shellQuote(value) {
  return `'${String(value).replaceAll("'", "'\"'\"'")}'`;
}

function assertSlug(value) {
  const slug = String(value || "").trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("Invalid article slug.");
  }
  return slug;
}

function localized(value, fallback = "") {
  if (typeof value === "string") {
    const text = value.trim() || fallback;
    return { zh: text, en: text };
  }

  if (value && typeof value === "object") {
    const zh = typeof value.zh === "string" && value.zh.trim() ? value.zh.trim() : fallback;
    const en = typeof value.en === "string" && value.en.trim() ? value.en.trim() : zh;
    return { zh, en };
  }

  return { zh: fallback, en: fallback };
}

function localizedArray(items = []) {
  if (!Array.isArray(items)) return [];
  return items.map((item) => localized(item)).filter((item) => item.zh);
}

function taskDirectory(task, draft) {
  const directory = String(task.directory || draft.directory || task.article?.directory || "").trim().toLowerCase();
  if (directory) return directory;
  const articleType = String(task.articleType || draft.articleType || task.article?.articleType || "").trim().toUpperCase();
  if (articleType === "QA") return "faq";
  if (articleType === "CASE_STUDY") return "cases";
  return "insights";
}

function isFaqTask(task, draft) {
  return taskDirectory(task, draft) === "faq" || String(task.articleType || draft.articleType || "").trim().toUpperCase() === "QA";
}

function buildFaqAnswer(draft) {
  if (typeof draft.answer === "string" && draft.answer.trim()) {
    return draft.answer.trim();
  }

  if (Array.isArray(draft.sections) && draft.sections.length) {
    const answer = draft.sections
      .map((section) => {
        const title = localized(section.title).zh;
        const body = localized(section.body).zh;
        if (!body) return "";
        if (!title || title === "正文") return body;
        return `${title}：${body}`;
      })
      .filter(Boolean)
      .join("\n\n");
    if (answer) return answer;
  }

  return String(draft.description || draft.summary || draft.title || "").trim();
}

function serializeFaqItem(item) {
  return JSON.stringify(item, null, 2)
    .replaceAll('"id":', "id:")
    .replaceAll('"question":', "question:")
    .replaceAll('"answer":', "answer:")
    .replaceAll('"featured":', "featured:")
    .replaceAll('"tags":', "tags:")
    .replaceAll('"relatedInsightSlugs":', "relatedInsightSlugs:")
    .replaceAll('"publishing":', "publishing:")
    .replaceAll('"status":', "status:")
    .replaceAll('"source":', "source:")
    .replaceAll('"openclawAgent":', "openclawAgent:")
    .replaceAll('"distributionTargets":', "distributionTargets:")
    .replaceAll('"feishuReady":', "feishuReady:")
    .replaceAll('"zh":', "zh:")
    .replaceAll('"en":', "en:");
}

async function importFaqDraft(draft) {
  const id = assertSlug(draft.slug);
  const question = localized(draft.title);
  const answer = localized(draft.answer || buildFaqAnswer(draft));

  if (!question.zh) throw new Error("FAQ title is required.");
  if (!answer.zh) throw new Error("FAQ answer is required.");

  const category = localized(draft.category, "FAQ");
  const tags = localizedArray(draft.tags);
  const faqItem = {
    id,
    question,
    answer,
    featured: Boolean(draft.featured),
    tags: tags.length ? tags : [category],
    relatedInsightSlugs: Array.isArray(draft.relatedInsightSlugs) ? draft.relatedInsightSlugs : [],
    publishing: {
      status: "published",
      source: "local",
      openclawAgent: draft.openclawAgent || "jgmao-support-agent",
      distributionTargets: Array.isArray(draft.distributionTargets) ? draft.distributionTargets : ["website", "feishu"],
      feishuReady: Boolean(draft.feishuReady),
    },
  };

  const source = await readFile(faqsPath, "utf8");
  if (source.includes(`id: "${id}"`) || source.includes(`"id": "${id}"`)) {
    throw new Error(`FAQ id already exists: ${id}`);
  }

  const marker = "export const faqItems: FaqItem[] = [";
  const markerIndex = source.indexOf(marker);
  if (markerIndex === -1) {
    throw new Error("Could not find faqItems array in src/content/faqs.ts");
  }

  const insertIndex = markerIndex + marker.length;
  const itemSource = `\n  ${serializeFaqItem(faqItem).replaceAll("\n", "\n  ")},`;
  const updated = `${source.slice(0, insertIndex)}${itemSource}${source.slice(insertIndex)}`;

  await writeFile(faqsPath, updated, "utf8");
  console.log(`Imported FAQ draft: ${id}`);
}

async function main() {
  if (!process.argv[2] || process.argv[2] === "--help" || process.argv[2] === "-h") {
    usage();
    process.exit(process.argv[2] ? 0 : 1);
  }

  const slug = assertSlug(process.argv[2]);

  const taskDir = process.env.INSIGHT_PUBLISH_TASK_DIR || "/tmp/jgmao-insight-publish-tasks";
  const remoteTaskPath = `${taskDir.replace(/\/+$/g, "")}/${slug}.json`;
  const taskJson = run("ssh", sshArgs(`cat ${shellQuote(remoteTaskPath)}`), { capture: true });
  const task = JSON.parse(taskJson);

  if (task.status !== "approved") {
    throw new Error(`Task is not approved yet: ${task.status || "unknown"}`);
  }

  const draft = task.draft;
  if (!draft) {
    throw new Error("Approved task does not contain a draft.");
  }

  const localDraftDir = path.join(rootDir, "tmp", "insight-drafts");
  await mkdir(localDraftDir, { recursive: true });

  const approvedDraft = {
    ...draft,
    status: "published",
    publishedAt: draft.publishedAt || new Date().toISOString().slice(0, 10),
  };
  const localDraftPath = path.join(localDraftDir, `${slug}.approved.json`);
  await writeFile(localDraftPath, `${JSON.stringify(approvedDraft, null, 2)}\n`, "utf8");

  const relativeDraftPath = path.relative(rootDir, localDraftPath);
  if (isFaqTask(task, approvedDraft)) {
    await importFaqDraft(approvedDraft);
  } else {
    run("node", ["scripts/import-insight-draft.mjs", relativeDraftPath, "--check"]);
    run("node", ["scripts/import-insight-draft.mjs", relativeDraftPath]);
  }
  run("npm", ["run", "build"]);
  run("bash", ["deploy/deploy-jgmao-8080.sh"]);

  const directory = taskDirectory(task, approvedDraft);
  const publicPath = approvedDraft.publicPath || `/${directory}/${slug}/`;
  const articleUrl = `https://www.jgmao.com${publicPath.startsWith("/") ? publicPath : `/${publicPath}`}`;
  const now = new Date().toISOString();
  const publishedTask = {
    ...task,
    status: "published",
    articleUrl,
    publishedAt: now,
    updatedAt: now,
  };
  const localTaskPath = path.join(localDraftDir, `${slug}.published-task.json`);
  await writeFile(localTaskPath, `${JSON.stringify(publishedTask, null, 2)}\n`, "utf8");

  run("scp", [
    "-i",
    (process.env.SERVER_KEY || "$HOME/Downloads/Y-001.pem").replace("$HOME", process.env.HOME || ""),
    "-o",
    "StrictHostKeyChecking=no",
    localTaskPath,
    `${process.env.SERVER_USER || "root"}@${process.env.SERVER_HOST || "8.130.11.205"}:${remoteTaskPath}`,
  ]);

  const notificationMessage = `${directory === "faq" ? "官网 FAQ 已发布" : "官网文章已发布"}\n标题：${approvedDraft.title || ""}\n链接：${articleUrl}`;
  const notifyScript = `
python3 - <<'PY'
import json, shlex, subprocess, urllib.request
raw = subprocess.check_output(["systemctl", "show", "jgmao-public-chat.service", "-p", "Environment"], universal_newlines=True)
env_line = raw.split("=", 1)[1] if "=" in raw else raw
config = {}
for item in shlex.split(env_line):
    if "=" in item:
        key, value = item.split("=", 1)
        config[key] = value
def post_json(url, payload, headers=None):
    data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    merged = {"Content-Type": "application/json; charset=utf-8"}
    if headers:
        merged.update(headers)
    req = urllib.request.Request(url, data=data, headers=merged, method="POST")
    with urllib.request.urlopen(req, timeout=15) as response:
        return json.loads(response.read().decode("utf-8"))
token = post_json("https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal", {
    "app_id": config.get("FEISHU_APP_ID", ""),
    "app_secret": config.get("FEISHU_APP_SECRET", ""),
}).get("tenant_access_token", "")
message = ${JSON.stringify(notificationMessage)}
post_json("https://open.feishu.cn/open-apis/im/v1/messages?receive_id_type=chat_id", {
    "receive_id": config.get("FEISHU_TARGET_CHAT_ID", ""),
    "msg_type": "text",
    "content": json.dumps({"text": message}, ensure_ascii=False),
}, {"Authorization": "Bearer " + token})
print("notified")
PY`;
  run("ssh", sshArgs(notifyScript));

  console.log(`Published official content: ${articleUrl}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
