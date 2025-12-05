#!/usr/bin/env python3
"""
Simple Voice Test for Sakhi
"""
import pyttsx3

def test_voices():
    """Test all available voices"""
    print("Sakhi Voice Test")
    print("=" * 40)
    
    try:
        engine = pyttsx3.init()
        voices = engine.getProperty('voices')
        
        print(f"Found {len(voices)} voices:")
        print()
        
        # List all voices
        for i, voice in enumerate(voices):
            print(f"{i+1}. {voice.name}")
            print(f"   ID: {voice.id}")
            print()
        
        # Test each voice
        test_text = "Hello! I am Sakhi, your menopause health assistant."
        
        for i, voice in enumerate(voices):
            print(f"Testing voice {i+1}: {voice.name}")
            try:
                engine.setProperty('voice', voice.id)
                engine.setProperty('rate', 150)
                engine.setProperty('volume', 0.9)
                
                engine.say(test_text)
                engine.runAndWait()
                print("Voice test completed!")
                print()
                
            except Exception as e:
                print(f"Voice test failed: {e}")
                print()
        
        print("Voice testing complete!")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_voices()
