import React,{useState} from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { ArrowLeft, User, Settings, Shield, HelpCircle, Heart, Award, Calendar } from 'lucide-react-native';
import BottomNavigation from './navigation/bottomnavigation';
import { NavigationProp, useNavigation, } from '@react-navigation/native'; 

export default function ProfileScreen() {
  type RootStackParamList = {
  Profile: undefined;
  PersonalInformation: undefined;
  SettingsScreen: undefined;
  Privacy: undefined;
  HelpSupportScreen: undefined;
};

  const profileStats = [
    { label: 'Days Tracked', value: '45', icon: Calendar },
    { label: 'Community Posts', value: '12', icon: Heart },
    { label: 'Achievements', value: '8', icon: Award },
  ];
  const [activeTab, setActiveTab] = useState<string>('Profile');
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const menuItems = [
    { title: 'Personal Information', subtitle: 'Name, age, health details', icon: User, screen: 'EditProfile' },
    { title: 'Settings', subtitle: 'Language, notifications, privacy', icon: Settings, screen: 'SettingsScreen'},
    { title: 'Privacy & Security', subtitle: 'Data protection, account security', icon: Shield, screen: 'PrivacyScreen' },
    { title: 'Help & Support', subtitle: 'FAQs, contact us, tutorials', icon: HelpCircle, screen: 'HelpSupportScreen' },
  ];
  const handleTabPress = (tab: string) => {
  setActiveTab(tab);
  navigation.navigate(tab as never); // <-- navigate to screen name from AppNavigator
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      {/* Profile Info */}
      <View style={styles.profileInfo}>
        <View style={styles.avatar}>
          <User size={40} color="white" />
        </View>
        <View>
          <Text style={styles.profileName}>Asha Tai</Text>
          <Text style={styles.profileDetails}>Age: 48 • English</Text>
          <Text style={styles.memberSince}>Member since Jan 2024</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Stats */}
        <View style={styles.statsContainer}>
          {profileStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <View key={index} style={styles.statCard}>
                <Icon size={24} color="#E91E63" />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            );
          })}
        </View>

        {/* Health Journey */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Your Health Journey</Text>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Symptom Tracking</Text>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: '75%' }]} />
            </View>
            <Text style={styles.progressPercent}>75%</Text>
          </View>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Community Engagement</Text>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: '50%', backgroundColor: '#FF9800' }]} />
            </View>
            <Text style={styles.progressPercent}>50%</Text>
          </View>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Resource Learning</Text>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: '67%', backgroundColor: '#9C27B0' }]} />
            </View>
            <Text style={styles.progressPercent}>67%</Text>
          </View>
        </View>

        {/* Menu */}
        <View>
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity key={index} style={styles.menuItem}
                onPress={() => navigation.navigate(item.screen as never)}>
                <View style={styles.menuIconContainer}>
                  <Icon size={24} color="#555" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                <Text style={styles.menuArrow}>›</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Achievements */}
        <View style={[styles.card, { marginTop: 20 }]}>
          <Text style={styles.sectionTitle}>Recent Achievements</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[
              { emoji: '🏆', label: '7 Day Streak' },
              { emoji: '📚', label: 'First Post' },
              { emoji: '💪', label: 'Health Hero' },
              { emoji: '👥', label: 'Community Star' },
            ].map((a, i) => (
              <View key={i} style={styles.achievementItem}>
                <View style={styles.achievementIcon}>
                  <Text style={{ fontSize: 28 }}>{a.emoji}</Text>
                </View>
                <Text style={styles.achievementLabel}>{a.label}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
      <BottomNavigation activeTab={activeTab} setActiveTab={handleTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },
  header: {
    backgroundColor: '#E91E63',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 8,
    borderRadius: 30,
    marginRight: 10,
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  profileInfo: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#FCE4EC' },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 50,
    backgroundColor: '#E91E63',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  profileName: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  profileDetails: { color: '#555' },
  memberSince: { fontSize: 12, color: '#777' },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 16 },
  statCard: { alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 16, width: 100 },
  statValue: { fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  statLabel: { fontSize: 12, color: '#777' },
  card: { backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 16 },
  sectionTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
  progressRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 6 },
  progressLabel: { flex: 1, fontSize: 13 },
  progressBarBackground: { flex: 2, height: 6, backgroundColor: '#eee', borderRadius: 3, marginHorizontal: 8 },
  progressBarFill: { height: 6, backgroundColor: '#E91E63', borderRadius: 3 },
  progressPercent: { width: 40, textAlign: 'right', fontSize: 12, fontWeight: '600' },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 16, marginVertical: 6, borderRadius: 16, padding: 12 },
  menuIconContainer: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#eee', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  menuTitle: { fontWeight: '600', color: '#222' },
  menuSubtitle: { fontSize: 12, color: '#777' },
  menuArrow: { fontSize: 20, color: '#aaa', marginLeft: 4 },
  achievementItem: { alignItems: 'center', marginRight: 20 },
  achievementIcon: { backgroundColor: '#FFF9C4', borderRadius: 20, width: 60, height: 60, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  achievementLabel: { fontSize: 12, color: '#444' },
});
