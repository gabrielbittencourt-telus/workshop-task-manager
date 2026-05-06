import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Task } from '../types/task';
import { SectionHeader } from '../components/SectionHeader';
import { TaskRow } from '../components/TaskRow';
import { AddInput } from '../components/AddInput';
import { colors, typography, spacing } from '../theme/theme';

const SEED_TASKS: Task[] = [
  {
    id: '1',
    title: 'Review Q3 design system audit',
    description: 'Walk through the proposed token changes and sign off on the color ramp.',
    priority: 'high',
    completed: false,
  },
  {
    id: '2',
    title: 'Reply to Maya about onboarding flow',
    priority: 'medium',
    completed: false,
  },
  {
    id: '3',
    title: 'Pick up dry cleaning',
    description: 'Closes at 7pm. Receipt is on the counter.',
    priority: 'low',
    completed: false,
  },
  {
    id: '4',
    title: 'Draft retro doc for sprint 14',
    priority: 'medium',
    completed: false,
  },
  {
    id: '5',
    title: 'Book flights for offsite',
    description: 'Tuesday morning out, Friday evening back.',
    priority: 'high',
    completed: false,
  },
  {
    id: '6',
    title: 'Water the monstera',
    priority: null,
    completed: true,
  },
  {
    id: '7',
    title: 'Submit expense report',
    priority: null,
    completed: true,
  },
];

function formatDate(date: Date): { weekday: string; monthDay: string } {
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
  const monthDay = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  return { weekday, monthDay };
}

export function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>(SEED_TASKS);

  const pendingTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  function handleAdd(title: string) {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      priority: null,
      completed: false,
    };
    setTasks(prev => [newTask, ...prev]);
  }

  function handleToggle(id: string) {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  const { weekday, monthDay } = formatDate(new Date());
  const remaining = pendingTasks.length;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.dateText}>{weekday}, {monthDay}</Text>
        <Text style={styles.titleText}>Today</Text>
        <Text style={styles.remainingText}>
          {remaining} {remaining === 1 ? 'task' : 'tasks'} remaining
        </Text>

        <View style={styles.addInputWrapper}>
          <AddInput onAdd={handleAdd} />
        </View>

        <View style={styles.section}>
          <SectionHeader label="TO DO" count={pendingTasks.length} />
          {pendingTasks.map((task, idx) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggle={handleToggle}
              isLast={idx === pendingTasks.length - 1}
            />
          ))}
        </View>

        {completedTasks.length > 0 && (
          <View style={styles.section}>
            <SectionHeader label="COMPLETED" count={completedTasks.length} />
            {completedTasks.map((task, idx) => (
              <TaskRow
                key={task.id}
                task={task}
                onToggle={handleToggle}
                isLast={idx === completedTasks.length - 1}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.surface,
  },
  scroll: {
    flex: 1,
    backgroundColor: colors.background.surface,
  },
  content: {
    paddingHorizontal: spacing.screenPaddingX,
    paddingTop: 14,
    paddingBottom: 32,
  },
  dateText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.variants.caption.fontSize,
    letterSpacing: typography.variants.caption.letterSpacing,
    color: colors.text.secondary,
  },
  titleText: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.variants.title.fontSize,
    lineHeight: typography.variants.title.lineHeight,
    letterSpacing: typography.variants.title.letterSpacing,
    color: colors.text.primary,
    marginTop: 2,
  },
  remainingText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.variants.subtitle.fontSize,
    letterSpacing: typography.variants.subtitle.letterSpacing,
    color: colors.text.secondary,
    marginTop: 8,
  },
  addInputWrapper: {
    marginTop: 16,
  },
  section: {
    marginTop: 24,
  },
});
