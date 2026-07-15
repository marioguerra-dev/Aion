import { act, screen } from '@testing-library/react-native';

import { TodayScreen } from '@/features/today';
import { renderWithProviders } from '@/test/test-utils';

describe('TodayScreen', () => {
  it('renders the day overview in pt-BR', async () => {
    await renderWithProviders(<TodayScreen />, { locale: 'pt-BR' });

    expect(await screen.findByText('Treino: 6 dias')).toBeOnTheScreen();
    expect(screen.getByText('430 pontos')).toBeOnTheScreen();
    expect(screen.getByText('Prioridade de hoje')).toBeOnTheScreen();
    expect(screen.getByText('Recomendação')).toBeOnTheScreen();
    expect(screen.getByText('Perguntar à IA')).toBeOnTheScreen();
    expect(screen.getByText('1h30 disponível')).toBeOnTheScreen();
    // User content stays exactly as the user wrote it:
    expect(screen.getAllByText('Pagar fatura do cartão').length).toBeGreaterThan(0);
    expect(screen.getByText('Treino B')).toBeOnTheScreen();
  });

  it('updates interface texts when the language changes to en-US', async () => {
    const { i18nInstance } = await renderWithProviders(<TodayScreen />, { locale: 'pt-BR' });

    expect(await screen.findByText('Treino: 6 dias')).toBeOnTheScreen();

    await act(async () => {
      await i18nInstance.changeLanguage('en-US');
    });

    expect(await screen.findByText('Workout: 6 days')).toBeOnTheScreen();
    expect(screen.getByText('430 points')).toBeOnTheScreen();
    expect(screen.getByText('Recommendation')).toBeOnTheScreen();
    // User content is not machine-translated:
    expect(screen.getAllByText('Pagar fatura do cartão').length).toBeGreaterThan(0);
  });
});
