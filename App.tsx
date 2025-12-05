// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Onboarding from './components/Onboarding';
import LoginScreen from './(auth)/login';
import CommunityScreen from './(tabs)/community';
import ProfileScreen from './(tabs)/profile';
import EmergencyScreen from './(tabs)/emergency';
import VoiceAssistantScreen from './(tabs)/voice';
import HomeScreen from './(tabs)/home';
import TrackerScreen from './(tabs)/tracker';
import ResourcesScreen from './(tabs)/resources';
import EditProfile from './(tabs)/editProfile';
import PrivacyScreen from './(tabs)/privacy';
import SettingsScreen from './(tabs)/settings';
import HelpSupportScreen from './(tabs)/support';
import HistoryScreen from './(tabs)/history';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Onboarding" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Onboarding" component={Onboarding} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="TrackerScreen" component={TrackerScreen} />
        <Stack.Screen name="CommunityScreen" component={CommunityScreen} />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
        <Stack.Screen name="EmergencyScreen" component={EmergencyScreen} />
        <Stack.Screen name="VoiceAssistantScreen" component={VoiceAssistantScreen}/>
        <Stack.Screen name="ResourcesScreen" component={ResourcesScreen}/>
        <Stack.Screen name="EditProfile" component={EditProfile}/>
        <Stack.Screen name="PrivacyScreen" component={PrivacyScreen}/>
        <Stack.Screen name="SettingsScreen" component={SettingsScreen}/>
        <Stack.Screen name="HelpSupportScreen" component={HelpSupportScreen}/>
        <Stack.Screen name="HistoryScreen" component={HistoryScreen}/>
        {/* Instead of HomeScreen, use the AppNavigator here
        <Stack.Screen name="MainTabs" component={AppNavigator} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
