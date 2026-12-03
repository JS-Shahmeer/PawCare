import { render, screen } from '@testing-library/react-native';

import { EmptyState, Logo } from '../components';

describe('Logo', () => {
  it('is announced only when it carries a name', async () => {
    await render(<Logo accessibilityLabel="PawCare" />);
    expect(screen.getByLabelText('PawCare')).toBeTruthy();
  });

  it('can replace the empty state badge', async () => {
    await render(<EmptyState icon="paw" art={<Logo accessibilityLabel="PawCare" />} title="Add your first pet" message="m" />);
    expect(screen.getByLabelText('PawCare')).toBeTruthy();
    expect(screen.getByText('Add your first pet')).toBeTruthy();
  });
});
