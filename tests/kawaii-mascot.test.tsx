import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import KawaiiMascot from '@/components/KawaiiMascot';

describe('KawaiiMascot', () => {
  it.each(['cat', 'cloud', 'star'] as const)('renderiza la variante %s como SVG decorativo', (variant) => {
    const { container } = render(<KawaiiMascot variant={variant} />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
  });

  it('aplica la clase de celebración cuando celebrating es true', () => {
    const { container } = render(<KawaiiMascot variant="cat" celebrating />);
    expect(container.querySelector('svg')?.getAttribute('data-celebrating')).toBe('true');
  });
});
