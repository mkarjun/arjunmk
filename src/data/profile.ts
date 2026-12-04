// Single source of truth for every fact on the site.
// Only verified facts go here. Pages, JSON-LD and llms.txt all read from this file,
// so a change here updates the whole site consistently.

export const SITE = {
  url: 'https://mkarjun.com',
  name: 'Arjun Manoj Kumar',
  shortName: 'Arjun MK',
  handle: 'mkarjun',
  lastUpdated: '2026-12-04',
  ogImage: '/og-image.png',
};

// Years of professional experience, shown as "6+". Set by hand: the career started in Aug 2020 with a
// five-month gap in 2022, so a computed figure would overstate it. Next change: 7 from Dec 2027.
const YEARS_OF_EXPERIENCE = 6;

export function yearsOfExperience(): number {
  return YEARS_OF_EXPERIENCE;
}

export const PERSON = {
  name: 'Arjun Manoj Kumar',
  alternateName: ['Arjun MK', 'mkarjun'],
  jobTitle: 'DevOps Engineer',
  employer: 'Urolime',
  employerUrl: 'https://urolime.com/',
  city: 'Kozhikode',
  region: 'Kerala',
  country: 'India',
  countryCode: 'IN',
  origin: 'UAE-bred',
  email: 'arjun@mkarjun.com',
  calendly: 'https://calendly.com/arjun-mkarjun',
  openToOpportunities: true,
  direction: 'MLOps, AI infrastructure and applied R&D',
  learning: 'quantum computing',
  photo: { webp: '/profile.webp', jpg: '/profile.jpg', width: 590, height: 376 },
  resumeUrl: 'https://drive.google.com/file/d/1SEmpR_LQ12M11SdH-FVp6yZmIn5inOeD/view?usp=sharing',
  cvUrl: 'https://drive.google.com/file/d/1MYcErceMvZhJwaOCwv8auM5g5sKQFmk_/view',
  profiles: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/arjun-manoj-kumar-k', handle: 'arjun-manoj-kumar-k' },
    { label: 'GitHub', url: 'https://github.com/mkarjun', handle: 'mkarjun' },
    { label: 'Blog', url: 'https://content.mkarjun.com', handle: 'content.mkarjun.com' },
  ],
};

export type Role = {
  id: string;
  title: string;
  company: string;
  location?: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, undefined = present
  summary?: string;
  highlights: { client?: string; text: string }[];
};

export const EXPERIENCE: Role[] = [
  {
    id: 'urolime',
    title: 'DevOps Engineer',
    company: 'Urolime',
    start: '2026-11',
    highlights: [],
  },
  {
    id: 'abilytics',
    title: 'DevOps Engineer',
    company: 'Abilytics',
    location: 'Kochi',
    start: '2022-07',
    end: '2026-10',
    highlights: [
      { client: 'Western Union', text: 'Designed AWS infrastructure in Terraform: ECS, API Gateway and Lambda.' },
      { client: 'Nuvineer', text: 'Architected a full GCP solution on Cloud Run, Cloud SQL and the Cloud SQL Auth Proxy, then replicated it on AWS for multi-cloud.' },
      { client: 'Nutanix', text: 'Managed Kubernetes clusters and Jenkins CI/CD pipelines.' },
      { client: 'Sarto', text: 'Implemented AWS CodePipeline and CodeDeploy automation.' },
      { text: 'Built an AI-based web app that generates infrastructure architecture.' },
    ],
  },
  {
    id: 'carestack',
    title: 'DevOps Engineer',
    company: 'CareStack',
    location: 'Thiruvananthapuram',
    start: '2021-04',
    end: '2022-01',
    summary: 'SaaS dental practice management platform serving 2000+ clients.',
    highlights: [
      { text: 'Led the Account Deletion Tool project, automating Azure, MySQL, SMTP, Plivo and GoDaddy steps. Cut infrastructure decommissioning time by 15%.' },
      { text: 'Kept critical production servers at 99% uptime with 24/7 support.' },
      { text: 'Automated Azure analytics log checks and set up Logic Apps for alerting.' },
      { text: 'Ran Scrum stand-ups and managed Jira for the team.' },
    ],
  },
  {
    id: 'megarcus',
    title: 'System Engineer',
    company: 'MegArcus',
    location: 'Remote',
    start: '2020-08',
    end: '2021-04',
    summary: 'Cloud services company focused on migration and eCommerce.',
    highlights: [
      { text: 'Built an omnichannel chat service with Amazon Connect, EC2, SNS and Lex.' },
      { text: 'Hosted Magento 2 on EC2 with a LAMP stack behind CloudFront.' },
      { text: 'Managed AWS and Azure billing and cost reduction, and set up CI/CD.' },
    ],
  },
];

export const EDUCATION = [
  { degree: 'B.Tech, Electronics & Communication Engineering', school: 'Model Engineering College', location: 'Kochi' },
  { degree: 'Diploma in Mechatronics (3 years)', school: 'Nettur Technical Training Foundation (NTTF)' },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'AI / ML & MLOps', items: ['LLM fine-tuning', 'Small language models', 'RAG', 'Databricks', 'Vector Search', 'Amazon Bedrock', 'Ollama', 'Security log analysis'] },
  { group: 'Cloud', items: ['AWS', 'Azure', 'Google Cloud', 'Cloud Run', 'Lambda', 'ECS', 'Cloud SQL'] },
  { group: 'Infrastructure as code', items: ['Terraform', 'CloudFormation', 'Env0'] },
  { group: 'CI/CD', items: ['Jenkins', 'GitHub Actions', 'AWS CodePipeline', 'Spinnaker'] },
  { group: 'Containers', items: ['Docker', 'Kubernetes'] },
  { group: 'Ops & tooling', items: ['Linux', 'Git', 'Grafana', 'MySQL'] },
];

export const PAPER = {
  id: 'slm-industrial-security',
  path: '/research/slm-industrial-security/',
  title: 'Small Language Models for Industrial Security: Log Analysis and Incident Response in Production Environments',
  venue: 'ICAIEI 2026',
  venueLong: 'International Conference on Artificial Intelligence & Engineering Innovations',
  type: 'Conference paper',
  status: 'Presented',
  date: '2026-02-22',
  // Authors in paper order. Arjun confirmed this order on 4 Dec 2026 (Arjun first, then Ajay, then Dr. Binesh).
  // With authorOrderConfirmed false, the site prints no formal citation and lists the co-authors as "with ...".
  authors: [
    { name: 'Arjun Manoj Kumar', citationName: 'Arjun Manoj Kumar', self: true },
    { name: 'Ajay Nath S A', citationName: 'Ajay Nath S A' },
    { name: 'Dr. Binesh T', citationName: 'Binesh T', honorificPrefix: 'Dr.' },
  ] as { name: string; citationName: string; self?: boolean; honorificPrefix?: string }[],
  authorOrderConfirmed: true,
  doi: null as string | null,
  proceedingsUrl: null as string | null,
  model: 'Qwen2.5-1.5B (fine-tuned)',
  dataset: 'UNSW-NB15',
  results: [
    { label: 'Accuracy', value: '96.6%', note: 'on UNSW-NB15' },
    { label: 'Average inference latency', value: '75 ms' },
    { label: 'Memory footprint', value: '2.32 GB' },
  ],
  summary:
    'Compact language models can analyse security logs and support incident response in production systems without large-model infrastructure. A fine-tuned Qwen2.5-1.5B model reached 96.6% accuracy on the UNSW-NB15 dataset with 75 ms average inference latency and a 2.32 GB memory footprint.',
  announcement: 'https://www.linkedin.com/posts/arjun-manoj-kumar-k_slmindustrialsecurity-activity-7431598860252143616-eF_9',
  topics: ['Small language models', 'Security log analysis', 'Incident response', 'Industrial security'],
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  year?: string;
  oneLiner: string;
  body: string[];
  stack: string[];
  links: { label: string; url: string }[];
  featured: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: 'course-creator',
    name: 'Course Creator',
    kind: 'AI web app',
    oneLiner: 'Turns any topic into a structured course with curated YouTube videos, difficulty-based lessons, quizzes and badges.',
    body: [
      'Course Creator takes a topic and turns it into a structured course: difficulty-based lessons, curated YouTube videos, interactive quizzes and achievement badges.',
      'Sign-in uses Google OAuth, and video curation uses the YouTube API.',
    ],
    stack: ['AI', 'Google OAuth', 'YouTube Data API'],
    links: [{ label: 'Open Course Creator', url: 'https://coursecreator.mkarjun.com' }],
    featured: true,
  },
  {
    slug: 'home-server-lab',
    name: 'Home Server Lab',
    kind: 'Self-hosted infrastructure',
    oneLiner: 'A 24/7 Ubuntu server on repurposed hardware running 7 Docker containers for media, home automation, workflows and monitoring.',
    body: [
      'A 2nd-generation Intel Core i5 machine with 16 GB of RAM, repurposed as an always-on Ubuntu server.',
      'It runs 7 Docker containers, including Jellyfin for media streaming, Home Assistant for home automation, n8n for workflow automation, Grafana for monitoring and Pi-hole for network-wide DNS filtering.',
    ],
    stack: ['Ubuntu', 'Docker', 'Jellyfin', 'Home Assistant', 'n8n', 'Grafana', 'Pi-hole'],
    links: [],
    featured: true,
  },
  {
    slug: 'terraform-starter-guide',
    name: 'Terraform Starter Guide',
    kind: 'Open-source learning resource',
    oneLiner: 'A structured 30-day Terraform curriculum for beginners: IaC fundamentals, modules, state management and best practices.',
    body: [
      'An open-source guide for people new to Terraform, organised as a 30-day curriculum.',
      'It covers infrastructure-as-code fundamentals, modules, state management and best practices.',
    ],
    stack: ['Terraform', 'IaC', 'Docs'],
    links: [{ label: 'Read the guide', url: 'https://mkarjun.github.io/TerraformDocs/#/' }],
    featured: false,
  },
  {
    slug: 'smart-metering',
    name: 'Smart Metering System',
    kind: 'Engineering college project',
    oneLiner: 'IoT system combining energy, water and gas meters with real-time communication and a web dashboard.',
    body: [],
    stack: ['IoT', 'Sensors', 'Web dashboard'],
    links: [],
    featured: false,
  },
  {
    slug: 'assistive-robot',
    name: 'Personal Assistant Robot',
    kind: 'Mechatronics project',
    oneLiner: 'Assistive robot for people with disabilities: a vehicle with a robotic arm, controlled by hand gestures and a joystick to pick and place objects.',
    body: [],
    stack: ['Arduino', 'Robotics', 'Gesture control'],
    links: [{ label: 'Watch the demo', url: 'https://www.youtube.com/watch?v=Mkc4fw-3o4I' }],
    featured: false,
  },
];

export type Article = {
  title: string;
  url: string;
  date: string; // YYYY-MM-DD or YYYY-MM
  summary: string;
  tag: string;
  publisher?: string;
};

// Fallback list. At build time, newer posts from the Hashnode feed are merged in (see src/lib/articles.ts).
export const ARTICLES: Article[] = [
  {
    title: 'Rebuilding Our Internal Sales Copilot on Databricks: From RAG to Production',
    url: 'https://abilytics.com/insights/rebuilding-internal-sales-copilot-databricks-rag-production',
    date: '2026-08',
    summary: 'Moving an internal sales copilot from AWS to Databricks, and rebuilding its retrieval pipeline from an in-memory store to Delta tables and Vector Search.',
    tag: 'RAG · Databricks',
    publisher: 'Abilytics',
  },
  {
    title: 'DeepSeek Unleashed – Part 2: The Core',
    url: 'https://content.mkarjun.com/deepseek-unleashed-part-2-the-core',
    date: '2025-04-27',
    summary: 'Running DeepSeek locally with Ollama: a private LLM playground on a laptop, with no cloud bill.',
    tag: 'LLMs',
  },
  {
    title: 'DeepSeek Unleashed – Part 1: From Bedrock to Control',
    url: 'https://content.mkarjun.com/deepseek-from-bedrock-to-control',
    date: '2025-04-28',
    summary: 'Running DeepSeek on Amazon Bedrock, where managed infrastructure meets a capable open model.',
    tag: 'LLMs',
  },
  {
    title: 'The Future of Platform Engineering 2025',
    url: 'https://content.mkarjun.com/the-future-of-platform-engineering-2025',
    date: '2024-12-20',
    summary: 'Trends and predictions for platform engineering in 2025 and the years after.',
    tag: 'Platform engineering',
  },
  {
    title: 'Elevate Your Container Game: Simplifying Container Development with Finch',
    url: 'https://content.mkarjun.com/elevate-your-container-game-simplifying-container-development-with-finch',
    date: '2023-12-29',
    summary: 'How AWS Finch simplifies container development as a lightweight, open-source Docker alternative.',
    tag: 'Containers',
  },
];

export type Faq = { q: string; a: string };

export function faqs(years: number): Faq[] {
  return [
    {
      q: 'Who is Arjun Manoj Kumar?',
      a: `Arjun Manoj Kumar (Arjun MK) is a DevOps Engineer at Urolime, based in Kozhikode (Calicut), Kerala, India, with more than ${years} years of experience on AWS, Azure and Google Cloud using Terraform, Kubernetes, Docker and CI/CD. Arjun is moving into MLOps, AI infrastructure and applied R&D, and ${isFirstAuthor() ? 'is first author of' : 'co-authored'} an ICAIEI 2026 paper on small language models for security.`,
    },
    {
      q: 'Where does Arjun Manoj Kumar work?',
      a: 'Arjun Manoj Kumar has been a DevOps Engineer at Urolime since November 2026. Before that, Arjun was a DevOps Engineer at Abilytics in Kochi from July 2022 to October 2026, on client work for Western Union, Nuvineer, Nutanix and Sarto; a DevOps Engineer at CareStack, Thiruvananthapuram (2021 to 2022); and a System Engineer at MegArcus (2020 to 2021).',
    },
    {
      q: 'What does Arjun Manoj Kumar do in MLOps and AI infrastructure?',
      a: `Arjun Manoj Kumar is moving from DevOps into MLOps and AI infrastructure. Arjun ${isFirstAuthor() ? 'is first author of' : 'co-authored'} an ICAIEI 2026 paper on fine-tuning Qwen2.5-1.5B, a small language model, for security log analysis; has run DeepSeek on Amazon Bedrock and locally with Ollama; and has written about rebuilding an internal sales copilot's RAG pipeline on Databricks with Vector Search. Arjun also built Course Creator, an AI app that turns any topic into a structured course.`,
    },
    {
      q: 'What research has Arjun Manoj Kumar published?',
      a: `Arjun Manoj Kumar ${isFirstAuthor() ? 'is first author of' : 'co-authored'} the conference paper "${PAPER.title}", written with ${coAuthors()} and presented at ICAIEI 2026 on 22 February 2026. A fine-tuned Qwen2.5-1.5B model reached 96.6% accuracy on UNSW-NB15 with 75 ms average latency and a 2.32 GB memory footprint.`,
    },
    {
      q: 'Which cloud platforms and DevOps tools does Arjun Manoj Kumar use?',
      a: 'Arjun Manoj Kumar works across AWS, Microsoft Azure and Google Cloud. At Abilytics, Arjun designed AWS infrastructure for Western Union with Terraform (ECS, API Gateway, Lambda), built a Google Cloud solution on Cloud Run and Cloud SQL for Nuvineer, and managed Kubernetes clusters and Jenkins CI/CD pipelines for Nutanix. Other tools include CloudFormation, GitHub Actions, AWS CodePipeline and Docker.',
    },
    {
      q: 'Is Arjun Manoj Kumar open to new opportunities?',
      a: `Yes. Arjun Manoj Kumar is open to new opportunities, especially in MLOps, AI infrastructure and applied R&D, building on more than ${years} years of DevOps work across AWS, Azure and Google Cloud. To discuss a role or project, email arjun@mkarjun.com or book a call at calendly.com/arjun-mkarjun.`,
    },
    {
      q: 'How can I contact Arjun Manoj Kumar?',
      a: 'Email Arjun Manoj Kumar at arjun@mkarjun.com, book a call through Calendly at calendly.com/arjun-mkarjun, or connect on LinkedIn at linkedin.com/in/arjun-manoj-kumar-k.',
    },
  ];
}

export const NAV = [
  { href: '/about/', label: 'About' },
  { href: '/research/', label: 'Research' },
  { href: '/projects/', label: 'Projects' },
  { href: '/writing/', label: 'Writing' },
  { href: '/resume/', label: 'Resume' },
];

export function formatMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, 1)).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export function formatDate(d: string): string {
  if (d.length === 7) return formatMonth(d);
  return new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

// Every indexable page. The sitemap and llms.txt are built from this list.
export const ROUTES: { path: string; title: string; summary: string }[] = [
  { path: '/', title: 'Home', summary: 'Who Arjun Manoj Kumar is, current work, direction, research, selected projects and writing.' },
  { path: '/about/', title: 'About', summary: 'Full bio, background, skills, education and frequently asked questions.' },
  { path: '/research/', title: 'Research', summary: 'A presented conference paper and research interests in MLOps, small language models and AI infrastructure.' },
  { path: '/research/slm-industrial-security/', title: 'Paper: Small Language Models for Industrial Security', summary: `ICAIEI 2026 conference paper: summary, results, authors${PAPER.authorOrderConfirmed ? ' and citation' : ''}.` },
  { path: '/projects/', title: 'Projects', summary: 'Course Creator, a home server lab, the Terraform Starter Guide and hardware projects.' },
  { path: '/writing/', title: 'Writing', summary: 'Articles on LLMs, RAG, platform engineering and containers.' },
  { path: '/resume/', title: 'Resume', summary: 'Experience, education, skills and downloadable resume and CV.' },
];

// ---------- Derived phrases, so pages never hand-type facts that live above ----------

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

export const currentRole = () => EXPERIENCE.find((r) => !r.end)!;
export const role = (id: string) => EXPERIENCE.find((r) => r.id === id)!;

export function formatMonthLong(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Time in a role as words ("four years", "one year", "less than a year"); an open role runs to the build date. */
export function tenureWords(r: Role, now = new Date()): string {
  const [sy, sm] = r.start.split('-').map(Number);
  const [ey, em] = r.end ? r.end.split('-').map(Number) : [now.getUTCFullYear(), now.getUTCMonth() + 1];
  const years = Math.floor(((ey - sy) * 12 + (em - sm) + 1) / 12);
  if (years < 1) return 'less than a year';
  return `${NUMBER_WORDS[years] ?? String(years)} year${years === 1 ? '' : 's'}`;
}

/** "22 February 2026" */
export function formatDateLong(d: string): string {
  return new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** "Western Union, Nuvineer, Nutanix and Sarto" */
export const clientList = (r: Role) => listAnd(r.highlights.filter((h) => h.client).map((h) => h.client!));

export function listAnd(items: string[]): string {
  return items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : items.join('');
}

export const year = (ym: string) => ym.slice(0, 4);

/** "Ajay Nath S A and Dr. Binesh T": the co-authors, without implying an author order. */
export function coAuthors(): string {
  return listAnd(PAPER.authors.filter((a) => !a.self).map((a) => a.name));
}

/** True when the confirmed author order puts Arjun first. */
export function isFirstAuthor(): boolean {
  return PAPER.authorOrderConfirmed && !!PAPER.authors[0]?.self;
}

/** "Arjun Manoj Kumar (first author), Ajay Nath S A and Dr. Binesh T", in paper order. Only meaningful once the order is confirmed. */
export function authorsInOrder(): string {
  return listAnd(PAPER.authors.map((a, i) => (a.self && i === 0 ? `${a.name} (first author)` : a.name)));
}

/**
 * Byline for the paper. Confirmed order: "by Arjun Manoj Kumar (first author), Ajay Nath S A and Dr. Binesh T".
 * Unconfirmed: "co-authored by Arjun Manoj Kumar with Ajay Nath S A and Dr. Binesh T" (no order implied).
 */
export const paperByline = () =>
  PAPER.authorOrderConfirmed ? `by ${authorsInOrder()}` : `co-authored by ${PERSON.name} with ${coAuthors()}`;

/** Publication status of the paper, from the DOI and proceedings fields. */
export function paperStatus(): { text: string; url?: string } {
  if (PAPER.doi) return { text: `Published, DOI ${PAPER.doi}`, url: `https://doi.org/${PAPER.doi}` };
  if (PAPER.proceedingsUrl) return { text: 'Published in the conference proceedings', url: PAPER.proceedingsUrl };
  return { text: 'Presented. Not yet in published proceedings, and no DOI yet.' };
}
