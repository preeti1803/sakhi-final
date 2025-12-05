# Sakhibot Voice Assistant Integration

This folder contains the Sakhibot Flask backend that provides AI-powered voice assistance for the Sakhi Menopause Health App.

## Features

- 🎤 Voice-to-text transcription using OpenAI Whisper
- 🧠 AI-powered responses using Groq LLM with RAG (Retrieval Augmented Generation)
- 🔊 Text-to-speech using ElevenLabs
- 📚 Knowledge base integration with Pinecone vector database
- 🌐 RESTful API for mobile app integration

## Quick Start

### Option 1: Using the Batch File (Windows)
1. Double-click `start_server.bat`
2. The script will automatically:
   - Create a virtual environment
   - Install all dependencies
   - Start the Flask server

### Option 2: Manual Setup
1. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

2. **Activate virtual environment:**
   - Windows: `venv\Scripts\activate`
   - macOS/Linux: `source venv/bin/activate`

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the server:**
   ```bash
   python rag_chain.py
   ```

## Server Endpoints

- **GET /** - Health check endpoint
- **POST /chat** - Main voice/text chat endpoint
- **GET /uploads/<filename>** - Serve audio files

## API Usage

### Voice Input
Send a POST request to `/chat` with an audio file:
```javascript
const formData = new FormData();
formData.append('audio', audioFile);

fetch('http://127.0.0.1:5000/chat', {
  method: 'POST',
  body: formData
});
```

### Text Input
Send a POST request to `/chat` with JSON:
```javascript
fetch('http://127.0.0.1:5000/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: 'Your question here' })
});
```

## Response Format
```json
{
  "query": "User's question",
  "response": "AI response text",
  "audio_file": "uploads/response.mp3"
}
```

## Configuration

The server uses the following API keys (configure in `rag_chain.py`):
- **Groq API**: For LLM responses
- **Pinecone API**: For vector database
- **ElevenLabs API**: For text-to-speech

## Troubleshooting

### Common Issues

1. **"Backend Offline" in mobile app:**
   - Ensure the Flask server is running on port 5000
   - Check firewall settings
   - Verify the server URL in the mobile app

2. **Audio not playing:**
   - Check ElevenLabs API key
   - Verify audio file generation
   - Check network connectivity

3. **Poor transcription quality:**
   - Ensure clear audio input
   - Check microphone permissions
   - Consider using higher quality audio settings

### Server Logs
Monitor the console output for detailed error messages and request logs.

## Development

### File Structure
```
Sakhibot/
├── rag_chain.py          # Main Flask application
├── requirements.txt      # Python dependencies
├── start_server.py      # Server startup script
├── start_server.bat      # Windows batch file
├── uploads/             # Audio file storage
└── venv/               # Virtual environment
```

### Adding New Features
1. Modify `rag_chain.py` for backend changes
2. Update the mobile app's voice screen for frontend changes
3. Test the integration thoroughly

## Support

For issues with the voice integration, check:
1. Server console logs
2. Mobile app console logs
3. Network connectivity
4. API key validity
