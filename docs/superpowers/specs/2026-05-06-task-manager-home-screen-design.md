# Task Manager Home Screen — Design Spec

**Jira:** POA-52  
**Figma:** [Task Manager Home Screen](https://www.figma.com/design/otB14rAplA3dLYSCrTqQ1g/Untitled?node-id=7-2&m=dev)  
**Date:** 2026-05-06

---

## Overview

Implement the "Today" screen as the primary landing surface of the app. Users see their daily tasks at a glance, add new ones, and toggle them between pending and completed. Persistence is session-level only.

---

## File Structure

```
src/
  theme/
    theme.ts              ← already exists
  types/
    task.ts               ← Task and Priority types
  components/
    AddInput.tsx          ← input bar with dashed indicator + plus button
    SectionHeader.tsx     ← section label (TO DO / COMPLETED) + count
    TaskRow.tsx           ← single task row (pending or completed)
  screens/
    HomeScreen.tsx        ← all state logic + ScrollView layout
App.tsx                   ← loads Inter fonts via expo-font, renders HomeScreen
```

---

## Data Model

```typescript
// src/types/task.ts
type Priority = 'high' | 'medium' | 'low' | null;

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  completed: boolean;
}
```

Seed data mirrors the Figma design: 5 pending tasks (mix of high/medium/low priority) and 2 completed tasks.

---

## State & Data Flow

`HomeScreen` owns `tasks: Task[]` via `useState`. All derived values are computed inline:

```typescript
const pendingTasks = tasks.filter(t => !t.completed);
const completedTasks = tasks.filter(t => t.completed);
const remainingCount = pendingTasks.length;
```

No external state library. No context. No reducers.

---

## Component Contracts

### `App.tsx`
- Loads `Inter`, `Inter-Medium`, `Inter-SemiBold`, `Inter-Bold` via `useFonts` (expo-font).
- Returns `null` while fonts are loading.
- Wraps `HomeScreen` in `SafeAreaView` with `backgroundColor: '#000'` (matches outer chrome).
- Sets `StatusBar` style to `light`.

### `HomeScreen`
- Holds `tasks: Task[]` state with seed data.
- Renders `ScrollView` with `backgroundColor: '#0b0b0f'`, `borderTopLeftRadius: 48`, `borderTopRightRadius: 48`.
- Sections: header, add input, TO DO section, COMPLETED section.
- Header displays: day of week + date (formatted from `new Date()`), "Today" title, `{remainingCount} tasks remaining`.
- Passes `onAdd` to `AddInput`, `onToggle` to each `TaskRow`.

**`onAdd(title: string)`**: ignores empty strings; prepends a new Task with `id: Date.now().toString()`, `priority: null`, `completed: false`; clears input.

**`onToggle(id: string)`**: maps over tasks, flips `completed` on matching id. Priority is preserved.

### `AddInput`
Props: `onAdd: (title: string) => void`

- Controlled `TextInput` with local `value` state.
- Submits on `onSubmitEditing` and on plus button `onPress`.
- Left: dashed circular indicator (22×22, `borderRadius: 11`, `borderStyle: 'dashed'`, `borderColor: rgba(235,235,245,0.32)`, `borderWidth: 1.5`) — visual only.
- Right: plus button (32×32, `borderRadius: 10`, `backgroundColor: rgba(30,30,38,0.5)`) with a `+` icon.
- Card: `backgroundColor: '#16161c'`, `borderRadius: 14`, `borderWidth: 1`, `borderColor: rgba(255,255,255,0.06)`, height 52.

### `SectionHeader`
Props: `label: string`, `count: number`

- Renders label in `Inter-SemiBold`, 11px, `letterSpacing: 1.2`, `color: rgba(235,235,245,0.55)`.
- Renders count adjacent in `Inter-Medium`, 11px, `color: rgba(235,235,245,0.32)`.

### `TaskRow`
Props: `task: Task`, `onToggle: (id: string) => void`

**Pending state:**
- Checkbox: 24×24, `borderRadius: 12`, `borderWidth: 1.5`, `borderStyle: 'solid'`, border color from priority map (`high: #ff5c6c`, `medium: #ffb454`, `low/null: #9ca3af`).
- Title: `Inter-Medium`, 16px, `lineHeight: 22`, `color: #f2f2f5`.
- Description (if present): `Inter`, 13px, `color: rgba(235,235,245,0.55)`, `numberOfLines={1}`, `ellipsizeMode='tail'`.
- Priority dot: 6×6, `borderRadius: 3`, only shown for `high` priority (`#ff5c6c`).
- Chevron: 7×12, right side.
- Row divider: `borderBottomWidth: 0.5`, `borderColor: rgba(255,255,255,0.06)`.

**Completed state:**
- Checkbox: 24×24, `borderRadius: 12`, filled `backgroundColor: #8e7cff`, with check icon (12×10) centered.
- Title: `Inter-Medium`, 16px, `textDecorationLine: 'line-through'`, `color: rgba(235,235,245,0.32)`.
- No description, no priority dot.
- Chevron: same as pending.

---

## Layout

- `SafeAreaView` background: `#000` (status bar area stays black).
- `ScrollView` surface starts below safe area with `borderTopRadius: 48` — matches Figma's rounded card look.
- Horizontal padding: 20px from screen edges.
- Section labels padded at 24px.
- Home indicator is handled by `SafeAreaView` bottom inset — no hardcoded values.

---

## Fonts

Install via expo-font. Four weights loaded in `App.tsx`:
- `Inter` (Regular 400)
- `Inter-Medium` (Medium 500)
- `Inter-SemiBold` (SemiBold 600)
- `Inter-Bold` (Bold 700)

Font assets to be added under `assets/fonts/`.

---

## Acceptance Criteria (from POA-52)

- AC1: Header shows current day/date, "Today" title, remaining-tasks counter that updates in real time.
- AC2: Add input creates pending task on non-empty submit; ignores empty; clears after add.
- AC3: TO DO section renders all pending tasks with title, optional truncated description, priority-colored checkbox, optional priority dot, correct section count.
- AC4: Tapping checkbox on pending task moves it to COMPLETED with purple checkbox, strikethrough, muted text; all counts update.
- AC5: Tapping checkbox on completed task returns it to TO DO with original priority; counts update.
- AC6: COMPLETED section renders all completed tasks with purple checkbox, strikethrough, chevron, correct count.
- AC7: Empty states — TO DO shows count 0 (rows hidden); COMPLETED hidden when count is 0.
- AC8: Visual fidelity matches Figma at 402×874. Dark theme throughout.
- AC9: Safe areas respected — no content collides with Dynamic Island, status bar, or home indicator.
- AC10: Session-level persistence — state survives while app is running.

---

## Out of Scope

- Task editing or deletion
- Due dates, reminders, recurring tasks
- Multiple lists, projects, tags, filters
- Drag-and-drop reordering
- Cross-session / cloud persistence
- Onboarding, settings, profile screens
