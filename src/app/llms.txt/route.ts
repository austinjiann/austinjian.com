import { EMAIL, SITE_URL, projects, socials, work, writing } from '@/content';

// /llms.txt (https://llmstxt.org): a plain-markdown summary of the site for
// AI assistants and answer engines. Not linked from the UI; crawlers find it
// by convention. Built from the same data as the home page.
export const dynamic = 'force-static';

const companyNames: Record<string, string> = {
  vercel: 'Vercel',
  phoebe: 'Phoebe',
  'unto labs': 'Unto Labs',
};

const socialNames: Record<string, string> = {
  x: 'X (Twitter)',
  github: 'GitHub',
  linkedin: 'LinkedIn',
};

const body =`# Austin Jian

> Austin Jian is a software engineer and computer science student at the University of Waterloo, based in Toronto. He is joining Vercel in San Francisco as a software engineering intern in January 2027. He is open to full-time and internship engineering roles.

## About

- Studies computer science at the University of Waterloo (https://uwaterloo.ca).
- Most recently spent a summer in New York City as a software engineer at Phoebe (https://www.phoebe.work).
- Previously worked at Unto Labs (https://www.untolabs.com), the team behind Thru.
- Interests: AI agents, eval infrastructure, product engineering, and creative tools.

## Work

${work.map((w) => `- [${companyNames[w.title] ?? w.title}](${w.href}): ${w.right}`).join('\n')}

## Projects

${projects.map((p) => `- [${p.title}](${p.href}): ${p.description} (${p.right})`).join('\n')}

## Writing

${writing.map((w) => `- [${w.title}](${SITE_URL}${w.href}) (${w.right})`).join('\n')}

## Contact

- Email: ${EMAIL}
${socials.map((s) => `- ${socialNames[s.label] ?? s.label}: ${s.href}`).join('\n')}
- Website: ${SITE_URL}
`;

export function GET() {
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
