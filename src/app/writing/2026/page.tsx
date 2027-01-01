import type { Metadata } from 'next';
import Link from 'next/link';
import { Article, readingMinutes, tocItems } from '@/components/Article';
import { TableOfContents } from '@/components/TableOfContents';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SITE_URL, writing } from '@/content';
import { blocks } from './content';

const post = writing.find((w) => w.href === '/writing/2026')!;
const description = '2026 was a year of many firsts, trying new things, and learning a lot about myself.';
const thumbnail = {
  url: '/writing/2026.jpg',
  width: 1200,
  height: 630,
  alt: 'the new york skyline at night with 2026 drawn over it in red',
};

export const metadata: Metadata = {
  title: post.title,
  description,
  alternates: { canonical: post.href },
  openGraph: {
    title: post.title,
    description,
    url: post.href,
    siteName: 'Austin Jian',
    type: 'article',
    publishedTime: post.date,
    images: [thumbnail],
  },
  twitter: {
    card: 'summary_large_image',
    title: post.title,
    description,
    creator: '@austinjian_',
    images: [thumbnail],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description,
  datePublished: post.date,
  url: `${SITE_URL}${post.href}`,
  author: { '@id': `${SITE_URL}/#person` },
};

const date = new Date(post.date)
  .toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })
  .toLowerCase();

export default function Post() {
  return (
    <div className="flex min-h-screen justify-center bg-[var(--background)] font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="w-full max-w-2xl px-6 py-16 text-[15px] sm:px-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="reveal font-medium tracking-tight text-[var(--text-primary)]">
            austin jian
          </Link>
          <ThemeToggle />
        </header>

        <h1
          className="reveal mt-12 text-[28px] leading-tight font-semibold tracking-tight text-balance text-[var(--text-primary)]"
          style={{ animationDelay: '80ms' }}
        >
          {post.title}
        </h1>
        <p className="reveal reveal-soft mt-3 text-sm text-[var(--text-date)]" style={{ animationDelay: '160ms' }}>
          <time dateTime={post.date}>{date}</time> · {readingMinutes(blocks)} min read
        </p>

        <div className="reveal reveal-soft mt-8" style={{ animationDelay: '240ms' }}>
          <Article blocks={blocks} />
        </div>

        <footer className="mt-16">
          <Link href="/" className="chip">
            ← back home
          </Link>
        </footer>
      </main>
      <TableOfContents items={tocItems(blocks)} />
    </div>
  );
}
