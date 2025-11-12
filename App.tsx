import React, {useEffect} from 'react';
import {StatusBar, StyleSheet, View} from 'react-native';
import {Provider, useDispatch} from 'react-redux';
import {store, AppDispatch} from './src/store';
import {loadTasks} from './src/store/slices/tasks.slice';
import {loadTheme} from './src/store/slices/theme.slice';
import {fetchTopHeadlines} from './src/store/slices/news.slice';
import {NotificationService} from './src/services/notification.service';
import AppNavigator from './src/navigation/AppNavigator';
import {useTheme} from './src/theme/index';

const AppContent: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {colors, isDark} = useTheme();

  useEffect(() => {
    // Initialize app data
    dispatch(loadTasks());
    dispatch(loadTheme());
    dispatch(fetchTopHeadlines());
    NotificationService.requestPermissions();
  }, [dispatch]);

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <AppNavigator />
    </View>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

