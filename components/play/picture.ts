"use client";

// Turns one panel into a PNG, exactly as it looks on the screen, with its source and the SankhyaIQ mark.
// Nothing is uploaded. The browser draws the picture itself.

let packed: Promise<string> | null = null;
const dataUrl = (b: Blob) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = no; r.readAsDataURL(b); });

// Every style rule on the page, with the font files packed inside.
function pageCss(): Promise<string> {
  return (packed ??= (async () => {
    const out: string[] = [];
    for (const sheet of Array.from(document.styleSheets)) {
      let rules: CSSRule[] = [];
      try { rules = Array.from(sheet.cssRules); } catch { continue; }
      for (const r of rules) {
        let text = r.cssText;
        const url = text.startsWith("@font-face") ? text.match(/url\(["']?([^"')]+)["']?\)/) : null;
        if (url) {
          if (/font-style:\s*italic|font-weight:\s*300/.test(text)) continue;
          try { text = text.replace(url[0], `url(${await dataUrl(await (await fetch(new URL(url[1], sheet.href ?? location.href).href)).blob())})`); } catch { continue; }
        }
        out.push(text);
      }
    }
    return out.join("\n");
  })());
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function drawPanel(el: HTMLElement): Promise<Blob> {
  const w = el.offsetWidth;
  const copy = el.cloneNode(true) as HTMLElement;
  copy.querySelectorAll("[data-nopic]").forEach((n) => n.remove());
  // Columns close up where the controls were.
  if (w > 900) copy.querySelectorAll<HTMLElement>("[data-pic-cols]").forEach((n) => { n.style.gridTemplateColumns = n.dataset.picCols!; });
  Object.assign(copy.style, { margin: "0", borderRadius: "0", width: `${w}px` });
  await Promise.all(Array.from(copy.querySelectorAll("img")).map(async (i) => { try { i.src = await dataUrl(await (await fetch(i.src)).blob()); } catch { i.remove(); } }));
  const holder = document.createElement("div");
  holder.className = document.body.className;
  Object.assign(holder.style, { width: `${w}px`, background: "transparent" });
  holder.appendChild(copy);
  // Buttons are left out, so the picture is shorter than the panel. Measure it out of sight.
  Object.assign(holder.style, { position: "absolute", left: "-99999px", top: "0" });
  document.body.appendChild(holder);
  const h = Math.ceil(copy.offsetHeight);
  holder.remove();
  Object.assign(holder.style, { position: "static", left: "", top: "" });

  const style = document.createElement("style");
  style.textContent = `${await pageCss()}\n*,*::before,*::after{animation:none!important;transition:none!important}`;
  holder.prepend(style);
  // The picture keeps the width of the window, so the same layout rules apply. The extra space is cropped below.
  const vw = Math.max(window.innerWidth, w);
  const xml = `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${h}"><foreignObject x="0" y="0" width="${vw}" height="${h}">${new XMLSerializer().serializeToString(holder)}</foreignObject></svg>`;
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
  await img.decode();
  const k = w < 520 ? 1080 / w : 2;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * k);
  canvas.height = Math.round(h * k);
  const c = canvas.getContext("2d");
  if (!c) throw new Error("No canvas");
  c.scale(k, k);
  // Some phones paint packed fonts only on the second pass.
  c.drawImage(img, 0, 0);
  await wait(120);
  c.clearRect(0, 0, w, h);
  c.drawImage(img, 0, 0);
  return new Promise((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error("No picture"))), "image/png"));
}

const touch = () => window.matchMedia("(pointer: coarse)").matches;

// On phones this opens the share sheet, so the picture can go straight to WhatsApp. On computers it downloads.
export async function sharePicture(el: HTMLElement, name: string, title: string) {
  const blob = await drawPanel(el);
  const file = new File([blob], `${name}.png`, { type: "image/png" });
  if (touch() && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], title }); return "Shared"; } catch (e) { if ((e as Error).name === "AbortError") return "Not shared"; }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return "Saved";
}

export async function shareLink(url: string, title: string) {
  if (touch() && navigator.share) {
    try { await navigator.share({ url, title }); return "Shared"; } catch (e) { if ((e as Error).name === "AbortError") return "Not shared"; }
  }
  try { await navigator.clipboard.writeText(url); } catch {
    const t = document.createElement("textarea");
    t.value = url; t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
  }
  return "Link copied";
}
