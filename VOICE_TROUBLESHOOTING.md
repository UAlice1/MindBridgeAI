# 🎤 Voice Feature Troubleshooting Guide

## 🚨 Reported Issues

**User reports on deployment (yourvoice-app.fly.dev):**
1. ❌ **Microphone not capturing voice** - Can't record what user says
2. ❌ **No audio output** - Therapist "speaking" but no sound

---

## 🔍 Root Causes

### Issue 1: Speech Recognition Not Working
**Possible Causes:**
1. **Microphone permission denied** - User didn't allow microphone access
2. **HTTPS required** - Works on deployment (you have HTTPS ✅)
3. **Browser not supported** - Safari, some mobile browsers have issues
4. **API not initialized properly** - Voices loading issue

### Issue 2: Text-to-Speech Not Working
**Possible Causes:**
1. **Voices not loaded** - `speechSynthesis.getVoices()` returns empty initially
2. **Browser muted** - System/browser volume too low
3. **API not supported** - Some browsers don't support TTS well
4. **Language mismatch** - Kinyarwanda not supported, English fallback failing

---

## ✅ Solutions

### Fix 1: Improve Speech Recognition Initialization

**Current Code Issue:**
```typescript
recognition.lang = language === 'rw' ? 'en-US' : 'en-US'
```
Problem: Both map to 'en-US', Kinyarwanda not supported

**Fix:**
- Add better error handling
- Show permission prompts clearly
- Add fallback text input

### Fix 2: Fix Text-to-Speech Voice Loading

**Current Code Issue:**
```typescript
private loadVoices(): void {
  if (this.synthesis) {
    this.voices = this.synthesis.getVoices()
  }
}
```
Problem: Voices load asynchronously - might be empty on first call

**Fix:**
- Wait for voices to load before first speech
- Add retry logic
- Provide visual feedback when TTS is ready

### Fix 3: Add Diagnostic Tool

Create a voice test page to check:
- Is microphone accessible?
- Are voices loaded?
- Can TTS speak?
- What's the error?

---

## 🛠️ Immediate Fixes to Deploy

### 1. Add Voice Availability Check
```typescript
// Check if TTS is truly ready
const ensureVoicesLoaded = (): Promise<void> => {
  return new Promise((resolve) => {
    const voices = speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve();
    } else {
      speechSynthesis.onvoiceschanged = () => {
        resolve();
      };
      // Fallback timeout
      setTimeout(resolve, 1000);
    }
  });
};
```

### 2. Add Better Error Messages
```typescript
// Show user-friendly errors
if (!navigator.mediaDevices) {
  alert("Microphone not available. Please use HTTPS or enable permissions.");
}
```

### 3. Add Manual Text Input Fallback
```typescript
// If voice fails, show text input
<Input 
  placeholder="Type your message if voice doesn't work"
  onKeyPress={(e) => {
    if (e.key === 'Enter') handleSend(e.target.value);
  }}
/>
```

---

## 🧪 How to Test on Deployment

### Test 1: Check Microphone Permission
1. Visit https://yourvoice-app.fly.dev
2. Click "Voice Therapist"
3. Click microphone button
4. **Look for permission prompt** in browser
5. Grant permission
6. Try speaking

**Expected:** Browser asks "Allow yourvoice-app.fly.dev to access microphone?"

### Test 2: Check TTS Voices
1. Open browser console (F12)
2. Type: `speechSynthesis.getVoices()`
3. **Check output** - should show array of voices
4. If empty, wait 2 seconds and try again

**Expected:** Array like `[{name: "Google US English", lang: "en-US"}, ...]`

### Test 3: Manual TTS Test
1. Open console (F12)
2. Type: 
```javascript
const utterance = new SpeechSynthesisUtterance("Hello");
speechSynthesis.speak(utterance);
```
3. **Listen for audio**

**Expected:** You should hear "Hello"

---

## 📱 Browser Compatibility

| Browser | Speech Recognition | Text-to-Speech |
|---------|-------------------|----------------|
| **Chrome Desktop** | ✅ Excellent | ✅ Excellent |
| **Chrome Mobile** | ✅ Good | ⚠️ Limited voices |
| **Safari Desktop** | ⚠️ Limited | ✅ Good |
| **Safari iOS** | ❌ Poor support | ⚠️ System voices only |
| **Firefox** | ❌ Not supported | ✅ Good |
| **Edge** | ✅ Good | ✅ Good |

**Recommendation:** Use Chrome or Edge for best experience

---

## 🔧 Quick Fixes to Deploy Now

### Fix 1: Wait for Voices to Load
```typescript
// In TextToSpeechService constructor
constructor() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    this.synthesis = window.speechSynthesis;
    this.isSupported = true;
    
    // Wait for voices to load
    this.waitForVoices();
  }
}

private async waitForVoices(): Promise<void> {
  return new Promise((resolve) => {
    let voices = this.synthesis?.getVoices() || [];
    if (voices.length > 0) {
      this.voices = voices;
      resolve();
    } else {
      if (this.synthesis) {
        this.synthesis.onvoiceschanged = () => {
          this.voices = this.synthesis?.getVoices() || [];
          resolve();
        };
      }
      // Timeout fallback
      setTimeout(() => {
        this.voices = this.synthesis?.getVoices() || [];
        resolve();
      }, 1000);
    }
  });
}
```

### Fix 2: Add User Feedback
```typescript
// Show loading state while voices load
const [voicesReady, setVoicesReady] = useState(false);

useEffect(() => {
  ttsService.waitForVoices().then(() => {
    setVoicesReady(true);
  });
}, []);

// In UI:
{!voicesReady && (
  <Text>Loading voice system...</Text>
)}
```

### Fix 3: Add Microphone Permission Check
```typescript
const checkMicrophonePermission = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(track => track.stop());
    return true;
  } catch (error) {
    console.error('Microphone permission denied:', error);
    return false;
  }
};
```

---

## 🚀 Deploy Instructions

### Files to Modify:
1. `src/service/textToSpeech.ts` - Fix voice loading
2. `src/components/AvatarChatScreen.tsx` - Add permission checks

### Commands:
```bash
# Deploy fixes
fly deploy --ha=false
```

---

## 📊 What Users Should See

### On First Visit:
```
╔════════════════════════════════════════════════╗
║ 🎤 Voice Therapist                            ║
╠════════════════════════════════════════════════╣
║                                                ║
║ ⚠️ First time setup:                          ║
║                                                ║
║ 1. Allow microphone access when prompted      ║
║ 2. Make sure your volume is up                ║
║ 3. Use Chrome or Edge for best experience     ║
║                                                ║
║ [Start Voice Session]                          ║
╚════════════════════════════════════════════════╝
```

### During Session:
```
╔════════════════════════════════════════════════╗
║ 👩‍⚕️ Therapist is listening...                 ║
║                                                ║
║ 🎙️ Microphone: Active ✅                      ║
║ 🔊 Speaker: Ready ✅                           ║
║                                                ║
║ [Tap to speak]                                 ║
╚════════════════════════════════════════════════╝
```

---

## 🆘 Troubleshooting for Users

### "I can't hear the therapist"
**Solutions:**
1. Check your device volume
2. Check browser isn't muted (look for 🔇 icon in tab)
3. Try refreshing the page
4. Use Chrome or Edge browser
5. Check browser console for errors (F12)

### "Microphone not working"
**Solutions:**
1. Grant microphone permission when prompted
2. Check another website can access mic (e.g., Google Meet test)
3. Check OS microphone settings
4. Try a different browser
5. Make sure you're on HTTPS (should be yourvoice-app.fly.dev)

### "Voice feature doesn't start"
**Solutions:**
1. Refresh the page
2. Clear browser cache
3. Check browser console (F12) for errors
4. Try incognito/private mode
5. Use text chat as fallback

---

## 📱 Mobile-Specific Issues

### Android:
- **Chrome**: Usually works well
- **Firefox**: Speech recognition not supported
- **Samsung Internet**: Limited support

### iOS (iPhone/iPad):
- **Safari**: Poor WebSpeech API support
- **Chrome iOS**: Uses Safari engine - same issues
- **Recommendation**: Use text chat on iOS

---

## 🎯 Recommended Solution

**Short-term:** Add these fixes + deploy  
**Long-term:** Consider alternative solution:

1. **Deepgram API** - Better speech recognition
2. **Google Cloud TTS** - More reliable voices
3. **Hybrid approach** - Use browser APIs with server fallback

---

**Next Steps:**
1. Apply fixes to code
2. Deploy to Fly.io
3. Test on real device
4. Add fallback to text input if voice fails

