import { describe, it, expect, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import VisualCanvas from '@/components/VisualCanvas';

vi.mock('katex/dist/katex.min.css', () => ({}));

const configs = [
  {
    type: 'atom' as const,
    config: { mode: 'shells', symbol: 'Na', shells: [2, 8, 1] },
  },
  {
    type: 'atom' as const,
    config: {
      mode: 'bond',
      left: { symbol: 'Na', valence: 1 },
      right: { symbol: 'Cl', valence: 7 },
    },
  },
];

describe('visual atom (capas electrónicas y enlace)', () => {
  it('renderiza ambos modos sin caer en no disponible', () => {
    for (const visualSpec of configs) {
      const html = renderToString(
        <VisualCanvas visualSpec={visualSpec} stepIndex={0} totalSteps={3} />
      );
      expect(html).toContain('<svg');
      expect(html).not.toContain('Visual no disponible');
    }
  });
});
