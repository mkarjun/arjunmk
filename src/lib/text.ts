import { PERSON } from '../data/profile';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Turns the plain contact strings in FAQ answers into links, without changing the visible text,
// so the FAQPage JSON-LD stays word-for-word identical to what readers see.
export function linkify(text: string): string {
  const links: [string, string][] = [
    [PERSON.email, `mailto:${PERSON.email}`],
    ['calendly.com/arjun-mkarjun', PERSON.calendly],
    ['linkedin.com/in/arjun-manoj-kumar-k', 'https://www.linkedin.com/in/arjun-manoj-kumar-k'],
  ];
  let out = escape(text);
  for (const [label, href] of links) {
    out = out.split(escape(label)).join(`<a href="${href}">${escape(label)}</a>`);
  }
  return out;
}

export const range = (start: string, end?: string, fmt = (s: string) => s) => `${fmt(start)} to ${end ? fmt(end) : 'now'}`;
