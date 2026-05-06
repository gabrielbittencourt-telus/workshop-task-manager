import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../theme/theme';

interface Props {
  label: string;
  count: number;
}

export function SectionHeader({ label, count }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.count}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.sectionHeaderPaddingX - spacing.screenPaddingX,
    marginBottom: 12,
  },
  label: {
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.variants.sectionLabel.fontSize,
    letterSpacing: typography.variants.sectionLabel.letterSpacing,
    color: colors.text.secondary,
  },
  count: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.variants.sectionLabel.fontSize,
    color: colors.text.muted,
    marginLeft: 6,
  },
});
