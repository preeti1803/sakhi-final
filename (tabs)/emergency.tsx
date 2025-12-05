import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { ArrowLeft, Phone, MapPin, Clock, AlertTriangle } from 'lucide-react-native';
import BottomNavigation from './navigation/bottomnavigation';

export default function EmergencyScreen() {
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [countdown, setCountdown] = useState(10);

  const emergencyContacts = [
    { name: "Emergency Helpline", number: "102", type: "National" },
    { name: "Women's Helpline", number: "1091", type: "Support" },
    { name: "Ambulance", number: "108", type: "Medical" },
  ];

  const handleSOSPress = () => {
    setIsEmergencyActive(true);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          Alert.alert("🚨 Emergency Call", "Emergency call initiated!");
          setIsEmergencyActive(false);
          setCountdown(10);
          return 10;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelEmergency = () => {
    setIsEmergencyActive(false);
    setCountdown(10);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergency</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Emergency State */}
        {isEmergencyActive ? (
          <View style={[styles.card, styles.emergencyCard]}>
            <AlertTriangle size={64} color="white" style={{ alignSelf: 'center', marginBottom: 16 }} />
            <Text style={styles.emergencyTitle}>Emergency Call in {countdown}s</Text>
            <Text style={styles.emergencySubtitle}>Calling emergency services...</Text>
            <TouchableOpacity style={styles.cancelButton} onPress={cancelEmergency}>
              <Text style={styles.cancelButtonText}>CANCEL</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* SOS Button */}
            <View style={styles.sosContainer}>
              <TouchableOpacity style={styles.sosButton} onPress={handleSOSPress}>
                <Text style={styles.sosText}>SOS</Text>
                <Text style={styles.sosSubText}>Emergency Help</Text>
              </TouchableOpacity>
              <Text style={styles.sosHint}>Press and hold for 3 seconds to activate</Text>
            </View>

            {/* Quick Actions */}
            <View style={{ marginHorizontal: 16 }}>
              <TouchableOpacity style={[styles.quickButton, { backgroundColor: '#FB8C00' }]}>
                <Phone size={22} color="white" style={{ marginRight: 8 }} />
                <Text style={styles.quickButtonText}>Call Help</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.quickButton, { backgroundColor: '#1E88E5' }]}>
                <MapPin size={22} color="white" style={{ marginRight: 8 }} />
                <Text style={styles.quickButtonText}>Share Location</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* Emergency Contacts */}
        <View style={[styles.card, { marginTop: 20 }]}>
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
          {emergencyContacts.map((contact, index) => (
            <View key={index} style={styles.contactRow}>
              <View>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactType}>{contact.type}</Text>
              </View>
              <View style={styles.contactRight}>
                <Text style={styles.contactNumber}>{contact.number}</Text>
                <TouchableOpacity style={styles.callButton}>
                  <Phone size={18} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Medical Info */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Medical Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Blood Group:</Text>
            <Text style={styles.infoValue}>O+</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Allergies:</Text>
            <Text style={styles.infoValue}>None</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Emergency Contact:</Text>
            <Text style={styles.infoValue}>+91 98765 43210</Text>
          </View>
        </View>

        {/* Safety Tip */}
        <View style={[styles.card, styles.safetyCard]}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <View style={styles.tipIcon}>
              <Clock size={16} color="#F57C00" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.tipTitle}>Safety Reminder</Text>
              <Text style={styles.tipText}>
                Keep your phone charged. Share your location with trusted family members. 
                Know your nearest hospital route.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      {/* Bottom navigation bar (safe, not overlapping) */}
      <BottomNavigation activeTab="Emergency" setActiveTab={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF4F2' },
  header: {
    backgroundColor: '#E53935',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 30,
    padding: 8,
    marginRight: 10,
  },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },

  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },

  emergencyCard: {
    backgroundColor: '#E53935',
    marginTop: 20,
    alignItems: 'center',
  },
  emergencyTitle: { fontSize: 20, color: 'white', fontWeight: 'bold' },
  emergencySubtitle: { color: 'white', marginBottom: 16 },
  cancelButton: {
    backgroundColor: 'white',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 30,
  },
  cancelButtonText: { color: '#E53935', fontWeight: 'bold', fontSize: 16 },

  sosContainer: { alignItems: 'center', marginTop: 30 },
  sosButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#D32F2F',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  sosText: { color: 'white', fontSize: 42, fontWeight: 'bold' },
  sosSubText: { color: 'white', fontSize: 14 },
  sosHint: { color: '#555', fontSize: 12, marginTop: 10 },

  quickButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 30,
    height: 55,
    justifyContent: 'center',
    marginVertical: 8,
  },
  quickButtonText: { color: 'white', fontSize: 16, fontWeight: '600' },

  sectionTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 10, textAlign: 'center' },

  contactRow: {
    backgroundColor: '#F9F9F9',
    borderRadius: 16,
    padding: 12,
    marginVertical: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactName: { fontWeight: '600', color: '#333' },
  contactType: { fontSize: 12, color: '#777' },
  contactRight: { flexDirection: 'row', alignItems: 'center' },
  contactNumber: { color: '#D32F2F', fontWeight: 'bold', marginRight: 10 },
  callButton: {
    backgroundColor: '#43A047',
    borderRadius: 20,
    padding: 8,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 },
  infoLabel: { color: '#555' },
  infoValue: { fontWeight: '600', color: '#222' },

  safetyCard: { backgroundColor: '#FFF8E1', borderColor: '#FFECB3', borderWidth: 1 },
  tipIcon: {
    backgroundColor: '#FFECB3',
    borderRadius: 20,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  tipTitle: { fontWeight: 'bold', color: '#E65100', marginBottom: 4 },
  tipText: { color: '#BF360C', fontSize: 13, lineHeight: 18 },
});
