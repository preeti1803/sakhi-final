import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  LayoutAnimation,
  UIManager,
  Platform,
} from 'react-native';
import {
  ArrowLeft,
  HelpCircle,
  Phone,
  MessageCircle,
  Mail,
  Book,
  Video,
  Users,
  Search,
  ChevronRight,
} from 'lucide-react-native';
import BottomNavigation from './navigation/bottomnavigation';

interface HelpSupportScreenProps {
  onBack: () => void;
}

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface FAQ {
  q: string;
  a: string;
}

interface FAQCategory {
  title: string;
  icon: any;
  color: string;
  questions: FAQ[];
}

interface SupportChannel {
  title: string;
  subtitle?: string;
  number?: string;
  icon: any;
  color: string;
}

interface Tutorial {
  title: string;
  duration: string;
  description: string;
  icon: any;
}

export default function HelpSupportScreen(){
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaqs, setExpandedFaqs] = useState<{ [key: string]: boolean }>({});

  const faqCategories: FAQCategory[] = [
    {
      title: 'Getting Started',
      icon: Book,
      color: '#E91E63',
      questions: [
        {
          q: 'How do I track my symptoms?',
          a: 'Go to the Tracker screen from the home page. Tap on "Log Symptom" and select the symptoms you are experiencing.',
        },
        {
          q: 'How do I change my language?',
          a: 'Go to Settings > Language & Region > App Language. Select your preferred language.',
        },
        {
          q: 'How do I set up my profile?',
          a: 'Tap on the Profile icon and select "Personal Information" to edit your details.',
        },
      ],
    },
    {
      title: 'Voice Assistant',
      icon: MessageCircle,
      color: '#7C4DFF',
      questions: [
        {
          q: 'How does the voice assistant work?',
          a: 'It understands commands in English, Hindi, and Marathi. Tap the microphone and speak naturally.',
        },
        {
          q: 'What can I ask the voice assistant?',
          a: 'Ask about symptoms, health tips, or app features, e.g., "How do I track my mood?"',
        },
      ],
    },
    {
      title: 'Community',
      icon: Users,
      color: '#FF7043',
      questions: [
        {
          q: 'Is my community activity anonymous?',
          a: 'Enable "Anonymous Posting" in settings to hide your profile name.',
        },
        {
          q: 'How do I report inappropriate content?',
          a: 'Tap the three dots on a post/comment and select "Report".',
        },
        {
          q: 'Can I delete my community posts?',
          a: 'Yes, tap the three dots on your post and select "Delete".',
        },
      ],
    },
    {
      title: 'Privacy & Security',
      icon: HelpCircle,
      color: '#00BFFF',
      questions: [
        {
          q: 'Is my health data secure?',
          a: 'All data is encrypted. We never share personal information without consent.',
        },
        {
          q: 'Who can see my profile?',
          a: 'Control visibility in Privacy & Security settings: Private, Community, or Public.',
        },
        {
          q: 'How do I delete my account?',
          a: 'Go to Privacy & Security > Danger Zone > Delete My Account. This is permanent.',
        },
      ],
    },
  ];

  const supportChannels: SupportChannel[] = [
    { title: 'Call Support', subtitle: 'Toll-free helpline', number: '1800-123-SAKHI', icon: Phone, color: '#E91E63' },
    { title: 'WhatsApp Chat', subtitle: 'Quick responses', number: '+91 98765 43210', icon: MessageCircle, color: '#7C4DFF' },
    { title: 'Email Support', subtitle: 'support@sakhi.app', icon: Mail, color: '#FF7043' },
  ];

  const tutorials: Tutorial[] = [
    { title: 'App Tour', duration: '5 min', description: 'Complete guide to all features', icon: Video },
    { title: 'Symptom Tracking', duration: '3 min', description: 'How to log and track symptoms', icon: Video },
    { title: 'Using Voice Assistant', duration: '4 min', description: 'Voice commands and tips', icon: Video },
    { title: 'Community Guidelines', duration: '2 min', description: 'Safe and respectful posting', icon: Book },
  ];

  const toggleFaq = (key: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedFaqs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => {console.log('Back pressed')}}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Search */}


        {/* Support Channels */}
        <Text style={styles.sectionTitle}>Contact Support</Text>
        {supportChannels.map((ch, idx) => {
          const Icon = ch.icon;
          return (
            <TouchableOpacity key={idx} style={[styles.supportChannel, { backgroundColor: ch.color }]}>
              <Icon size={24} color="white" />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.supportTitle}>{ch.title}</Text>
                <Text style={styles.supportSubtitle}>{ch.subtitle || ch.number}</Text>
              </View>
              <ChevronRight size={24} color="white" />
            </TouchableOpacity>
          );
        })}

        {/* Tutorials */}
        <Text style={styles.sectionTitle}>Video Tutorials</Text>
        <View style={styles.tutorialGrid}>
          {tutorials.map((tut, idx) => {
            const Icon = tut.icon;
            return (
              <View key={idx} style={styles.tutorialCard}>
                <View style={styles.tutorialIcon}>
                  <Icon size={20} color="#E91E63" />
                </View>
                <Text style={styles.tutorialTitle}>{tut.title}</Text>
                <Text style={styles.tutorialDesc}>{tut.description}</Text>
                <Text style={styles.tutorialDuration}>{tut.duration}</Text>
              </View>
            );
          })}
        </View>

        {/* FAQs */}
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {faqCategories.map((cat, cIdx) => {
          const Icon = cat.icon;
          return (
            <View key={cIdx} style={styles.faqCard}>
              <View style={styles.faqHeader}>
                <Icon size={20} color={cat.color} />
                <Text style={[styles.faqTitle, { color: cat.color }]}>{cat.title}</Text>
              </View>
              {cat.questions.map((faq, fIdx) => {
                const key = `${cIdx}-${fIdx}`;
                return (
                  <View key={key}>
                    <TouchableOpacity style={styles.faqQuestion} onPress={() => toggleFaq(key)}>
                      <Text style={styles.faqQ}>{faq.q}</Text>
                      <ChevronRight
                        size={20}
                        color="#888"
                        style={{ transform: [{ rotate: expandedFaqs[key] ? '90deg' : '0deg' }] }}
                      />
                    </TouchableOpacity>
                    {expandedFaqs[key] && <Text style={styles.faqA}>{faq.a}</Text>}
                  </View>
                );
              })}
            </View>
          );
        })}

        {/* Still Need Help */}
        <View style={styles.helpCard}>
          <View style={styles.helpIcon}>
            <HelpCircle size={28} color="white" />
          </View>
          <Text style={styles.helpTitle}>Still Need Help?</Text>
          <Text style={styles.helpDesc}>
            Our support team is available 24/7 to assist you with any questions or concerns.
          </Text>
          <TouchableOpacity style={styles.helpButton}>
            <Text style={{ color: 'white', fontWeight: 'bold' }}>Submit a Request</Text>
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text>Sakhi App v1.0.0</Text>
          <Text>Made with ❤️ for rural women in India</Text>
        </View>
      </ScrollView>

        <BottomNavigation activeTab="Help & Support" setActiveTab={(tab) => {console.log('Navigate to', tab)}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },
  header: { backgroundColor: '#E91E63', flexDirection: 'row', alignItems: 'center', paddingTop: 50, paddingHorizontal: 16, paddingBottom: 16 },
  backButton: { marginRight: 10, backgroundColor: 'rgba(255,255,255,0.2)', padding: 8, borderRadius: 24 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  content: { padding: 16, paddingBottom: 100 },
  searchContainer: { marginBottom: 16 },
  searchInput: { backgroundColor: '#fff', height: 48, borderRadius: 24, paddingLeft: 44, paddingRight: 16, borderWidth: 1, borderColor: '#ccc' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#333' },
  supportChannel: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, marginBottom: 12 },
  supportTitle: { color: 'white', fontWeight: '600', fontSize: 15 },
  supportSubtitle: { color: 'white', fontSize: 12 },
  tutorialGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  tutorialCard: { width: '48%', padding: 12, borderRadius: 16, marginBottom: 12, backgroundColor: '#fff' },
  tutorialIcon: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#FCE4EC', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  tutorialTitle: { fontWeight: '600', fontSize: 14, marginBottom: 4 },
  tutorialDesc: { fontSize: 12, color: '#777', marginBottom: 4 },
  tutorialDuration: { fontSize: 12, color: '#E91E63', fontWeight: '600' },
  faqCard: { backgroundColor: '#fff', borderRadius: 16, marginBottom: 16, paddingBottom: 8 },
  faqHeader: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  faqTitle: { fontWeight: '600', fontSize: 15, marginLeft: 8 },
  faqQuestion: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderTopWidth: 1, borderColor: '#eee' },
  faqQ: { fontWeight: '600', fontSize: 14 },
  faqA: { fontSize: 12, color: '#555', paddingHorizontal: 12, paddingBottom: 8 },
  helpCard: { backgroundColor: '#7C4DFF', borderRadius: 16, alignItems: 'center', padding: 16, marginBottom: 16 },
  helpIcon: { width: 64, height: 64, borderRadius: 16, backgroundColor: '#7C4DFF', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  helpTitle: { color: 'white', fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  helpDesc: { color: 'white', fontSize: 12, marginBottom: 12, textAlign: 'center' },
  helpButton: { backgroundColor: '#E91E63', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 24 },
  appInfo: { alignItems: 'center', marginBottom: 16 },
  bottomNav: { height: 60, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderColor: '#ccc', backgroundColor: '#fff' },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  navText: { fontSize: 14, fontWeight: '600' },
});
