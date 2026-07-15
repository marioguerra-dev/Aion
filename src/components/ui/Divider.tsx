import { StyleSheet, View } from 'react-native';

import { colors } from '@/theme';

export function Divider() {
  return <View style={styles.base} />;
}

const styles = StyleSheet.create({
  base: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    alignSelf: 'stretch',
  },
});
