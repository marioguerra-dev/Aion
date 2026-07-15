import Constants from 'expo-constants';
import { useTranslation } from 'react-i18next';

import { AppText, Screen, Section } from '@/components/ui';

import { LanguageSelector } from '../components/LanguageSelector';

/** User preferences. For now: interface language and app version. */
export function ProfileScreen() {
  const { t } = useTranslation('profile');

  return (
    <Screen scroll>
      <AppText variant="title">{t('title')}</AppText>
      <Section title={t('language.title')}>
        <LanguageSelector />
      </Section>
      <Section title={t('about.title')}>
        <AppText variant="bodySmall" color="textMuted">
          {t('about.version', { version: Constants.expoConfig?.version ?? '0.0.0' })}
        </AppText>
      </Section>
    </Screen>
  );
}
