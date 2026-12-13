import { describe, it, expect, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import VisualCanvas from '@/components/VisualCanvas';

vi.mock('katex/dist/katex.min.css', () => ({}));

describe('visual divisibility (m.c.m./m.c.d.)', () => {
  it('renderiza el modo multiples con los valores y el m.c.m.', () => {
    const html = renderToString(
      <VisualCanvas
        visualSpec={{
          type: 'divisibility',
          config: { mode: 'multiples', values: [40, 25], lcm: 200, unit: 'min' },
        }}
        stepIndex={0}
        totalSteps={2}
      />
    );
    expect(html).toContain('<svg');
    expect(html).not.toContain('Visual no disponible');
    expect(html).toContain('200');
  });

  it('renderiza el modo segments con longitudes y m.c.d.', () => {
    const html = renderToString(
      <VisualCanvas
        visualSpec={{
          type: 'divisibility',
          config: { mode: 'segments', lengths: [48, 36], gcd: 12, counts: [4, 3], unit: 'cm' },
        }}
        stepIndex={1}
        totalSteps={3}
      />
    );
    expect(html).toContain('<svg');
    expect(html).not.toContain('Visual no disponible');
  });
});
