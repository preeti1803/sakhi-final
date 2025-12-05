import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BottomNavigation from './navigation/bottomnavigation';
import { useNavigation, NavigationProp } from '@react-navigation/native';

type RootStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
  Settings: undefined;
  Privacy: undefined;
  Help: undefined;
};

export default function EditProfile() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('Profile');

  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    navigation.navigate(tab as never);
  };

  const handleSave = () => setIsEditing(false);

  const [formData, setFormData] = useState({
    name: 'Asha Tai',
    age: '48',
    phone: '+91 98765 43210',
    village: 'Shirpur',
    district: 'Dhule',
    state: 'Maharashtra',
    emergencyContact: '+91 98765 43211',
    emergencyName: 'Sunita Devi',
    bloodGroup: 'O+',
    height: '160 cm',
    weight: '65 kg',
    lastPeriod: 'Dec 2023',
  });

  const InfoField = ({
    label,
    value,
    icon,
    editable = true,
  }: {
    label: string;
    value: string;
    icon: keyof typeof Ionicons.glyphMap;
    editable?: boolean;
  }) => (
    <View style={styles.infoField}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={20} color="#E91E63" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{label}</Text>
        {isEditing && editable ? (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={(text) =>
              setFormData({
                ...formData,
                [label.toLowerCase().replace(/ /g, '')]: text,
              })
            }
          />
        ) : (
          <Text style={styles.value}>{value}</Text>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header like ProfileScreen */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Personal Information</Text>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => (isEditing ? handleSave() : setIsEditing(true))}
          >
            <Ionicons
              name={isEditing ? 'checkmark' : 'create-outline'}
              size={24}
              color="white"
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerSubtitle}>
          Manage your personal and health details
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Profile Card */}
        <View style={styles.profileInfo}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color="white" />
          </View>
          <View>
            <Text style={styles.profileName}>{formData.name}</Text>
            <Text style={styles.profileDetails}>
              Age: {formData.age} • English
            </Text>
            <Text style={styles.memberSince}>Member since Jan 2024</Text>
          </View>
        </View>

        {/* Basic Information */}
        <Text style={styles.sectionTitle}>Basic Information</Text>
        <View style={styles.card}>
          <InfoField label="Full Name" value={formData.name} icon="person" />
          <InfoField label="Age" value={formData.age} icon="calendar" />
          <InfoField label="Phone Number" value={formData.phone} icon="call" />
        </View>

        {/* Location */}
        <Text style={styles.sectionTitle}>Location</Text>
        <View style={styles.card}>
          <InfoField label="Village/Town" value={formData.village} icon="location" />
          <InfoField label="District" value={formData.district} icon="pin" />
          <InfoField label="State" value={formData.state} icon="globe" />
        </View>

        {/* Emergency Contact */}
        <Text style={styles.sectionTitle}>Emergency Contact</Text>
        <View style={styles.card}>
          <InfoField label="Contact Name" value={formData.emergencyName} icon="person" />
          <InfoField label="Contact Number" value={formData.emergencyContact} icon="call" />
        </View>

        {/* Health Information */}
        <Text style={styles.sectionTitle}>Health Details</Text>
        <View style={styles.card}>
          <InfoField label="Blood Group" value={formData.bloodGroup} icon="heart" />
          <InfoField label="Height" value={formData.height} icon="body" />
          <InfoField label="Weight" value={formData.weight} icon="fitness" />
          <InfoField label="Last Menstrual Period" value={formData.lastPeriod} icon="calendar" />
        </View>

        {/* Save/Cancel Buttons */}
        {isEditing && (
          <View style={{ marginTop: 20 }}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setIsEditing(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Info Card */}
        <View style={[styles.card, { backgroundColor: '#E3F2FD' }]}>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>ℹ️</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.infoTitle}>Your Privacy Matters</Text>
              <Text style={styles.infoText}>
                Your personal information is securely stored and will never be shared
                without your permission. You have full control over your data.
              </Text>
            </View>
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
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 8,
    borderRadius: 30,
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: 'white', marginLeft: 16 },
  headerSubtitle: { color: 'white', marginTop: 4, opacity: 0.8, fontSize: 14, marginLeft: 60 },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FCE4EC',
  },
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
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  sectionTitle: { fontWeight: 'bold', fontSize: 16, marginLeft: 16, marginVertical: 8 },
  infoField: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
    paddingVertical: 10,
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#FCE4EC',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  label: { fontSize: 13, color: 'gray' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 8, marginTop: 4 },
  value: { fontSize: 15, color: '#333', marginTop: 4 },
  saveButton: {
    backgroundColor: '#E91E63',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 10,
  },
  saveButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  cancelButton: {
    backgroundColor: '#f1f1f1',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 10,
  },
  cancelButtonText: { color: '#333', fontWeight: 'bold', fontSize: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start' },
  infoIcon: { fontSize: 24, marginRight: 10 },
  infoTitle: { fontWeight: 'bold', marginBottom: 4 },
  infoText: { color: 'gray' },
});
