import { useState, useEffect, useCallback } from 'react';
import NotificationService, { StoredNotification } from '../utils/NotificationService';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<StoredNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const notificationService = NotificationService.getInstance();

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true);
      const storedNotifications = await notificationService.getStoredNotifications();
      const count = await notificationService.getUnreadNotificationCount();
      
      setNotifications(storedNotifications);
      setUnreadCount(count);
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setLoading(false);
    }
  }, [notificationService]);

  const markAsRead = useCallback(async (notificationId: string) => {
    try {
      await notificationService.markNotificationAsRead(notificationId);
      await loadNotifications(); 
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }, [notificationService, loadNotifications]);

  const markAllAsRead = useCallback(async () => {
    try {
      await notificationService.markAllNotificationsAsRead();
      await loadNotifications(); 
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  }, [notificationService, loadNotifications]);

  const clearAllNotifications = useCallback(async () => {
    try {
      await notificationService.clearAllNotifications();
      await loadNotifications(); 
        } catch (error) {
      console.error('Error clearing notifications:', error);
    }
  }, [notificationService, loadNotifications]);

  const addTestNotification = useCallback(async () => {
    try {
      await notificationService.scheduleTestNotification();
        const testNotification: StoredNotification = {
        id: `test-${Date.now()}`,
        title: '💧 AquaTrack Reminder',
        body: `It's ${new Date().toLocaleTimeString()}! You forgot to consume water`,
        timestamp: Date.now(),
        read: false,
        type: 'water_reminder'
      };
      
      await notificationService.storeNotification(testNotification);
      await loadNotifications(); } catch (error) {
      console.error('Error adding test notification:', error);
    }
  }, [notificationService, loadNotifications]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  
  useEffect(() => {
    const interval = setInterval(async () => {
      const count = await notificationService.getUnreadNotificationCount();
      setUnreadCount(count);
    }, 30000); 
    return () => clearInterval(interval);
  }, [notificationService]);

  return {
    notifications,
    unreadCount,
    loading,
    loadNotifications,
    markAsRead,
    markAllAsRead,
    clearAllNotifications,
    addTestNotification,
  };
};
