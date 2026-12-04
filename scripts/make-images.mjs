// Renders the social preview images and icons with the site's own fonts, from the facts in profile.ts.
// Run by hand after a copy change: npm run images  (needs Playwright with Chromium; Node 22.18+ reads the .ts file)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PERSON, PAPER, formatDate, coAuthors, authorsInOrder, yearsOfExperience } from '../src/data/profile.ts';

// require() so a globally installed Playwright (NODE_PATH) also works.
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fig = Object.fromEntries(PAPER.results.map((r) => [r.label, r.value]));
// Fonts are inlined as data URIs: a page made with setContent can't load file:// fonts.
const nm = (p) => 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'node_modules', p)).toString('base64');
const fonts = `
@font-face{font-family:SrcSerif;src:url(${nm('@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2')}) format('woff2');font-weight:200 900}
@font-face{font-family:Sans;src:url(${nm('@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2')}) format('woff2');font-weight:400}
@font-face{font-family:Sans;src:url(${nm('@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2')}) format('woff2');font-weight:600}
@font-face{font-family:Mono;src:url(${nm('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2')}) format('woff2');font-weight:400}
@font-face{font-family:Mono;src:url(${nm('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2')}) format('woff2');font-weight:500}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:630px;background:#fbfaf7;color:#1a1a1a;font-family:Sans;overflow:hidden}
.frame{position:absolute;inset:0;padding:56px 72px 52px 72px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;font-family:Mono;font-size:22px;color:#66645e;padding-bottom:22px;border-bottom:1.5px solid #1a1a1a}
.top b{color:#2747b8;font-weight:500}
.bottom{margin-top:auto;display:flex;justify-content:space-between;align-items:center;font-family:Mono;font-size:22px;color:#45443f;padding-top:22px;border-top:1px solid #dcd8cd}
.status{display:flex;align-items:center;gap:14px}
.status:before{content:'';width:14px;height:14px;background:#2f8f5b;display:block}
.margin{position:absolute;left:44px;top:0;bottom:0;border-left:1px solid #e7c9c4}
`;

const home = `<!doctype html><html><head><style>${fonts}
h1{font-family:SrcSerif;font-weight:600;font-size:88px;letter-spacing:-1.5px;line-height:1;margin-top:46px}
.role{font-family:SrcSerif;font-size:36px;color:#45443f;margin-top:16px;line-height:1.25}
.rows{margin-top:38px;display:grid;grid-template-columns:150px 1fr;row-gap:12px;font-size:25px}
.rows dt{font-family:Mono;font-size:19px;color:#2747b8;padding-top:5px;text-transform:uppercase;letter-spacing:1px}
.rows dd{color:#1a1a1a}
</style></head><body><div class="margin"></div><div class="frame">
<div class="top"><span><b>~/mkarjun</b> · engineering notebook</span><span>mkarjun.com</span></div>
<h1>${esc(PERSON.name)}</h1>
<p class="role">${esc(PERSON.jobTitle)}, moving into MLOps and AI infrastructure</p>
<dl class="rows">
<dt>foundation</dt><dd>${yearsOfExperience()}+ years · AWS · Azure · Google Cloud · Terraform · Kubernetes</dd>
<dt>now</dt><dd>Small language models · RAG · Bedrock · Ollama</dd>
<dt>research</dt><dd>${esc(PAPER.venue)} · Small language models for security</dd>
</dl>
<div class="bottom"><span class="status">Open to MLOps, AI infrastructure and R&amp;D roles</span><span>${esc(PERSON.region)}, ${esc(PERSON.country)}</span></div>
</div></body></html>`;

const paper = `<!doctype html><html><head><style>${fonts}
.kicker{font-family:Mono;font-size:22px;color:#2747b8;margin-top:40px;letter-spacing:.5px}
h1{font-family:SrcSerif;font-weight:600;font-size:50px;line-height:1.14;letter-spacing:-.6px;margin-top:14px;max-width:1000px}
.figs{display:flex;gap:0;margin-top:34px;border-top:1.5px solid #1a1a1a}
.figs div{padding:16px 56px 0 0}
.figs b{display:block;font-family:SrcSerif;font-weight:600;font-size:52px;line-height:1.05}
.figs span{font-family:Mono;font-size:17px;color:#66645e;text-transform:uppercase;letter-spacing:1px}
</style></head><body><div class="margin"></div><div class="frame">
<div class="top"><span><b>~/mkarjun</b> / research</span><span>mkarjun.com</span></div>
<p class="kicker">${esc(`${PAPER.type} · ${PAPER.venue} · ${PAPER.status} ${formatDate(PAPER.date)}`.toUpperCase())}</p>
<h1>${esc(PAPER.title)}</h1>
<div class="figs"><div><b>${esc(fig['Accuracy'])}</b><span>accuracy · ${esc(PAPER.dataset)}</span></div><div><b>${esc(fig['Average inference latency'])}</b><span>avg latency</span></div><div><b>${esc(fig['Memory footprint'])}</b><span>memory</span></div></div>
<div class="bottom"><span>${esc(PAPER.authorOrderConfirmed ? authorsInOrder() : `Co-authored with ${coAuthors()}`)}</span></div>
</div></body></html>`;

const icon = (size) => `<!doctype html><html><head><style>${fonts}
body{width:${size}px;height:${size}px;background:transparent;margin:0}
.i{width:${size}px;height:${size}px;background:#1a1a1a;border-radius:${Math.round(size * 0.14)}px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.t{font-family:SrcSerif;font-weight:650;color:#fbfaf7;font-size:${Math.round(size * 0.46)}px;line-height:1;letter-spacing:-${size * 0.01}px}
.u{width:${Math.round(size * 0.5)}px;height:${Math.max(1, Math.round(size * 0.055))}px;background:#8ea6ff;margin-top:${Math.round(size * 0.07)}px}
</style></head><body><div class="i"><span class="t">AM</span><span class="u"></span></div></body></html>`;

function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

(async () => {
  const browser = await chromium.launch();
  const shot = async (html, w, h, out, transparent = false) => {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const buf = await page.screenshot({ omitBackground: transparent });
    await page.close();
    if (out) fs.writeFileSync(path.join(root, out), buf);
    return buf;
  };
  await shot(home, 1200, 630, 'public/og-image.png');
  await shot(paper, 1200, 630, 'public/og/research-slm.png');
  await shot(icon(180), 180, 180, 'public/apple-touch-icon.png');
  await shot(icon(512), 512, 512, 'public/icon-512.png', true);
  const p16 = await shot(icon(16), 16, 16, null, true);
  const p32 = await shot(icon(32), 32, 32, null, true);
  const p48 = await shot(icon(48), 48, 48, null, true);
  fs.writeFileSync(path.join(root, 'public/favicon.ico'), ico([{ size: 16, buf: p16 }, { size: 32, buf: p32 }, { size: 48, buf: p48 }]));
  await browser.close();
  console.log('images written');
})();
