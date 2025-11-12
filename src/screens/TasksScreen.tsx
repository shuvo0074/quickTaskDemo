import React, {useCallback, useEffect, useMemo} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '@types/index';
import {useAppDispatch, useAppSelector} from '@store/hooks';
import {loadTasks, toggleTask} from '@store/slices/tasks.slice';
import {useTheme} from '@theme/index';
import {Task} from '@types/index';
import TaskItem from '@components/TaskItem';
import EmptyState from '@components/EmptyState';
import LoadingSpinner from '@components/LoadingSpinner';
import Button from '@components/Button';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const TasksScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const {tasks, loading} = useAppSelector(state => state.tasks);
  const {colors} = useTheme();

  useEffect(() => {
    dispatch(loadTasks());
  }, [dispatch]);

  const handleToggle = useCallback(
    (taskId: string) => {
      dispatch(toggleTask(taskId));
    },
    [dispatch],
  );

  const handleTaskPress = useCallback(
    (task: Task) => {
      navigation.navigate('TaskDetail', {taskId: task.id});
    },
    [navigation],
  );

  const handleAddTask = useCallback(() => {
    navigation.navigate('AddTask');
  }, [navigation]);

  const handleRefresh = useCallback(() => {
    dispatch(loadTasks());
  }, [dispatch]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => !task.completed);
  }, [tasks]);

  const completedTasks = useMemo(() => {
    return tasks.filter(task => task.completed);
  }, [tasks]);

  const renderTask = useCallback(
    ({item}: {item: Task}) => (
      <TaskItem
        task={item}
        onPress={handleTaskPress}
        onToggle={handleToggle}
      />
    ),
    [handleTaskPress, handleToggle],
  );

  const keyExtractor = useCallback((item: Task) => item.id, []);

  if (loading && tasks.length === 0) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <View style={styles.header}>
        <Button title="Add Task" onPress={handleAddTask} />
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={renderTask}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          <EmptyState
            title="No tasks yet"
            message="Tap 'Add Task' to create your first task"
            icon="📝"
          />
        }
        ListFooterComponent={
          completedTasks.length > 0 ? (
            <View style={styles.completedSection}>
              <View style={[styles.sectionHeader, {borderTopColor: colors.border}]}>
                <View style={[styles.divider, {backgroundColor: colors.border}]} />
                <View style={styles.dividerText}>
                  <View style={[styles.dividerLine, {backgroundColor: colors.border}]} />
                  <View style={[styles.dividerContent, {backgroundColor: colors.background}]}>
                    <View style={[styles.dividerInner, {backgroundColor: colors.border}]} />
                  </View>
                </View>
              </View>
              <FlatList
                data={completedTasks}
                renderItem={renderTask}
                keyExtractor={keyExtractor}
                scrollEnabled={false}
              />
            </View>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
  },
  completedSection: {
    marginTop: 24,
  },
  sectionHeader: {
    marginBottom: 16,
    position: 'relative',
    paddingTop: 16,
  },
  divider: {
    height: 1,
    width: '100%',
  },
  dividerText: {
    position: 'absolute',
    top: 8,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  dividerLine: {
    height: 1,
    width: '100%',
  },
  dividerContent: {
    paddingHorizontal: 12,
    marginTop: -8,
  },
  dividerInner: {
    height: 1,
    width: 40,
  },
});

export default TasksScreen;

