#!/usr/bin/env python3
"""
Test script to verify WAV audio recording and processing
"""
import requests
import os
from pathlib import Path

def test_wav_upload():
    """Test uploading a WAV file to the backend"""
    try:
        # Check if we have any existing audio files
        uploads_dir = Path("uploads")
        if uploads_dir.exists():
            audio_files = list(uploads_dir.glob("*.wav"))
            if audio_files:
                print(f"Found WAV files: {[f.name for f in audio_files]}")
                
                # Test with the first WAV file
                test_file = audio_files[0]
                print(f"Testing with file: {test_file}")
                
                with open(test_file, 'rb') as f:
                    files = {'audio': (test_file.name, f, 'audio/wav')}
                    response = requests.post(
                        'http://192.168.31.17:5000/chat',
                        files=files,
                        timeout=30
                    )
                
                if response.status_code == 200:
                    result = response.json()
                    print("✅ WAV file processing successful!")
                    print(f"Query: {result.get('query', 'N/A')}")
                    print(f"Response: {result.get('response', 'N/A')}")
                    return True
                else:
                    print(f"❌ WAV processing failed with status {response.status_code}")
                    return False
            else:
                print("⚠️  No WAV files found in uploads directory")
                return False
        else:
            print("⚠️  Uploads directory not found")
            return False
            
    except Exception as e:
        print(f"❌ Error testing WAV upload: {e}")
        return False

def main():
    """Test WAV recording functionality"""
    print("🎤 Testing WAV Audio Recording")
    print("=" * 40)
    
    # Test server connection first
    try:
        response = requests.get('http://192.168.31.17:5000/', timeout=5)
        if response.status_code == 200:
            print("✅ Backend server is running")
        else:
            print("❌ Backend server is not responding")
            return
    except Exception as e:
        print(f"❌ Cannot connect to backend: {e}")
        return
    
    print()
    
    # Test WAV file processing
    test_wav_upload()
    
    print("\n" + "=" * 40)
    print("🎉 WAV recording test completed!")
    print("\nTo test with your mobile app:")
    print("1. Open the voice screen in your mobile app")
    print("2. Tap the microphone to record")
    print("3. Speak your question")
    print("4. The audio will now be recorded in WAV format")

if __name__ == "__main__":
    main()
