import React from 'react';
import {Text} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {RootStackParamList, MainTabParamList} from '@types/index';
import {useTheme} from '@theme/index';
import TasksScreen from '@screens/TasksScreen';
import NewsScreen from '@screens/NewsScreen';
import ProfileScreen from '@screens/ProfileScreen';
import TaskDetailScreen from '@screens/TaskDetailScreen';
import AddTaskScreen from '@screens/AddTaskScreen';
import EditTaskScreen from '@screens/EditTaskScreen';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabs: React.FC = () => {
  const {colors} = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
      }}>
      <Tab.Screen
        name="Tasks"
        component={TasksScreen}
        options={{
          title: 'Tasks',
          tabBarIcon: ({color, size}) => (
            <Text style={{fontSize: size, color}}>✓</Text>
          ),
        }}
      />
      <Tab.Screen
        name="News"
        component={NewsScreen}
        options={{
          title: 'News',
          tabBarIcon: ({color, size}) => (
            <Text style={{fontSize: size, color}}>📰</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({color, size}) => (
            <Text style={{fontSize: size, color}}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator: React.FC = () => {
  const {colors} = useTheme();

  return (
    <NavigationContainer
      theme={{
        dark: false,
        colors: {
          primary: colors.primary,
          background: colors.background,
          card: colors.card,
          text: colors.text,
          border: colors.border,
          notification: colors.primary,
        },
      }}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.text,
          cardStyle: {
            backgroundColor: colors.background,
          },
        }}>
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="TaskDetail"
          component={TaskDetailScreen}
          options={{title: 'Task Details'}}
        />
        <Stack.Screen
          name="AddTask"
          component={AddTaskScreen}
          options={{title: 'Add Task'}}
        />
        <Stack.Screen
          name="EditTask"
          component={EditTaskScreen}
          options={{title: 'Edit Task'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

