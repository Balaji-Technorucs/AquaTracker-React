import React, { useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Header from "../components/Header";
import { useNavigation } from "@react-navigation/native";
import { useNotifications } from "../hooks/useNotifications";
import { Ionicons } from "@expo/vector-icons";
import NotificationService from "../utils/NotificationService";

const NotificationItem: React.FC<{
    notification: any;
    onPress: () => void;
}> = ({ notification, onPress }) => {
    const timeAgo = (timestamp: number) => {
        const now = Date.now();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    };

    return (
        <TouchableOpacity onPress={onPress} style={[styles.notificationItem, !notification.read && styles.unreadNotification]}>
            <View style={styles.notificationHeader}>
                <View style={styles.notificationIcon}>
                    <Ionicons name="water" size={20} color="#1095F6" />
                </View>
                <View style={styles.notificationContent}>
                    <Text style={styles.notificationTitle}>{notification.title}</Text>
                    <Text style={styles.notificationBody}>{notification.body}</Text>
                    <Text style={styles.notificationTime}>{timeAgo(notification.timestamp)}</Text>
                </View>
                {!notification.read && <View style={styles.unreadDot} />}
            </View>
        </TouchableOpacity>
    );
};

const NotificationScreen: React.FC = () => {
    const navigation = useNavigation();
    const { 
        notifications, 
        unreadCount, 
        loading, 
        loadNotifications, 
        markAsRead, 
        markAllAsRead, 
        clearAllNotifications,
        addTestNotification 
    } = useNotifications();

    useEffect(() => {
        // Mark all notifications as read when entering the screen
        if (unreadCount > 0) {
            markAllAsRead();
        }
    }, []);

    const handleNotificationPress = (notificationId: string) => {
        markAsRead(notificationId);
    };

    return (
        <LinearGradient colors={["#F6FBFF", "#EAF4FF"]} style={styles.container}>
            <Header 
                title="Notifications" 
                showBack={true} 
                onBack={() => navigation.goBack()}
            />
            <View style={styles.headerActions}>
                <Text style={styles.headerTitle}>
                    {notifications.length > 0 ? `${notifications.length} Notifications` : 'No Notifications'}
                </Text>
                <View style={styles.actionButtons}>
                    <TouchableOpacity 
                        onPress={async () => {
                            const notificationService = NotificationService.getInstance();
                            await notificationService.scheduleImmediatePushNotification();
                            alert('Push notification sent! Check your device notification panel.');
                        }} 
                        style={styles.testButton}
                    >
                        <Text style={styles.testButtonText}>Push Test</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={addTestNotification} style={styles.testButton}>
                        <Text style={styles.testButtonText}>In-App Test</Text>
                    </TouchableOpacity>
                    {notifications.length > 0 && (
                        <TouchableOpacity onPress={clearAllNotifications} style={styles.clearButton}>
                            <Text style={styles.clearButtonText}>Clear All</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
            
            <ScrollView 
                style={styles.scrollView}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={loadNotifications} />
                }
            >
                <View style={styles.content}>
                    {notifications.length === 0 ? (
                        <View style={styles.emptyState}>
                            <Ionicons name="notifications-outline" size={64} color="#9CA3AF" />
                            <Text style={styles.emptyTitle}>No notifications yet</Text>
                            <Text style={styles.emptySubtitle}>
                                You'll receive water reminders here to help you stay hydrated throughout the day.
                            </Text>
                            <TouchableOpacity onPress={addTestNotification} style={styles.addTestButton}>
                                <Text style={styles.addTestButtonText}>Add In-App Test</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                onPress={async () => {
                                    const notificationService = NotificationService.getInstance();
                                    await notificationService.scheduleImmediateLocalNotification();
                                    alert('Local notification sent! Check your notification panel.');
                                }} 
                                style={[styles.addTestButton, { backgroundColor: '#10B981', marginTop: 12 }]}
                            >
                                <Text style={styles.addTestButtonText}>Send Local Notification</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                onPress={async () => {
                                    const notificationService = NotificationService.getInstance();
                                    await notificationService.scheduleLocalTestSequence();
                                    alert('Local test sequence started! You will receive 3 notifications over 15 seconds.');
                                }} 
                                style={[styles.addTestButton, { backgroundColor: '#F59E0B', marginTop: 12 }]}
                            >
                                <Text style={styles.addTestButtonText}>Local Test Sequence (3 notifications)</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        notifications.map((notification) => (
                            <NotificationItem
                                key={notification.id}
                                notification={notification}
                                onPress={() => handleNotificationPress(notification.id)}
                            />
                        ))
                    )}
                </View>
            </ScrollView>
        </LinearGradient>
    );
};

export default NotificationScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
    },
    actionButtons: {
        flexDirection: 'row',
        gap: 8,
    },
    testButton: {
        backgroundColor: '#1095F6',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    testButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    clearButton: {
        backgroundColor: '#EF4444',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    clearButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
    },
    content: {
        padding: 16,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
        marginTop: 16,
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
        marginBottom: 24,
        paddingHorizontal: 20,
    },
    addTestButton: {
        backgroundColor: '#1095F6',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    addTestButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    notificationItem: {
        backgroundColor: '#FFFFFF',
        marginBottom: 8,
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    unreadNotification: {
        borderLeftWidth: 4,
        borderLeftColor: '#1095F6',
    },
    notificationHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    notificationIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#E8F5FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    notificationContent: {
        flex: 1,
    },
    notificationTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 4,
    },
    notificationBody: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 8,
        lineHeight: 20,
    },
    notificationTime: {
        fontSize: 12,
        color: '#9CA3AF',
    },
    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#1095F6',
        marginLeft: 8,
    },
});
