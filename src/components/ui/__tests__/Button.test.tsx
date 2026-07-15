import { fireEvent, screen } from '@testing-library/react-native';

import { Button } from '@/components/ui';
import { renderWithProviders } from '@/test/test-utils';

describe('Button', () => {
  it('renders the label and handles presses', async () => {
    const onPress = jest.fn();
    await renderWithProviders(<Button label="Continuar" onPress={onPress} />);

    await fireEvent.press(screen.getByText('Continuar'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores presses while disabled', async () => {
    const onPress = jest.fn();
    await renderWithProviders(<Button label="Continuar" onPress={onPress} disabled />);

    await fireEvent.press(screen.getByText('Continuar'));

    expect(onPress).not.toHaveBeenCalled();
  });
});
