import React, {useCallback, useState, useRef} from 'react';
import {View, StyleSheet, ScrollView, Alert, Platform} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '@types/index';
import DateTimePicker from '@react-native-community/datetimepicker';
import {useAppDispatch} from '@store/hooks';
import {addTask} from '@store/slices/tasks.slice';
import {useTheme} from '@theme/index';
import Input from '@components/Input';
import Button from '@components/Button';
import Card from '@components/Card';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const AddTaskScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const {colors} = useTheme();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [reminderDate, setReminderDate] = useState<Date | null>(null);

  const descriptionRef = useRef<any>(null);

  const handleSave = useCallback(async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }

    try {
      await dispatch(
        addTask({
          title: title.trim(),
          description: description.trim(),
          completed: false,
          reminderDate: reminderDate?.toISOString(),
        }),
      ).unwrap();

      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to add task. Please try again.');
    }
  }, [title, description, reminderDate, dispatch, navigation]);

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
        <Button title="Save Task" onPress={handleSave} />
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
});

export default AddTaskScreen;

