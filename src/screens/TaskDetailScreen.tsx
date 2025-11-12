import React, {useCallback, useMemo} from 'react';
import {View, Text, StyleSheet, ScrollView, Alert} from 'react-native';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '@types/index';
import {useAppDispatch, useAppSelector} from '@store/hooks';
import {deleteTask} from '@store/slices/tasks.slice';
import {useTheme} from '@theme/index';
import {formatDate} from '@utils/date.utils';
import Button from '@components/Button';
import Card from '@components/Card';

type NavigationProp = StackNavigationProp<RootStackParamList>;
type RouteProp = RouteProp<RootStackParamList, 'TaskDetail'>;

const TaskDetailScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  const dispatch = useAppDispatch();
  const {tasks} = useAppSelector(state => state.tasks);
  const {colors} = useTheme();

  const task = useMemo(() => {
    return tasks.find(t => t.id === route.params?.taskId);
  }, [tasks, route.params]);

  const handleDelete = useCallback(() => {
    if (!task) return;

    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteTask(task.id));
            navigation.goBack();
          },
        },
      ],
    );
  }, [task, dispatch, navigation]);

  const handleEdit = useCallback(() => {
    if (task) {
      navigation.navigate('EditTask', {taskId: task.id});
    }
  }, [task, navigation]);

  if (!task) {
    return (
      <View style={[styles.container, {backgroundColor: colors.background}]}>
        <Text style={[styles.error, {color: colors.error}]}>
          Task not found
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: colors.background}]}
      contentContainerStyle={styles.content}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: task.completed
                  ? colors.success
                  : colors.warning,
              },
            ]}>
            <Text style={styles.statusText}>
              {task.completed ? 'Completed' : 'Pending'}
            </Text>
          </View>
        </View>

        <Text style={[styles.title, {color: colors.text}]}>{task.title}</Text>

        {task.description && (
          <Text style={[styles.description, {color: colors.textSecondary}]}>
            {task.description}
          </Text>
        )}

        <View style={styles.metaContainer}>
          <View style={styles.metaItem}>
            <Text style={[styles.metaLabel, {color: colors.textSecondary}]}>
              Created
            </Text>
            <Text style={[styles.metaValue, {color: colors.text}]}>
              {formatDate(task.createdAt)}
            </Text>
          </View>

          {task.reminderDate && (
            <View style={styles.metaItem}>
              <Text style={[styles.metaLabel, {color: colors.textSecondary}]}>
                Reminder
              </Text>
              <Text style={[styles.metaValue, {color: colors.primary}]}>
                🔔 {formatDate(task.reminderDate)}
              </Text>
            </View>
          )}
        </View>
      </Card>

      <View style={styles.actions}>
        <Button
          title="Edit Task"
          onPress={handleEdit}
          variant="primary"
          style={styles.button}
        />
        <Button
          title="Delete Task"
          onPress={handleDelete}
          variant="outline"
          style={[styles.button, {borderColor: colors.error}]}
          textStyle={{color: colors.error}}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  header: {
    marginBottom: 16,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  metaContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  metaItem: {
    marginBottom: 12,
  },
  metaLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  actions: {
    gap: 12,
  },
  button: {
    marginBottom: 0,
  },
  error: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 32,
  },
});

export default TaskDetailScreen;

