// Articles: the reviewed list in profile.ts, plus posts from the Hashnode feed that are newer than
// anything in that list. If the feed can't be reached, the reviewed list is used on its own.
import { ARTICLES, SITE, type Article } from '../data/profile';

const FEED = 'https://content.mkarjun.com/rss.xml';

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[–—-]/g, ' ')
    .replace(/[^a-z0-9 ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const NAMED: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“',
  mdash: '—', ndash: '–', hellip: '…',
};

function entities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e: string) => {
    if (e[0] === '#') {
      const code = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      const valid = Number.isInteger(code) && code > 0 && code <= 0x10ffff && (code < 0xd800 || code > 0xdfff);
      return valid ? String.fromCodePoint(code) : all;
    }
    return NAMED[e.toLowerCase()] ?? all;
  });
}

/** Text content of the first <tag>, CDATA or escaped. */
function pick(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'i'));
  if (!m) return '';
  const raw = m[1].trim();
  const cdata = raw.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return cdata ? cdata[1] : entities(raw); // escaped XML text decodes once to its HTML
}

/** HTML to plain text in the site's style: tags out, entities decoded, em dashes replaced. */
function toText(html: string): string {
  return entities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s*—\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function clip(s: string, max = 190): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const stop = cut.lastIndexOf('. ');
  if (stop > 80) return cut.slice(0, stop + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…';
}

/** YYYY-MM-DD in India time, where the posts are written. */
const istDate = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(d);

async function fromFeed(): Promise<Article[]> {
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) {
      console.warn(`[articles] Hashnode feed returned HTTP ${res.status}; using the reviewed list only.`);
      return [];
    }
    const xml = await res.text();
    const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];
    // One malformed item drops only that item.
    return items
      .flatMap((it): Article[] => {
        try {
          const pub = new Date(pick(it, 'pubDate'));
          return [
            {
              title: toText(pick(it, 'title')),
              url: toText(pick(it, 'link')).split('?')[0],
              date: Number.isNaN(pub.getTime()) ? '' : istDate(pub),
              summary: clip(toText(pick(it, 'description'))),
              tag: toText(pick(it, 'category')) || 'Article',
            },
          ];
        } catch {
          return [];
        }
      })
      .filter((a) => a.title && a.url.startsWith('https://') && a.date);
  } catch (e) {
    console.warn(`[articles] Hashnode feed unavailable (${(e as Error).message}); using the reviewed list only.`);
    return [];
  }
}

let cache: Promise<Article[]> | undefined;

export function getArticles(): Promise<Article[]> {
  cache ??= (async () => {
    const newest = ARTICLES.map((a) => a.date).sort().at(-1) ?? '';
    const known = new Set(ARTICLES.flatMap((a) => [norm(a.title), a.url]));
    const extra = (await fromFeed()).filter((a) => a.date > newest && !known.has(norm(a.title)) && !known.has(a.url));
    if (extra.length) console.log(`[articles] added from the feed: ${extra.map((a) => a.title).join(' | ')}`);
    return [...ARTICLES, ...extra].sort((a, b) => b.date.localeCompare(a.date));
  })();
  return cache;
}

/** The later of SITE.lastUpdated and the newest article date, as YYYY-MM-DD. */
export function lastContentDate(articles: Article[]): string {
  const newest = articles.map((a) => (a.date.length === 7 ? `${a.date}-01` : a.date)).sort().at(-1) ?? '';
  return newest > SITE.lastUpdated ? newest : SITE.lastUpdated;
}
