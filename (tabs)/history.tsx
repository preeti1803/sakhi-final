import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BottomNavigation from './navigation/bottomnavigation';

interface PeriodEntry {
  start: string;
  end: string;
  symptoms: string[];
  moods: string[];
}

const HistoryScreen: React.FC = () => {
  const [history, setHistory] = useState<PeriodEntry[]>([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const saved = await AsyncStorage.getItem('periodData');
      if (saved) setHistory(JSON.parse(saved));
    };
    fetchHistory();
  }, []);

  const calculateCycleLength = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    return Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24)) || 0;
  };

  const getMonthName = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Cycle History</Text>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.rowHeader}>
          <Text style={[styles.subHeader, { flex: 1.8 }]}>MONTH STATUS</Text>
          <Text style={[styles.subHeader, { flex: 0.7, textAlign: 'right' }]}>AVERAGE</Text>
        </View>

        {history.length === 0 ? (
          <Text style={styles.emptyText}>No period data available yet.</Text>
        ) : (
          history
            .map((entry, index) => {
              const cycleLength = calculateCycleLength(entry.start, entry.end);
              const barWidth = Math.min(100, Math.max(40, (cycleLength / 40) * 100));
              const monthName = getMonthName(entry.start);
              const isCurrentCycle = index === history.length - 1;

              return (
                <View key={index} style={styles.row}>
                  <View style={{ flex: 1.8 }}>
                    <Text style={styles.monthLabel}>
                      {isCurrentCycle ? 'Current cycle: ' : ''}
                      {monthName}
                    </Text>
                    <View style={styles.barContainer}>
                      <View style={[styles.barFill, { width: `${barWidth}%` }]} />
                    </View>
                    <Text style={styles.dateText}>
                      {entry.start} - {entry.end}
                    </Text>
                  </View>
                  <Text style={[styles.daysText, { flex: 0.7, textAlign: 'right' }]}>
                    {cycleLength} Days
                  </Text>
                </View>
              );
            })
            .reverse()
        )}
      </ScrollView>
      <BottomNavigation activeTab="History" setActiveTab={() => {}} />
    </View>
  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffaf0',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
    marginBottom: 20,
    textAlign: 'center',
  },
  scrollContainer: {
    paddingBottom: 40,
  },
  rowHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#f2c9c9',
    paddingBottom: 8,
    marginBottom: 12,
  },
  subHeader: {
    fontSize: 13,
    fontWeight: '600',
    color: '#888',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  monthLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#cc3b5b',
    marginBottom: 4,
  },
  barContainer: {
    height: 10,
    backgroundColor: '#f7d6d6',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 5,
  },
  barFill: {
    height: 10,
    backgroundColor: '#ff6b81',
    borderRadius: 6,
  },
  dateText: {
    fontSize: 14,
    color: '#333',
  },
  daysText: {
    fontSize: 14,
    color: '#444',
    fontWeight: '500',
  },
  emptyText: {
    textAlign: 'center',
    color: '#777',
    marginTop: 60,
  },
});
