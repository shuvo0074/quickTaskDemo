import React, {memo, useCallback} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Task} from '@types/index';
import {useTheme} from '@theme/index';
import {formatDateShort} from '@utils/date.utils';
import Card from './Card';

interface TaskItemProps {
  task: Task;
  onPress: (task: Task) => void;
  onToggle: (taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = memo(({task, onPress, onToggle}) => {
  const {colors} = useTheme();

  const handleToggle = useCallback(() => {
    onToggle(task.id);
  }, [task.id, onToggle]);

  const handlePress = useCallback(() => {
    onPress(task);
  }, [task, onPress]);

  return (
    <Card onPress={handlePress} style={styles.card}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity
            style={[
              styles.checkbox,
              {
                backgroundColor: task.completed ? colors.success : 'transparent',
                borderColor: task.completed ? colors.success : colors.border,
              },
            ]}
            onPress={handleToggle}>
            {task.completed && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>
          <View style={styles.textContainer}>
            <Text
              style={[
                styles.title,
                {
                  color: colors.text,
                  textDecorationLine: task.completed ? 'line-through' : 'none',
                  opacity: task.completed ? 0.6 : 1,
                },
              ]}>
              {task.title}
            </Text>
            {task.description && (
              <Text
                style={[
                  styles.description,
                  {color: colors.textSecondary},
                ]}
                numberOfLines={2}>
                {task.description}
              </Text>
            )}
          </View>
        </View>
        {task.reminderDate && (
          <Text style={[styles.reminder, {color: colors.primary}]}>
            🔔 {formatDateShort(task.reminderDate)}
          </Text>
        )}
      </View>
    </Card>
  );
});

TaskItem.displayName = 'TaskItem';

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  reminder: {
    fontSize: 12,
    marginTop: 8,
    fontWeight: '500',
  },
});

export default TaskItem;

