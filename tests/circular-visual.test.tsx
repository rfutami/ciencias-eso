import { describe, it, expect, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import VisualCanvas from '@/components/VisualCanvas';

vi.mock('katex/dist/katex.min.css', () => ({}));

describe('visual de movimiento circular', () => {
  it('renderiza el modo circular sin "no disponible"', () => {
    const html = renderToString(
      <VisualCanvas
        visualSpec={{
          type: 'kinematics_sim',
          config: { type: 'circular', radiusM: 0.5, omega: 4 },
        }}
        stepIndex={0}
        totalSteps={3}
      />
    );
    expect(html).toContain('<svg');
    expect(html).not.toContain('no disponible');
  });
});
