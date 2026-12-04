import type { APIRoute } from 'astro';
import { SITE, PERSON, EXPERIENCE, EDUCATION, SKILLS, PAPER, PROJECTS, faqs, formatMonth, formatDate, formatMonthLong, yearsOfExperience, coAuthors, authorsInOrder, paperStatus, currentRole } from '../data/profile';
import { getArticles, lastContentDate } from '../lib/articles';
import { personDescription } from '../lib/schema';

export const GET: APIRoute = async () => {
  const years = yearsOfExperience();
  const articles = await getArticles();

  const roles = EXPERIENCE.map((r) => {
    const head = `### ${r.title}, ${r.company}${r.location ? ` (${r.location})` : ''}\n${formatMonth(r.start)} to ${r.end ? formatMonth(r.end) : 'present'}`;
    const summary = r.summary ? `\n${r.summary}` : '';
    const list = r.highlights.map((h) => `- ${h.client ? `${h.client}: ` : ''}${h.text}`).join('\n');
    return `${head}${summary}${list ? `\n\n${list}` : ''}`;
  }).join('\n\n');

  const body = `# ${PERSON.name}: full profile

Source: ${SITE.url}/ · Last updated: ${lastContentDate(articles)}

## Summary

${PERSON.name} (Arjun MK, handle mkarjun) is a ${personDescription(years)}

- Current role: ${currentRole().title} at ${currentRole().company} (since ${formatMonthLong(currentRole().start)})
- Location: ${PERSON.city} (Calicut), ${PERSON.region}, ${PERSON.country}. Grew up in the UAE.
- Direction: ${PERSON.direction}
- Currently learning: ${PERSON.learning} (beginner)
- Open to opportunities: yes, in ${PERSON.direction}
- Contact: ${PERSON.email} · ${PERSON.calendly}
- Profiles: ${PERSON.profiles.map((p) => p.url).join(' · ')}

## Experience

${roles}

## Research

### ${PAPER.title}
${PAPER.type}, ${PAPER.venueLong} (${PAPER.venue}). Presented ${formatDate(PAPER.date)}.
${PAPER.authorOrderConfirmed ? `Authors, in paper order: ${authorsInOrder()}.` : `Co-authorship: co-authored by ${PERSON.name} with ${coAuthors()}. The author order is not given here.`}
Status: ${paperStatus().text}${paperStatus().url ? ` ${paperStatus().url}` : ''}
Page: ${SITE.url}${PAPER.path}

${PAPER.summary}

Results: ${PAPER.results.map((r) => `${r.label.toLowerCase()} ${r.value}`).join('; ')}. Model: ${PAPER.model}. Dataset: ${PAPER.dataset}.

## Projects

${PROJECTS.map((p) => `### ${p.name}\n${p.kind}. ${p.oneLiner}${p.body.length ? `\n\n${p.body.join(' ')}` : ''}\nStack: ${p.stack.join(', ')}${p.links.length ? `\nLink: ${p.links[0].url}` : ''}`).join('\n\n')}

## Skills

${SKILLS.map((g) => `- ${g.group}: ${g.items.join(', ')}`).join('\n')}

## Education

${EDUCATION.map((e) => `- ${e.degree}, ${e.school}${e.location ? `, ${e.location}` : ''}`).join('\n')}

## Writing

${articles.map((a) => `- ${a.title} (${formatDate(a.date)}${a.publisher ? `, published by ${a.publisher}` : ''}): ${a.url}\n  ${a.summary}`).join('\n')}

## Frequently asked questions

${faqs(years).map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
