/**
 * Design tokens: the only place raw values (hex codes, pixel sizes) appear.
 * Components consume SEMANTIC tokens (`colors.textPrimary`), never palette
 * values, so a re-brand or dark mode is a change here — not in every screen.
 */
const palette = {
  ink900: '#0B1220',
  ink700: '#2A3445',
  ink500: '#5B6678',
  ink300: '#A3ACBA',
  ink100: '#E6E9EF',
  ink50: '#F5F7FA',
  white: '#FFFFFF',
  brand600: '#1F5EFF',
  brand400: '#5C8BFF',
  green600: '#13855C',
  green400: '#3CCB8E',
  red600: '#C62F3B',
  red400: '#FF6B76',
} as const;

export interface ColorTokens {
  background: string;
  surface: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textInverse: string;
  primary: string;
  positive: string;
  negative: string;
}

export const lightColors: ColorTokens = {
  background: palette.ink50,
  surface: palette.white,
  border: palette.ink100,
  textPrimary: palette.ink900,
  textSecondary: palette.ink500,
  textInverse: palette.white,
  primary: palette.brand600,
  positive: palette.green600,
  negative: palette.red600,
};

export const darkColors: ColorTokens = {
  background: palette.ink900,
  surface: palette.ink700,
  border: palette.ink500,
  textPrimary: palette.ink50,
  textSecondary: palette.ink300,
  textInverse: palette.ink900,
  primary: palette.brand400,
  positive: palette.green400,
  negative: palette.red400,
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radius = { sm: 6, md: 12, lg: 20, pill: 999 } as const;

export const typography = {
  display: { fontSize: 32, lineHeight: 38, fontWeight: '700' },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 22, fontWeight: '400' },
  label: { fontSize: 14, lineHeight: 18, fontWeight: '500' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
} as const;

export type TypographyVariant = keyof typeof typography;
