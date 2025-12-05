#!/usr/bin/env python3
"""
Voice Customization Script for Sakhibot
Find and test different female voices
"""
import pyttsx3
import sys

def list_all_voices():
    """List all available voices on the system"""
    print("Scanning for available voices...")
    print("=" * 60)
    
    try:
        engine = pyttsx3.init()
        voices = engine.getProperty('voices')
        
        print(f"Found {len(voices)} voices:")
        print()
        
        female_voices = []
        male_voices = []
        other_voices = []
        
        for i, voice in enumerate(voices):
            voice_name = voice.name
            voice_id = voice.id
            
            # Categorize voices
            if any(keyword in voice_name.lower() for keyword in ['female', 'woman', 'girl', 'zira', 'samantha', 'susan', 'karen', 'linda', 'mary', 'julie', 'anna', 'sarah', 'emma', 'lisa', 'jessica', 'amanda', 'jennifer', 'michelle', 'elizabeth', 'patricia', 'helen', 'deborah', 'dorothy', 'betty', 'ruth', 'sharon', 'carol', 'donna', 'janet', 'catherine', 'frances', 'christine', 'marie', 'janice', 'joyce', 'virginia', 'victoria', 'judith', 'beverly', 'cheryl', 'mildred', 'gloria', 'denise', 'rose', 'kathryn', 'evelyn', 'louise', 'diana', 'norma', 'phyllis', 'ann', 'sandra', 'donna', 'carolyn', 'ruth', 'sharon', 'susan', 'betty', 'helen', 'sandra', 'donna', 'carolyn', 'ruth', 'sharon', 'susan', 'betty', 'helen']):
                female_voices.append((i, voice_name, voice_id))
            elif any(keyword in voice_name.lower() for keyword in ['male', 'man', 'boy', 'david', 'mark', 'john', 'james', 'robert', 'michael', 'william', 'richard', 'charles', 'thomas', 'christopher', 'daniel', 'matthew', 'anthony', 'donald', 'steven', 'paul', 'andrew', 'joshua', 'kenneth', 'kevin', 'brian', 'george', 'edward', 'ronald', 'timothy', 'jason', 'jeffrey', 'ryan', 'jacob', 'gary', 'nicholas', 'eric', 'jonathan', 'stephen', 'larry', 'justin', 'scott', 'brandon', 'benjamin', 'samuel', 'gregory', 'frank', 'raymond', 'alexander', 'patrick', 'jack', 'dennis', 'jerry', 'tyler', 'aaron', 'jose', 'henry', 'douglas', 'adam', 'nathan', 'peter', 'zachary', 'kyle', 'walter', 'harold', 'carl', 'jeremy', 'arthur', 'lawrence', 'sean', 'christian', 'ethan', 'austin', 'joe', 'albert', 'jesse', 'willie', 'jordan', 'bryan', 'billy', 'bruce', 'wayne', 'alan', 'ralph', 'roy', 'eugene', 'louis', 'philip', 'bobby', 'johnny', 'tony']):
                male_voices.append((i, voice_name, voice_id))
            else:
                other_voices.append((i, voice_name, voice_id))
        
        # Display female voices first
        if female_voices:
            print("🎤 FEMALE VOICES (Recommended for Sakhi):")
            print("-" * 50)
            for i, name, voice_id in female_voices:
                print(f"  {i+1:2d}. {name}")
                print(f"      ID: {voice_id}")
                print()
        
        # Display male voices
        if male_voices:
            print("👨 MALE VOICES:")
            print("-" * 30)
            for i, name, voice_id in male_voices:
                print(f"  {i+1:2d}. {name}")
                print(f"      ID: {voice_id}")
                print()
        
        # Display other voices
        if other_voices:
            print("🔍 OTHER VOICES:")
            print("-" * 30)
            for i, name, voice_id in other_voices:
                print(f"  {i+1:2d}. {name}")
                print(f"      ID: {voice_id}")
                print()
        
        return voices, female_voices
        
    except Exception as e:
        print(f"❌ Error listing voices: {e}")
        return [], []

def test_voice(voice_id, test_text="Hello! I am Sakhi, your menopause health assistant. How can I help you today?"):
    """Test a specific voice"""
    try:
        engine = pyttsx3.init()
        engine.setProperty('voice', voice_id)
        engine.setProperty('rate', 150)
        engine.setProperty('volume', 0.9)
        
        print(f"🎤 Testing voice: {voice_id}")
        print(f"📝 Text: {test_text}")
        print("🔊 Playing audio...")
        
        engine.say(test_text)
        engine.runAndWait()
        
        print("✅ Voice test completed!")
        return True
        
    except Exception as e:
        print(f"❌ Voice test failed: {e}")
        return False

def get_best_female_voice():
    """Find the best female voice for Sakhi"""
    voices, female_voices = list_all_voices()
    
    if not female_voices:
        print("❌ No female voices found!")
        return None
    
    print("\n🎯 RECOMMENDED VOICES FOR SAKHI:")
    print("=" * 50)
    
    # Prioritize certain voices
    preferred_voices = [
        'zira', 'samantha', 'susan', 'karen', 'linda', 'mary', 
        'julie', 'anna', 'sarah', 'emma', 'lisa', 'jessica'
    ]
    
    recommended = []
    for i, name, voice_id in female_voices:
        for preferred in preferred_voices:
            if preferred in name.lower():
                recommended.append((name, voice_id))
                break
    
    if recommended:
        print("🌟 Top Recommendations:")
        for i, (name, voice_id) in enumerate(recommended[:5]):
            print(f"  {i+1}. {name}")
            print(f"     ID: {voice_id}")
            print()
    
    return recommended[0] if recommended else female_voices[0]

def main():
    """Main function"""
    print("Sakhi Voice Customization Tool")
    print("=" * 50)
    
    # List all voices
    voices, female_voices = list_all_voices()
    
    if not voices:
        print("❌ No voices found on this system!")
        return
    
    # Get best female voice
    best_voice = get_best_female_voice()
    
    if best_voice:
        name, voice_id = best_voice
        print(f"🏆 BEST VOICE FOR SAKHI: {name}")
        print(f"   ID: {voice_id}")
        print()
        
        # Test the voice
        print("🧪 Testing the recommended voice...")
        test_voice(voice_id)
        
        print("\n" + "=" * 50)
        print("✅ Voice customization complete!")
        print(f"🎤 Recommended voice: {name}")
        print("💡 Update your rag_chain.py with this voice ID for better results!")

if __name__ == "__main__":
    main()
