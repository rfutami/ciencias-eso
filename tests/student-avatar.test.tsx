import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import StudentAvatar from '@/components/StudentAvatar';

describe('StudentAvatar', () => {
  it('muestra el emoji del avatar seleccionado', () => {
    const { container } = render(<StudentAvatar avatarId="bunny" />);
    expect(container.textContent).toContain('🐰');
  });

  it('usa el avatar por defecto si el identificador no existe', () => {
    const { container } = render(<StudentAvatar avatarId="inexistente" />);
    expect(container.textContent).toContain('🐱');
  });
});
