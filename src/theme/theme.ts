export const colors = {
  background: {
    screen: '#000000',
    surface: '#0b0b0f',
    card: '#16161c',
    plusButton: 'rgba(30, 30, 38, 0.5)',
  },
  text: {
    primary: '#f2f2f5',
    secondary: 'rgba(235, 235, 245, 0.55)',
    muted: 'rgba(235, 235, 245, 0.32)',
    onStatusBar: '#ffffff',
  },
  priority: {
    high: '#ff5c6c',
    medium: '#ffb454',
    low: '#9ca3af',
  },
  accent: {
    completed: '#8e7cff',
  },
  border: {
    subtle: 'rgba(255, 255, 255, 0.06)',
    dashed: 'rgba(235, 235, 245, 0.32)',
  },
  homeIndicator: 'rgba(255, 255, 255, 0.7)',
} as const;

export const typography = {
  fontFamily: {
    regular: 'Inter',
    medium: 'Inter-Medium',
    semiBold: 'Inter-SemiBold',
    bold: 'Inter-Bold',
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
  variants: {
    sectionLabel: {
      fontSize: 11,
      lineHeight: 13,
      letterSpacing: 1.2,
      fontWeight: '600',
    },
    caption: {
      fontSize: 13,
      lineHeight: 17,
      letterSpacing: -0.1,
      fontWeight: '400',
    },
    subtitle: {
      fontSize: 14,
      lineHeight: 17,
      letterSpacing: -0.1,
      fontWeight: '400',
    },
    body: {
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: -0.2,
      fontWeight: '500',
    },
    statusBar: {
      fontSize: 17,
      lineHeight: 20,
      letterSpacing: -0.4,
      fontWeight: '600',
    },
    title: {
      fontSize: 32,
      lineHeight: 38,
      letterSpacing: -0.8,
      fontWeight: '700',
    },
  },
} as const;

export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  screenPaddingX: 20,
  sectionHeaderPaddingX: 24,
  taskRowGap: 18,
} as const;

export const radii = {
  none: 0,
  xs: 3,
  sm: 10,
  md: 11,
  base: 12,
  lg: 14,
  xl: 24,
  '2xl': 48,
  pill: 100,
} as const;

export const borders = {
  width: {
    hairline: 0.5,
    thin: 1,
    regular: 1.5,
  },
  styles: {
    solid: 'solid',
    dashed: 'dashed',
  },
  rules: {
    cardOutline: {
      width: 1,
      style: 'solid',
      color: colors.border.subtle,
    },
    rowDivider: {
      width: 0.5,
      style: 'solid',
      color: colors.border.subtle,
    },
    checkbox: {
      width: 1.5,
      style: 'solid',
    },
    addInputIndicator: {
      width: 1.5,
      style: 'dashed',
      color: colors.border.dashed,
    },
  },
} as const;

export const sizing = {
  checkbox: 24,
  priorityDot: 6,
  plusButton: 32,
  plusIcon: 18,
  chevron: { width: 7, height: 12 },
  checkIcon: { width: 12, height: 10 },
  dynamicIsland: { width: 126, height: 37 },
  homeIndicator: { width: 139, height: 5 },
  screen: { width: 402, height: 874 },
  addInput: { width: 362, height: 52 },
  taskRow: { width: 362, minHeight: 56, expandedHeight: 69 },
} as const;

export const opacity = {
  disabled: 0.32,
  muted: 0.55,
  overlay: 0.7,
} as const;

export const theme = {
  colors,
  typography,
  spacing,
  radii,
  borders,
  sizing,
  opacity,
} as const;

export type Theme = typeof theme;
export type Colors = typeof colors;
export type Typography = typeof typography;
export type Spacing = typeof spacing;
export type Radii = typeof radii;

export default theme;
