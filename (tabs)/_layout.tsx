import React from 'react';
import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../colors'; 

// Define the size for our touch-friendly icons
const ICON_SIZE = 24;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, // Hide default header
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textDark,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tabs.Screen
        name="index" // Dashboard/Home Screen
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={ICON_SIZE} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="tracker" // Symptom Tracker Screen
        options={{
          title: 'Tracker', 
          tabBarIcon: ({ color }) => (
            <Ionicons name="clipboard-outline" size={ICON_SIZE} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="resources" // Resources Screen
        options={{
          title: 'Resources',
          tabBarIcon: ({ color }) => (
            <Ionicons name="library" size={ICON_SIZE} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="voice" // Voice Assistant Screen
        options={{
          title: 'Voice',
          tabBarIcon: ({ color }) => (
            <Ionicons name="mic" size={ICON_SIZE} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile" // Profile/Settings Screen
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" size={ICON_SIZE} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    height: 65, // Increased height for easier touch targets
    paddingBottom: 5,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
});
