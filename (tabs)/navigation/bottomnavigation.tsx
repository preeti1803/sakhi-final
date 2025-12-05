import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../colors';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomNavigation({ activeTab, setActiveTab }: BottomNavProps) {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const tabs = [
    { id: 'HomeScreen', icon: 'home-outline', label: 'Home' },
    { id: 'TrackerScreen', icon: 'heart-outline', label: 'Tracker' },
    { id: 'CommunityScreen', icon: 'people-outline', label: 'Community' },
    { id: 'ProfileScreen', icon: 'person-outline', label: 'Profile' },
  ];

  const handlePress = (tab: string) => {
    setActiveTab(tab);
    navigation.navigate(tab);
  };

  return (
    <View style={[styles.bottomNav, { paddingBottom: insets.bottom || 10 }]}>
      {tabs.map((tab) => (
        <TouchableOpacity key={tab.id} style={styles.navItem} onPress={() => handlePress(tab.id)}>
          <Ionicons
            name={tab.icon as any}
            size={26}
            color={activeTab === tab.id ? Colors.primary : '#777'}
          />
          <Text style={[styles.navText, activeTab === tab.id && styles.activeText]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingVertical: 10,
  },
  navItem: { alignItems: 'center' },
  navText: { fontSize: 12, color: '#777', marginTop: 2 },
  activeText: { color: Colors.primary, fontWeight: 'bold' },
});
