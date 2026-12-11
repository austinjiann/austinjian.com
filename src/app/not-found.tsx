import type { Metadata } from 'next';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export const metadata: Metadata = {
  title: '404',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen justify-center bg-[var(--background)] font-sans">
      <main className="flex min-h-screen w-full max-w-2xl flex-col justify-center px-6 py-16 text-[15px] sm:px-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="reveal font-medium tracking-tight text-[var(--text-primary)]">
            austin jian
          </Link>
          <ThemeToggle />
        </header>

        <div className="mt-5 space-y-3 leading-relaxed text-[var(--text-secondary)]">
          <p className="reveal" style={{ animationDelay: '120ms' }}>
            <span className="text-[var(--text-faint)] tabular-nums">404</span> · this page doesn&apos;t exist.
          </p>
          <p className="reveal" style={{ animationDelay: '240ms' }}>
            <Link href="/" className="chip">
              ← back home
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
