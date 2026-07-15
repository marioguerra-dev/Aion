import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Card, Divider } from '@/components/ui';
import { LOCALE_DISPLAY_NAMES, SUPPORTED_LOCALES } from '@/i18n';
import { useSettingsStore } from '@/stores/settings-store';
import { colors, opacity, spacing } from '@/theme';

import type { LanguagePreference } from '@/i18n';
import { Fragment } from 'react';

interface LanguageOptionProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

function LanguageOption({ label, selected, onSelect }: LanguageOptionProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onSelect}
      style={({ pressed }) => [styles.option, pressed && { opacity: opacity.pressed }]}
    >
      <AppText color={selected ? 'accent' : 'textPrimary'}>{label}</AppText>
      {selected ? <Ionicons name="checkmark" size={18} color={colors.accent} /> : null}
    </Pressable>
  );
}

/**
 * Language preference picker. `system` follows the device language; a manual
 * choice wins over it and is persisted (docs/INTERNATIONALIZATION.md).
 * Locale names are endonyms and intentionally not translated.
 */
export function LanguageSelector() {
  const { t } = useTranslation('profile');
  const preference = useSettingsStore((state) => state.languagePreference);
  const setPreference = useSettingsStore((state) => state.setLanguagePreference);

  const options: { value: LanguagePreference; label: string }[] = [
    { value: 'system', label: t('language.system') },
    ...SUPPORTED_LOCALES.map((locale) => ({
      value: locale,
      label: LOCALE_DISPLAY_NAMES[locale],
    })),
  ];

  return (
    <View style={styles.base}>
      <AppText variant="bodySmall" color="textSecondary">
        {t('language.description')}
      </AppText>
      <Card style={styles.card}>
        {options.map((option, index) => (
          <Fragment key={option.value}>
            {index > 0 ? <Divider /> : null}
            <LanguageOption
              label={option.label}
              selected={preference === option.value}
              onSelect={() => setPreference(option.value)}
            />
          </Fragment>
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    gap: spacing.sm,
  },
  card: {
    paddingVertical: 0,
    paddingHorizontal: spacing.lg,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
  },
});
