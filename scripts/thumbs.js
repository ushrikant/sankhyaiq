// Makes the card pictures: the first chart of every story and dashboard, cropped to 8 by 5.
// Start the site on port 3222, then run: node scripts/thumbs.js [slug ...]
const fs = require("fs"), { execFileSync } = require("child_process"), { chromium } = require("playwright");
const read = (f) => [...fs.readFileSync(f, "utf8").matchAll(/^\s+slug: "([^"]+)",\s*section: "([^"]+)"/gm)].map((m) => [m[1], m[2]]);
const jobs = [...read("lib/stories.ts").map(([s, x]) => [s, `/${x}/${s}`]), ...read("lib/dashboards.ts").map(([s]) => [`dashboard-${s}`, `/dashboards/${s}`])];
// Pages whose first chart starts with controls or words use a later one: the panel number, pixels to skip and how tall the crop is for its width.
// A tall crop is shown whole, with the pale ground at its sides.
const PICK = JSON.parse(fs.readFileSync("scripts/thumbs.json", "utf8"));
(async () => {
  const only = process.argv.slice(2), dir = "public/images/thumbs";
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 480, height: 900 }, deviceScaleFactor: 800 / 480, reducedMotion: "reduce" });
  const run = async ([key, url]) => {
    const p = await ctx.newPage();
    const r = await p.goto(`http://localhost:3222${url}`, { waitUntil: "networkidle" });
    const [n = 0, skip = 0, tall = 0.625] = PICK[key] ?? [];
    const sec = p.locator("main section[data-panel]").nth(n);
    if (r.status() !== 200 || !(await sec.count())) { console.log("no chart", key, r.status()); return p.close(); }
    await p.addStyleTag({ content: "[data-nopic]{display:none!important}header{display:none!important}section[data-panel]{border-radius:0!important}" });
    await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(700);
    const box = await sec.evaluate((el) => { const t = el.querySelector(":scope > .mt-7") ?? el, a = t.getBoundingClientRect(), s = el.getBoundingClientRect(); return { y: a.top + window.scrollY - 14, end: s.bottom + window.scrollY }; });
    const x = await sec.evaluate((el) => el.getBoundingClientRect().left), w = await sec.evaluate((el) => el.offsetWidth);
    await p.screenshot({ path: `${dir}/${key}.png`, fullPage: true, clip: { x, y: box.y + skip, width: w, height: w * tall } });
    execFileSync("python3", ["-c", `from PIL import Image;im=Image.open("${dir}/${key}.png").convert("RGB");k=min(800/im.width,500/im.height);im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);out=Image.new("RGB",(800,500),"#f5f7fa");out.paste(im,((800-im.width)//2,0));out.save("${dir}/${key}.webp",quality=80,method=6)`]);
    fs.unlinkSync(`${dir}/${key}.png`); await p.close();
  };
  const list = only.length ? jobs.filter((j) => only.includes(j[0])) : jobs;
  for (let i = 0; i < list.length; i += 4) await Promise.all(list.slice(i, i + 4).map(run));
  fs.writeFileSync("lib/thumbs.json", JSON.stringify(fs.readdirSync(dir).filter((f) => f.endsWith(".webp")).map((f) => f.slice(0, -5)).sort()));
  await b.close();
})();
