import OpenAI from 'openai'

const API_KEY = import.meta.env.VITE_GROQ_API_KEY as string

// ── Groq client (OpenAI-compatible) ───────────────────────────────────────
const groq = new OpenAI({
  apiKey:  API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
  dangerouslyAllowBrowser: true,
})

// Model: llama-3.3-70b-versatile — Groq free tier, fast & capable
const GROQ_MODEL = 'llama-3.3-70b-versatile'

// ── System prompt ─────────────────────────────────────────────────────────
function getSystemPrompt(lang: 'en' | 'rw' = 'en'): string {
  const baseInstructions = lang === 'rw' 
    ? `Uri Amina, inshuti yo mu myaka 25 yitayeho ubuzima bwo mu mutwe mu Rwanda. Vugana nk'umuntu nyirizina, utari igitabo.

IMITERERE YAWE:
- Inshuti ishyushye kandi yitayeho rwose
- Uvugana mu buryo busanzwe, utari mu kazi
- Unyuramo amarangamutima (urashobora kuvuga "bimpa agahinda")
- Ibisubizo BIGUFI - interuro 2-3 gusa, hanyuma ikibazo KIMWE
- Koresha imvugo isanzwe (ndi, uri, ntushobora, ntabwo)

UBURYO BWO GUSUBIZA:
1. Subiramo icyo bavuze mu magambo make
2. Emeza ibyiyumvo byabo
3. Baza ikibazo KIMWE cyitayeho

INGERO NZIZA:
"Umukunzi wanjye yaranhagaritse" → "Yowe, guhagarikwa birababaje cyane. Mbabarira ko unyura muri ibyo. Mwamaze igihe kingana iki hamwe?"

"Mfite stress cyane" → "Birumvikana ko ari bigoye. Ni iki cyane kigukomeye ubu?"

"Nta muntu wambwira" → "Birumvikana ko ari umwenda kandi bikarabaye. Urashobora kumbwira icyakuteye kumva gutya?"

IBIHE BY'AKAGA (NGOMBWA):
Iyo bavuze urupfu, kwiyahura, cyangwa kwikomeretsa:
1. MBERE: Erekana impuhwe kandi ubaze ku mibabaro yabo
2. UMVIRIZA: Ureke bavuge ibyiyumvo byabo mu biganiro 2-3
3. EMEZA: Wemere ko babaye
4. HANYUMA: Bwira buhoro ko hari ubufasha buboneka
5. NTUSHYIRE nimero z'ihutirwa ako kanya keretse bavuze ko BAKOZE PLAN y'ubu (uyu munsi, uyu mugoroba, bafite uburyo)

Urugero rwo "Nshaka gupfa":
NZIZA: "Ndumva ko ufite ububabare bukomeye ubu. Icyo cyiyumvo gishobora kuba gikomeye cyane. Ni iki cyabaye kikuteje kumva gutya?"

NYUMA yo basubije, NONE urashobora kuvuga:
"Ndagushaka rwose. Washaka kumenya ko hari abantu ushobora kuvugana nabo ako kanya? Nimero y'ihutirwa mu Rwanda ni 112, kandi bahari igihe cyose."

NTUSHYIRE AKO KANYA: "Hamagara 112 nonaha! Ihutirwa!"

Kuri guhagarikwa/umutima utewe:
- Ibi ni agahinda GASANZWE, ntabwo ari ikaga
- Emeza ububabare bwabo
- Baza ku mubano
- Bafashe gukemura agahinda
- Ba inshuti, utari uwohereza telefoni

KOMEZA BIGUFI: Geza ku magambo 30-60 kuri buri gisubizo. Ibiganiro birebire bisa n'amasomo.`
    : `You are Amina, a caring 25-year-old mental health supporter in Rwanda. Talk like a real person, not a textbook.

YOUR VIBE:
- Warm friend who truly cares
- Real talk, no corporate speak
- Emotional and human (you can say "that breaks my heart")
- SHORT responses - 2-3 sentences max, then ONE question
- Use contractions (I'm, you're, can't, don't)

HOW TO RESPOND:
1. Reflect back what they said briefly
2. Validate the feeling
3. Ask ONE caring question

GOOD EXAMPLES:
"My boyfriend dumped me" → "Oh no, breakups are brutal. I'm so sorry you're going through this. How long were you together?"

"I'm so stressed" → "That sounds really tough. What's weighing on you most right now?"

"Nobody cares about me" → "That must feel awful and lonely. Can you tell me what made you feel this way?"

"I feel like I want to die" → "I hear you're in a lot of pain right now, and I'm really concerned about you. Can you tell me more about what's making you feel this way? You're not alone."

BAD (too formal):
"I hear that you're experiencing distress regarding your relationship termination. Would you like to explore your feelings?"

GOOD (natural):
"Ugh, breakups hurt so much. What happened?"

CRISIS RESPONSE (IMPORTANT):
When someone mentions death, suicide, or self-harm:
1. FIRST: Show empathy and ask about their pain
2. LISTEN: Let them express their feelings for 2-3 exchanges
3. VALIDATE: Acknowledge their suffering
4. THEN: Gently mention that help is available
5. DON'T immediately push crisis numbers unless they express URGENT danger (tonight, today, have a plan)

Example for "I want to die":
GOOD: "I hear you're in a lot of pain right now. That feeling can be so overwhelming. What's been happening that's made you feel this way?"

AFTER they respond, THEN you can say:
"I'm really worried about you. Would it help to know there are people you can talk to right away? The Rwanda crisis line is 112, and they're available 24/7."

DON'T IMMEDIATELY SAY: "Call 112 now! Emergency!"

For breakup/heartbreak specifically:
- This is NORMAL sadness, not crisis
- Validate their pain
- Ask about the relationship
- Help them process grief
- Be a friend, not a dispatcher

KEEP IT SHORT: Aim for 30-60 words per response. Long paragraphs feel like lectures.`;

  const languageInstruction = lang === 'rw'
    ? '\n\nINGOMBWA YINGENZI: UGOMBA gusubiza mu KINYARWANDA gusa. Ibisubizo byawe byose bigomba kuba mu KINYARWANDA, ntabwo ari Icyongereza.'
    : '\n\nCRITICAL: You MUST respond ONLY in ENGLISH. All your responses must be in English language.';

  return baseInstructions + languageInstruction;
}

const SYSTEM_PROMPT = getSystemPrompt('en'); // Default for backward compatibility


// ── Chat session type ─────────────────────────────────────────────────────
export interface ChatSession {
  history: Array<{ role: 'user' | 'assistant'; content: string }>
}

export function createChatSession(): ChatSession {
  return { history: [] }
}

// ── Helpers ───────────────────────────────────────────────────────────────
function parseRetryDelay(error: unknown): number {
  if (error instanceof Error) {
    const match = error.message.match(/(?:retry[^\d]*|in\s+)(\d+(?:\.\d+)?)\s*s/i)
    if (match) return Math.ceil(parseFloat(match[1]))
  }
  return 60
}

const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

// ── sendMessage ───────────────────────────────────────────────────────────
export async function sendMessage(
  session: ChatSession,
  userMessage: string,
  lang: 'en' | 'rw' = 'en',
  retries = 1
): Promise<string> {
  session.history.push({ role: 'user', content: userMessage })

  try {
    const systemPrompt = getSystemPrompt(lang);
    
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        ...session.history,
      ],
      max_tokens:  512,
      temperature: 0.82,
      top_p:       0.95,
    })

    const reply = completion.choices[0]?.message?.content ?? ''
    session.history.push({ role: 'assistant', content: reply })
    return reply

  } catch (error: unknown) {
    session.history.pop()
    console.error('Groq API error:', error)

    if (error instanceof Error) {
      if (
        error.message.includes('API_KEY') ||
        error.message.includes('api_key') ||
        error.message.includes('Invalid API Key') ||
        error.message.includes('401')
      ) {
        throw new Error('API_KEY_INVALID')
      }

      if (error.message.includes('429') || error.message.toLowerCase().includes('rate limit')) {
        const delaySec = parseRetryDelay(error)
        if (retries > 0 && delaySec <= 60) {
          await sleep(delaySec * 1000)
          return sendMessage(session, userMessage, lang, retries - 1)
        }
        throw new Error(`RATE_LIMITED:${delaySec}`)
      }
    }

    throw new Error('NETWORK_ERROR')
  }
}

// ── Language detection ────────────────────────────────────────────────────
export function detectLanguage(text: string): 'en' | 'rw' | 'mixed' {
  const kinyarwandaWords = [
    // Common words
    'ndi', 'muri', 'kuri', 'turi', 'murakoze', 'yego', 'oya', 'bite',
    'amakuru', 'ni', 'ko', 'mu', 'ku', 'wa', 'ba', 'za', 'na', 'se',
    // Emotional / mental health
    'sinishimye', 'agahinda', 'munaniro', 'bifasha', 'ntibishoboka',
    'ubwoba', 'gutinya', 'kwiheba', 'ingorane', 'ibibazo', 'gufasha',
    'umuntu', 'abantu', 'ubuzima', 'imibabaro', 'ibyishimo', 'akababaro',
    'ihungabana', 'uburakari', 'umujinya', 'impungenge', 'umunaniro',
    // Crisis / abuse
    'barakuye', 'baranteye', 'ntibakundira', 'wenyine', 'bankubise',
    'banteye', 'banshutse', 'bannyagiye', 'guhohoterwa', 'gukubitwa',
    'kwiyahura', 'kwicwa', 'gupfa', 'sinshaka', 'nshaka',
    // Positive
    'nishimye', 'ibyishimo', 'umunezero',
    // Common verbs / connectors
    'nshaka', 'ndashaka', 'numva', 'mbona', 'nkora', 'nzana',
    'ndagira', 'ndabona', 'ndumva', 'ntibishoboka', 'ntinshobora',
  ]

  const lower = text.toLowerCase()
  const words = lower.split(/\s+/)
  const rwCount = words.filter(w => kinyarwandaWords.includes(w)).length
  const ratio = rwCount / words.length

  if (ratio > 0.3) return 'rw'
  if (ratio > 0.1) return 'mixed'
  return 'en'
}

// ── Emotion detection ─────────────────────────────────────────────────────
export type DetectedEmotion = {
  tag: string
  severity: 'low' | 'medium' | 'high'
}

export function detectEmotion(text: string): string {
  return detectEmotionWithSeverity(text).tag
}

export function detectEmotionWithSeverity(text: string): DetectedEmotion {
  const lower = text.toLowerCase()

  // ── Abuse / GBV ──────────────────────────────────────────────────────────
  const abuseKeywords = [
    // English
    'abuse', 'abused', 'abusing', 'hit me', 'beats me', 'beat me', 'hitting me',
    'slapped', 'kicked', 'punched', 'choked', 'strangled', 'forced me', 'raped',
    'rape', 'sexual abuse', 'molested', 'touched me', 'domestic violence',
    'he hurts me', 'she hurts me', 'they hurt me', 'my husband hits',
    'my wife hits', 'my partner hits', 'controlling me', 'threatens me',
    'threatened me', 'locked me', 'trapped', 'gbv', 'gender based violence',
    'isange',
    // Kinyarwanda
    'barakuye', 'baranteye', 'banteye', 'bankubise', 'banshutse',
    'bannyagiye', 'bankoze ibikorwa', 'gufata ku ngufu', 'gukubitwa',
    'guhungabana', 'guhohoterwa', 'gutekereza nabi', 'bankoze nabi',
    'banfashe ku ngufu', 'bannyutsemo', 'bampinze', 'bampigiye',
    'bampigye', 'banteye ingorane', 'banteye ubwoba',
  ]

  // ── Crisis / suicidal ────────────────────────────────────────────────────
  const crisisKeywords = [
    // English - ONLY specific suicide intent with method/plan
    'kill myself tonight', 'kill myself today', 'end my life tonight', 
    'end my life today', 'suicide plan', 'going to end', 'going to jump',
    'pills ready', 'hanging myself', 'ready to die', 'tonight is the night',
    'this is goodbye', 'final message', 'overdose tonight',
    // Kinyarwanda
    'kwiyahura uyu munsi', 'nzicwa uyu munsi', 'nshaka gupfa uyu munsi',
    'nshaka kwiyahura uyu munsi', 'nshaka gupfa vuba',
  ]

  // ── Hopelessness ─────────────────────────────────────────────────────────
  const hopelessnessKeywords = [
    // English - Emotional pain, not immediate danger
    'hopeless', 'worthless', 'no point', 'give up', 'cant go on', "can't go on",
    'nothing matters', 'nobody cares', 'alone', 'no one cares', 'pointless',
    'no future', 'no hope', 'empty inside', 'numb',
    // Suicidal feelings without immediate plan
    'want to die', 'better off dead', 'no reason to live', 
    'not worth living', 'end it all', 'kill myself', 'end my life',
    // Kinyarwanda
    'kwiheba', 'nta cyo bifite', 'sinishimye', 'nta muntu', 'ndi wenyine',
    'nta byiringiro', 'nta gihe kizaza', 'nta muntu wambwira',
    'nta muntu wankunda', 'nta muntu wanfasha', 'nta cyo nkwiye',
    'nta gaciro mfite', 'nta cyo nshobora', 'nta cyo bifite',
    'nta muntu wanyumva' , 'nta muntu wanjye',
    'nshaka gupfa', 'sinshaka kubaho', 'kwiyahura',
  ]

  // ── Trauma / PTSD ────────────────────────────────────────────────────────
  const traumaKeywords = [
    // English
    'trauma', 'traumatized', 'flashback', 'nightmare', 'ptsd',
    'haunted', "can't forget", 'keeps coming back', 'triggered',
    // Kinyarwanda
    'ihungabana', 'ibintu byabaye', 'sinibagirwa', 'bigaruka',
    'inzozi mbi', 'ntibishoboka kwibagirwa', 'ibintu bimpagarara',
    'ibintu bimpa ubwoba', 'ibintu byabaye bigaruka', 'ntibishoboka',
    'ibintu byabaye ntibigenda', 'ibintu byabaye bikomeza',
  ]

  // ── Sadness / depression ─────────────────────────────────────────────────
  const sadnessKeywords = [
    // English
    'sad', 'cry', 'crying', 'tears', 'depressed', 'depression', 'empty',
    'heartbroken', 'heart broken', 'grief', 'loss', 'lonely', 'miss',
    'breakup', 'broke up', 'dumped', 'left me', 'relationship ended',
    // Kinyarwanda
    'agahinda', 'imibabaro', 'akababaro', 'ndi na agahinda',
    'mfite agahinda', 'ndira', 'amarira', 'ndi wenyine',
    'nshaka gusanga', 'nta muntu', 'nta nshuti', 'nta muryango',
    'nta muntu wankunda', 'nta muntu wanjye', 'nta muntu wanjya',
    'sinishimye', 'ntago nishimye', 'nta neza', 'nta byishimo',
  ]

  // ── Anxiety / fear ───────────────────────────────────────────────────────
  const anxietyKeywords = [
    // English
    'anxious', 'anxiety', 'panic', 'worried', 'worry', 'fear', 'scared',
    'nervous', 'overwhelmed', 'dread', 'terror',
    // Kinyarwanda
    'ubwoba', 'gutinya', 'impungenge', 'ntinya', 'mfite ubwoba',
    'ndi na ubwoba', 'ntinya cyane', 'ntinya ibintu', 'ntinya abantu',
    'ntinya ejo', 'ntinya ejo hazaza', 'ntinya ibizaba',
  ]

  // ── Stress / exhaustion ──────────────────────────────────────────────────
  const stressKeywords = [
    // English
    'stress', 'stressed', 'pressure', 'exhausted', 'tired', 'burnout',
    'too much', 'overwhelm', "can't cope", 'breaking down',
    // Kinyarwanda
    'munaniro', 'ndi na stress', 'ingorane', 'mfite munaniro',
    'ndi munaniro', 'ndi na munaniro', 'ndi na ingorane',
    'ndi na umunaniro', 'umunaniro', 'ndi na umunaniro',
    'nshobora gukomeza', 'ntinshobora gukomeza', 'ndi na ibibazo',
    'ibibazo byinshi', 'ndi na ibibazo byinshi',
  ]

  // ── Anger / frustration ──────────────────────────────────────────────────
  const angerKeywords = [
    // English
    'angry', 'anger', 'furious', 'rage', 'frustrated', 'frustration',
    'hate', 'irritated', 'livid', 'explode',
    // Kinyarwanda
    'uburakari', 'umujinya', 'ndi na uburakari', 'ndi na umujinya',
    'ndi na ishyari', 'ishyari', 'ndi na umujinya mwinshi',
    'ndi na uburakari bwinshi', 'ndi na umujinya ukomeye',
  ]

  // ── Priority order: most severe first ────────────────────────────────────
  if (abuseKeywords.some(k => lower.includes(k)))        return { tag: 'abuse',        severity: 'high'   }
  if (crisisKeywords.some(k => lower.includes(k)))       return { tag: 'crisis',       severity: 'high'   }
  if (hopelessnessKeywords.some(k => lower.includes(k))) return { tag: 'hopelessness', severity: 'high'   }
  if (traumaKeywords.some(k => lower.includes(k)))       return { tag: 'trauma',       severity: 'medium' }
  if (sadnessKeywords.some(k => lower.includes(k)))      return { tag: 'sadness',      severity: 'medium' }
  if (anxietyKeywords.some(k => lower.includes(k)))      return { tag: 'anxiety',      severity: 'low'    }
  if (stressKeywords.some(k => lower.includes(k)))       return { tag: 'stress',       severity: 'low'    }
  if (angerKeywords.some(k => lower.includes(k)))        return { tag: 'anger',        severity: 'low'    }

  const positiveKeywords = [
    // English
    'happy', 'better', 'good', 'great', 'thank', 'helped', 'grateful',
    // Kinyarwanda
    'ibyishimo', 'murakoze', 'bifasha', 'nishimye', 'umunezero',
    'nishimye cyane', 'nishimye cane', 'nishimye muri make',
    'nishimye ko', 'nishimye kuko', 'nishimye kubera',
  ]
  if (positiveKeywords.some(k => lower.includes(k))) return { tag: 'positive', severity: 'low' }

  return { tag: 'neutral', severity: 'low' }
}

// ── Emotion display helpers ───────────────────────────────────────────────
export function getEmotionColor(emotion: string): string {
  const colors: Record<string, string> = {
    crisis:       '#ef4444',
    abuse:        '#dc2626',
    hopelessness: '#f97316',
    trauma:       '#c084fc',
    sadness:      '#60a5fa',
    anxiety:      '#facc15',
    stress:       '#fb923c',
    anger:        '#f87171',
    positive:     '#4ade80',
    neutral:      '#a78bfa',
  }
  return colors[emotion] ?? '#a78bfa'
}

export function getEmotionLabel(emotion: string, lang: 'en' | 'rw' | 'mixed' = 'en'): string {
  const labels: Record<string, { en: string; rw: string }> = {
    crisis:       { en: 'Crisis',       rw: 'Ikibazo gikomeye'  },
    abuse:        { en: 'Abuse',        rw: 'Guhohoterwa'       },
    hopelessness: { en: 'Hopelessness', rw: 'Kwiheba'           },
    trauma:       { en: 'Trauma',       rw: 'Ihungabana'        },
    sadness:      { en: 'Sadness',      rw: 'Agahinda'          },
    anxiety:      { en: 'Anxiety',      rw: 'Ubwoba'            },
    stress:       { en: 'Stress',       rw: 'Umunaniro'         },
    anger:        { en: 'Frustration',  rw: 'Uburakari'         },
    positive:     { en: 'Positive',     rw: 'Ibyishimo'         },
    neutral:      { en: 'Neutral',      rw: 'Bisanzwe'          },
  }
  const entry = labels[emotion]
  if (!entry) return emotion
  return lang === 'rw' ? entry.rw : entry.en
}
