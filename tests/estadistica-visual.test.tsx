import { describe, it, expect, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import VisualCanvas from '@/components/VisualCanvas';

vi.mock('katex/dist/katex.min.css', () => ({}));

const configs = [
  { mode: 'bar_chart', labels: ['fútbol', 'baloncesto', 'tenis'], counts: [8, 5, 3], title: 'Deportes' },
  { mode: 'sectors', labels: ['fútbol', 'baloncesto', 'tenis'], counts: [8, 5, 3], title: 'Deportes' },
  { mode: 'outcomes', outcomes: ['1', '2', '3', '4'], favorable: ['2', '4'], title: 'Dado' },
];

describe('visual statistics (barras, sectores y resultados)', () => {
  it('renderiza los tres modos sin "Visual no disponible"', () => {
    for (const config of configs) {
      const html = renderToString(
        <VisualCanvas
          visualSpec={{ type: 'statistics', config }}
          stepIndex={0}
          totalSteps={3}
        />
      );
      expect(html).toContain('<svg');
      expect(html).not.toContain('Visual no disponible');
    }
  });
});
