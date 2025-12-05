#!/usr/bin/env python3
"""
Test different voice settings for Sakhi
"""
import pyttsx3
import time

def test_voice_settings():
    """Test different voice configurations"""
    print("Sakhi Voice Settings Test")
    print("=" * 40)
    
    # Test text
    test_text = "Hello! I am Sakhi, your menopause health assistant. How can I help you today?"
    
    try:
        engine = pyttsx3.init()
        
        # Get Zira voice
        voices = engine.getProperty('voices')
        zira_voice = None
        for voice in voices:
            if 'zira' in voice.name.lower():
                zira_voice = voice.id
                break
        
        if not zira_voice:
            print("Zira voice not found!")
            return
        
        engine.setProperty('voice', zira_voice)
        
        # Test different settings
        settings = [
            {
                'name': 'Current (Good)',
                'rate': 150,
                'volume': 0.9,
                'pitch': 0.5
            },
            {
                'name': 'Enhanced (Better)',
                'rate': 140,
                'volume': 0.9,
                'pitch': 0.6
            },
            {
                'name': 'Premium (Best)',
                'rate': 130,
                'volume': 0.95,
                'pitch': 0.7
            },
            {
                'name': 'Caring (Slow)',
                'rate': 120,
                'volume': 0.9,
                'pitch': 0.6
            },
            {
                'name': 'Professional (Fast)',
                'rate': 160,
                'volume': 0.9,
                'pitch': 0.5
            }
        ]
        
        for setting in settings:
            print(f"\nTesting: {setting['name']}")
            print(f"Rate: {setting['rate']}, Volume: {setting['volume']}, Pitch: {setting['pitch']}")
            print("Playing...")
            
            engine.setProperty('rate', setting['rate'])
            engine.setProperty('volume', setting['volume'])
            engine.setProperty('pitch', setting['pitch'])
            
            engine.say(test_text)
            engine.runAndWait()
            
            print("Test completed!")
            time.sleep(1)
        
        print("\nVoice testing complete!")
        print("\nRecommended for Sakhi:")
        print("- Rate: 140 (caring, natural)")
        print("- Volume: 0.9 (clear)")
        print("- Pitch: 0.6 (feminine)")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_voice_settings()
