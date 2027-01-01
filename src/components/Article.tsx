import Image, { type StaticImageData } from 'next/image';
import { Children, isValidElement, type ReactNode } from 'react';
import { Tweet } from '@/components/Tweet';
import type { TocItem } from '@/components/TableOfContents';

export type Block =
  | { type: 'p'; text: ReactNode }
  | { type: 'h2' | 'h3'; text: string }
  | { type: 'ol'; items: ReactNode[] }
  | { type: 'img'; src: StaticImageData; alt: string; href?: string; caption?: string }
  // The screenshot stands in until the embed loads, or if it can't.
  | { type: 'tweet'; url: string; src: StaticImageData; alt: string }
  | { type: 'hr' };

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const tocItems = (blocks: Block[]): TocItem[] =>
  blocks.flatMap((b) =>
    b.type === 'h2' || b.type === 'h3' ? [{ id: slugify(b.text), text: b.text, level: b.type === 'h2' ? 2 : 3 }] : [],
  );

const plainText = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) =>
      isValidElement<{ children?: ReactNode }>(child) ? plainText(child.props.children) : String(child),
    )
    .join('');

// Average adult silent reading speed.
const WORDS_PER_MINUTE = 238;

export const readingMinutes = (blocks: Block[]) => {
  const text = blocks
    .flatMap((b) => ('text' in b ? [plainText(b.text)] : b.type === 'ol' ? b.items.map(plainText) : []))
    .join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE));
};

// Tall images are capped by height, so a portrait shot doesn't fill the screen.
const MAX_IMAGE_HEIGHT = 560;

function Figure({ src, alt }: { src: StaticImageData; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes="(min-width: 672px) 608px, 100vw"
      className="mx-auto h-auto w-full rounded-lg"
      style={{ maxWidth: Math.round((MAX_IMAGE_HEIGHT * src.width) / src.height) }}
    />
  );
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>;
    case 'h2':
      return <h2 id={slugify(block.text)}>{block.text}</h2>;
    case 'h3':
      return <h3 id={slugify(block.text)}>{block.text}</h3>;
    case 'ol':
      return (
        <ol>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      );
    case 'img':
      return (
        <figure className="article-media">
          {block.href ? (
            <a href={block.href} target="_blank" rel="noopener noreferrer" className="block">
              <Figure src={block.src} alt={block.alt} />
            </a>
          ) : (
            <Figure src={block.src} alt={block.alt} />
          )}
          {block.caption && (
            <figcaption className="mt-3 text-center text-sm text-balance text-[var(--text-secondary)]">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    case 'tweet':
      return (
        <div className="article-media">
          <Tweet url={block.url}>
            <Figure src={block.src} alt={block.alt} />
          </Tweet>
        </div>
      );
    case 'hr':
      return <hr />;
  }
}

export const Article = ({ blocks }: { blocks: Block[] }) => (
  <div className="article">
    {blocks.map((block, i) => (
      <ArticleBlock key={i} block={block} />
    ))}
  </div>
);
