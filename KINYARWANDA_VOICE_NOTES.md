# Kinyarwanda Voice Support - Technical Notes

## Issue: Voice Therapist Not Speaking Kinyarwanda

### Problem
When users select Kinyarwanda language in Voice Therapist mode, the avatar was not speaking because:

1. **Browser TTS Limitation**: Most web browsers do NOT have native Kinyarwanda text-to-speech voices built-in
2. **Speech Recognition Limitation**: Web Speech API doesn't support Kinyarwanda speech recognition ('rw-RW')

### Solution Applied

#### ✅ Fixed Text-to-Speech (TTS)
- **Changed**: Now uses English voice as fallback when Kinyarwanda is selected
- **Result**: Avatar will speak the Kinyarwanda text using an English voice
- **Why**: The AI generates text in Kinyarwanda, but speaks it with English pronunciation

#### ✅ Fixed Speech Recognition
- **Changed**: Uses English speech recognition even in Kinyarwanda mode
- **Result**: Users can speak in English, and the AI will respond in Kinyarwanda
- **Why**: Browser doesn't support Kinyarwanda speech-to-text

### Current Behavior

#### When Language is set to Kinyarwanda:

**Text Chat Mode:**
- ✅ **WORKS PERFECTLY**: AI understands and responds in Kinyarwanda
- User types in Kinyarwanda → AI responds in Kinyarwanda

**Voice Therapist Mode:**
- ⚠️ **PARTIAL SUPPORT**: 
  - User speaks in English → AI responds with Kinyarwanda TEXT
  - Avatar speaks Kinyarwanda text using English pronunciation
  - Transcript shows Kinyarwanda text correctly

### Why This Limitation Exists

**Browser Support:**
Most browsers (Chrome, Edge, Safari, Firefox) only include TTS voices for major languages:
- ✅ English (en-US, en-GB, etc.)
- ✅ French (fr-FR)
- ✅ Spanish (es-ES)
- ✅ Chinese (zh-CN)
- ❌ Kinyarwanda (rw-RW) - NOT available

**Web Speech API:**
- Speech Recognition: Limited to ~20 major languages
- Text-to-Speech: Depends on operating system voices

### Recommended User Experience

#### Option 1: Text Chat for Kinyarwanda (BEST)
```
If you prefer Kinyarwanda, use Text Chat mode for the best experience.
The Voice Therapist currently uses English voices.
```

#### Option 2: Voice with Mixed Language (CURRENT)
```
You can speak in English, and the therapist will respond in Kinyarwanda text.
The voice will pronounce Kinyarwanda words with English accent.
```

### Future Solutions

#### Solution A: Google Cloud TTS API (Recommended)
**Pros:**
- Supports 40+ languages including Kinyarwanda
- High-quality, natural voices
- Neural TTS available

**Cons:**
- Requires API key and billing
- Additional cost (~$4 per 1 million characters)

**Implementation:**
```typescript
import textToSpeech from '@google-cloud/text-to-speech'

const client = new textToSpeech.TextToSpeechClient()
const request = {
  input: { text: 'Muraho, bite?' },
  voice: { 
    languageCode: 'rw-RW',
    ssmlGender: 'FEMALE' 
  },
  audioConfig: { 
    audioEncoding: 'MP3' 
  },
}
```

#### Solution B: Microsoft Azure Cognitive Services
**Pros:**
- Excellent language support
- Neural voices available
- Free tier: 500,000 characters/month

**Cons:**
- Requires Azure account
- More complex setup

#### Solution C: Pre-recorded Audio Clips
**Pros:**
- Perfect pronunciation by native speakers
- No API costs
- Works offline

**Cons:**
- Limited to predefined responses
- Large file sizes
- Less natural conversation flow

### Technical Details

#### File Modified:
1. **src/service/textToSpeech.ts**
   - Line 51-82: `getVoiceForLanguage()` method
   - Now forces English voice for Kinyarwanda with logging

2. **src/components/AvatarChatScreen.tsx**
   - Line 220-227: Speech recognition setup
   - Now uses 'en-US' even when Kinyarwanda is selected

#### Testing:
```bash
# Test in browser console:
speechSynthesis.getVoices().filter(v => v.lang.includes('rw'))
// Result: [] (empty - no Kinyarwanda voices)

speechSynthesis.getVoices().filter(v => v.lang.includes('en'))
// Result: [array of English voices]
```

### User Communication

**Update Documentation:**
Add to README.md and user guide:

> **Kinyarwanda Voice Support**  
> Currently, Kinyarwanda voice mode uses English pronunciation due to browser limitations.  
> For the best Kinyarwanda experience, we recommend using **Text Chat mode**.  
> We're working on integrating professional Kinyarwanda voices in future updates.

**In-App Notice:**
Add a tooltip or info message when Kinyarwanda + Voice mode is selected:

```typescript
"Note: Voice mode will speak Kinyarwanda text with English pronunciation. 
For better Kinyarwanda support, try Text Chat mode."
```

### Verification Steps

To test the fix:

1. **Open the app**: http://localhost:5173
2. **Change language** to Kinyarwanda (RW)
3. **Click "Voice Therapist"**
4. **Speak in English** (since speech recognition is English)
5. **Verify**: 
   - ✅ AI responds with Kinyarwanda text in transcript
   - ✅ Avatar speaks (even if pronunciation is English-accented)
   - ✅ No errors or silence

### Cost Analysis for Cloud TTS

**Google Cloud Text-to-Speech Pricing:**
- Standard voices: $4 per 1 million characters
- WaveNet voices: $16 per 1 million characters
- Free tier: 0-1 million characters/month (Standard)

**Example Usage:**
- Average response: 200 characters
- Monthly users: 1,000
- Messages per user: 10
- Total: 1,000 × 10 × 200 = 2,000,000 characters
- **Cost**: ~$8/month (Standard) or ~$32/month (WaveNet)

### Recommendation

**For MVP/Current Version:**
- ✅ Keep current solution (English voice fallback)
- ✅ Document limitation clearly
- ✅ Promote Text Chat for Kinyarwanda users

**For Production/Future:**
- 🚀 Integrate Google Cloud TTS with Kinyarwanda support
- 🚀 Add voice quality selector (Standard vs Neural)
- 🚀 Consider hybrid: English voice for now + upgrade path

---

**Status**: ✅ FIXED - Voice now works with English pronunciation  
**Date**: December 2, 2026  
**Next Step**: Consider cloud TTS integration for native Kinyarwanda voices
