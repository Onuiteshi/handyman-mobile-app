import { DARK } from '@/constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

export default function UserTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: DARK.bg,
          borderTopColor: DARK.card,
          borderTopWidth: 1,
          height: Platform.OS === 'android' ? 100 : 64,
          paddingBottom: Platform.OS === 'android' ? 40 : 10,
          paddingTop: 8,
        },
        tabBarActiveTintColor: DARK.gold,
        tabBarInactiveTintColor: DARK.gray,
        tabBarLabelStyle: {
          fontSize: 11,
          fontFamily: 'DMSans-Medium',
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="requests"
        options={{
          title: 'Requests',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="refresh" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="clock-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account-outline" size={size} color={color} />
          ),
        }}
      />
      {/* Hide chat and services tabs */}
      <Tabs.Screen
        name="chat"
        options={{
          href: null, // Hide from tab bar
        }}
      />
      <Tabs.Screen
        name="services"
        options={{
          href: null, // Hide from tab bar
        }}
      />
    </Tabs>
  );
}
