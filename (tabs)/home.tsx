import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavigation from './navigation/bottomnavigation';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<string>('Home');
  const [greeting, setGreeting] = useState<string>('');
  const [userName, setUserName] = useState<string>('User');
  const navigation = useNavigation();

  // Load user name from AsyncStorage
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const name = await AsyncStorage.getItem('userName'); // assuming 'userName' key
        if (name) setUserName(name);
      } catch (err) {
        console.error('Failed to load user name', err);
      }
    };
    fetchUser();
  }, []);

  // Set dynamic greeting based on current time
  useEffect(() => {
    const getGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) return 'Good Morning';
      else if (hour < 17) return 'Good Afternoon';
      else return 'Good Evening';
    };
    setGreeting(getGreeting());
  }, []);

  const quickActions = [
    { id: 'TrackerScreen', icon: 'heart-outline', label: 'Tracker', color: '#F06292' },
    { id: 'VoiceAssistantScreen', icon: 'mic-outline', label: 'Voice Assistant', color: '#BA68C8' },
    { id: 'ResourcesScreen', icon: 'book-outline', label: 'Resources', color: '#64B5F6' },
    { id: 'CommunityScreen', icon: 'people-outline', label: 'Community', color: '#FFB74D' },
  ];

  const healthTips = [
    { title: 'Stay Hydrated', description: 'Drink plenty of water to help manage hot flashes.', emoji: '💧' },
    { title: 'Regular Exercise', description: 'Light walking for 30 minutes daily.', emoji: '🚶‍♀️' },
    { title: 'Balanced Diet', description: 'Include calcium-rich foods in your meals.', emoji: '🥛' },
  ];

  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    navigation.navigate(tab as never);
  };

  return (
    <View style={styles.container}>
      {/* Header with dynamic greeting */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {greeting}, {userName} 👋
        </Text>
        <Text style={styles.headerSubtitle}>Let’s continue your wellness journey</Text>
      </View>

      {/* Scrollable content */}
      <View style={styles.contentContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Stats Section */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Ionicons name="calendar-outline" size={24} color="#E91E63" />
              <Text style={styles.statValue}>45</Text>
              <Text style={styles.statLabel}>Days Tracked</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="people-outline" size={24} color="#FF9800" />
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Community Posts</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="trophy-outline" size={24} color="#9C27B0" />
              <Text style={styles.statValue}>8</Text>
              <Text style={styles.statLabel}>Achievements</Text>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.quickActionsGrid}>
              {quickActions.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.actionButton, { backgroundColor: item.color }]}
                  onPress={() => navigation.navigate(item.id as never)}
                >
                  <Ionicons name={item.icon as any} size={28} color="#fff" />
                  <Text style={styles.actionLabel}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Health Tips */}
          <View style={[styles.card, { marginTop: 10 }]}>
            <Text style={styles.sectionTitle}>Health Tips</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {healthTips.map((tip, i) => (
                <View key={i} style={styles.tipCard}>
                  <Text style={styles.tipEmoji}>{tip.emoji}</Text>
                  <Text style={styles.tipTitle}>{tip.title}</Text>
                  <Text style={styles.tipDescription}>{tip.description}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Emergency Help */}
          <TouchableOpacity
            style={styles.emergencyButton}
            onPress={() => navigation.navigate('EmergencyScreen' as never)}
          >
            <Ionicons name="call-outline" size={24} color="#fff" />
            <Text style={styles.emergencyText}>Emergency Help</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Bottom Navigation */}
      <BottomNavigation activeTab={activeTab} setActiveTab={handleTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },
  header: {
    backgroundColor: '#ff9933',
    paddingVertical: 40,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: { fontSize: 22, color: 'white', fontWeight: 'bold' },
  headerSubtitle: { color: 'white', fontSize: 14, marginTop: 4 },

  contentContainer: { flex: 1 },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  statCard: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    width: 100,
  },
  statValue: { fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  statLabel: { fontSize: 12, color: '#777' },

  card: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 16,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12 },

  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '47%',
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  actionLabel: { color: '#fff', marginTop: 8, fontWeight: '600' },

  tipCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    width: 180,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipEmoji: { fontSize: 26, marginBottom: 6 },
  tipTitle: { fontWeight: '700', marginBottom: 4 },
  tipDescription: { color: '#555', fontSize: 13 },

  emergencyButton: {
    backgroundColor: '#E53935',
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  emergencyText: { color: '#fff', fontWeight: '600', fontSize: 16, marginLeft: 8 },
});
