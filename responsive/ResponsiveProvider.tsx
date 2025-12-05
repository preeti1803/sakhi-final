import React, { createContext, useContext, useMemo } from 'react';
import { SafeAreaView, StyleSheet, View, useWindowDimensions } from 'react-native';

type ResponsiveContextType = {
  width: number;
  height: number;
  scale: number;
  spacing: (v: number) => number;
  font: (v: number) => number;
  radius: (v: number) => number;
  maxContentWidth: number;
};

const ResponsiveContext = createContext<ResponsiveContextType | undefined>(undefined);

export const ResponsiveProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { width, height } = useWindowDimensions();

  const baseWidth = 411;
  const scale = Math.min(width / baseWidth, 1.2);

  const value = useMemo<ResponsiveContextType>(() => ({
    width,
    height,
    scale,
    spacing: (v: number) => Math.round(v * scale),
    font: (v: number) => Math.round(v * scale),
    radius: (v: number) => Math.round(v * scale),
    maxContentWidth: Math.min(Math.round(width * 0.94), 520),
  }), [width, height, scale]);

  return (
    <ResponsiveContext.Provider value={value}>{children}</ResponsiveContext.Provider>
  );
};

export function useResponsive(): ResponsiveContextType {
  const ctx = useContext(ResponsiveContext);
  if (!ctx) throw new Error('useResponsive must be used within ResponsiveProvider');
  return ctx;
}

export const ResponsiveContainer: React.FC<{ children: React.ReactNode; backgroundColor?: string; fullScreen?: boolean }>
  = ({ children, backgroundColor = '#FFFFFF', fullScreen = false }) => {
  const { spacing, maxContentWidth } = useResponsive();
  const styles = useMemo(() => StyleSheet.create({
    safe: { 
        flex: 1, 
        backgroundColor,
        // ✨ Add this to prevent SafeAreaView from adding default padding on iOS
        paddingTop: 0,
        paddingBottom: 0,
        paddingLeft: 0,
        paddingRight: 0,
    },
    outer: {
      flex: 1,
      alignItems: 'center',
      paddingHorizontal: fullScreen ? 0 : spacing(16),
      paddingTop: fullScreen ? 0 : spacing(8),
      paddingBottom: fullScreen ? 0 : spacing(12),
    },
    inner: {
      width: '100%',
      maxWidth: fullScreen ? '100%' : maxContentWidth, // When fullScreen, ensure it takes 100% width
      alignSelf: 'center',
      flexGrow: 1,
    },
  }), [spacing, maxContentWidth, backgroundColor, fullScreen]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.outer}>
        <View style={styles.inner}>{children}</View>
      </View>
    </SafeAreaView>
  );
};