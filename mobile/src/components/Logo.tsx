import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { theme } from '../config/theme';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Logo: React.FC<LogoProps> = ({ 
  size = 'medium', 
  style,
  textStyle 
}) => {
  const sizeStyles = getSizeStyles(size);
  
  return (
    <View style={[styles.container, style]}>
      <Text style={[sizeStyles.text, textStyle]}>
        <Text style={sizeStyles.yildirim}>Yıldırım</Text>
        <Text style={sizeStyles.pay}>Pay</Text>
      </Text>
    </View>
  );
};

const getSizeStyles = (size: 'small' | 'medium' | 'large') => {
  const baseSize = size === 'small' ? 18 : size === 'medium' ? 28 : 36;
  const letterSpacing = size === 'small' ? -0.5 : size === 'medium' ? -0.8 : -1;
  
  return {
    text: {
      fontSize: baseSize,
      fontWeight: '700' as TextStyle['fontWeight'],
      letterSpacing,
    },
    yildirim: {
      color: theme.colors.textPrimary,
    },
    pay: {
      color: theme.colors.primary,
    },
  };
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Logo;