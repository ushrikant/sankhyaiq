// Makes the picture shown when a page is shared: its title on the left, its chart on the right. Run scripts/thumbs.js first.
const fs = require("fs"), { chromium } = require("playwright");
const b64 = (f) => fs.readFileSync(f).toString("base64"), dir = "public/images/share", thumb = (k) => (fs.existsSync(`public/images/thumbs/${k}.webp`) ? `public/images/thumbs/${k}.webp` : null);
const read = (f, field) => [...fs.readFileSync(f, "utf8").matchAll(new RegExp(`\\n    slug: "([^"]+)",[\\s\\S]*?\\n    ${field}: ("(?:[^"\\\\]|\\\\.)*")`, "g"))].map((m) => [m[1], JSON.parse(m[2])]);
const pages = [
  ...read("lib/stories.ts", "title").map(([s, t]) => [s, t, s]),
  ...read("lib/dashboards.ts", "title").map(([s, t]) => [`dashboard-${s}`, t, `dashboard-${s}`]),
  ...read("lib/sections.ts", "label").map(([s, t]) => [`section-${s}`, t]),
  ["dashboards", "India data dashboards", "dashboard-gold-sensex-fd-ppf-returns-since-1990"],
  ["default", "India, in numbers you can check", "dashboard-gold-sensex-fd-ppf-returns-since-1990"],
];
const BARS = (a, h) => `<svg viewBox="0 0 26 22" height="${h}">${[[a, 9], ["#2360d8", 15], ["#0b8f63", 12], ["#ea580c", 22]].map(([c, x], i) => `<rect x="${i * 7}" y="${22 - x}" width="5" height="${x}" fill="${c}"/>`).join("")}</svg>`;
const font = (n, f) => `@font-face{font-family:${n};src:url(data:font/woff2;base64,${b64(`app/fonts/${f}`)})}`;
const css = `<style>${font("H", "ibm-plex-sans-condensed-latin-600-normal.woff2")}${font("P", "ibm-plex-sans-latin-500-normal.woff2")}*{box-sizing:border-box}body{margin:0;color:#12263f}.m{display:flex;align-items:flex-end;gap:12px;font:600 38px/30px H}.m span{font:500 24px/24px P;color:#4c5a6e;margin-left:auto}</style>`;
(async () => {
  const only = process.argv.slice(2), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [k, t, pic] of pages.filter((x) => !only.length || only.includes(x[0]))) {
    const f = pic && thumb(pic), size = f ? (t.length < 34 ? 72 : t.length < 60 ? 60 : 50) : 104;
    await p.setContent(`${css}<body><div style="height:630px;border-top:12px solid #2360d8;padding:52px 56px 44px;display:flex;flex-direction:column;justify-content:space-between"><div style="display:flex;gap:48px;align-items:center;flex:1"><div style="flex:1;font:600 ${size}px/1.06 H;letter-spacing:-.5px;text-wrap:balance">${t.replace(/&/g, "&amp;")}</div>${f ? `<img src="data:image/webp;base64,${b64(f)}" style="width:600px;height:375px;border:1px solid #dde3ea;border-radius:6px">` : ""}</div><div class="m">${BARS("#12263f", 30)}SankhyaIQ<span>sankhyaiq.in</span></div></div>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${dir}/${k}.jpg`, type: "jpeg", quality: 84 });
  }
  await p.setViewportSize({ width: 512, height: 512 });
  await p.setContent(`<body style="margin:0;background:#12263f;display:grid;place-items:center;height:100vh">${BARS("#ffffff", 230)}`);
  await p.screenshot({ path: `${dir}/logo.png` });
  fs.writeFileSync("lib/share-images.json", JSON.stringify(fs.readdirSync(dir).filter((f) => f.endsWith(".jpg")).map((f) => f.slice(0, -4)).sort()));
  await b.close();
})();
