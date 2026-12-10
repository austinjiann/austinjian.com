import React from 'react';

interface RowProps {
  title: string;
  description?: React.ReactNode;
  right?: string;
  href?: string;
  logo?: React.ReactNode;
  logoColor?: string;
  delay?: number;
}

export const Row = ({ title, description, right, href, logo, logoColor, delay = 0 }: RowProps) => (
  <div
    className="reveal group relative flex items-start gap-2.5 py-1.5 sm:items-center transition-opacity duration-300 ease-out group-hover/list:opacity-35 group-has-[a:focus-visible]/list:opacity-35 hover:!opacity-100 has-[a:focus-visible]:!opacity-100"
    style={{ animationDelay: `${delay}ms` }}
  >
    {logo && (
      <span
        className="flex h-[1.5em] w-4 shrink-0 items-center justify-center sm:h-4"
        style={{ color: logoColor ?? 'var(--text-primary)' }}
      >
        {logo}
      </span>
    )}
    {/* Description sits beside the title; if it doesn't fit, it wraps under it. */}
    <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 font-medium text-[var(--text-primary)] outline-none after:absolute after:inset-0 after:content-['']"
        >
          {title}
        </a>
      ) : (
        <span className="shrink-0 font-medium text-[var(--text-primary)]">{title}</span>
      )}
      {description && (
        <span className="relative z-10 min-w-0 text-sm text-[var(--text-muted)] sm:text-[15px] transition-colors duration-300 group-hover:text-[var(--text-secondary)]">
          {description}
        </span>
      )}
    </div>
    {right && (
      <span className="shrink-0 pt-px text-sm text-[var(--text-date)] tabular-nums sm:pt-0">{right}</span>
    )}
  </div>
);
