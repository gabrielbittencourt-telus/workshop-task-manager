import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, radii, borders, sizing, spacing } from '../theme/theme';

interface Props {
  onAdd: (title: string) => void;
}

export function AddInput({ onAdd }: Props) {
  const [text, setText] = useState('');

  function submit() {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText('');
  }

  return (
    <View style={styles.container}>
      <View style={styles.indicator} />
      <TextInput
        style={styles.input}
        placeholder="Add a task…"
        placeholderTextColor={colors.text.muted}
        value={text}
        onChangeText={setText}
        onSubmitEditing={submit}
        returnKeyType="done"
        selectionColor={colors.accent.completed}
      />
      <TouchableOpacity style={styles.plusButton} onPress={submit} activeOpacity={0.7}>
        <Text style={styles.plusIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: sizing.addInput.height,
    backgroundColor: colors.background.card,
    borderRadius: radii.lg,
    borderWidth: borders.rules.cardOutline.width,
    borderColor: colors.border.subtle,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.md,
    paddingRight: spacing.sm + 1,
    overflow: 'hidden',
  },
  indicator: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: borders.rules.addInputIndicator.width,
    borderStyle: 'dashed',
    borderColor: borders.rules.addInputIndicator.color,
    marginRight: spacing.sm,
    flexShrink: 0,
  },
  input: {
    flex: 1,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.variants.body.fontSize,
    letterSpacing: typography.variants.body.letterSpacing,
    color: colors.text.primary,
    height: '100%',
  },
  plusButton: {
    width: sizing.plusButton,
    height: sizing.plusButton,
    borderRadius: radii.sm,
    backgroundColor: colors.background.plusButton,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.xs,
    flexShrink: 0,
  },
  plusIcon: {
    color: colors.text.primary,
    fontSize: 22,
    lineHeight: 26,
  },
});
