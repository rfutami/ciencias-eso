import { describe, it, expect, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import VisualCanvas from '@/components/VisualCanvas';

vi.mock('katex/dist/katex.min.css', () => ({}));

const cases = [
  {
    config: { type: 'power', workJ: 1000, timeS: 5, powerW: 200 },
    expected: 'Potencia',
  },
  {
    config: {
      type: 'electric',
      powerKw: 2,
      timeH: 3,
      energyKwh: 6,
      usefulKwh: 4.8,
      efficiencyPct: 80,
    },
    expected: 'Rendimiento',
  },
  {
    config: {
      type: 'heat',
      massKg: 2,
      initialC: 20,
      finalC: 80,
      deltaT: 60,
      heatJ: 501600,
    },
    expected: 'Calor',
  },
  {
    config: {
      type: 'thermal_equilibrium',
      m1: 2,
      t1: 80,
      m2: 2,
      t2: 20,
      tf: 50,
      heatJ: 250800,
    },
    expected: 'Agua caliente',
  },
];

describe('visuales de potencia y termodinámica', () => {
  it('renderiza los modos power, electric, heat y thermal_equilibrium', () => {
    for (const { config, expected } of cases) {
      const html = renderToString(
        <VisualCanvas
          visualSpec={{ type: 'energy_bars', config }}
          stepIndex={0}
          totalSteps={3}
        />
      );
      expect(html).toContain('<svg');
      expect(html).toContain(expected);
    }
  });
});
