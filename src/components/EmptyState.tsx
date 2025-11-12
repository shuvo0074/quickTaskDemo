import React, {memo} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useTheme} from '@theme/index';

interface EmptyStateProps {
  title: string;
  message?: string;
  icon?: string;
}

const EmptyState: React.FC<EmptyStateProps> = memo(({title, message, icon}) => {
  const {colors} = useTheme();

  return (
    <View style={styles.container}>
      {icon && <Text style={styles.icon}>{icon}</Text>}
      <Text style={[styles.title, {color: colors.text}]}>{title}</Text>
      {message && (
        <Text style={[styles.message, {color: colors.textSecondary}]}>
          {message}
        </Text>
      )}
    </View>
  );
});

EmptyState.displayName = 'EmptyState';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  icon: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
  },
});

export default EmptyState;

