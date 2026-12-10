import React from 'react';

// Word-by-word blur-in on first paint. Each phrase gets a staggered delay;
// pass `start` to continue the stagger from a previous block.
export function Reveal({
  phrases,
  start = 0,
  step,
}: {
  phrases: React.ReactNode[];
  start?: number;
  step: number;
}) {
  return (
    <>
      {phrases.map((phrase, i) => (
        <React.Fragment key={i}>
          {i > 0 && ' '}
          <span className="reveal" style={{ animationDelay: `${Math.round((start + i) * step)}ms` }}>
            {phrase}
          </span>
        </React.Fragment>
      ))}
    </>
  );
}

export const words = (text: string) => text.split(' ');
