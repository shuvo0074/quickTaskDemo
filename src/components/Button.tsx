import React, {memo} from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import {useTheme} from '@theme/index';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = memo(
  ({
    title,
    onPress,
    variant = 'primary',
    loading = false,
    disabled = false,
    style,
    textStyle,
  }) => {
    const {colors} = useTheme();

    const getButtonStyle = (): ViewStyle => {
      const baseStyle: ViewStyle = {
        backgroundColor: colors.primary,
        borderWidth: variant === 'outline' ? 1 : 0,
        borderColor: colors.primary,
      };

      if (variant === 'secondary') {
        baseStyle.backgroundColor = colors.secondary;
        baseStyle.borderColor = colors.secondary;
      }

      if (variant === 'outline') {
        baseStyle.backgroundColor = 'transparent';
      }

      if (disabled || loading) {
        baseStyle.opacity = 0.5;
      }

      return baseStyle;
    };

    const getTextStyle = (): TextStyle => {
      if (variant === 'outline') {
        return {color: colors.primary};
      }
      return {color: '#FFFFFF'};
    };

    return (
      <TouchableOpacity
        style={[styles.button, getButtonStyle(), style]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.7}>
        {loading ? (
          <ActivityIndicator color={variant === 'outline' ? colors.primary : '#FFFFFF'} />
        ) : (
          <Text style={[styles.text, getTextStyle(), textStyle]}>{title}</Text>
        )}
      </TouchableOpacity>
    );
  },
);

Button.displayName = 'Button';

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Button;

