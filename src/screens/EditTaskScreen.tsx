import React, {useCallback, useState, useRef, useMemo, useEffect} from 'react';
import {View, Text, StyleSheet, ScrollView, Alert, Platform} from 'react-native';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '@types/index';
import DateTimePicker from '@react-native-community/datetimepicker';
import {useAppDispatch, useAppSelector} from '@store/hooks';
import {updateTask} from '@store/slices/tasks.slice';
import {useTheme} from '@theme/index';
import Input from '@components/Input';
import Button from '@components/Button';
import Card from '@components/Card';

type NavigationProp = StackNavigationProp<RootStackParamList>;
type RouteProp = RouteProp<RootStackParamList, 'EditTask'>;

const EditTaskScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  const dispatch = useAppDispatch();
  const {tasks} = useAppSelector(state => state.tasks);
  const {colors} = useTheme();

  const task = useMemo(() => {
    return tasks.find(t => t.id === route.params.taskId);
  }, [tasks, route.params]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [reminderDate, setReminderDate] = useState<Date | null>(null);

  const descriptionRef = useRef<any>(null);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      if (task.reminderDate) {
        setReminderDate(new Date(task.reminderDate));
      }
    }
  }, [task]);

  const handleSave = useCallback(async () => {
    if (!task) return;

    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }

    try {
      await dispatch(
        updateTask({
          ...task,
          title: title.trim(),
          description: description.trim(),
          reminderDate: reminderDate?.toISOString(),
        }),
      ).unwrap();

      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to update task. Please try again.');
    }
  }, [task, title, description, reminderDate, dispatch, navigation]);

  const handleDateChange = useCallback(
    (event: any, selectedDate?: Date) => {
      if (Platform.OS === 'android') {
        setShowDatePicker(false);
      }
      if (selectedDate) {
        setReminderDate(selectedDate);
      }
    },
    [],
  );

  const handleRemoveReminder = useCallback(() => {
    setReminderDate(null);
  }, []);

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
        <Input
          label="Title"
          value={title}
          onChangeText={setTitle}
          placeholder="Enter task title"
          returnKeyType="next"
          onSubmitEditing={() => descriptionRef.current?.focus()}
        />

        <Input
          ref={descriptionRef}
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Enter task description (optional)"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <View style={styles.reminderSection}>
          <Button
            title={reminderDate ? 'Change Reminder' : 'Set Reminder'}
            onPress={() => setShowDatePicker(true)}
            variant="outline"
            style={styles.reminderButton}
          />

          {reminderDate && (
            <View style={styles.reminderInfo}>
              <Button
                title={`Reminder: ${reminderDate.toLocaleString()}`}
                onPress={handleRemoveReminder}
                variant="secondary"
                style={styles.removeReminderButton}
              />
            </View>
          )}

          {showDatePicker && (
            <DateTimePicker
              value={reminderDate || new Date()}
              mode="datetime"
              is24Hour={false}
              display="default"
              onChange={handleDateChange}
              minimumDate={new Date()}
            />
          )}
        </View>
      </Card>

      <View style={styles.actions}>
        <Button title="Save Changes" onPress={handleSave} />
        <Button
          title="Cancel"
          onPress={() => navigation.goBack()}
          variant="outline"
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
  reminderSection: {
    marginTop: 8,
  },
  reminderButton: {
    marginBottom: 12,
  },
  reminderInfo: {
    marginTop: 8,
  },
  removeReminderButton: {
    marginTop: 8,
  },
  actions: {
    gap: 12,
  },
  error: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 32,
  },
});

export default EditTaskScreen;

