import React, {useCallback, useEffect} from 'react';
import {View, Text, StyleSheet, Switch, ScrollView} from 'react-native';
import {useAppDispatch, useAppSelector} from '@store/hooks';
import {loadTheme, setTheme} from '@store/slices/theme.slice';
import {useTheme} from '@theme/index';
import Card from '@components/Card';
import {NotificationService} from '@services/notification.service';

const ProfileScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const {mode} = useAppSelector(state => state.theme);
  const {tasks} = useAppSelector(state => state.tasks);
  const {colors} = useTheme();

  useEffect(() => {
    dispatch(loadTheme());
    NotificationService.requestPermissions();
  }, [dispatch]);

  const handleThemeToggle = useCallback(
    (value: boolean) => {
      const newMode = value ? 'dark' : 'light';
      dispatch(setTheme(newMode));
    },
    [dispatch],
  );

  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.filter(t => !t.completed).length;

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: colors.background}]}
      contentContainerStyle={styles.content}>
      <Card style={styles.card}>
        <Text style={[styles.title, {color: colors.text}]}>Settings</Text>
      </Card>

      <Card style={styles.card}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={[styles.settingTitle, {color: colors.text}]}>
              Dark Mode
            </Text>
            <Text style={[styles.settingDescription, {color: colors.textSecondary}]}>
              Toggle between light and dark theme
            </Text>
          </View>
          <Switch
            value={mode === 'dark'}
            onValueChange={handleThemeToggle}
            trackColor={{false: colors.border, true: colors.primary}}
            thumbColor="#FFFFFF"
          />
        </View>
      </Card>

      <Card style={styles.card}>
        <Text style={[styles.sectionTitle, {color: colors.text}]}>
          Task Statistics
        </Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, {color: colors.primary}]}>
              {tasks.length}
            </Text>
            <Text style={[styles.statLabel, {color: colors.textSecondary}]}>
              Total Tasks
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, {color: colors.success}]}>
              {completedCount}
            </Text>
            <Text style={[styles.statLabel, {color: colors.textSecondary}]}>
              Completed
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, {color: colors.warning}]}>
              {pendingCount}
            </Text>
            <Text style={[styles.statLabel, {color: colors.textSecondary}]}>
              Pending
            </Text>
          </View>
        </View>
      </Card>

      <Card style={styles.card}>
        <Text style={[styles.sectionTitle, {color: colors.text}]}>About</Text>
        <Text style={[styles.aboutText, {color: colors.textSecondary}]}>
          QuickTask v1.0.0{'\n'}
          A task management app with news feed integration.
        </Text>
      </Card>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 20,
  },
});

export default ProfileScreen;

