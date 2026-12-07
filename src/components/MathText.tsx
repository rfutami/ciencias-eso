'use client';

import { Fragment, memo } from 'react';
import type { ReactNode } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const DISPLAY_SPLIT = /\$\$([^$]+)\$\$/g;
const INLINE_MATH = /\$([^$\n]+)\$|\\\(([\s\S]+?)\\\)/g;

function renderLatex(latex: string, displayMode: boolean, key: string): ReactNode {
  const html = katex.renderToString(latex, { throwOnError: false, displayMode });
  return <span key={key} dangerouslySetInnerHTML={{ __html: html }} />;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  INLINE_MATH.lastIndex = 0;
  while ((match = INLINE_MATH.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const latex = match[1] ?? match[2] ?? '';
    nodes.push(renderLatex(latex, false, `${keyPrefix}-m${i}`));
    i += 1;
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function MathText({ text, className }: { text: string; className?: string }) {
  const segments = text.split(DISPLAY_SPLIT);
  return (
    <span className={className}>
      {segments.map((seg, idx) =>
        idx % 2 === 1 ? (
          renderLatex(seg, true, `d${idx}`)
        ) : (
          <Fragment key={`t${idx}`}>{renderInline(seg, `i${idx}`)}</Fragment>
        )
      )}
    </span>
  );
}

export default memo(MathText);
