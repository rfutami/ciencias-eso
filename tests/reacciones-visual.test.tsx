import { describe, it, expect, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import VisualCanvas from '@/components/VisualCanvas';

vi.mock('katex/dist/katex.min.css', () => ({}));

const configs = [
  { type: 'avogadro' as const, nMol: 2, substance: 'H2O' },
  { type: 'dissolution' as const, solute: 'NaOH', massG: 4, molarMass: 40, volumeL: 0.5, nMol: 0.1 },
  {
    type: 'stoich_solution' as const,
    equation: 'HCl + NaOH → NaCl + H2O',
    molarity: 0.5,
    volumeMl: 200,
    nMol: 0.1,
    product: 'NaCl',
    massG: 5.85,
  },
];

describe('visuales de reacciones, mol y disoluciones', () => {
  it('renderiza los modos avogadro, dissolution y stoich_solution sin "no disponible"', () => {
    for (const config of configs) {
      const html = renderToString(
        <VisualCanvas
          visualSpec={{ type: 'chemistry_reaction', config }}
          stepIndex={0}
          totalSteps={3}
        />
      );
      expect(html).toContain('<svg');
      expect(html).not.toContain('no disponible');
    }
  });
});
