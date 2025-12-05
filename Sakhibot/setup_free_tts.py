#!/usr/bin/env python3
"""
Setup script for free TTS integration
"""
import subprocess
import sys
import os

def install_dependencies():
    """Install required dependencies for free TTS"""
    print("Installing free TTS dependencies...")
    
    try:
        # Install pyttsx3
        subprocess.check_call([sys.executable, "-m", "pip", "install", "pyttsx3==2.90"])
        print("pyttsx3 installed successfully")
        
        # Install other requirements
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("All dependencies installed")
        
        return True
    except subprocess.CalledProcessError as e:
        print(f"Installation failed: {e}")
        return False

def test_free_tts():
    """Test the free TTS functionality"""
    print("Testing free TTS...")
    
    try:
        import pyttsx3
        
        # Initialize TTS engine
        engine = pyttsx3.init()
        
        # Get available voices
        voices = engine.getProperty('voices')
        print(f"Available voices: {len(voices)}")
        
        for i, voice in enumerate(voices):
            print(f"  {i+1}. {voice.name} ({voice.id})")
        
        # Test speech
        print("Testing speech generation...")
        engine.say("Hello! This is Sakhi, your menopause health assistant.")
        engine.runAndWait()
        
        print("Free TTS test successful!")
        return True
        
    except Exception as e:
        print(f"TTS test failed: {e}")
        return False

def main():
    """Main setup function"""
    print("Setting up Free TTS for Sakhibot")
    print("=" * 50)
    
    # Install dependencies
    if not install_dependencies():
        print("Setup failed during dependency installation")
        return
    
    print()
    
    # Test TTS
    if not test_free_tts():
        print("Setup failed during TTS testing")
        return
    
    print("\n" + "=" * 50)
    print("Free TTS setup completed successfully!")
    print("\nBenefits:")
    print("- No API credits required")
    print("- Unlimited TTS usage")
    print("- Works offline")
    print("- Female voice support")
    print("\nYour Sakhibot now has free, unlimited TTS!")

if __name__ == "__main__":
    main()
