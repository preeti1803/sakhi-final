import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../colors';

export default function ResourcesScreen({ navigation }: any) {
  const [selectedCategory, setSelectedCategory] = useState('nutrition');

  const categories = [
    { id: 'nutrition', name: 'Nutrition', emoji: '🥗', color: '#C8E6C9' },
    { id: 'exercise', name: 'Exercise', emoji: '🧘‍♀️', color: '#BBDEFB' },
    { id: 'mental', name: 'Mental Health', emoji: '🧠', color: '#E1BEE7' },
    { id: 'doctor', name: "Doctor's Advice", emoji: '👩‍⚕️', color: '#F8BBD0' },
  ];

  const resources = {
    nutrition: [
      {
        title: 'Foods for Hot Flash Relief',
        description: 'Learn about cooling foods and what to avoid.',
        type: 'video',
        duration: '5 min',
        image: '🥒',
        url: 'https://www.youtube.com/watch?v=s24fJYGSbSI',
      },
      {
        title: 'Calcium Rich Diet Plan',
        description: 'Essential nutrients for bone health.',
        type: 'article',
        duration: '3 min read',
        image: '🥛',
        url: 'https://medlineplus.gov/ency/article/002412.htm',
      },
      {
        title: 'Hydration Tips',
        description: ' guide for staying hydrated.',
        type: 'video',
        duration: '8 min',
        image: '💧',
        url: 'https://www.youtube.com/watch?v=PgC9Ql-i8Xo',
      },
    ],
    exercise: [
      {
        title: 'Gentle Yoga for Beginners',
        description: 'Simple poses for flexibility and calm.',
        type: 'video',
        duration: '15 min',
        image: '🧘‍♀️',
        url: 'https://youtu.be/FdyhENXyIQ4',
      },
      {
        title: 'Walking Routine',
        description: 'Daily walking plan for better health.',
        type: 'article',
        duration: '4 min read',
        image: '🚶‍♀️',
        url: 'https://www.betterhealth.vic.gov.au/health/healthyliving/walking-for-good-health',
      },
      // {
      //   title: 'Breathing Exercises',
      //   description: 'Audio-guided breathing for relaxation.',
      //   type: 'audio',
      //   duration: '10 min',
      //   image: '🫁',
      //   url: 'https://open.spotify.com/episode/4CJvhhllpmphqkNRu6FyZp',
      // },
    ],
    mental: [
      {
        title: 'Managing Mood Swings',
        description: 'Practical tips for emotional wellness.',
        type: 'video',
        duration: '8 min',
        image: '😌',
        url: 'https://youtu.be/wOGqlVqyvCM',
      },
      {
        title: 'Sleep Better Tonight',
        description: 'Guide to improving sleep quality.',
        type: 'article',
        duration: '5 min read',
        image: '😴',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8889989/',
      },
      {
        title: 'Meditation for Peace',
        description: 'Guided meditation for inner calm.',
        type: 'audio',
        duration: '12 min',
        image: '🕯️',
        url: 'https://youtu.be/YRJ6xoiRcpQ',
      },
    ],
    doctor: [
      {
        title: 'When to See a Doctor',
        description: 'Important signs to watch for.',
        type: 'video',
        duration: '6 min',
        image: '🏥',
        url: 'https://www.youtube.com/watch?v=FpX2uvkgnKo',
      },
      {
        title: 'Hormone Therapy Basics',
        description: 'Understanding your treatment options.',
        type: 'article',
        duration: '7 min read',
        image: '💊',
        url: 'https://my.clevelandclinic.org/health/treatments/15245-hormone-therapy-for-menopause-symptoms',
      },
    ],
  };

  const currentResources = resources[selectedCategory as keyof typeof resources] || [];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Ionicons name="play-outline" size={14} color="#E53935" />;
      case 'audio':
        return <Ionicons name="volume-high-outline" size={14} color="#1E88E5" />;
      default:
        return <Ionicons name="book-outline" size={14} color="#555" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video':
        return { backgroundColor: '#FFCDD2', color: '#E53935' };
      case 'audio':
        return { backgroundColor: '#BBDEFB', color: '#1E88E5' };
      default:
        return { backgroundColor: '#EEEEEE', color: '#555' };
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Health Resources</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* Body */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Category Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryButton,
                { backgroundColor: selectedCategory === cat.id ? cat.color : '#fff' },
              ]}
              onPress={() => setSelectedCategory(cat.id)}
            >
              <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat.id && { color: '#000', fontWeight: 'bold' },
                ]}
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Resource Cards */}
        <View style={styles.resourceList}>
          {currentResources.map((res, index) => {
            const typeStyle = getTypeColor(res.type);
            return (
              <View key={index} style={styles.resourceCard}>
                <View style={styles.resourceImage}>
                  <Text style={{ fontSize: 28 }}>{res.image}</Text>
                </View>

                <View style={styles.resourceContent}>
                  <View style={styles.resourceHeader}>
                    <Text style={styles.resourceTitle}>{res.title}</Text>
                    <View
                      style={[styles.typeBadge, { backgroundColor: typeStyle.backgroundColor }]}
                    >
                      {getTypeIcon(res.type)}
                      <Text style={[styles.typeText, { color: typeStyle.color }]}>
                        {res.type}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.resourceDesc}>{res.description}</Text>

                  <View style={styles.resourceFooter}>
                    <Text style={styles.duration}>{res.duration}</Text>
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => Linking.openURL(res.url)}
                    >
                      <Text style={styles.actionText}>
                        {res.type === 'video'
                          ? 'Watch'
                          : res.type === 'audio'
                          ? 'Listen'
                          : 'Read'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        {/* Doctor Consultation Banner */}
        <View style={styles.banner}>
          <Ionicons name="person-circle-outline" size={40} color="#E91E63" />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.bannerTitle}>Need Personal Guidance?</Text>
            <Text style={styles.bannerSubtitle}>Connect with healthcare professionals</Text>
          </View>
          <TouchableOpacity style={styles.bannerButton}>
            <Text style={styles.bannerButtonText}>Contact</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContainer: { padding: 16, paddingBottom: 100 },
  header: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 20,
    justifyContent: 'space-between',
  },
  headerButton: { padding: 8, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)' },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  categoryRow: { marginVertical: 16 },
  categoryButton: {
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryEmoji: { fontSize: 20, marginRight: 6 },
  categoryText: { color: '#555', fontSize: 14 },
  resourceList: { marginTop: 10 },
  resourceCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  resourceImage: {
    width: 60,
    height: 60,
    backgroundColor: '#FCE4EC',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resourceContent: { flex: 1, marginLeft: 12 },
  resourceHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  resourceTitle: { fontWeight: 'bold', fontSize: 15 },
  resourceDesc: { color: '#555', marginTop: 4, fontSize: 13 },
  resourceFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  duration: { fontSize: 12, color: '#888' },
  actionButton: {
    backgroundColor: '#E91E63',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  actionText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  typeBadge: {
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  typeText: { fontSize: 10, marginLeft: 4, textTransform: 'capitalize' },
  banner: {
    backgroundColor: '#FCE4EC',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  bannerTitle: { color: '#E91E63', fontWeight: 'bold' },
  bannerSubtitle: { color: '#555', fontSize: 13 },
  bannerButton: {
    backgroundColor: '#E91E63',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  bannerButtonText: { color: '#fff', fontWeight: '600', fontSize: 13 },
});
