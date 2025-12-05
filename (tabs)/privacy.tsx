import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
} from 'react-native';
import BottomNavigation from './navigation/bottomnavigation';
import {
  ArrowLeft,
  Shield,
  Lock,
  Eye,
  EyeOff,
  Fingerprint,
  Smartphone,
  Database,
  UserX,
  AlertTriangle,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export default function PrivacyScreen() {
  const navigation = useNavigation();
  const [settings, setSettings] = useState({
    biometric: true,
    twoFactor: false,
    anonymousPosting: true,
    dataSharing: false,
    profileVisibility: 'private' as 'private' | 'community' | 'public',
    activityStatus: true,
    autoLock: true,
  });

  const [activeTab, setActiveTab] = useState<string>('Profile');

  const toggleSetting = (key: string) => {
    setSettings({ ...settings, [key]: !settings[key as keyof typeof settings] });
  };

  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    navigation.navigate(tab as never);
  };

  const SecurityOption = ({
    title,
    subtitle,
    icon: Icon,
    enabled,
    onToggle,
  }: {
    title: string;
    subtitle: string;
    icon: React.ComponentType<any>;
    enabled: boolean;
    onToggle: () => void;
  }) => (
    <View style={styles.optionCard}>
      <View style={styles.optionRow}>
        <View style={styles.optionIcon}>
          <Icon size={24} color="#E91E63" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.optionTitle}>{title}</Text>
          <Text style={styles.optionSubtitle}>{subtitle}</Text>
        </View>
        <Switch value={enabled} onValueChange={onToggle} trackColor={{ false: '#ccc', true: '#E91E63' }} thumbColor="white" />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy & Security</Text>
      </View>
      <Text style={styles.headerSubtitle}>Protect your account and control your data</Text>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Account Security */}
        <Text style={styles.sectionTitle}>Account Security</Text>
        <SecurityOption
          title="Biometric Login"
          subtitle="Use fingerprint or face recognition"
          icon={Fingerprint}
          enabled={settings.biometric}
          onToggle={() => toggleSetting('biometric')}
        />
        <SecurityOption
          title="Two-Factor Authentication"
          subtitle="Extra security with OTP verification"
          icon={Smartphone}
          enabled={settings.twoFactor}
          onToggle={() => toggleSetting('twoFactor')}
        />
        <SecurityOption
          title="Auto Lock"
          subtitle="Lock app after 5 minutes of inactivity"
          icon={Lock}
          enabled={settings.autoLock}
          onToggle={() => toggleSetting('autoLock')}
        />

        {/* Privacy Settings */}
        <Text style={styles.sectionTitle}>Privacy Controls</Text>
        <SecurityOption
          title="Anonymous Community Posts"
          subtitle="Hide your name in community discussions"
          icon={UserX}
          enabled={settings.anonymousPosting}
          onToggle={() => toggleSetting('anonymousPosting')}
        />
        <SecurityOption
          title="Show Activity Status"
          subtitle="Let others see when you're active"
          icon={Eye}
          enabled={settings.activityStatus}
          onToggle={() => toggleSetting('activityStatus')}
        />

        {/* Data Management */}
        <Text style={styles.sectionTitle}>Data Management</Text>
        <SecurityOption
          title="Health Data Sharing"
          subtitle="Share anonymized data for research"
          icon={Database}
          enabled={settings.dataSharing}
          onToggle={() => toggleSetting('dataSharing')}
        />

        {/* Profile Visibility */}
        <Text style={styles.sectionTitle}>Profile Visibility</Text>
        <View style={styles.visibilityCard}>
          {['private', 'community', 'public'].map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.visibilityOption,
                settings.profileVisibility === option && styles.visibilityOptionActive,
              ]}
              onPress={() => setSettings({ ...settings, profileVisibility: option as any })}
            >
              <Text style={[
                styles.visibilityOptionText,
                settings.profileVisibility === option && { color: '#E91E63', fontWeight: 'bold' }
              ]}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Password & PIN */}
        <Text style={styles.sectionTitle}>Password & PIN</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Change Password ›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Set App PIN ›</Text>
        </TouchableOpacity>

        {/* Danger Zone */}
        <Text style={[styles.sectionTitle, { color: 'red' }]}>Danger Zone</Text>
        <TouchableOpacity style={[styles.button, { borderColor: 'red', borderWidth: 1 }]}>
          <Text style={[styles.buttonText, { color: 'red' }]}>Delete My Account ›</Text>
        </TouchableOpacity>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Shield size={24} color="#3f51b5" />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Your Data is Safe</Text>
            <Text style={{ color: 'gray', fontSize: 12 }}>
              We use bank-level encryption to protect your personal and health information.
              Your data is stored securely and never shared without your explicit consent.
            </Text>
          </View>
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
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: { marginRight: 10 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  headerSubtitle: { color: 'white', opacity: 0.8, paddingHorizontal: 16, marginBottom: 8 },
  content: { paddingHorizontal: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 20, marginBottom: 10, color: '#333' },
  optionCard: { backgroundColor: '#fff', padding: 12, borderRadius: 16, marginBottom: 10 },
  optionRow: { flexDirection: 'row', alignItems: 'center' },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FCE4EC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionTitle: { fontWeight: 'bold', fontSize: 14, color: '#333' },
  optionSubtitle: { fontSize: 12, color: '#777' },
  visibilityCard: { backgroundColor: '#fff', borderRadius: 16, padding: 12 },
  visibilityOption: { padding: 12, borderRadius: 12, marginBottom: 8, backgroundColor: '#eee' },
  visibilityOptionActive: { backgroundColor: '#FCE4EC' },
  visibilityOptionText: { fontSize: 14 },
  button: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginVertical: 6,
    justifyContent: 'center',
  },
  buttonText: { fontSize: 14, color: '#333', fontWeight: '600' },
  infoCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
});
