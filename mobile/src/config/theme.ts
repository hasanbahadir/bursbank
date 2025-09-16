import { Platform } from 'react-native';

// App theme colors based on Figma design
export const colors = {
  // Primary colors from Figma design
  primary: '#12acaf',      // Ana tema rengi (turkuaz)
  secondary: '#363636',    // İkincil renk (koyu gri)
  darkBlue: '#072146',     // Arka plan koyu mavi
  lightBlue: '#1873B9',    // Buton mavisi
  
  // Text colors
  textPrimary: '#F9FAFB',   // Ana metin (açık)
  textSecondary: '#FFFFFF', // Beyaz metin
  textDark: '#363636',      // Koyu metin
  
  // Background colors
  background: '#072146',    // Ana arka plan
  surface: '#FFFFFF',       // Yüzey rengi (beyaz)
  cardBackground: '#FFFFFF', // Kart arka planları
  inputBackground: '#F8F9FA', // Input arka planları
  
  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  
  // Gradient colors
  gradientStart: '#12acaf',
  gradientEnd: '#072146',
  
  // Border and shadow
  border: '#E5E7EB',
  shadow: 'rgba(0, 0, 0, 0.1)',
  
  // Button colors
  buttonPrimary: '#12acaf',
  buttonSecondary: '#1873B9',
  buttonDisabled: '#9CA3AF',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Typography
export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  round: 9999,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const fontWeight = {
  light: '300' as const,
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const shadows = {
  small: Platform.select({
    web: {
      boxShadow: `0 2px 4px ${colors.shadow}20`,
    },
    default: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
  }),
  medium: Platform.select({
    web: {
      boxShadow: `0 4px 8px ${colors.shadow}25`,
    },
    default: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
    },
  }),
  large: Platform.select({
    web: {
      boxShadow: `0 8px 16px ${colors.shadow}30`,
    },
    default: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 12,
      elevation: 8,
    },
  }),
};

// Export theme object
export const theme = {
  colors,
  typography,
  spacing,
  shadows,
};