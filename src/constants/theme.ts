import { Platform } from 'react-native';

export const Colors = {
  bgDeep: '#0A0514',
  bgPrimary: '#130A2A',
  bgCard: '#1C1138',
  bgElevated: '#251848',
  bgModal: 'rgba(10,5,20,0.96)',

  gold: '#D4AF37',
  goldLight: '#F0D060',
  goldDim: '#8A7020',
  goldGlow: 'rgba(212,175,55,0.25)',

  crystal: '#A78BFA',
  crystalLight: '#DDD6FE',
  moonSilver: '#E2E8F0',
  mysticPurple: '#7C3AED',

  textPrimary: '#F5ECD7',
  textSecondary: '#A89880',
  textMuted: '#6B5C4A',
  textGold: '#D4AF37',

  error: '#E57373',
  success: '#81C784',

  overlay: 'rgba(0,0,0,0.75)',
  positionBorder: 'rgba(212,175,55,0.35)',

  // Suit colours
  wands: ['#7C2D12', '#F59E0B'],
  cups: ['#1E3A5F', '#67E8F9'],
  swords: ['#1E293B', '#CBD5E1'],
  pentacles: ['#14532D', '#A3E635'],
  major: ['#2D1B69', '#D4AF37'],
} as const;

export const Typography = {
  serif: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  serifBold: Platform.OS === 'ios' ? 'Georgia-Bold' : 'serif',
  mono: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 40,
  xxl: 64,
} as const;

export const CardSizes = {
  small: { width: 60, height: 96, borderRadius: 5 },
  medium: { width: 100, height: 160, borderRadius: 8 },
  large: { width: 150, height: 240, borderRadius: 10 },
} as const;

export const GoldShadow = {
  shadowColor: '#D4AF37',
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: 0.55,
  shadowRadius: 14,
  elevation: 10,
};

export const CrystalShadow = {
  shadowColor: '#A78BFA',
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: 0.4,
  shadowRadius: 10,
  elevation: 8,
};
