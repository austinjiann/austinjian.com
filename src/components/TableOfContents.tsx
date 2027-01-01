'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

export type TocItem = { id: string; text: string; level: number };

// A heading counts as current once it's this far from the top of the window.
const READING_LINE = 140;

// Notion-style outline: a rail of ticks on the right edge, one per heading, that
// opens into the full list on hover, tap or focus.
export function TableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const rail = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const { scrollHeight } = document.documentElement;
      // The last sections are too short to reach the reading line.
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2) {
        setActive(items.length - 1);
        return;
      }
      const passed = items.filter((item) => {
        const heading = document.getElementById(item.id);
        return heading && heading.getBoundingClientRect().top <= READING_LINE;
      });
      setActive(Math.max(0, passed.length - 1));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (nav.current?.contains(document.activeElement)) rail.current?.focus();
      setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const jump = (e: MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <nav
      ref={nav}
      aria-label="Table of contents"
      data-open={open}
      className="toc fixed top-28 right-4 z-40 hidden md:block"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={rail}
        type="button"
        aria-label="Show table of contents"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="toc-rail -m-2 flex cursor-pointer flex-col items-end gap-[11px] rounded-md p-2"
      >
        {items.map((item, i) => (
          <span key={item.id} className="toc-tick" data-level={item.level} data-active={i === active} />
        ))}
      </button>
      <div className="toc-panel absolute top-0 right-0 max-h-[calc(100vh-8rem)] w-72 overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-raised)] p-2 text-[13px] leading-snug shadow-[var(--card-shadow)]">
        {items.map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={i === active ? 'location' : undefined}
            onClick={(e) => jump(e, item.id)}
            className={`toc-link block rounded-md py-1.5 pr-2 ${item.level === 2 ? 'pl-2' : 'pl-5'}`}
          >
            {item.text}
          </a>
        ))}
      </div>
    </nav>
  );
}
