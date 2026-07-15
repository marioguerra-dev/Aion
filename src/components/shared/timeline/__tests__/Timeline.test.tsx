import { screen } from '@testing-library/react-native';

import { Timeline } from '@/components/shared/timeline';
import { AppText } from '@/components/ui';
import { renderWithProviders } from '@/test/test-utils';

import type { TimelineEntry } from '@/components/shared/timeline';

const entries: TimelineEntry[] = [
  {
    id: 'first',
    time: '12:00',
    title: 'Pagar fatura do cartão',
    subtitle: 'Vence hoje',
    badge: { label: 'Crítico', color: 'danger' },
  },
  {
    id: 'second',
    time: '20:00',
    title: 'Tempo livre',
    content: <AppText>Sugestões extras</AppText>,
  },
];

describe('Timeline', () => {
  it('renders time, title, subtitle and badge for each entry', async () => {
    await renderWithProviders(<Timeline entries={entries} />);

    expect(screen.getByText('12:00')).toBeOnTheScreen();
    expect(screen.getByText('Pagar fatura do cartão')).toBeOnTheScreen();
    expect(screen.getByText('Vence hoje')).toBeOnTheScreen();
    expect(screen.getByText('Crítico')).toBeOnTheScreen();
  });

  it('renders custom entry content', async () => {
    await renderWithProviders(<Timeline entries={entries} />);

    expect(screen.getByText('Sugestões extras')).toBeOnTheScreen();
  });
});
