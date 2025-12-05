import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';

// ✅ Route types
type RootStackParamList = {
  Onboarding: undefined;
  LoginScreen: undefined;
};

// ✅ Navigation type
type OnboardingScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Onboarding'
>;

// --- THEME COLORS FOR SAKHI ---
const SAKHI_PINK = '#E68FA8';
const SAKHI_MAROON = '#A63A50';
const SAKHI_PEACH = '#FFE4D6';
const DARK_TEXT = '#3D2B1F';
const LIGHT_TEXT = '#FFFFFF';

const Onboarding: React.FC = () => {
  const { width } = useWindowDimensions();
  const navigation = useNavigation<OnboardingScreenNavigationProp>();

  const isSmallScreen = width < 375;
  const isMediumScreen = width >= 375 && width < 768;

  const handleGetStarted = () => {
    navigation.replace('LoginScreen');
  };

  const dynamicStyles = {
    title: {
      fontSize: isSmallScreen ? 28 : isMediumScreen ? 36 : 44,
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
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          dynamicStyles.contentPadding,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View>
          {/* 🌸 Header Section */}
          <View style={styles.header}>
            <Text style={[styles.title, dynamicStyles.title]}>
              Welcome to Sakhi 🌺
            </Text>
            <Text style={[styles.subtitle, dynamicStyles.subtitle]}>
              Your trusted companion for menopause care & wellness.
            </Text>
          </View>

          {/* 🌿 Features Section */}
          <View
            style={[styles.featureContainer, { gap: dynamicStyles.featureGap }]}
          >
            <View style={styles.featureItem}>
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: SAKHI_PINK },
                  dynamicStyles.iconCircle,
                ]}
              >
                <Text style={[styles.iconText, dynamicStyles.iconText]}>💗</Text>
              </View>
              <Text style={[styles.featureTitle, dynamicStyles.featureTitle]}>
                Track Your Health
              </Text>
              <Text
                style={[
                  styles.featureDescription,
                  dynamicStyles.featureDescription,
                ]}
              >
                Easily log your symptoms, mood, and energy to stay aware.
              </Text>
            </View>

            <View style={styles.featureItem}>
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: SAKHI_MAROON },
                  dynamicStyles.iconCircle,
                ]}
              >
                <Text style={[styles.iconText, dynamicStyles.iconText]}>🌼</Text>
              </View>
              <Text style={[styles.featureTitle, dynamicStyles.featureTitle]}>
                Simple & Supportive
              </Text>
              <Text
                style={[
                  styles.featureDescription,
                  dynamicStyles.featureDescription,
                ]}
              >
                Designed in your language, easy to understand for all women.
              </Text>
            </View>

            <View style={styles.featureItem}>
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: SAKHI_PINK },
                  dynamicStyles.iconCircle,
                ]}
              >
                <Text style={[styles.iconText, dynamicStyles.iconText]}>🌸</Text>
              </View>
              <Text style={[styles.featureTitle, dynamicStyles.featureTitle]}>
                Feel Confident
              </Text>
              <Text
                style={[
                  styles.featureDescription,
                  dynamicStyles.featureDescription,
                ]}
              >
                Learn, connect, and embrace your natural body changes.
              </Text>
            </View>
          </View>
        </View>

        {/* 🌷 Get Started Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleGetStarted}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, dynamicStyles.buttonText]}>
            Get Started
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

// --- STYLES ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: SAKHI_PEACH,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: 60,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: SAKHI_MAROON,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: DARK_TEXT,
    opacity: 0.8,
    textAlign: 'center',
    paddingHorizontal: 20,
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
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  iconText: {
    fontSize: 28,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: SAKHI_MAROON,
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: DARK_TEXT,
    opacity: 0.7,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: SAKHI_MAROON,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
    marginTop: 20,
    marginHorizontal: 20,
  },
  buttonText: {
    color: LIGHT_TEXT,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Onboarding;
