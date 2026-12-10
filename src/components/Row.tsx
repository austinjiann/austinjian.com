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
    className="reveal group relative flex items-center gap-2.5 py-1.5 transition-opacity duration-300 ease-out group-hover/list:opacity-35 group-has-[a:focus-visible]/list:opacity-35 hover:!opacity-100 has-[a:focus-visible]:!opacity-100"
    style={{ animationDelay: `${delay}ms` }}
  >
    {logo && (
      <span
        className="flex size-4 shrink-0 items-center justify-center"
        style={{ color: logoColor ?? 'var(--text-primary)' }}
      >
        {logo}
      </span>
    )}
    <div className="flex min-w-0 flex-1 items-baseline gap-2.5">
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
        <span className="relative z-10 min-w-0 truncate text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--text-secondary)]">
          {description}
        </span>
      )}
    </div>
    {right && (
      <span className="shrink-0 text-sm text-[var(--text-date)] tabular-nums">{right}</span>
    )}
  </div>
);
