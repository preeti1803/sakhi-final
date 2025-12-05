import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import BottomNavigation from './navigation/bottomnavigation';

const TrackerScreen: React.FC = () => {
  const navigation = useNavigation();

  const [periodStart, setPeriodStart] = useState<string>('');
  const [periodEnd, setPeriodEnd] = useState<string>('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [prediction, setPrediction] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<string>('Home');
  const [showPrediction, setShowPrediction] = useState<boolean>(false);

  const symptoms = [
    { key: 'Hot Flash', icon: 'flame' },
    { key: 'Mood Changes', icon: 'happy' },
    { key: 'Sleep Issues', icon: 'moon' },
    { key: 'Fatigue', icon: 'battery-dead' },
    { key: 'Joint Pain', icon: 'body' },
    { key: 'Headache', icon: 'medkit' },
  ];

  const moods = ['Happy', 'Sad', 'Irritable', 'Tired', 'Energetic'];

  // ✅ Clear previous prediction and load saved cycles
  useEffect(() => {
    const loadData = async () => {
      try {
        setPrediction(null);
        setShowPrediction(false); // Hide prediction initially

        const existingData = await AsyncStorage.getItem('periodData');
        const data = existingData ? JSON.parse(existingData) : [];
        if (data.length >= 2) {
          // Prediction will only show after "Save Cycle" button is pressed
          calculatePrediction(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadData();
  }, []);

  const openDatePicker = (type: 'start' | 'end') => {
    const currentDate = new Date();
    DateTimePickerAndroid.open({
      value: currentDate,
      mode: 'date',
      is24Hour: true,
      maximumDate: new Date(), // Prevent future date selection
      onChange: (event: any,
  selectedDate?: Date | undefined) => {
        if (event.type === 'set' && selectedDate) {
          const dateString = selectedDate.toISOString().split('T')[0];
          if (type === 'start') setPeriodStart(dateString);
          else setPeriodEnd(dateString);
        }
      },
    });
  };

  const toggleSymptom = (key: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(key) ? prev.filter((s) => s !== key) : [...prev, key]
    );
  };

  const toggleMood = (mood: string) => {
    setSelectedMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    );
  };

  const calculatePrediction = (cycles: any[]) => {
    if (cycles.length < 2) {
      return;
    }

    const cycleLengths = [];
    for (let i = 1; i < cycles.length; i++) {
      const prevStart = new Date(cycles[i - 1].start);
      const currStart = new Date(cycles[i].start);
      const diff = (currStart.getTime() - prevStart.getTime()) / (1000 * 3600 * 24);
      cycleLengths.push(diff);
    }
    const avgCycle = Math.round(cycleLengths.reduce((a, b) => a + b, 0) / cycleLengths.length);

    const periodLengths = cycles.map(
      (c) => (new Date(c.end).getTime() - new Date(c.start).getTime()) / (1000 * 3600 * 24)
    );
    const avgPeriod = Math.round(periodLengths.reduce((a, b) => a + b, 0) / periodLengths.length);

    const lastStart = new Date(cycles[cycles.length - 1].start);
    const nextPeriod = new Date(lastStart);
    nextPeriod.setDate(lastStart.getDate() + avgCycle);

    const today = new Date();
    if (nextPeriod <= today) {
      nextPeriod.setMonth(nextPeriod.getMonth() + 1);
    }

    const ovulationDay = new Date(nextPeriod);
    ovulationDay.setDate(nextPeriod.getDate() - 14);

    const fertileStart = new Date(ovulationDay);
    fertileStart.setDate(ovulationDay.getDate() - 3);
    const fertileEnd = new Date(ovulationDay);
    fertileEnd.setDate(ovulationDay.getDate() + 3);

    setPrediction({
      avgCycle,
      avgPeriod,
      nextPeriod: nextPeriod.toDateString(),
      ovulationDay: ovulationDay.toDateString(),
      fertileWindow: `${fertileStart.toDateString()} to ${fertileEnd.toDateString()}`,
    });
  };

  const handleSave = async () => {
    if (!periodStart || !periodEnd) {
      Alert.alert('Error', 'Please select both start and end dates.');
      return;
    }

    const newCycle = {
      start: periodStart,
      end: periodEnd,
      symptoms: selectedSymptoms,
      mood: selectedMoods,
    };

    try {
      const existingData = await AsyncStorage.getItem('periodData');
      const data = existingData ? JSON.parse(existingData) : [];
      data.push(newCycle);
      await AsyncStorage.setItem('periodData', JSON.stringify(data));

      if (data.length < 2) {
        Alert.alert(
          'Cycle Saved',
          `You’ve saved ${data.length} cycle${data.length === 1 ? '' : 's'}. Please enter one more to enable prediction.`
        );
      } else {
        calculatePrediction(data);
        setShowPrediction(true); // show only after clicking save
        Alert.alert('Saved', 'Cycle data saved successfully. Prediction updated for next month.');
      }

      setPeriodStart('');
      setPeriodEnd('');
      setSelectedSymptoms([]);
      setSelectedMoods([]);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to save cycle data.');
    }
  };

  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    navigation.navigate(tab as never);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('HomeScreen' as never)}>
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Cycle Tracker</Text>
        <TouchableOpacity onPress={() => navigation.navigate('HistoryScreen' as never)}>
          <Ionicons name="time-outline" size={26} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>Enter Your Cycle Dates</Text>
        <View style={styles.dateBox}>
          <Text style={styles.label}>Start Date:</Text>
          <TouchableOpacity style={styles.dateButton} onPress={() => openDatePicker('start')}>
            <Text style={styles.dateText}>{periodStart || 'Select start date'}</Text>
          </TouchableOpacity>

          <Text style={[styles.label, { marginTop: 10 }]}>End Date:</Text>
          <TouchableOpacity style={styles.dateButton} onPress={() => openDatePicker('end')}>
            <Text style={styles.dateText}>{periodEnd || 'Select end date'}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Select Symptoms</Text>
        <View style={styles.symptomContainer}>
          {symptoms.map(({ key, icon }) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.symptomButton,
                selectedSymptoms.includes(key) && styles.selectedSymptom,
              ]}
              onPress={() => toggleSymptom(key)}
            >
              <Ionicons name={icon as any} size={22} color="#fff" />
              <Text style={styles.symptomText}>{key}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Mood</Text>
        <View style={styles.symptomContainer}>
          {moods.map((mood) => (
            <TouchableOpacity
              key={mood}
              style={[
                styles.symptomButton,
                selectedMoods.includes(mood) && styles.selectedSymptom,
              ]}
              onPress={() => toggleMood(mood)}
            >
              <Text style={styles.symptomText}>{mood}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveText}>Save Cycle</Text>
        </TouchableOpacity>

        {showPrediction && prediction && (
          <View style={styles.predictionBox}>
            <Text style={styles.predictionTitle}>Predicted Results</Text>
            <Text>Average Cycle Length: {prediction.avgCycle} days</Text>
            <Text>Average Period Length: {prediction.avgPeriod} days</Text>
            <Text>Next Period Start: {prediction.nextPeriod}</Text>
            <Text>Ovulation Day: {prediction.ovulationDay}</Text>
            <Text>Fertile Window: {prediction.fertileWindow}</Text>
          </View>
        )}
      </ScrollView>

      <BottomNavigation activeTab={activeTab} setActiveTab={handleTabPress} />
    </View>
  );
};

export default TrackerScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fffaf0' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  title: { fontSize: 22, fontWeight: '700', color: '#222' },
  scroll: { padding: 20, paddingBottom: 120 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginVertical: 12, color: '#333' },
  dateBox: { backgroundColor: '#ffeae5', padding: 15, borderRadius: 10 },
  label: { fontWeight: '600', color: '#444', marginBottom: 5 },
  dateButton: {
    backgroundColor: '#ffb6b9',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  dateText: { color: '#fff', fontWeight: '600' },
  symptomContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  symptomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#ffb6b9',
    borderRadius: 10,
    padding: 10,
    minWidth: '45%',
    justifyContent: 'center',
  },
  selectedSymptom: { backgroundColor: '#ff6b81' },
  symptomText: { color: '#fff', fontWeight: '600' },
  saveButton: {
    backgroundColor: '#A63A50',
    padding: 16,
    marginTop: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  predictionBox: {
    backgroundColor: '#ffe4e1',
    marginTop: 20,
    padding: 14,
    borderRadius: 10,
  },
  predictionTitle: { fontWeight: 'bold', marginBottom: 6, fontSize: 16, color: '#cc3b5b' },
});
