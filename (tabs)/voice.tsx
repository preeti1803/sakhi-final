import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Audio } from 'expo-av';
import { Mic, MicOff, Volume2, ArrowLeft } from 'lucide-react-native';
import * as FileSystem from 'expo-file-system';
import BottomNavigation from './navigation/bottomnavigation';
export default function VoiceAssistantScreen() {
  const [isListening, setIsListening] = useState(false);
  const [recording, setRecording] = useState<any>(null);
  const [responseText, setResponseText] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'checking'>('checking');

  // Change to your Flask backend IP if using LAN
  const BACKEND_URL = 'http://192.168.31.17:5000/chat';

  // Check backend connection on component mount
  useEffect(() => {
    checkBackendConnection();
  }, []);

  const checkBackendConnection = async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch('http://192.168.31.17:5000/', {
        method: 'GET',
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      
      if (response.ok) {
        setConnectionStatus('connected');
      } else {
        setConnectionStatus('disconnected');
      }
    } catch (error) {
      console.log('Backend not available:', error);
      setConnectionStatus('disconnected');
    }
  };

  const startRecording = async () => {
    try {
      console.log('Starting recording...');
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        {
          android: {
            extension: '.wav',
            outputFormat: Audio.AndroidOutputFormat.DEFAULT,
            audioEncoder: Audio.AndroidAudioEncoder.DEFAULT,
            sampleRate: 44100,
            numberOfChannels: 1,
            bitRate: 128000,
          },
          ios: {
            extension: '.wav',
            outputFormat: Audio.IOSOutputFormat.LINEARPCM,
            audioQuality: Audio.IOSAudioQuality.HIGH,
            sampleRate: 44100,
            numberOfChannels: 1,
            bitRate: 128000,
            linearPCMBitDepth: 16,
            linearPCMIsBigEndian: false,
            linearPCMIsFloat: false,
          },
          web: {
            mimeType: 'audio/wav',
            bitsPerSecond: 128000,
          },
        }
      );
      setRecording(recording);
      setIsListening(true);
    } catch (err) {
      console.error('Failed to start recording', err);
      Alert.alert('Error', 'Failed to start microphone.');
    }
  };

  const stopRecording = async () => {
    console.log('Stopping recording...');
    setIsListening(false);
    if (!recording) return;

    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    console.log('Audio recorded at', uri);
    setRecording(null);

    if (uri) {
      await sendAudioToBackend(uri);
    }
  };

  const sendAudioToBackend = async (uri: string) => {
    setIsProcessing(true);
    try {
      const formData = new FormData();
      const fileName = uri.split('/').pop() || 'voice.wav';
      const fileType = 'audio/wav';

      formData.append('audio', {
        uri,
        name: fileName,
        type: fileType,
      } as any);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
      
      const response = await fetch(BACKEND_URL, {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Response:', data);

      setResponseText(data.response || 'No response received.');
      setConnectionStatus('connected');

      // Play the returned TTS audio (if available)
      if (data.audio_file) {
        const audioUrl = `${'http://192.168.31.17:5000'}/${data.audio_file}`;
        await playAudio(audioUrl);
        console.log('🎤 Playing free TTS audio:', data.tts_type);
      } else {
        // No audio available - show text only
        console.log('No audio file available');
      }
    } catch (error) {
      console.error('Error sending audio:', error);
      setConnectionStatus('disconnected');
      Alert.alert(
        'Connection Error', 
        'Failed to connect to Sakhibot backend. Please make sure the server is running on http://127.0.0.1:5000'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const playAudio = async (audioUrl: string) => {
    try {
      console.log('Playing audio:', audioUrl);
      const { sound } = await Audio.Sound.createAsync({ uri: audioUrl });
      setSound(sound);
      setIsPlaying(true);

      await sound.playAsync();

      sound.setOnPlaybackStatusUpdate((status) => {
        if (!status.isLoaded) return; // Ensure it's loaded
        if (!status.isPlaying) {
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  };

  useEffect(() => {
    return sound ? () => {
      sound.unloadAsync().catch(console.error);
    } : undefined;
  }, [sound]);

  return (
    <View style={{ flex: 1 }}>
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 60 }}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <ArrowLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Voice Assistant</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.micContainer}>
          <TouchableOpacity
            style={[
              styles.micButton, 
              isListening ? styles.micActive : styles.micIdle,
              connectionStatus === 'disconnected' && styles.micDisabled
            ]}
            onPress={isListening ? stopRecording : startRecording}
            disabled={connectionStatus === 'disconnected' || isProcessing}
          >
            {isListening ? <MicOff size={48} color="#fff" /> : <Mic size={48} color="#fff" />}
          </TouchableOpacity>

          <Text style={styles.micStatus}>
            {isProcessing ? 'Processing...' : 
             isListening ? 'Listening...' : 
             connectionStatus === 'disconnected' ? 'Backend Offline' : 
             'Tap to speak'}
          </Text>
          <Text style={styles.micHint}>
            {connectionStatus === 'disconnected' ? 
             'Start the Sakhibot server to use voice features' : 
             'Ask your question aloud to Sakhi'}
          </Text>
          
          {/* Connection Status Indicator */}
          <View style={styles.statusContainer}>
            <View style={[
              styles.statusDot, 
              connectionStatus === 'connected' ? styles.statusConnected :
              connectionStatus === 'disconnected' ? styles.statusDisconnected :
              styles.statusChecking
            ]} />
            <Text style={styles.statusText}>
              {connectionStatus === 'connected' ? 'Connected' :
               connectionStatus === 'disconnected' ? 'Disconnected' :
               'Checking...'}
            </Text>
          </View>
        </View>
        

        {responseText !== '' && (
          <View style={styles.responseCard}>
            <View style={styles.responseHeader}>
              <Text style={styles.responseTitle}>Sakhi’s Response:</Text>
              <TouchableOpacity
                style={styles.playButton}
                onPress={() => {
                  if (sound && !isPlaying) {
                    sound.replayAsync();
                    setIsPlaying(true);
                  }
                }}
              >
                <Volume2 size={20} color={isPlaying ? '#E91E63' : '#555'} />
              </TouchableOpacity>
            </View>
            <Text style={styles.responseText}>{responseText}</Text>
          </View>
        )}
      </View>
      
    </ScrollView>
    <BottomNavigation activeTab="Voice" setActiveTab={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    backgroundColor: '#6B4EFF',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 10,
    borderRadius: 50,
    marginRight: 16,
  },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  content: { padding: 20, alignItems: 'center' },
  micContainer: { alignItems: 'center', marginBottom: 24 },
  micButton: {
    width: 130,
    height: 130,
    borderRadius: 65,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
  },
  micIdle: { backgroundColor: '#6B4EFF' },
  micActive: { backgroundColor: '#E53935' },
  micDisabled: { backgroundColor: '#ccc', opacity: 0.6 },
  micStatus: { marginTop: 12, fontSize: 18, fontWeight: '600', color: '#333' },
  micHint: { fontSize: 13, color: '#777', marginTop: 4 },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusConnected: { backgroundColor: '#4CAF50' },
  statusDisconnected: { backgroundColor: '#F44336' },
  statusChecking: { backgroundColor: '#FF9800' },
  statusText: { fontSize: 12, color: '#666' },
  responseCard: {
    backgroundColor: '#FFF3F8',
    borderRadius: 20,
    padding: 16,
    width: '100%',
    marginBottom: 80,
  },
  responseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  responseTitle: { fontSize: 16, fontWeight: 'bold', color: '#E91E63' },
  playButton: { backgroundColor: '#FFF', borderRadius: 50, padding: 8 },
  responseText: { fontSize: 15, color: '#333', lineHeight: 22 },
});
