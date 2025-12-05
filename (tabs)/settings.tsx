import React, { useState } from 'react';
import { View, Text, Switch, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { ArrowLeft, Globe, Bell, Shield, Palette, Volume2, Moon } from 'lucide-react-native';
import BottomNavigation from './navigation/bottomnavigation';

interface SettingsScreenProps {
  onBack: () => void;
  onNavigate?: (screen: string) => void;
}

type ToggleItem = {
  title: string;
  subtitle: string;
  type: 'toggle';
  key: string;
  enabled: boolean;
};

type LanguageItem = {
  title: string;
  subtitle: string;
  type: 'language';
};

type SettingsItem = ToggleItem | LanguageItem;

type SettingsGroup = {
  title: string;
  icon: any;
  items: SettingsItem[];
};

export default function SettingsScreen() {
  const [language, setLanguage] = useState<string>('en');

  const [toggles, setToggles] = useState<Record<string, boolean>>({
    dailyReminders: true,
    communityUpdates: true,
    healthTips: false,
    emergencyAlerts: true,
    anonymousPosting: false,
    dataSharing: true,
    largeText: false,
    voiceFeedback: true,
    highContrast: false,
  });

  const languageOptions = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  ];

  const settingsGroups: SettingsGroup[] = [
    {
      title: 'Language & Region',
      icon: Globe,
      items: [{ title: 'App Language', subtitle: 'Choose your preferred language', type: 'language' }],
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { title: 'Daily Reminders', subtitle: 'Symptom tracking reminders', type: 'toggle', key: 'dailyReminders', enabled: true },
        { title: 'Community Updates', subtitle: 'New posts and replies', type: 'toggle', key: 'communityUpdates', enabled: true },
        { title: 'Health Tips', subtitle: 'Weekly health advice', type: 'toggle', key: 'healthTips', enabled: false },
        { title: 'Emergency Alerts', subtitle: 'Critical health notifications', type: 'toggle', key: 'emergencyAlerts', enabled: true },
      ],
    },
    
    {
      title: 'Accessibility',
      icon: Palette,
      items: [
        { title: 'Large Text', subtitle: 'Increase text size for better readability', type: 'toggle', key: 'largeText', enabled: false },
        { title: 'Voice Feedback', subtitle: 'Audio confirmation for actions', type: 'toggle', key: 'voiceFeedback', enabled: true },
        { title: 'High Contrast', subtitle: 'Enhanced contrast for visibility', type: 'toggle', key: 'highContrast', enabled: false },
      ],
    },
  ];

  const toggleSwitch = (key: string) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => {console.log('Back pressed')}}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {settingsGroups.map((group, gIndex) => {
          const GroupIcon = group.icon;
          return (
            <View key={gIndex} style={styles.groupContainer}>
              <View style={styles.groupHeader}>
                <GroupIcon size={20} color="#555" style={{ marginRight: 6 }} />
                <Text style={styles.groupTitle}>{group.title}</Text>
              </View>

              <View style={styles.card}>
                {group.items.map((item, iIndex) => {
                  if (item.type === 'language') {
                    return (
                      <View key={iIndex} style={styles.languageContainer}>
                        {languageOptions.map((lang) => (
                          <TouchableOpacity
                            key={lang.code}
                            style={[
                              styles.languageButton,
                              language === lang.code && styles.languageSelected,
                            ]}
                            onPress={() => setLanguage(lang.code)}
                          >
                            <Text style={[styles.languageText, language === lang.code && { color: '#E91E63', fontWeight: 'bold' }]}>
                              {lang.nativeName}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    );
                  } else {
                    // ToggleItem
                    return (
                      <View
                        key={item.key}
                        style={[
                          styles.itemRow,
                          iIndex < group.items.length - 1 && styles.itemBorder,
                        ]}
                      >
                        <View style={{ flex: 1 }}>
                          <Text style={styles.itemTitle}>{item.title}</Text>
                          <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                        </View>
                        <Switch
                          value={toggles[item.key]}
                          onValueChange={() => toggleSwitch(item.key)}
                          trackColor={{ false: '#ccc', true: '#E91E63' }}
                          thumbColor="white"
                        />
                      </View>
                    );
                  }
                })}
              </View>
            </View>
          );
        })}
        
      </ScrollView>
      <BottomNavigation activeTab="Settings" setActiveTab={(tab) => {console.log('Navigate to', tab)}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },
  header: { backgroundColor: '#E91E63', flexDirection: 'row', alignItems: 'center', padding: 16, paddingTop: 50 },
  backButton: { marginRight: 10, backgroundColor: 'rgba(255,255,255,0.2)', padding: 8, borderRadius: 24 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  content: { padding: 16, paddingBottom: 50 },
  groupContainer: { marginBottom: 24 },
  groupHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  groupTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  card: { backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden' },
  itemRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  itemBorder: { borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemTitle: { fontSize: 15, fontWeight: '600', color: '#222' },
  itemSubtitle: { fontSize: 12, color: '#777', marginTop: 2 },
  languageContainer: { flexDirection: 'row', flexWrap: 'wrap', padding: 12 },
  languageButton: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, backgroundColor: '#eee', marginRight: 8, marginBottom: 8 },
  languageSelected: { backgroundColor: '#FCE4EC' },
  languageText: { fontSize: 14, color: '#555' },
});
