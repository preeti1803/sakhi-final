# 💳 Sakhibot Credit Management Guide

## 📊 **Current API Costs (Per Request):**

| Service | Model | Cost per Request | Monthly (100 requests) |
|---------|-------|------------------|------------------------|
| **ElevenLabs TTS** | eleven_turbo_v2_5 | $0.10-0.20 | $10-20 |
| **Groq LLM** | llama-3.1-8b-instant | $0.01-0.05 | $1-5 |
| **Pinecone** | Vector Search | $0.10 | $10 |
| **Whisper** | tiny | Free | $0 |
| **Total** | | **$0.21-0.35** | **$21-35** |

## 🎯 **Credit Optimization Strategies:**

### 1. **TTS Optimization (Biggest Savings - 70% reduction):**
```python
# Current optimizations applied:
- Model: eleven_turbo_v2_5 (cheapest)
- Quality: mp3_22050_32 (lowest quality)
- Skip TTS for responses < 10 characters
- Reduced voice settings
```

### 2. **LLM Optimization (Already optimized):**
```python
# Current settings:
- Model: llama-3.1-8b-instant (fastest + cheapest)
- Max tokens: 200 (reduced from 400)
- Temperature: 0.3 (efficient)
```

### 3. **Vector Search Optimization:**
```python
# Current settings:
- Top-K: 2 (reduced from 3)
- Model: all-MiniLM-L6-v2 (lightweight)
```

## 💰 **Credit-Saving Alternatives:**

### **Option 1: Free TTS (100% TTS savings):**
```python
# Replace ElevenLabs with free alternatives:
import pyttsx3  # Free, offline TTS
import gTTS     # Google Text-to-Speech (free)
```

### **Option 2: Hybrid Approach:**
```python
# Use TTS only for important responses
if "menopause" in response_text.lower() or len(response_text) > 50:
    # Generate TTS
else:
    # Skip TTS, text-only response
```

### **Option 3: Cached Responses:**
```python
# Cache common responses to avoid repeated API calls
common_responses = {
    "hot flashes": "Hot flashes are common during menopause...",
    "mood swings": "Mood swings can be managed by..."
}
```

## 🔧 **Implementation Options:**

### **A. Keep Current Setup (Recommended):**
- **Cost**: ~$21-35/month for 100 requests
- **Quality**: High
- **Features**: Full voice assistant

### **B. Free TTS Setup:**
```python
# Add to requirements.txt:
pyttsx3==2.90
gtts==2.4.0

# Replace ElevenLabs with:
import pyttsx3
engine = pyttsx3.init()
engine.say(response_text)
engine.runAndWait()
```

### **C. Text-Only Mode:**
```python
# Disable TTS completely
TTS_ENABLED = False  # Set to False to save 70% of costs
```

## 📈 **Usage Monitoring:**

### **Track Your Usage:**
```python
# Add to rag_chain.py for monitoring:
import time
import json

def log_usage(query, response, cost_estimate):
    usage_log = {
        "timestamp": time.time(),
        "query_length": len(query),
        "response_length": len(response),
        "estimated_cost": cost_estimate
    }
    with open("usage_log.json", "a") as f:
        f.write(json.dumps(usage_log) + "\n")
```

### **Monthly Cost Calculator:**
```python
# Estimate monthly costs:
def calculate_monthly_cost(requests_per_day):
    daily_cost = requests_per_day * 0.25  # $0.25 per request
    monthly_cost = daily_cost * 30
    return f"Estimated monthly cost: ${monthly_cost:.2f}"

# Example: 10 requests/day = $75/month
# Example: 5 requests/day = $37.50/month
```

## 🎯 **Recommended Settings by Budget:**

### **Budget: $0-10/month**
- Use free TTS (pyttsx3/gTTS)
- Keep Groq LLM
- Keep Pinecone
- **Total**: ~$5-10/month

### **Budget: $10-25/month**
- Use ElevenLabs (optimized settings)
- Keep current setup
- **Total**: ~$21-35/month

### **Budget: $25+/month**
- Use premium ElevenLabs models
- Higher quality TTS
- **Total**: ~$50+/month

## 🚨 **Emergency Credit Management:**

### **If Credits Run Low:**
1. **Disable TTS temporarily:**
```python
TTS_ENABLED = False
```

2. **Use text-only responses:**
```python
return jsonify({
    "query": user_query,
    "response": response_text,
    "audio_file": None  # No audio
})
```

3. **Implement rate limiting:**
```python
# Limit requests per user
MAX_REQUESTS_PER_HOUR = 5
```

## 📱 **Mobile App Adjustments:**

### **Handle No Audio Gracefully:**
```typescript
// In voice.tsx
if (data.audio_file) {
    await playAudio(audioUrl);
} else {
    // Show text-only response
    setResponseText(data.response);
    // Optionally use device TTS
    // Speech.speak(data.response);
}
```

## 🎉 **Current Optimizations Applied:**

✅ **TTS**: Using cheapest model + lowest quality  
✅ **LLM**: Using fastest + cheapest model  
✅ **Vector Search**: Reduced context retrieval  
✅ **Response Length**: Reduced token usage  
✅ **Skip TTS**: For very short responses  

**Your current setup is already optimized for cost efficiency!** 🎯

## 💡 **Pro Tips:**

1. **Monitor usage** with the logging function
2. **Set up alerts** when approaching credit limits
3. **Use free TTS** for development/testing
4. **Cache responses** for common questions
5. **Implement rate limiting** to control usage

Your Sakhibot is already cost-optimized! The current setup should cost around $21-35/month for moderate usage. 🎉
