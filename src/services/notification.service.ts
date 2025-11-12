import notifee, {AndroidImportance, TriggerType} from '@notifee/react-native';
import {Platform} from 'react-native';

export class NotificationService {
  static async requestPermissions(): Promise<boolean> {
    try {
      if (Platform.OS === 'android') {
        await notifee.requestPermission();
      } else {
        const settings = await notifee.requestPermission();
        return settings.authorizationStatus >= 1;
      }
      return true;
    } catch (error) {
      console.error('Error requesting notification permissions:', error);
      return false;
    }
  }

  static async createChannel(): Promise<void> {
    if (Platform.OS === 'android') {
      await notifee.createChannel({
        id: 'task-reminders',
        name: 'Task Reminders',
        importance: AndroidImportance.HIGH,
        sound: 'default',
      });
    }
  }

  static async scheduleNotification(
    taskId: string,
    title: string,
    body: string,
    date: Date,
  ): Promise<string | null> {
    try {
      await this.createChannel();

      const trigger = {
        type: TriggerType.TIMESTAMP,
        timestamp: date.getTime(),
      };

      const notificationId = await notifee.createTriggerNotification(
        {
          title,
          body,
          android: {
            channelId: 'task-reminders',
            importance: AndroidImportance.HIGH,
            pressAction: {
              id: 'default',
            },
          },
          ios: {
            sound: 'default',
          },
          data: {taskId},
        },
        trigger,
      );

      return notificationId;
    } catch (error) {
      console.error('Error scheduling notification:', error);
      return null;
    }
  }

  static async cancelNotification(notificationId: string): Promise<void> {
    try {
      await notifee.cancelNotification(notificationId);
    } catch (error) {
      console.error('Error canceling notification:', error);
    }
  }

  static async cancelAllNotifications(): Promise<void> {
    try {
      await notifee.cancelAllNotifications();
    } catch (error) {
      console.error('Error canceling all notifications:', error);
    }
  }
}

