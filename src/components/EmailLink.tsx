'use client';

import { useEffect, useRef, useState } from 'react';

const EMAIL = 'austinjian07@gmail.com';
const SUBJECT = 'hey austin';
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`;

// Hovering "email" previews a draft card; clicking copies the address.
// The card is display-only, so the hover target is just the word itself.
// On touch screens there's no hover, so a tap shows the card while "copied" is up.
export function EmailLink() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      window.location.href = MAILTO;
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2500);
  };

  return (
    <span className="email-wrap inline-block sm:relative" data-copied={copied}>
      <button
        type="button"
        onClick={copy}
        className="email-trigger social-link -mx-1.5 -my-1 cursor-pointer rounded-md px-1.5 py-1 outline-none focus-visible:bg-[var(--chip)]"
      >
        email
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? 'email copied to clipboard' : ''}
      </span>
      <span
        aria-hidden="true"
        className="email-card absolute bottom-full left-0 z-50 mb-2 w-max max-w-full sm:-left-1.5 sm:max-w-none"
      >
        <span className="block overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-raised)] text-[13px] shadow-[var(--card-shadow)]">
          <span className="flex items-center justify-between gap-6 px-3 pt-2 pb-1.5 text-xs text-[var(--text-faint)]">
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              new message
            </span>
            <span className="relative text-right">
              <span
                className="block transition-opacity duration-200"
                style={{ opacity: copied ? 0 : 1 }}
              >
                click to copy
              </span>
              <span
                className="absolute inset-0 flex items-center justify-end gap-1 text-[var(--text-secondary)] transition-opacity duration-200"
                style={{ opacity: copied ? 1 : 0 }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M5 12.5 10 17 19 7" />
                </svg>
                copied
              </span>
            </span>
          </span>
          <span className="flex items-baseline gap-2 border-t border-[var(--border-subtle)] px-3 py-1.5">
            <span className="w-12 text-[var(--text-muted)]">to</span>
            <span className="font-medium text-[var(--text-primary)]">{EMAIL}</span>
          </span>
          <span className="flex items-baseline gap-2 border-t border-[var(--border-subtle)] px-3 py-1.5">
            <span className="w-12 text-[var(--text-muted)]">subject</span>
            <span className="font-medium text-[var(--text-primary)]">{SUBJECT}</span>
          </span>
        </span>
      </span>
    </span>
  );
}
