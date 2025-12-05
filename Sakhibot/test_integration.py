#!/usr/bin/env python3
"""
Test script to verify Sakhibot backend integration
"""
import requests
import json
import os
from pathlib import Path

def test_server_health():
    """Test if the server is running"""
    try:
        response = requests.get('http://127.0.0.1:5000/', timeout=5)
        if response.status_code == 200:
            print("✅ Server is running and healthy")
            return True
        else:
            print(f"❌ Server responded with status {response.status_code}")
            return False
    except requests.exceptions.RequestException as e:
        print(f"❌ Server is not running: {e}")
        return False

def test_text_chat():
    """Test text-based chat functionality"""
    try:
        data = {"message": "Hello, how are you?"}
        response = requests.post(
            'http://127.0.0.1:5000/chat',
            json=data,
            timeout=30
        )
        
        if response.status_code == 200:
            result = response.json()
            print("✅ Text chat working")
            print(f"Response: {result.get('response', 'No response')}")
            return True
        else:
            print(f"❌ Text chat failed with status {response.status_code}")
            return False
    except requests.exceptions.RequestException as e:
        print(f"❌ Text chat error: {e}")
        return False

def test_audio_endpoint():
    """Test if audio endpoint is accessible"""
    try:
        # Create a dummy audio file for testing
        test_audio_path = "uploads/test.wav"
        if os.path.exists(test_audio_path):
            with open(test_audio_path, 'rb') as f:
                files = {'audio': f}
                response = requests.post(
                    'http://127.0.0.1:5000/chat',
                    files=files,
                    timeout=30
                )
            
            if response.status_code == 200:
                result = response.json()
                print("✅ Audio chat working")
                print(f"Response: {result.get('response', 'No response')}")
                return True
            else:
                print(f"❌ Audio chat failed with status {response.status_code}")
                return False
        else:
            print("⚠️  No test audio file found, skipping audio test")
            return True
    except requests.exceptions.RequestException as e:
        print(f"❌ Audio chat error: {e}")
        return False

def main():
    """Run all tests"""
    print("🧪 Testing Sakhibot Backend Integration")
    print("=" * 50)
    
    # Test server health
    if not test_server_health():
        print("\n❌ Server is not running. Please start the server first:")
        print("   python rag_chain.py")
        print("   or")
        print("   python start_server.py")
        return
    
    print()
    
    # Test text chat
    test_text_chat()
    print()
    
    # Test audio chat
    test_audio_endpoint()
    
    print("\n" + "=" * 50)
    print("🎉 Integration test completed!")
    print("\nIf all tests passed, your Sakhibot backend is ready for the mobile app.")

if __name__ == "__main__":
    main()
