import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

export interface StoredNotification {
  id: string;
  title: string;
  body: string;
  timestamp: number;
  read: boolean;
  type: 'water_reminder' | 'general';
}

class NotificationService {
  private static instance: NotificationService;
  private pushToken: string | null = null;

  private constructor() {
    this.setupNotificationHandler();
  }

  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  private setupNotificationHandler() {
        Notifications.setNotificationHandler({
      handleNotification: async (notification) => {
        return {
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: true,
          shouldShowBanner: true,
          shouldShowList: true,
        };
      },
    });

    Notifications.addNotificationReceivedListener(this.handleNotificationReceived);

    Notifications.addNotificationResponseReceivedListener(this.handleNotificationResponse);
  }

  private handleNotificationReceived = async (notification: Notifications.Notification) => {
    console.log('Notification received:', notification);
    
    await this.storeNotification({
      id: notification.request.identifier,
      title: notification.request.content.title || '',
      body: notification.request.content.body || '',
      timestamp: Date.now(),
      read: false,
      type: 'water_reminder'
    });
  };

  private handleNotificationResponse = async (response: Notifications.NotificationResponse) => {
    console.log('Notification response:', response);
    
    // Mark notification as read when user taps it
    await this.markNotificationAsRead(response.notification.request.identifier);
    
    // Navigate to notification screen (this will be handled by the navigation system)
    // You can emit an event here if needed
  };

  public async requestPermissions(): Promise<boolean> {
    if (!Device.isDevice) {
      console.log('Must use physical device for Push Notifications');
      // For testing in simulator/Expo Go, we'll still allow local notifications
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log('Failed to get notification permissions!');
        return false;
      }

      console.log('Local notification permissions granted (simulator/Expo Go)');
      return true;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('Failed to get push token for push notification!');
      return false;
    }

    // Configure notification channel for Android
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('water-reminders', {
        name: 'Water Reminders',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#1095F6',
        sound: 'default',
        enableLights: true,
        enableVibrate: true,
        showBadge: true,
      });
    }

    // Only try to get push token on physical devices
    try {
      const token = await Notifications.getExpoPushTokenAsync();
      this.pushToken = token.data;
      console.log('Push token obtained:', token.data);
    } catch (error) {
      console.log('Error getting push token (this is normal in Expo Go):', error);
      console.log('Local notifications will still work');
    }

    return true;
  }

  public async scheduleHourlyWaterReminders(): Promise<void> {
    // Cancel all existing scheduled notifications
    await this.cancelAllScheduledNotifications();

    // Schedule local notifications every hour for the next 24 hours
    const now = new Date();
    
    for (let hour = 1; hour <= 24; hour++) {
      const notificationTime = new Date(now.getTime() + hour * 60 * 60 * 1000);
      
      const timeString = notificationTime.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });

      await Notifications.scheduleNotificationAsync({
        identifier: `water-reminder-${hour}`,
        content: {
          title: '💧 AquaTrack Reminder',
          body: `It's ${timeString}! You forgot to consume water`,
          sound: 'default',
          badge: 1,
          data: {
            type: 'water_reminder',
            timestamp: notificationTime.getTime(),
            url: 'aquatrack://notifications', // Deep link to notifications screen
          },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: notificationTime,
        },
      });
    }

    // Also schedule a test notification for 1 minute from now for immediate testing
    const testTime = new Date(now.getTime() + 60 * 1000); // 1 minute from now
    const testTimeString = testTime.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    await Notifications.scheduleNotificationAsync({
      identifier: 'test-water-reminder-1min',
      content: {
        title: '💧 AquaTrack Test Reminder',
        body: `It's ${testTimeString}! This is a test reminder (1 minute after app start)`,
        sound: 'default',
        badge: 1,
        data: {
          type: 'water_reminder',
          timestamp: testTime.getTime(),
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: testTime,
      },
    });

    console.log('Hourly water reminders scheduled (local notifications)');
    console.log('Test reminder scheduled for 1 minute from now');
  }

  public async scheduleTestNotification(): Promise<void> {
    const currentTime = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    // Schedule a notification that will appear in 3 seconds
    const triggerTime = new Date(Date.now() + 3000);

    await Notifications.scheduleNotificationAsync({
      identifier: `test-notification-${Date.now()}`,
      content: {
        title: '💧 AquaTrack Test Reminder',
        body: `It's ${currentTime}! You forgot to consume water (Test Notification)`,
        sound: 'default',
        priority: Notifications.AndroidNotificationPriority.HIGH,
        badge: 1,
        vibrate: [0, 250, 250, 250],
        data: {
          type: 'water_reminder',
          timestamp: Date.now(),
          url: 'aquatrack://notifications',
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: triggerTime,
      },
    });

    console.log('Test push notification scheduled to appear in 3 seconds');
  }

  public async scheduleImmediatePushNotification(): Promise<void> {
    const currentTime = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    await Notifications.scheduleNotificationAsync({
      identifier: `immediate-notification-${Date.now()}`,
      content: {
        title: '💧 AquaTrack Reminder',
        body: `It's ${currentTime}! You forgot to consume water`,
        sound: 'default',
        priority: Notifications.AndroidNotificationPriority.HIGH,
        badge: 1,
        vibrate: [0, 250, 250, 250],
        data: {
          type: 'water_reminder',
          timestamp: Date.now(),
          url: 'aquatrack://notifications',
        },
      },
      trigger: null, // Show immediately
    });

    console.log('Immediate push notification sent');
  }

  public async scheduleLocalNotificationTest(): Promise<void> {
    const currentTime = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    // This will work in Expo Go as a local notification
    await Notifications.scheduleNotificationAsync({
      identifier: `local-test-${Date.now()}`,
      content: {
        title: '💧 AquaTrack Local Test',
        body: `It's ${currentTime}! This is a local notification test.`,
        sound: 'default',
        data: {
          type: 'water_reminder',
          timestamp: Date.now(),
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 2, // Show in 2 seconds
      },
    });

    console.log('Local test notification scheduled for 2 seconds');
  }

  public async scheduleImmediateLocalNotification(): Promise<void> {
    const currentTime = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    // Immediate local notification (works in Expo Go)
    await Notifications.scheduleNotificationAsync({
      identifier: `local-immediate-${Date.now()}`,
      content: {
        title: '💧 AquaTrack Reminder',
        body: `It's ${currentTime}! You forgot to consume water (Local)`,
        sound: 'default',
        data: {
          type: 'water_reminder',
          timestamp: Date.now(),
        },
      },
      trigger: null, // Show immediately
    });

    console.log('Immediate local notification sent');
  }

  public async scheduleLocalTestSequence(): Promise<void> {
    // Schedule 3 test notifications at 5-second intervals (local notifications)
    for (let i = 1; i <= 3; i++) {
      await Notifications.scheduleNotificationAsync({
        identifier: `local-test-sequence-${i}`,
        content: {
          title: `💧 Local Test ${i}`,
          body: `This is local test notification ${i} - scheduled for ${i * 5} seconds`,
          sound: 'default',
          data: {
            type: 'water_reminder',
            timestamp: Date.now(),
          },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: i * 5, // 5, 10, 15 seconds
        },
      });
    }

    console.log('Local test notification sequence scheduled (3 notifications over 15 seconds)');
  }

  public async cancelAllScheduledNotifications(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  public async storeNotification(notification: StoredNotification): Promise<void> {
    try {
      const existingNotifications = await this.getStoredNotifications();
      const updatedNotifications = [notification, ...existingNotifications];
      
      // Keep only the last 50 notifications
      const limitedNotifications = updatedNotifications.slice(0, 50);
      
      await AsyncStorage.setItem('stored_notifications', JSON.stringify(limitedNotifications));
    } catch (error) {
      console.error('Error storing notification:', error);
    }
  }

  public async getStoredNotifications(): Promise<StoredNotification[]> {
    try {
      const stored = await AsyncStorage.getItem('stored_notifications');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error getting stored notifications:', error);
      return [];
    }
  }

  public async markNotificationAsRead(notificationId: string): Promise<void> {
    try {
      const notifications = await this.getStoredNotifications();
      const updatedNotifications = notifications.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      );
      
      await AsyncStorage.setItem('stored_notifications', JSON.stringify(updatedNotifications));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }

  public async markAllNotificationsAsRead(): Promise<void> {
    try {
      const notifications = await this.getStoredNotifications();
      const updatedNotifications = notifications.map(notification => ({
        ...notification,
        read: true
      }));
      
      await AsyncStorage.setItem('stored_notifications', JSON.stringify(updatedNotifications));
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  }

  public async getUnreadNotificationCount(): Promise<number> {
    try {
      const notifications = await this.getStoredNotifications();
      return notifications.filter(notification => !notification.read).length;
    } catch (error) {
      console.error('Error getting unread notification count:', error);
      return 0;
    }
  }

  public async clearAllNotifications(): Promise<void> {
    try {
      await AsyncStorage.removeItem('stored_notifications');
    } catch (error) {
      console.error('Error clearing notifications:', error);
    }
  }

  public getPushToken(): string | null {
    return this.pushToken;
  }

  public async getScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
    return await Notifications.getAllScheduledNotificationsAsync();
  }

  public async logScheduledNotifications(): Promise<void> {
    const scheduled = await this.getScheduledNotifications();
    console.log('Currently scheduled notifications:', scheduled.length);
    scheduled.forEach((notification, index) => {
      console.log(`${index + 1}. ${notification.identifier}: ${notification.content.title} - ${notification.content.body}`);
    });
  }
}

export default NotificationService;
