import { HoverLink } from '@/components/HoverLink';
import { Row } from '@/components/Row';
import { Header } from '@/components/Header';
import { WebringBadge } from '@/components/WebringBadge';
import { Reveal, words } from '@/components/Reveal';
import { EmailLink } from '@/components/EmailLink';
import { ThemeToggle } from '@/components/ThemeToggle';
import type { ReactNode } from 'react';
import { PhoebeLogo, ThruLogo, VercelLogo } from '@/components/Logos';
import { EMAIL, projects as projectItems, socials, work, writing } from '@/content';

const logos: Record<string, { logo: ReactNode; logoColor: string }> = {
  vercel: { logo: <VercelLogo className="h-3 w-auto" />, logoColor: 'var(--logo-vercel)' },
  phoebe: { logo: <PhoebeLogo className="size-[13px]" />, logoColor: 'var(--logo-phoebe)' },
  'unto labs': { logo: <ThruLogo className="h-[15px] w-auto" />, logoColor: 'var(--logo-thru)' },
};

const workItems = work.map((item) => ({ ...item, ...logos[item.title] }));

// Bio copy, split into phrases for the word-by-word entrance.
const bioIntro = [
  ...words("i'm a software engineer and cs student at the"),
  <>
    <HoverLink href="https://uwaterloo.ca">university of waterloo</HoverLink>.
  </>,
];
const bioNow = [
  ...words("currently in school and based in toronto. in january, i'll be moving to san francisco to intern at"),
  <>
    <HoverLink href="https://vercel.com">vercel</HoverLink>.
  </>,
];
const bioPast = [
  ...words('most recently, i spent a summer in new york city working at'),
  <HoverLink key="phoebe" href="https://www.phoebe.work">phoebe</HoverLink>,
  ...words('and previously at'),
  <>
    <HoverLink href="https://www.untolabs.com">unto labs</HoverLink>.
  </>,
];
const bioOpen = words("i'm open to full time/intern engineering roles. say hi below :)");

// Text reveals over ~800ms total, then each row follows.
const BIO_PHRASES = bioIntro.length + bioNow.length + bioPast.length + bioOpen.length;
const STEP = 800 / BIO_PHRASES;
const ROW_START = 750;
const ROW_STEP = 70;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://austinjian.ca/#person",
      name: "Austin Jian",
      url: "https://austinjian.ca",
      email: `mailto:${EMAIL}`,
      sameAs: [
        "https://twitter.com/austinjian_",
        "https://github.com/austinjiann",
        "https://linkedin.com/in/austinjian",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Waterloo",
        url: "https://uwaterloo.ca",
      },
      knowsAbout: [
        "AI agents",
        "eval infrastructure",
        "product engineering",
        "distributed systems",
        "creative tools",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://austinjian.ca/#website",
      url: "https://austinjian.ca",
      name: "Austin Jian",
      author: {
        "@id": "https://austinjian.ca/#person",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://austinjian.ca/#projects",
      name: "Projects",
      itemListElement: projectItems.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        description: item.description,
        url: item.href,
      })),
    },
  ],
};

export default function Home() {
  const rowDelay = (i: number) => ROW_START + i * ROW_STEP;
  const writingStart = workItems.length + projectItems.length;
  const rowCount = writingStart + writing.length;
  const sectionLabel = 'reveal reveal-soft text-sm text-[var(--text-faint)]';

  return (
    <div className="flex min-h-screen justify-center bg-[var(--background)] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="flex min-h-screen w-full max-w-2xl flex-col justify-center px-6 py-16 text-[15px] sm:px-8">
        <header className="flex items-center justify-between">
          <Header />
          <ThemeToggle />
        </header>

        <div className="mt-5 space-y-3 leading-relaxed text-[var(--text-secondary)]">
          <p>
            <Reveal phrases={bioIntro} step={STEP} />
          </p>
          <p>
            <Reveal phrases={[...bioNow, ...bioPast]} start={bioIntro.length} step={STEP} />
          </p>
          <p>
            <Reveal phrases={bioOpen} start={bioIntro.length + bioNow.length + bioPast.length} step={STEP} />
          </p>
        </div>

        <section className="mt-10">
          <h2 className={sectionLabel} style={{ animationDelay: `${ROW_START - 50}ms` }}>
            work
          </h2>
          <div className="group/list mt-2 flex flex-col">
            {workItems.map((item, i) => (
              <Row key={item.title} {...item} delay={rowDelay(i)} />
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className={sectionLabel} style={{ animationDelay: `${rowDelay(workItems.length) - 50}ms` }}>
            projects
          </h2>
          <div className="group/list mt-2 flex flex-col">
            {projectItems.map((item, i) => (
              <Row key={item.title} {...item} delay={rowDelay(workItems.length + i)} />
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className={sectionLabel} style={{ animationDelay: `${rowDelay(writingStart) - 50}ms` }}>
            writing
          </h2>
          <div className="group/list mt-2 flex flex-col">
            {writing.map(({ title, right, href }, i) => (
              <Row key={title} title={title} right={right} href={href} delay={rowDelay(writingStart + i)} />
            ))}
          </div>
        </section>

        <section
          className="reveal reveal-soft mt-8"
          style={{ animationDelay: `${rowDelay(rowCount)}ms` }}
        >
          <h2 className="text-sm text-[var(--text-faint)]">elsewhere</h2>
          {/* relative: on phones the email card anchors to this row so it stays on screen. */}
          <div className="relative mt-2.5 flex items-center justify-between">
            <nav className="flex items-center gap-5">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-link">
                  {s.label}
                </a>
              ))}
              <EmailLink />
            </nav>
            <WebringBadge siteUrl="austinjian.ca" />
          </div>
        </section>
      </main>
    </div>
  );
}
