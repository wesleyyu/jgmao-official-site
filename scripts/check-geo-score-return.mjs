// Exercise the built website with all requests intercepted. No scoring or contact creation.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

export async function checkGeoReturn(browser, dist, evidence, original) {
  const id = original?.report.token || "a".repeat(24);
  const entry = "/geo-score/?report=" + id;
  const origin = "https://official.example.test";
  const actual = original || {
    accessLocked: false,
    report: { token: id, reportUrl: entry, input: { websiteUrl: origin },
      result: { score: 100, strengths: [], priorities: [], checkedUrl: origin, level: "基础评分" },
      wecomClaim: { status: "active", relationshipStatus: "delivered" } }
  };
  assert.equal(actual.accessLocked, false);
  for (const width of [1440, 390]) {
    const context = await browser.newContext({viewport:{width,height:width===390?844:960}});
    try {
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", e => errors.push(e.name));
      page.setDefaultTimeout(6000);
      let payload = actual;
      const invalid = [];
      const qr = "https://wework.qpic.cn/wwpic/no-extension";
      await page.route("**/*", async route => {
        const req = route.request();
        const url = new URL(req.url());
        if (req.method() === "POST" && url.pathname === "/api/lead/submit") {
          const body = req.postDataJSON();
          if (body.type === "geo-score-stats") return route.fulfill({json:{ok:true,count:100}});
          if (body.type === "geo-report-fetch" && body.token === id) return route.fulfill({json:payload});
          invalid.push(body.type);
        }
        if (req.url() === qr) return route.fulfill({contentType:"image/svg+xml",body:'<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"/>'});
        if (url.origin !== origin || req.method() !== "GET") return route.abort();
        const file = resolve(dist, "." + (req.isNavigationRequest() ? "/index.html" : url.pathname));
        if (!file.startsWith(resolve(dist) + "/") || !existsSync(file)) return route.abort();
        return route.fulfill({path:file});
      });
      const button = page.getByRole("button",{name:"查看详细报告",exact:true});
      const open = async () => {
        await page.goto(origin + entry);
        await page.getByText("最近一次评分",{exact:true}).waitFor();
      };
      await open();
      await button.waitFor();
      assert.equal(await page.locator("#geo-wecom-claim").count(),0);
      assert.doesNotMatch(await page.locator("body").innerText(),/添加企微/);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      if (evidence) await page.screenshot({path:resolve(evidence,"return-"+width+".png")});
      await button.click();
      await page.waitForURL(origin + "/geo-report/" + id + "/");
      await page.waitForFunction(()=>document.body.innerText.includes("100") && document.title.includes("详细诊断报告"));
      assert.equal(await page.getByText("重新添加企微解锁报告").count(),0);
      const change = (status, relationshipStatus, accessLocked) => ({
        accessLocked, wecomQrUrl: qr, report: {...actual.report, wecomClaim:{status,relationshipStatus}}
      });
      payload=change("delivered","delivered",false);
      await open();
      await button.waitFor();
      for (const test of [change("active","removed",false),change("active","delivered",true),change("pending","pending",true)]) {
        payload=test;
        await open();
        assert.equal(await button.count(),0);
        assert.equal(await page.locator("#geo-wecom-claim img").getAttribute("src"),qr);
      }
      payload=actual;
      await button.waitFor({timeout:11500});
      assert.equal(await page.locator("#geo-wecom-claim").count(),0);
      assert.doesNotMatch(await page.locator("body").innerText(),/添加企微/);
      assert.deepEqual(errors,[]);
      assert.deepEqual(invalid,[]);
      console.log(width,"PASS active, detail, delivered, removed, locked, pending, QR, auto unlock");
    } finally { await context.close(); }
  }
}
