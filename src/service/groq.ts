import { API_BASE_URL } from './api/client'

// Groq is called through our backend (/api/ai/chat). The API key and system
// prompt live on the server only — never put provider keys in VITE_ env vars.

// ── Chat session type ─────────────────────────────────────────────────────
export interface ChatSession {
  history: Array<{ role: 'user' | 'assistant'; content: string }>
}

export function createChatSession(): ChatSession {
  return { history: [] }
}

// ── sendMessage ───────────────────────────────────────────────────────────
const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

export async function sendMessage(
  session: ChatSession,
  userMessage: string,
  lang: 'en' | 'rw' = 'en',
  retries = 1
): Promise<string> {
  session.history.push({ role: 'user', content: userMessage })

  let res: Response
  try {
    res = await fetch(`${API_BASE_URL}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, messages: session.history.slice(-40) }),
    })
  } catch (error) {
    session.history.pop()
    console.error('AI request failed:', error)
    throw new Error('NETWORK_ERROR')
  }

  const data = await res.json().catch(() => ({} as { reply?: string; error?: string; retryAfter?: number }))

  if (res.ok) {
    const reply = data.reply ?? ''
    session.history.push({ role: 'assistant', content: reply })
    return reply
  }

  session.history.pop()
  if (data.error === 'API_KEY_INVALID' || data.error === 'AI_NOT_CONFIGURED') {
    throw new Error('API_KEY_INVALID')
  }
  if (res.status === 429) {
    const delaySec = data.retryAfter ?? 60
    if (retries > 0 && delaySec <= 60) {
      await sleep(delaySec * 1000)
      return sendMessage(session, userMessage, lang, retries - 1)
    }
    throw new Error(`RATE_LIMITED:${delaySec}`)
  }
  throw new Error('NETWORK_ERROR')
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
