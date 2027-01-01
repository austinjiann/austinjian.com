'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type Twttr = {
  ready: (callback: (twttr: Twttr) => void) => void;
  widgets: {
    createTweet: (id: string, target: HTMLElement, options: Record<string, unknown>) => Promise<HTMLElement | undefined>;
  };
};

let widgets: Promise<Twttr> | undefined;

const loadWidgets = () =>
  (widgets ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.async = true;
    script.onload = () => (window as unknown as { twttr: Twttr }).twttr.ready(resolve);
    script.onerror = reject;
    document.head.appendChild(script);
  }));

// X's official embed. `children` shows until it renders, and stays (linked to the
// post) if the script is blocked or the post is gone. Re-rendered on theme change,
// since the embed's theme is fixed when it's created.
export function Tweet({ url, children }: { url: string; children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = host.current;
    const id = url.split('/').pop();
    if (!el || !id) return;
    let latest = 0;

    const render = async () => {
      const run = ++latest;
      // Built hidden on top of the old one, then swapped in, so nothing flashes.
      const next = document.createElement('div');
      next.className = 'tweet-pending';
      el.appendChild(next);
      try {
        const twttr = await loadWidgets();
        if (run !== latest) return next.remove();
        const tweet = await twttr.widgets.createTweet(id, next, {
          theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
          align: 'center',
          conversation: 'none',
          dnt: true,
        });
        if (run !== latest || !tweet) return next.remove();
        next.className = '';
        el.replaceChildren(next);
        setLoaded(true);
      } catch {
        next.remove();
      }
    };

    render();
    const observer = new MutationObserver(render);
    observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    return () => {
      latest = -1;
      observer.disconnect();
      el.replaceChildren();
    };
  }, [url]);

  return (
    <div className="tweet">
      {!loaded && (
        <a href={url} target="_blank" rel="noopener noreferrer" className="block">
          {children}
        </a>
      )}
      <div ref={host} />
    </div>
  );
}
