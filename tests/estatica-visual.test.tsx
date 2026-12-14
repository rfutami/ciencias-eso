import { describe, it, expect, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import VisualCanvas from '@/components/VisualCanvas';

vi.mock('katex/dist/katex.min.css', () => ({}));

const configs = [
  {
    type: 'vector_plane' as const,
    config: {
      type: 'sum',
      u: { x: 3, y: 0 },
      v: { x: 0, y: 4 },
      resultant: { x: 3, y: 4 },
      magnitude: 5,
    },
  },
  {
    type: 'free_body_diagram' as const,
    config: {
      type: 'lever',
      forceN: 20,
      distanceM: 3,
      otherForceN: 15,
      otherDistanceM: 4,
      momentNm: 60,
    },
  },
  {
    type: 'free_body_diagram' as const,
    config: { type: 'gravity', m1: 4, m2: 9, distanceM: 3, coefficient: 4 },
  },
  {
    type: 'free_body_diagram' as const,
    config: {
      type: 'impulse',
      massKg: 2,
      speed: 6,
      momentum: 12,
      timeS: 2,
      forceN: 6,
    },
  },
];

describe('visuales de estática, gravitación e impulso', () => {
  it('renderizan sin caer en el mensaje de no disponible', () => {
    for (const visualSpec of configs) {
      const html = renderToString(
        <VisualCanvas visualSpec={visualSpec} stepIndex={0} totalSteps={3} />
      );
      expect(html).toContain('<svg');
      expect(html).not.toContain('no disponible');
    }
  });
});
