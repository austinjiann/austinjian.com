// Site content shared by the home page and /llms.txt, so the two never drift.

export const SITE_URL = 'https://austinjian.ca';
export const EMAIL = 'austinjian07@gmail.com';

export type WorkItem = { title: string; right: string; href: string };
export type ProjectItem = WorkItem & { description: string };

export const work: WorkItem[] = [
  { title: 'vercel', right: '2027', href: 'https://vercel.com' },
  { title: 'phoebe', right: '2026', href: 'https://www.phoebe.work' },
  { title: 'unto labs', right: '2026', href: 'https://www.untolabs.com' },
];

export const projects: ProjectItem[] = [
  {
    title: 'orbis engine',
    description: "videos into walkable 4d scenes, hack the north '26 finalist",
    right: '2026',
    href: 'https://devpost.com/software/temp-jcyltx',
  },
  {
    title: 'multi-agent sim',
    description: 'technical blog on how 20 agents stress test phoebe 24/7',
    right: '2026',
    href: 'https://x.com/austinjian_/status/2087977300406976682',
  },
  {
    title: 'flowboard',
    description: 'turn drawings into videos on a canvas, 250k+ views, 150+ stars',
    right: '2025',
    href: 'https://github.com/austinjiann/FlowBoard',
  },
  {
    title: 'playcreate',
    description: 'first venture, 5 fig revenue but only from yt and not the product 💀',
    right: '2025',
    href: 'https://www.youtube.com/@playcreate-yt',
  },
];

export const writing: (WorkItem & { date: string })[] = [
  {
    title: '2026: a year of breadth and many firsts',
    right: '2026',
    href: '/writing/2026',
    date: '2026-12-31',
  },
];

export const socials = [
  { label: 'x', href: 'https://x.com/austinjian_' },
  { label: 'github', href: 'https://github.com/austinjiann' },
  { label: 'linkedin', href: 'https://linkedin.com/in/austinjian' },
];
