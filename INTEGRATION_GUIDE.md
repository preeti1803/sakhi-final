# Sakhibot Voice Integration Guide

This guide will help you integrate the Sakhibot voice assistant with your Sakhi Menopause Health App.

## 🚀 Quick Start

### 1. Start the Sakhibot Backend

**Option A: Using the Batch File (Windows)**
```bash
cd app/Sakhibot
start_server.bat
```

**Option B: Manual Setup**
```bash
cd app/Sakhibot
python -m venv venv
venv\Scripts\activate  # Windows
# or: source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
python rag_chain.py
```

### 2. Test the Integration

```bash
cd app/Sakhibot
python test_integration.py
```

### 3. Use the Voice Feature

1. Open your React Native app
2. Navigate to the "Voice" tab in the bottom navigation
3. Tap the microphone button to start recording
4. Speak your question
5. Tap again to stop and get Sakhi's response

## 📱 Mobile App Integration

The voice screen has been integrated into your app with the following features:

### ✅ What's Already Done

- **Voice Screen Added**: New "Voice" tab in bottom navigation
- **Audio Recording**: Tap-to-record functionality
- **Backend Integration**: Connects to Flask server at `http://127.0.0.1:5000`
- **Error Handling**: Connection status indicators and user feedback
- **Audio Playback**: Plays Sakhi's voice responses
- **Processing States**: Visual feedback during processing

### 🎯 Key Features

1. **Connection Status**: Shows if backend is online/offline
2. **Processing Indicator**: Shows when processing audio
3. **Error Messages**: Clear feedback for connection issues
4. **Audio Playback**: Replay Sakhi's responses
5. **Disabled State**: Prevents recording when backend is offline

## 🔧 Configuration

### Backend URL
The voice screen connects to: `http://127.0.0.1:5000/chat`

To change this, update the `BACKEND_URL` in `app/(tabs)/voice.tsx`:
```typescript
const BACKEND_URL = 'http://YOUR_IP:5000/chat';
```

### API Keys Required
Make sure these are configured in `app/Sakhibot/rag_chain.py`:
- Groq API key
- Pinecone API key  
- ElevenLabs API key

## 🐛 Troubleshooting

### Common Issues

**1. "Backend Offline" Error**
- ✅ Check if Flask server is running on port 5000
- ✅ Verify no firewall blocking the connection
- ✅ Try restarting the server

**2. Audio Not Recording**
- ✅ Check microphone permissions in your device settings
- ✅ Ensure the app has audio recording permissions

**3. No Response from Sakhi**
- ✅ Check server console for error messages
- ✅ Verify API keys are valid
- ✅ Check internet connection for AI services

**4. Audio Not Playing**
- ✅ Check ElevenLabs API key
- ✅ Verify audio file generation in server logs
- ✅ Test with a simple text query first

### Debug Steps

1. **Check Server Status**:
   ```bash
   curl http://127.0.0.1:5000/
   ```

2. **Test Text Chat**:
   ```bash
   curl -X POST http://127.0.0.1:5000/chat \
        -H "Content-Type: application/json" \
        -d '{"message": "Hello"}'
   ```

3. **Check Mobile App Logs**:
   - Open React Native debugger
   - Look for network errors in console

## 📁 File Structure

```
app/
├── (tabs)/
│   ├── voice.tsx          # Voice screen component
│   └── _layout.tsx        # Updated with voice tab
└── Sakhibot/
    ├── rag_chain.py       # Flask backend
    ├── requirements.txt   # Python dependencies
    ├── start_server.py    # Server startup script
    ├── start_server.bat   # Windows batch file
    ├── test_integration.py # Integration tests
    └── README.md          # Detailed backend docs
```

## 🎨 UI Components

The voice screen includes:
- **Microphone Button**: Large, prominent record button
- **Status Indicators**: Connection and processing states
- **Response Card**: Shows Sakhi's text responses
- **Audio Controls**: Play/pause for voice responses
- **Error Messages**: Clear feedback for issues

## 🔄 Development Workflow

1. **Start Backend**: Run the Flask server
2. **Start Mobile App**: Run your React Native app
3. **Test Voice**: Use the voice tab to test functionality
4. **Debug Issues**: Check server logs and mobile app console
5. **Iterate**: Make changes and test again

## 📞 Support

If you encounter issues:

1. Check the server console for error messages
2. Verify all API keys are correct
3. Test the backend independently with the test script
4. Check network connectivity
5. Review the detailed README in `app/Sakhibot/README.md`

## 🎉 Success!

Once everything is working, you'll have:
- ✅ Voice-to-text transcription
- ✅ AI-powered responses from Sakhi
- ✅ Text-to-speech with Sakhi's voice
- ✅ Seamless mobile app integration
- ✅ Error handling and user feedback

Your Sakhi Menopause Health App now has a fully functional voice assistant! 🎤✨
