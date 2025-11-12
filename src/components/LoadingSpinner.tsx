import React, {memo} from 'react';
import {View, ActivityIndicator, StyleSheet} from 'react-native';
import {useTheme} from '@theme/index';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  fullScreen?: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = memo(
  ({size = 'large', fullScreen = false}) => {
    const {colors} = useTheme();

    return (
      <View style={[styles.container, fullScreen && styles.fullScreen]}>
        <ActivityIndicator size={size} color={colors.primary} />
      </View>
    );
  },
);

LoadingSpinner.displayName = 'LoadingSpinner';

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullScreen: {
    flex: 1,
  },
});

export default LoadingSpinner;

