import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  useWindowDimensions,
  ScrollView
} from 'react-native';
import { useRouter } from 'expo-router';
import {useState} from 'react';

// --- GLOBAL CONSTANTS ---
const PRIMARY_ORANGE = '#FF8A3C';
const ACCENT_PINK = '#E05F7D';
const DARK_TEXT = '#333333';
const LIGHT_TEXT = '#FFFFFF';
const LIGHT_BACKGROUND = '#FFF8F3';

const Onboarding: React.FC = () => {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const isSmallScreen = width < 375;
  const isMediumScreen = width >= 375 && width < 768;
  const isLargeScreen = width >= 768;
  const [isReady, setIsReady] = useState(false);

const handleGetStarted = () => {
  try {
    router.replace('/(auth)/login');
  } catch (error) {
    console.error('Navigation error:', error);
  }
};

  const dynamicStyles = {
    title: {
      fontSize: isSmallScreen ? 28 : isMediumScreen ? 36 : 48,
    },
    subtitle: {
      fontSize: isSmallScreen ? 14 : isMediumScreen ? 16 : 20,
    },
    iconCircle: {
      width: isSmallScreen ? 56 : isMediumScreen ? 64 : 80,
      height: isSmallScreen ? 56 : isMediumScreen ? 64 : 80,
      borderRadius: isSmallScreen ? 28 : isMediumScreen ? 32 : 40,
    },
    iconText: {
      fontSize: isSmallScreen ? 24 : isMediumScreen ? 28 : 36,
    },
    featureTitle: {
      fontSize: isSmallScreen ? 16 : isMediumScreen ? 18 : 22,
    },
    featureDescription: {
      fontSize: isSmallScreen ? 13 : isMediumScreen ? 14 : 16,
    },
    buttonText: {
      fontSize: isSmallScreen ? 16 : isMediumScreen ? 18 : 20,
    },
    contentPadding: {
      paddingHorizontal: isSmallScreen ? 16 : isMediumScreen ? 24 : 40,
      paddingVertical: isSmallScreen ? 24 : isMediumScreen ? 40 : 60,
    },
    featureGap: isSmallScreen ? 24 : isMediumScreen ? 32 : 40,
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={[styles.scrollContent, dynamicStyles.contentPadding]}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <View style={styles.header}>
          <Text style={[styles.title, dynamicStyles.title]}>Welcome!</Text>
          <Text style={[styles.subtitle, dynamicStyles.subtitle]}>
            Let's get you started on your journey
          </Text>
        </View>

        <View style={[styles.featureContainer, { gap: dynamicStyles.featureGap }]}>
          <View style={styles.featureItem}>
            <View style={[styles.iconCircle, { backgroundColor: PRIMARY_ORANGE }, dynamicStyles.iconCircle]}>
              <Text style={[styles.iconText, dynamicStyles.iconText]}>✨</Text>
            </View>
            <Text style={[styles.featureTitle, dynamicStyles.featureTitle]}>Easy to Use</Text>
            <Text style={[styles.featureDescription, dynamicStyles.featureDescription]}>
              Simple and intuitive interface designed for everyone
            </Text>
          </View>

          <View style={styles.featureItem}>
            <View style={[styles.iconCircle, { backgroundColor: ACCENT_PINK }, dynamicStyles.iconCircle]}>
              <Text style={[styles.iconText, dynamicStyles.iconText]}>🚀</Text>
            </View>
            <Text style={[styles.featureTitle, dynamicStyles.featureTitle]}>Fast & Reliable</Text>
            <Text style={[styles.featureDescription, dynamicStyles.featureDescription]}>
              Get things done quickly with our optimized performance
            </Text>
          </View>

          <View style={styles.featureItem}>
            <View style={[styles.iconCircle, { backgroundColor: PRIMARY_ORANGE }, dynamicStyles.iconCircle]}>
              <Text style={[styles.iconText, dynamicStyles.iconText]}>🎯</Text>
            </View>
            <Text style={[styles.featureTitle, dynamicStyles.featureTitle]}>Reach Your Goals</Text>
            <Text style={[styles.featureDescription, dynamicStyles.featureDescription]}>
              Track progress and achieve what matters most
            </Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.button}
          onPress={handleGetStarted}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, dynamicStyles.buttonText]}>Get Started</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: LIGHT_BACKGROUND,
  },
  scrollContent: {
    flexGrow: 1,
    minHeight: '100%',
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: DARK_TEXT,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: DARK_TEXT,
    opacity: 0.7,
    textAlign: 'center',
  },
  featureContainer: {
    marginBottom: 40,
  },
  featureItem: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconText: {
    fontSize: 28,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: DARK_TEXT,
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: DARK_TEXT,
    opacity: 0.6,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: PRIMARY_ORANGE,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
    shadowColor: PRIMARY_ORANGE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginTop: 20,
    marginBottom: 40,
  },
  buttonText: {
    color: LIGHT_TEXT,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Onboarding;