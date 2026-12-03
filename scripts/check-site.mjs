// Post-build checks for dist/: internal links and anchors resolve (with trailing slashes), JSON-LD
// parses, every page has one h1, a title, a description and a canonical pointing at itself, social
// images exist, the visible FAQ matches the FAQPage JSON-LD word for word, and no page or .txt file
// contains an em dash (house style). Exits 1 on any failure.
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

  const refs = [...html.matchAll(/\s(href|src|srcset)="([^"]+)"/g)].flatMap((m) =>
    m[1] === 'srcset' ? m[2].split(',').map((c) => c.trim().split(/\s+/)[0]) : [m[2]],
  );
  for (const url of refs) {
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url)) continue;
    const r = resolve(f, url);
    if (!r.ok) fail(f, `${r.anchor ? 'missing anchor' : 'broken link'} ${url}`);
    const p = url.split('#')[0];
    if (p.startsWith('/') && !p.endsWith('/') && !path.extname(p)) fail(f, `internal link without trailing slash: ${url}`);
  }

  for (const m of html.matchAll(/<meta (?:property|name)="(?:og:image|twitter:image)" content="https:\/\/mkarjun\.com(\/[^"]*)"/g)) {
    if (!fs.existsSync(path.join(dist, m[1]))) fail(f, `social image missing: ${m[1]}`);
  }

  const visible = text(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, ''));
  if (visible.includes('\u2014')) fail(f, `em dash in page text: "${visible.slice(Math.max(0, visible.indexOf('\u2014') - 40), visible.indexOf('\u2014') + 40)}"`);

  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(f, `expected one <h1>, found ${h1}`);
  if (!/<title>[^<]{10,}<\/title>/.test(html)) fail(f, 'missing <title>');
  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  if (!desc) fail(f, 'missing meta description');
  else if (decode(desc[1]).length > 175) fail(f, `meta description is ${decode(desc[1]).length} chars`);
  if (!is404) {
    const rel = path.relative(dist, f).split(path.sep).join('/');
    const route = '/' + rel.replace(/index\.html$/, '');
    const canon = html.match(/<link rel="canonical" href="([^"]*)"/);
    if (!canon) fail(f, 'missing canonical');
    else if (canon[1] !== `https://mkarjun.com${route}`) fail(f, `canonical ${canon[1]} does not match the page URL https://mkarjun.com${route}`);
  }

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
      const entities = [].concat(faq.mainEntity ?? []);
      if (qs.length !== entities.length || as.length !== entities.length)
        fail(f, `FAQ has ${qs.length} visible questions and ${entities.length} in JSON-LD`);
      entities.forEach((q, i) => {
        if (q.name !== qs[i]) fail(f, `FAQ question ${i + 1} differs from the page`);
        if (q.acceptedAnswer.text !== as[i]) fail(f, `FAQ answer ${i + 1} differs from the page`);
      });
    }
  }
}

for (const req of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'CNAME', '404.html', 'og-image.png']) {
  if (!fs.existsSync(path.join(dist, req))) errors.push(`missing ${req}`);
}

for (const txt of files.filter((f) => f.endsWith('.txt'))) {
  if (fs.readFileSync(txt, 'utf8').includes('\u2014')) errors.push(`${path.relative(dist, txt)}: contains an em dash`);
}

const sitemapPath = path.join(dist, 'sitemap.xml');
const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
for (const m of sitemap.matchAll(/<loc>https:\/\/mkarjun\.com([^<]*)<\/loc>/g)) {
  if (!resolve(path.join(dist, 'index.html'), m[1]).ok) errors.push(`sitemap lists a missing page: ${m[1]}`);
}

if (errors.length) {
  console.error(`check-site: ${errors.length} problem(s)\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`check-site: ${htmlFiles.length} pages OK`);
