import React from 'react';

export function renderInlineCode(text: string): React.ReactNode {
  const segments = text.split(/(`[^`]+`)/g);
  return segments.map((seg, i) => {
    if (seg.startsWith('`') && seg.endsWith('`') && seg.length > 2) {
      return (
        <code
          key={i}
          className="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-black/6 dark:bg-white/10 text-[#111111] dark:text-[#f4f3ef]"
        >
          {seg.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{seg}</React.Fragment>;
  });
}
