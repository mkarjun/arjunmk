// Articles: the static list in profile.ts, plus any newer posts from the Hashnode
// feed at build time. If the feed can't be reached, the static list is used as is.
import { ARTICLES, type Article } from '../data/profile';

const FEED = 'https://content.mkarjun.com/rss.xml';

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[–—-]/g, ' ')
    .replace(/[^a-z0-9 ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

function pick(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
  if (!m) return '';
  return m[1].replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim();
}

function decode(s: string): string {
  return s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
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

async function fromFeed(): Promise<Article[]> {
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = xml.match(/<item>[\s\S]*?<\/item>/gi) ?? [];
    return items
      .map((it) => {
        const pub = new Date(pick(it, 'pubDate'));
        return {
          title: decode(pick(it, 'title')),
          url: decode(pick(it, 'link')).split('?')[0],
          date: Number.isNaN(pub.getTime()) ? '' : pub.toISOString().slice(0, 10),
          summary: clip(decode(pick(it, 'description'))),
          tag: decode(pick(it, 'category')) || 'Article',
        } satisfies Article;
      })
      .filter((a) => a.title && a.url.startsWith('https://') && a.date);
  } catch {
    return [];
  }
}

let cache: Promise<Article[]> | undefined;

export function getArticles(): Promise<Article[]> {
  cache ??= (async () => {
    const known = new Set(ARTICLES.flatMap((a) => [norm(a.title), a.url]));
    const extra = (await fromFeed()).filter((a) => !known.has(norm(a.title)) && !known.has(a.url));
    return [...ARTICLES, ...extra].sort((a, b) => b.date.localeCompare(a.date));
  })();
  return cache;
}
