import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../types/task';
import { colors, typography, radii, borders, sizing } from '../theme/theme';

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  isLast?: boolean;
}

function checkboxBorderColor(priority: Task['priority']): string {
  switch (priority) {
    case 'high': return colors.priority.high;
    case 'medium': return colors.priority.medium;
    default: return colors.priority.low;
  }
}

export function TaskRow({ task, onToggle, isLast = false }: Props) {
  const isPending = !task.completed;

  return (
    <View style={[styles.row, !isLast && styles.rowDivider]}>
      <TouchableOpacity
        style={[
          styles.checkbox,
          isPending
            ? { borderColor: checkboxBorderColor(task.priority) }
            : styles.checkboxCompleted,
        ]}
        onPress={() => onToggle(task.id)}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        {!isPending && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      <View style={styles.content}>
        <Text
          style={[styles.title, !isPending && styles.titleCompleted]}
          numberOfLines={1}
        >
          {task.title}
        </Text>
        {isPending && task.description ? (
          <Text style={styles.description} numberOfLines={1} ellipsizeMode="tail">
            {task.description}
          </Text>
        ) : null}
      </View>

      {isPending && task.priority === 'high' ? (
        <View style={styles.priorityDot} />
      ) : null}

      <View style={styles.chevron} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 4,
    paddingRight: 4,
    paddingVertical: 14,
    minHeight: sizing.taskRow.minHeight,
  },
  rowDivider: {
    borderBottomWidth: borders.width.hairline,
    borderBottomColor: colors.border.subtle,
  },
  checkbox: {
    width: sizing.checkbox,
    height: sizing.checkbox,
    borderRadius: radii.base,
    borderWidth: borders.width.regular,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    flexShrink: 0,
  },
  checkboxCompleted: {
    backgroundColor: colors.accent.completed,
    borderColor: colors.accent.completed,
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 12,
    lineHeight: 14,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.variants.body.fontSize,
    lineHeight: typography.variants.body.lineHeight,
    letterSpacing: typography.variants.body.letterSpacing,
    color: colors.text.primary,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.text.muted,
  },
  description: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.variants.caption.fontSize,
    lineHeight: typography.variants.caption.lineHeight,
    letterSpacing: typography.variants.caption.letterSpacing,
    color: colors.text.secondary,
    marginTop: 2,
  },
  priorityDot: {
    width: sizing.priorityDot,
    height: sizing.priorityDot,
    borderRadius: radii.xs,
    backgroundColor: colors.priority.high,
    marginRight: 10,
    flexShrink: 0,
  },
  chevron: {
    width: 7,
    height: 7,
    borderRightWidth: 1.5,
    borderTopWidth: 1.5,
    borderColor: colors.text.muted,
    transform: [{ rotate: '45deg' }],
    flexShrink: 0,
  },
});
