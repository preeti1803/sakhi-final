 import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Pressable, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../colors'; 

const EmergencyContactScreen: React.FC = () => {
  const emergencyNumber = '108'; // Common Indian Emergency number
  const phcContact = '9000100020';
  const aashaWorkerName = 'Smt. Lakshmi Bai';

  // Function to initiate a call
  const callNumber = (number: string) => {
    // Note: Linking API is used to trigger external actions like phone calls
    Linking.openURL(`tel:${number}`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        <Text style={styles.alertHeader}>MEDICAL EMERGENCY!</Text>
        <Text style={styles.alertSubHeader}>
          If symptoms are severe, press the button below to call for immediate help.
        </Text>
        
        {/* Primary Emergency Call Button */}
        <Pressable 
          style={styles.callButton} 
          onPress={() => callNumber(emergencyNumber)}
        >
          <Ionicons name="call-outline" size={35} color={Colors.textLight} />
          <Text style={styles.callButtonText}>Call Emergency (108)</Text>
        </Pressable>

        {/* Local Contact Information Card */}
        <View style={styles.localContactCard}>
          <Text style={styles.localHeader}>Local Health Support</Text>
          
          <Pressable style={styles.contactRow} onPress={() => callNumber(phcContact)}>
            <Ionicons name="location-outline" size={24} color={Colors.secondary} />
            <View style={styles.contactDetails}>
              <Text style={styles.contactTitle}>Nearest PHC Contact</Text>
              <Text style={styles.contactNumber}>{phcContact}</Text>
            </View>
          </Pressable>

          <View style={styles.contactRow}>
            <Ionicons name="person-outline" size={24} color={Colors.secondary} />
            <View style={styles.contactDetails}>
              <Text style={styles.contactTitle}>Your ASHA Worker</Text>
              <Text style={styles.contactNumber}>{aashaWorkerName}</Text>
            </View>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  alertHeader: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.error,
    marginTop: 40,
  },
  alertSubHeader: {
    fontSize: 18,
    color: Colors.textDark,
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  callButton: {
    flexDirection: 'row',
    backgroundColor: Colors.error,
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    shadowColor: Colors.error,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },
  callButtonText: {
    color: Colors.textLight,
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  localContactCard: {
    width: '100%',
    marginTop: 50,
    backgroundColor: Colors.textLight,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  localHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.secondary,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    paddingBottom: 10,
    marginBottom: 15,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  contactDetails: {
    marginLeft: 15,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textDark,
  },
  contactNumber: {
    fontSize: 18,
    color: Colors.secondary,
    fontWeight: 'bold',
  }
});

export default EmergencyContactScreen;
