// Tells IndexNow search engines (Bing, which ChatGPT search uses, Yandex, Seznam, Naver…) about every
// page in our sitemaps. Run after a deploy that adds or changes pages:  node scripts/indexnow.mjs
// The key is public by design: it is served at https://<host>/<key>.txt so engines can check we own it.
const KEY = "b5637976f248b892bd3eb5d456925f4e";
const SITES = ["https://steppeum.com", "https://learn.steppeum.com"];

for (const site of SITES) {
  const host = new URL(site).host;
  const keyRes = await fetch(`${site}/${KEY}.txt`);
  if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
    console.log(`${host}: key file not live yet, skipped`);
    continue;
  }
  const xml = await (await fetch(`${site}/sitemap.xml`)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => new URL(u).host === host);
  for (let i = 0; i < urls.length; i += 10000) {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) }),
    });
    console.log(`${host}: sent ${urls.slice(i, i + 10000).length} URLs -> HTTP ${res.status}`);
  }
}
