import type { APIRoute } from 'astro';
import { SITE, PERSON, EXPERIENCE, PAPER, PROJECTS, ROUTES, formatMonth, formatDate, yearsOfExperience, coAuthoredBy, paperStatus } from '../data/profile';
import { getArticles, lastContentDate } from '../lib/articles';
import { personDescription } from '../lib/schema';

export const GET: APIRoute = async () => {
  const years = yearsOfExperience();
  const articles = await getArticles();
  const roles = EXPERIENCE.map(
    (r) => `- [${r.title} at ${r.company}](${SITE.url}/resume/#experience): ${r.location ? `${r.location}, ` : ''}${formatMonth(r.start)} to ${r.end ? formatMonth(r.end) : 'present'}.`,
  ).join('\n');

  const body = `# ${PERSON.name}

> ${PERSON.name} (Arjun MK) is a ${personDescription(years)}

Personal site: ${SITE.url}/ · Email: ${PERSON.email} · Book a call: ${PERSON.calendly} · Open to opportunities in ${PERSON.direction}.

Last updated: ${lastContentDate(articles)}

## Pages

${ROUTES.map((r) => `- [${r.title}](${SITE.url}${r.path}): ${r.summary}`).join('\n')}
- [Full text for language models](${SITE.url}/llms-full.txt): every page's facts in one plain-text file.

## Experience

${roles}

## Research

- [${PAPER.title}](${SITE.url}${PAPER.path}): ${PAPER.type.toLowerCase()} ${coAuthoredBy()}, presented at ${PAPER.venue} on ${formatDate(PAPER.date)}. Status: ${paperStatus().text} ${PAPER.summary}

## Projects

${PROJECTS.map((p) => `- [${p.name}](${p.links[0]?.url ?? `${SITE.url}/projects/#${p.slug}`}): ${p.oneLiner}`).join('\n')}

## Writing

${articles.map((a) => `- [${a.title}](${a.url}): ${formatDate(a.date)}${a.publisher ? `, published by ${a.publisher}` : ''}. ${a.summary}`).join('\n')}

## Profiles

${PERSON.profiles.map((p) => `- [${p.label}](${p.url})`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
