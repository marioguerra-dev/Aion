import { StyleSheet, View } from 'react-native';

import { spacing } from '@/theme';

import { AppText } from './AppText';

import type { PropsWithChildren } from 'react';

interface SectionProps extends PropsWithChildren {
  title?: string;
}

/** Groups related content under an optional uppercase label. */
export function Section({ title, children }: SectionProps) {
  return (
    <View style={styles.base}>
      {title ? (
        <AppText variant="label" color="textSecondary">
          {title}
        </AppText>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    gap: spacing.sm,
  },
});
