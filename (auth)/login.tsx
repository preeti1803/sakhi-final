import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StackNavigationProp } from "@react-navigation/stack";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { signInWithPhoneNumber, ConfirmationResult } from "firebase/auth";
import app, { auth } from "./firebaseConfig";
import { Colors } from "../colors";

type RootStackParamList = {
  Onboarding: undefined;
  LoginScreen: undefined;
  HomeScreen: undefined;
};

type LoginScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "LoginScreen"
>;

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const recaptchaVerifier = useRef<any>(null);

  const [step, setStep] = useState<"MOBILE" | "OTP">("MOBILE");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(
    null
  );

  const handleNext = async () => {
    if (step === "MOBILE") {
      if (!name.trim()) {
        Alert.alert("Missing Info", "Please enter your name.");
        return;
      }

      if (mobile.length === 10) {
        const phoneNumber = `+91${mobile}`;
        try {
          const confirmationResult = await signInWithPhoneNumber(
            auth,
            phoneNumber,
            recaptchaVerifier.current
          );
          setConfirmation(confirmationResult);
          setStep("OTP");
          Alert.alert("OTP Sent", `An OTP has been sent to ${phoneNumber}`);
        } catch (error: any) {
          console.error(error);
          Alert.alert("Error", "Failed to send OTP. Please try again.");
        }
      } else {
        Alert.alert(
          "Invalid Number",
          "Please enter a valid 10-digit mobile number."
        );
      }
    } else if (step === "OTP") {
      if (!otp.trim()) {
        Alert.alert("Missing Info", "Please enter the OTP sent to your phone.");
        return;
      }

      try {
        await confirmation?.confirm(otp);
        await AsyncStorage.setItem("userName", name);
        await AsyncStorage.setItem("userMobile", mobile);
        Alert.alert("Success", "Phone number verified successfully!");
        navigation.replace("HomeScreen");
      } catch (error: any) {
        console.error(error);
        Alert.alert("Error", "Invalid OTP. Please try again.");
      }
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* ✅ Invisible Recaptcha */}
        <FirebaseRecaptchaVerifierModal
          ref={recaptchaVerifier}
          firebaseConfig={app.options}
          attemptInvisibleVerification={true} // makes it silent
        />

        <Ionicons name="shield-checkmark-outline" size={60} color={"#A63A50"} />
        <Text style={styles.header}>Welcome to Sakhi</Text>

        {step === "MOBILE" ? (
          <>
            <Text style={styles.subHeader}>Enter your details to continue.</Text>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
              placeholderTextColor="#999"
            />
            <TextInput
              style={styles.input}
              placeholder="Mobile Number (e.g., 9876543210)"
              keyboardType="phone-pad"
              maxLength={10}
              value={mobile}
              onChangeText={setMobile}
              placeholderTextColor="#999"
            />
          </>
        ) : (
          <>
            <Text style={styles.subHeader}>
              Enter the OTP sent to +91 {mobile}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Enter OTP"
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
              placeholderTextColor="#999"
            />
          </>
        )}

        <Pressable style={styles.loginButton} onPress={handleNext}>
          <Text style={styles.loginButtonText}>
            {step === "MOBILE" ? "Get OTP" : "Verify & Login"}
          </Text>
        </Pressable>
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
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.textDark,
    marginTop: 15,
    marginBottom: 10,
  },
  subHeader: {
    fontSize: 18,
    color: "#666",
    marginBottom: 40,
    textAlign: "center",
  },
  input: {
    width: "100%",
    backgroundColor: Colors.textLight,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    padding: 18,
    fontSize: 20,
    marginBottom: 30,
    textAlign: "center",
  },
  loginButton: {
    backgroundColor: "#A63A50",
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  loginButtonText: {
    color: Colors.textLight,
    fontSize: 22,
    fontWeight: "bold",
  },
});

export default LoginScreen;
