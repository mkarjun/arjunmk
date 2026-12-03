// JSON-LD builders. Every node about Arjun points at one Person @id, so search
// engines and AI answer engines merge the pages into a single entity.
import { SITE, PERSON, EXPERIENCE, EDUCATION, PAPER, yearsOfExperience } from '../data/profile';

export const ID = {
  website: `${SITE.url}/#website`,
  person: `${SITE.url}/#person`,
  paper: `${SITE.url}${PAPER.path}#paper`,
};

export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE.url}${path}`);

export function personDescription(years = yearsOfExperience()) {
  return `${PERSON.jobTitle} at ${PERSON.employer}, based in ${PERSON.city}, ${PERSON.region}, ${PERSON.country}, with ${years}+ years on AWS, Azure and Google Cloud (Terraform, Kubernetes, Docker, CI/CD), moving into ${PERSON.direction}. Co-author of an ${PAPER.venue} paper on small language models for security log analysis and incident response.`;
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': ID.website,
    url: `${SITE.url}/`,
    name: SITE.name,
    alternateName: ['Arjun MK', 'mkarjun.com'],
    inLanguage: 'en',
    publisher: { '@id': ID.person },
  };
}

export function personNode() {
  const current = EXPERIENCE.find((r) => !r.end);
  return {
    '@type': 'Person',
    '@id': ID.person,
    name: PERSON.name,
    alternateName: PERSON.alternateName,
    url: `${SITE.url}/`,
    image: {
      '@type': 'ImageObject',
      url: abs(PERSON.photo.jpg),
      width: PERSON.photo.width,
      height: PERSON.photo.height,
    },
    jobTitle: PERSON.jobTitle,
    description: personDescription(),
    email: `mailto:${PERSON.email}`,
    worksFor: current
      ? { '@type': 'Organization', name: current.company, url: 'https://urolime.com/' }
      : undefined,
    address: {
      '@type': 'PostalAddress',
      addressLocality: PERSON.city,
      addressRegion: PERSON.region,
      addressCountry: PERSON.countryCode,
    },
    homeLocation: { '@type': 'Place', name: `${PERSON.city}, ${PERSON.region}, ${PERSON.country}` },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: `${EDUCATION[0].school}, ${EDUCATION[0].location}` },
      { '@type': 'EducationalOrganization', name: EDUCATION[1].school },
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: PERSON.jobTitle,
      occupationLocation: { '@type': 'Country', name: PERSON.country },
      skills: 'AWS, Azure, Google Cloud, Terraform, Kubernetes, Docker, CI/CD, MLOps, LLM fine-tuning, RAG',
    },
    knowsAbout: [
      'DevOps',
      'MLOps',
      'AI infrastructure',
      'Amazon Web Services',
      'Microsoft Azure',
      'Google Cloud Platform',
      'Terraform',
      'Kubernetes',
      'Docker',
      'CI/CD',
      'Infrastructure as Code',
      'Platform engineering',
      'LLM fine-tuning',
      'Small language models',
      'Retrieval-augmented generation',
      'Databricks',
      'Amazon Bedrock',
      'Ollama',
      'Security log analysis',
      'Incident response',
    ],
    sameAs: PERSON.profiles.map((p) => p.url),
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function webPageNode(opts: {
  type?: string;
  path: string;
  name: string;
  description: string;
  extra?: Record<string, unknown>;
}) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': ID.website },
    about: { '@id': ID.person },
    inLanguage: 'en',
    dateModified: SITE.lastUpdated,
    ...opts.extra,
  };
}

export function graph(...nodes: unknown[]) {
  return { '@context': 'https://schema.org', '@graph': [websiteNode(), personNode(), ...nodes] };
}
