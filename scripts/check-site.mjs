// Post-build checks for dist/: internal links and anchors resolve, JSON-LD parses,
// every page has one h1, a title, a description and a canonical, and the visible FAQ
// matches the FAQPage JSON-LD word for word. Exits 1 on any failure.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(process.argv[2] ?? 'dist');
const errors = [];
const fail = (file, msg) => errors.push(`${path.relative(dist, file)}: ${msg}`);

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&nbsp;/g, ' ');
const text = (html) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

const ids = new Map();
for (const f of htmlFiles) {
  const html = fs.readFileSync(f, 'utf8');
  ids.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

function resolve(from, href) {
  const [p, hash] = href.split('#');
  let target;
  if (!p) target = from;
  else {
    const abs = p.startsWith('/') ? path.join(dist, p) : path.join(path.dirname(from), p);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) target = abs;
    else if (fs.existsSync(path.join(abs, 'index.html'))) target = path.join(abs, 'index.html');
    else return { ok: false };
  }
  if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) return { ok: false, anchor: true };
  return { ok: true };
}

for (const f of htmlFiles) {
  const html = fs.readFileSync(f, 'utf8');
  const is404 = f.endsWith('404.html');

  for (const m of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url)) continue;
    const r = resolve(f, url.split(' ')[0]);
    if (!r.ok) fail(f, `${r.anchor ? 'missing anchor' : 'broken link'} ${url}`);
  }

  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(f, `expected one <h1>, found ${h1}`);
  if (!/<title>[^<]{10,}<\/title>/.test(html)) fail(f, 'missing <title>');
  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  if (!desc) fail(f, 'missing meta description');
  else if (decode(desc[1]).length > 175) fail(f, `meta description is ${decode(desc[1]).length} chars`);
  if (!is404 && !/<link rel="canonical" href="https:\/\/mkarjun\.com\/[^"]*"/.test(html)) fail(f, 'missing canonical');

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try {
      data = JSON.parse(m[1]);
    } catch (e) {
      fail(f, `JSON-LD does not parse: ${e.message}`);
      continue;
    }
    const faq = data['@graph']?.find((n) => n['@type'] === 'FAQPage');
    if (faq) {
      const dl = html.match(/<dl class="faq"[^>]*>([\s\S]*?)<\/dl>/);
      if (!dl) {
        fail(f, 'FAQPage JSON-LD without a visible FAQ');
        continue;
      }
      const qs = [...dl[1].matchAll(/<dt[^>]*>([\s\S]*?)<\/dt>/g)].map((x) => text(x[1]));
      const as = [...dl[1].matchAll(/<dd[^>]*>([\s\S]*?)<\/dd>/g)].map((x) => text(x[1]));
      faq.mainEntity.forEach((q, i) => {
        if (q.name !== qs[i]) fail(f, `FAQ question ${i + 1} differs from the page`);
        if (q.acceptedAnswer.text !== as[i]) fail(f, `FAQ answer ${i + 1} differs from the page`);
      });
    }
  }
}

for (const req of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'CNAME', '404.html', 'og-image.png']) {
  if (!fs.existsSync(path.join(dist, req))) errors.push(`missing ${req}`);
}

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
for (const m of sitemap.matchAll(/<loc>https:\/\/mkarjun\.com([^<]*)<\/loc>/g)) {
  if (!resolve(path.join(dist, 'index.html'), m[1]).ok) errors.push(`sitemap lists a missing page: ${m[1]}`);
}

if (errors.length) {
  console.error(`check-site: ${errors.length} problem(s)\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`check-site: ${htmlFiles.length} pages OK`);
