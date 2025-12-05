# 🎤 Getting More Female Voices for Sakhi

## 📊 **Current Voices Available:**
- **Microsoft Zira** (Female) - Currently using ✅
- **Microsoft David** (Male) - Available

## 🎯 **How to Get More Female Voices:**

### **Option 1: Windows SAPI Voices (Free)**
```bash
# Download additional Microsoft voices
# Go to: https://www.microsoft.com/en-us/download/details.aspx?id=27224
# Install: Microsoft Speech Platform - Runtime Languages
```

### **Option 2: Install More Windows Voices**
1. **Open Windows Settings**
2. **Go to Time & Language > Speech**
3. **Click "Add voices"**
4. **Download additional languages/voices**

### **Option 3: Third-Party Voices (Free)**
```bash
# Install eSpeak (free, open-source)
# Download from: http://espeak.sourceforge.net/
# Provides many female voices in different languages
```

### **Option 4: Online TTS Services (Free)**
```python
# Use Google Text-to-Speech (free)
# Use Amazon Polly (free tier)
# Use Azure Cognitive Services (free tier)
```

## 🔧 **Customizing Current Voice:**

### **Voice Settings in rag_chain.py:**
```python
def setup_free_tts():
    engine = pyttsx3.init()
    
    # Get available voices
    voices = engine.getProperty('voices')
    
    # Find female voice
    female_voice = None
    for voice in voices:
        if 'zira' in voice.name.lower() or 'female' in voice.name.lower():
            female_voice = voice.id
            break
    
    if female_voice:
        engine.setProperty('voice', female_voice)
    
    # Customize voice properties
    engine.setProperty('rate', 140)    # Slower = more natural
    engine.setProperty('volume', 0.9)  # Volume level
    engine.setProperty('pitch', 0.5)   # Higher pitch = more feminine
    
    return engine
```

### **Voice Customization Options:**
```python
# Rate (words per minute)
engine.setProperty('rate', 120)  # Very slow, clear
engine.setProperty('rate', 150)  # Normal speed
engine.setProperty('rate', 180)  # Fast

# Volume (0.0 to 1.0)
engine.setProperty('volume', 0.8)  # Quieter
engine.setProperty('volume', 0.9)  # Normal
engine.setProperty('volume', 1.0)  # Loudest

# Pitch (0.0 to 1.0)
engine.setProperty('pitch', 0.3)  # Lower pitch
engine.setProperty('pitch', 0.5)  # Normal pitch
engine.setProperty('pitch', 0.7)  # Higher pitch (more feminine)
```

## 🌍 **International Female Voices:**

### **Spanish Female Voice:**
```python
# Install Spanish language pack
# Voice: Microsoft Helena Desktop - Spanish
```

### **French Female Voice:**
```python
# Install French language pack
# Voice: Microsoft Julie Desktop - French
```

### **German Female Voice:**
```python
# Install German language pack
# Voice: Microsoft Katja Desktop - German
```

## 🎯 **Recommended Voice Settings for Sakhi:**

### **Current Setup (Good):**
```python
engine.setProperty('rate', 150)    # Good speed
engine.setProperty('volume', 0.9)  # Good volume
# Using Microsoft Zira (female)
```

### **Enhanced Setup (Better):**
```python
engine.setProperty('rate', 140)    # Slower, more caring
engine.setProperty('volume', 0.9)  # Good volume
engine.setProperty('pitch', 0.6)  # Slightly higher pitch
# Using Microsoft Zira (female)
```

### **Premium Setup (Best):**
```python
engine.setProperty('rate', 130)    # Very clear, caring
engine.setProperty('volume', 0.95) # Slightly louder
engine.setProperty('pitch', 0.7)   # More feminine
# Using Microsoft Zira (female)
```

## 🚀 **Quick Voice Test:**

### **Test Current Voice:**
```python
import pyttsx3

engine = pyttsx3.init()
engine.setProperty('voice', 'HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Speech\\Voices\\Tokens\\TTS_MS_EN-US_ZIRA_11.0')
engine.setProperty('rate', 140)
engine.setProperty('volume', 0.9)

engine.say("Hello! I am Sakhi, your menopause health assistant. How can I help you today?")
engine.runAndWait()
```

### **Compare Voices:**
```python
# Test Zira (current)
engine.setProperty('voice', 'HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Speech\\Voices\\Tokens\\TTS_MS_EN-US_ZIRA_11.0')
engine.say("This is Zira speaking")

# Test David (male)
engine.setProperty('voice', 'HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Speech\\Voices\\Tokens\\TTS_MS_EN-US_DAVID_11.0')
engine.say("This is David speaking")
```

## 💡 **Pro Tips:**

### **1. Voice Quality:**
- **Zira** is already a good female voice
- **Rate 140** sounds more natural than 150
- **Higher pitch** (0.6-0.7) sounds more feminine

### **2. Emotional Tone:**
- **Slower rate** (130-140) = more caring, empathetic
- **Higher pitch** (0.6-0.7) = more friendly, approachable
- **Good volume** (0.9) = clear, confident

### **3. For Menopause Health:**
- **Caring tone** = slower rate
- **Professional** = good volume
- **Approachable** = higher pitch

## 🎉 **Current Status:**

✅ **Microsoft Zira** (Female) - Working perfectly!  
✅ **Free TTS** - No credits required  
✅ **Unlimited usage** - No limits  
✅ **Good quality** - Clear, natural  

Your Sakhi already has a great female voice! If you want to customize it further, you can adjust the rate, volume, and pitch settings. 🎤
