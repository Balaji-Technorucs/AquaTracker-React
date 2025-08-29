import React, { createContext, useContext, useMemo, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { 
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
  Poppins_900Black
} from '@expo-google-fonts/poppins';
import { colors, darkColors, spacing, radii, typography, ColorTokens, SpacingTokens, RadiiTokens, TypographyTokens } from './tokens';

export type Theme = {
  scheme: 'light' | 'dark';
  setScheme: (value: 'light' | 'dark') => void;
  colors: ColorTokens;
  spacing: SpacingTokens;
  radii: RadiiTokens;
  typography: TypographyTokens;
  fonts: {
    regular: string;
    medium: string;
    semiBold: string;
    bold: string;
    extraBold: string;
    black: string;
  };
};

export const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // 1. System color scheme
  const systemScheme = useColorScheme();
  const [scheme, setScheme] = useState<'light' | 'dark'>('light');

  // 2. Font loading
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
    Poppins_900Black,
  });

  // 3. Update scheme when system theme changes
  useEffect(() => {
    setScheme(systemScheme as 'light' | 'dark' || 'light');
  }, [systemScheme]);

  // 4. Memoize theme value to prevent unnecessary re-renders
  const theme = useMemo(() => {
    const themeColors = scheme === 'dark' ? darkColors : colors;
    return {
      scheme,
      setScheme,
      colors: themeColors,
      spacing,
      radii,
      typography,
      fonts: {
        regular: 'Poppins_400Regular',
        medium: 'Poppins_500Medium',
        semiBold: 'Poppins_600SemiBold',
        bold: 'Poppins_700Bold',
        extraBold: 'Poppins_800ExtraBold',
        black: 'Poppins_900Black',
      }
    };
  }, [scheme]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): Theme {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
