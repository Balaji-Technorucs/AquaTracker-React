import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { View, Platform, TouchableOpacity, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { enableScreens } from 'react-native-screens';
import { ThemeProvider } from './src/theme/ThemeProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import { Ionicons } from '@expo/vector-icons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { eventBus } from './src/utils/EventBus';
import NotificationService from './src/utils/NotificationService';

enableScreens(true);
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const PlaceholderScreen: React.FC = () => {
  return <View style={{ flex: 1 }} />;
};

function CurvedTabBar({ state, descriptors, navigation }: any) {
  return (
    <View
      style={{
        position: 'absolute',
        left: 12,
        right: 12,
        bottom: 12,
        backgroundColor: '#fff',
        borderRadius: 26,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 10,
        elevation: 12,
        shadowColor: '#00000033',
        shadowOpacity: 0.2,
        shadowRadius: 12
      }}
    >
      {state.routes.map((route: any, index: number) => {
        if (route.name === 'AddFab') {
          return (
            <TouchableOpacity
              key="fab"
              accessibilityRole="button"
              onPress={() => eventBus.emit('open-add')}
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: '#1095F6',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: -36,
                borderWidth: 6,
                borderColor: '#fff'
              }}
            >
              <Ionicons name="add" size={30} color="#fff" />
            </TouchableOpacity>
          );
        }
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
        };
        const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
          Home: 'home-outline',
          History: 'analytics-outline',
          Profile: 'person-outline',
          Settings: 'settings-outline'
        };
        return (
          <TouchableOpacity key={route.key} onPress={onPress} style={{ alignItems: 'center', paddingHorizontal: 12 }}>
            <Ionicons name={iconMap[route.name]} size={22} color={isFocused ? '#1095F6' : '#94A3B8'} />
            <Text style={{ color: isFocused ? '#1095F6' : '#94A3B8', fontSize: 12, marginTop: 4 }}>{route.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }} tabBar={(props) => <CurvedTabBar {...props} />}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="AddFab" component={PlaceholderScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  useEffect(() => {
    const initializeNotifications = async () => {
      const notificationService = NotificationService.getInstance();
      
      try {
        // Request permissions
        const hasPermissions = await notificationService.requestPermissions();
        
        if (hasPermissions) {
          // Schedule hourly water reminders
          await notificationService.scheduleHourlyWaterReminders();
          console.log('✅ Notifications initialized successfully');
          console.log('📱 Local notifications are working (Expo Go compatible)');
          console.log('🔔 You will receive a test notification in 1 minute');
        } else {
          console.log('❌ Notification permissions not granted');
        }
      } catch (error) {
        console.error('Error initializing notifications:', error);
      }
    };

    initializeNotifications();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <NavigationContainer>
            <StatusBar style="dark" />
            <Stack.Navigator>
              <Stack.Screen name="Root" component={Tabs} options={{ headerShown: false }} />
              <Stack.Screen name="Notifications" component={NotificationScreen} options={{ headerShown: false }} />
            </Stack.Navigator>
          </NavigationContainer>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
