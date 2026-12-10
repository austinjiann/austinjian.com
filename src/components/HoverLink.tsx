import React from 'react';

export const HoverLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="chip">
    {children}
  </a>
);
