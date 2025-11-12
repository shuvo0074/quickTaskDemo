import React, {memo, forwardRef} from 'react';
import {TextInput, StyleSheet, Text, View, ViewStyle, TextInputProps} from 'react-native';
import {useTheme} from '@theme/index';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
}

const Input = memo(
  forwardRef<TextInput, InputProps>(
    ({label, error, containerStyle, style, ...props}, ref) => {
      const {colors} = useTheme();

      return (
        <View style={[styles.container, containerStyle]}>
          {label && (
            <Text style={[styles.label, {color: colors.text}]}>{label}</Text>
          )}
          <TextInput
            ref={ref}
            style={[
              styles.input,
              {
                backgroundColor: colors.surface,
                color: colors.text,
                borderColor: error ? colors.error : colors.border,
              },
              style,
            ]}
            placeholderTextColor={colors.textSecondary}
            {...props}
          />
          {error && (
            <Text style={[styles.error, {color: colors.error}]}>{error}</Text>
          )}
        </View>
      );
    },
  ),
);

Input.displayName = 'Input';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    minHeight: 44,
  },
  error: {
    fontSize: 12,
    marginTop: 4,
  },
});

export default Input;

