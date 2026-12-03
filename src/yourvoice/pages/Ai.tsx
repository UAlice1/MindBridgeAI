import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { FiMic, FiSend, FiSquare, FiVolume2, FiVolumeX } from 'react-icons/fi'
import Listener, { type ListenerMood } from '../components/Listener'
import { useApp } from '../lib/context'
import { replyFor, type Flag } from '../lib/demoReply'
import { conversationApi, reportApi } from '../../service/api'
import { smartAI } from '../../service/smartAI'

function Suggestion({ flag }: { flag: Flag }) {
  const { t, openHelp } = useApp()
  if (!flag) return null
  return (
    <div role="status" className={`rounded-2xl p-4 ${flag === 'danger' ? 'bg-rose-soft' : 'bg-sun-soft'}`}>
      <b>{flag === 'danger' ? t('Are you safe right now?', 'Ese ubu uratekanye?') : t('Isange One Stop Center can help', 'Isange One Stop Center ishobora kugufasha')}</b>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn-danger" onClick={openHelp}>{t('Urgent help', 'Ubutabazi')}</button>
        {flag === 'violence' && <Link className="btn-main" to="/app/report">{t('Report, if you want to', 'Tanga raporo niba ubishaka')}</Link>}
        <Link className="btn-line" to="/app/support">{t('Talk to a person', 'Vugana n’umuntu')}</Link>
      </div>
    </div>
  )
}

interface Msg { me: boolean; text: string; flag?: Flag }

export function Chat() {
  const { t, lang, alias } = useApp()
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [conversationHistory, setConversationHistory] = useState<Array<{role: 'user' | 'assistant', content: string}>>([])
  const end = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  const initialized = useRef(false)
  
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [msgs, busy])
  useEffect(() => () => window.clearTimeout(timer.current), [])
  
  // Initialize conversation and add greeting
  useEffect(() => {
    if (initialized.current) return
    initialized.current = true
    
    
    const initConversation = async () => {
      try {
        // Create conversation in backend
        const conversation = await conversationApi.create({
          userId: alias,
          mode: 'TEXT',
          language: lang === 'en' ? 'EN' : 'RW',
        })
        setConversationId(conversation.id)
        
        // Add AI greeting
        const greeting = smartAI.getGreeting(lang === 'en' ? 'en' : 'rw')
        setMsgs([{ me: false, text: greeting }])
        setConversationHistory([{ role: 'assistant', content: greeting }])
        
        // Save greeting to backend
        await conversationApi.addMessage(conversation.id, {
          role: 'AI',
          content: greeting,
          language: lang === 'en' ? 'EN' : 'RW',
        })
      } catch (error) {
        console.error('Failed to initialize conversation:', error)
        // Fallback to local mode if backend fails
        const greeting = t('Hello! I\'m here to support you. How are you feeling today?', 'Muraho! Ndi hano kukugira inkunga. Ese wumva ute uyu munsi?')
        setMsgs([{ me: false, text: greeting }])
      }
    }
    
    initConversation()
  }, [alias, lang, t])

  const detectCrisis = (content: string): { flag: Flag; shouldReport: boolean } => {
    const lower = content.toLowerCase()
    
    // Suicide/self-harm - URGENT mandatory reporting
    const crisisKeywords = ['suicide', 'kill myself', 'end my life', 'want to die', 'hurt myself', 'cut myself', 'overdose']
    if (crisisKeywords.some(kw => lower.includes(kw))) {
      return { flag: 'danger', shouldReport: true }
    }
    
    // GBV/Violence - Report automatically for severe cases
    const violenceKeywords = ['rape', 'raped', 'sexual assault', 'beaten', 'abuse']
    if (violenceKeywords.some(kw => lower.includes(kw))) {
      return { flag: 'violence', shouldReport: true }
    }
    
    return { flag: null, shouldReport: false }
  }

  const send = async (raw: string) => {
    const value = raw.trim()
    if (!value || busy) return
    
    // Add user message
    setMsgs(m => [...m, { me: true, text: value }])
    setText('')
    setBusy(true)
    
    // Save user message to backend
    if (conversationId) {
      try {
        await conversationApi.addMessage(conversationId, {
          role: 'USER',
          content: value,
          language: lang === 'en' ? 'EN' : 'RW',
        })
      } catch (error) {
        console.error('Failed to save user message:', error)
      }
    }
    
    // Update conversation history for AI
    const updatedHistory: Array<{role: 'user' | 'assistant', content: string}> = [
      ...conversationHistory,
      { role: 'user', content: value }
    ]
    setConversationHistory(updatedHistory)
    
    // Check for crisis
    const { flag, shouldReport } = detectCrisis(value)
    
    timer.current = window.setTimeout(async () => {
      let aiResponse = ''
      
      // Handle crisis situations
      if (shouldReport) {
        if (flag === 'danger') {
          aiResponse = t(
            "⚠️ I'm very concerned about your safety. Please know you're not alone.\n\n🆘 Rwanda Crisis Help:\n• Emergency: 112\n• Caraes Ndera: +250 788 386 200\n• Crisis Line: 3512\n\nI'm creating an urgent report to get you help.",
            "⚠️ Ndagushaka cyane umutekano wawe. Menya ko utari wenyine.\n\n🆘 Ubufasha bw'ihutirwa mu Rwanda:\n• Ihutirwa: 112\n• Caraes Ndera: +250 788 386 200\n• Telefoni y'ihutirwa: 3512\n\nNdakora raporo y'ihutirwa kugirango ubafashe."
          )
          
          // Create crisis report automatically
          if (conversationId) {
            try {
              const report = await reportApi.create({
                userId: alias,
                caseType: 'CRISIS',
                riskLevel: 'URGENT',
                description: value,
                isAnonymous: true,
                conversationId,
              })
              aiResponse += t(
                `\n\n✅ Report ${report.reportId} created. Professionals are reviewing it now.`,
                `\n\n✅ Raporo ${report.reportId} yarakozwe. Inzobere zirayisuzuma.'`
              )
            } catch (error) {
              console.error('Failed to create crisis report:', error)
            }
          }
        } else if (flag === 'violence') {
          aiResponse = t(
            "⚠️ I'm so sorry this is happening to you. This is serious and you deserve help.\n\n📞 Rwanda GBV Help:\n• GBV Hotline: 3512\n• Isange Center: +250 788 386 200\n• Emergency: 112\n\nI'm creating a report so professionals can support you.",
            "⚠️ Ndababaje cyane ko ibyo bibagurira. Ibi ni bikomeye kandi ukwiye ubufasha.\n\n📞 Ubufasha bw'ihohoterwa rishingiye ku gitsina mu Rwanda:\n• Telefoni y'ihohoterwa: 3512\n• Ikigo Isange: +250 788 386 200\n• Ihutirwa: 112\n\nNdakora raporo kugirango inzobere zikufashe."
          )
          
          // Create GBV report
          if (conversationId) {
            try {
              const report = await reportApi.create({
                userId: alias,
                caseType: 'GBV',
                riskLevel: 'URGENT',
                description: value,
                isAnonymous: true,
                conversationId,
              })
              aiResponse += t(
                `\n\n✅ Report ${report.reportId} created securely.`,
                `\n\n✅ Raporo ${report.reportId} yarakozwe mu buryo bwizewe.`
              )
            } catch (error) {
              console.error('Failed to create GBV report:', error)
            }
          }
        }
      } else {
        // No crisis - get AI therapist response
        try {
          console.log('💬 Requesting AI response for:', value);
          aiResponse = await smartAI.generateResponse(
            updatedHistory, 
            conversationId || alias,
            lang === 'en' ? 'en' : 'rw'
          );
          console.log('✅ AI response received:', aiResponse.substring(0, 50) + '...');
        } catch (error) {
          console.error('❌ AI error:', error);
          // Fallback to demo responses if all AI fails
          const r = replyFor(value, lang, msgs.filter(m => m.me).length);
          aiResponse = r.text;
          console.log('⚠️ Using fallback demo response');
        }
      }
      
      // Add AI response
      setMsgs(m => [...m, { me: false, text: aiResponse, flag }])
      setBusy(false)
      
      // Update conversation history
      setConversationHistory(prev => [
        ...prev,
        { role: 'assistant', content: aiResponse }
      ])
      
      // Save AI response to backend
      if (conversationId) {
        try {
          await conversationApi.addMessage(conversationId, {
            role: 'AI',
            content: aiResponse,
            language: lang === 'en' ? 'EN' : 'RW',
          })
        } catch (error) {
          console.error('Failed to save AI message:', error)
        }
      }
    }, 900)
  }
  const starters = [t('I feel overwhelmed', 'Ndumva byandenze'), t('I can’t sleep', 'Sinshobora gusinzira'), t('Someone is hurting me (abuse)', 'Nkorerwa ihohoterwa')]
  return (
    <section className="flex h-[calc(100dvh-12rem)] min-h-[28rem] flex-col rounded-3xl bg-white shadow-lg">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line/20 px-5 py-3">
        <div><h1 className="h2">{t('AI chat', 'Andikira AI')}</h1><p className="text-sm text-soft">{t('This is an AI, not a licensed therapist.', 'Iyi ni AI, si umuvuzi wabyigiye.')}</p></div>
        <Link to="/app/listen" className="btn-line"><FiMic aria-hidden />{t('Switch to voice', 'Koresha ijwi')}</Link>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto p-5" aria-live="polite">
        {!msgs.length && (
          <div className="mx-auto max-w-md py-8 text-center">
            <p className="h2">{t('What is on your mind?', 'Ni iki kiri ku mutima wawe?')}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">{starters.map(s => <button key={s} className="btn-line" onClick={() => send(s)}>{s}</button>)}</div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`flex flex-col gap-2 ${m.me ? 'items-end' : 'items-start'}`}>
            <p className={`max-w-[85%] rounded-3xl px-5 py-3 break-words whitespace-pre-wrap ${m.me ? 'rounded-br-md bg-pine text-white' : 'rounded-bl-md bg-mist'}`}>{m.text}</p>
            {m.flag && <Suggestion flag={m.flag} />}
          </div>
        ))}
        {busy && <p className="text-soft">{t('Writing…', 'Irandika…')}</p>}
        <div ref={end} />
      </div>
      <form className="flex gap-2 border-t border-line/20 p-3" onSubmit={(e: FormEvent) => { e.preventDefault(); send(text) }}>
        <input aria-label={t('Your message', 'Ubutumwa bwawe')} className="field" value={text} onChange={e => setText(e.target.value)} placeholder={t('Write what you feel', 'Andika uko wiyumva')} autoComplete="off" />
        <button className="btn-main" disabled={busy || !text.trim()} aria-label={t('Send', 'Ohereza')}><FiSend aria-hidden /></button>
      </form>
    </section>
  )
}

// Minimal types for the browser speech API, which TypeScript's DOM library does not include.
interface Recognition {
  lang: string; interimResults: boolean; start(): void; stop(): void; abort(): void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
}
type SpeechWindow = Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }

export function Listen() {
  const { t, lang } = useApp()
  const [mood, setMood] = useState<ListenerMood>('idle')
  const [mouth, setMouth] = useState(0)
  const [caption, setCaption] = useState('')
  const [heard, setHeard] = useState('')
  const [flag, setFlag] = useState<Flag>(null)
  const [muted, setMuted] = useState(false)
  const [note, setNote] = useState('')
  const [consent, setConsent] = useState(false)
  const [askMic, setAskMic] = useState(false)
  const [text, setText] = useState('')
  const turn = useRef(0)
  const rec = useRef<Recognition | null>(null)
  const thinkTimer = useRef(0)
  const mouthTimer = useRef(0)
  const speakTimer = useRef(0)
  const session = useRef(0)

  const stopAll = useCallback(() => {
    session.current++
    window.clearTimeout(thinkTimer.current)
    window.clearTimeout(speakTimer.current)
    window.clearInterval(mouthTimer.current)
    rec.current?.abort()
    rec.current = null
    window.speechSynthesis?.cancel()
  }, [])
  useEffect(() => stopAll, [stopAll])

  const stop = () => { stopAll(); setMood('idle'); setMouth(0) }

  const speak = (line: string, f: Flag) => {
    const id = session.current
    setMood('speaking')
    let n = 0
    mouthTimer.current = window.setInterval(() => { n++; setMouth(0.15 + Math.abs(Math.sin(n * 1.7)) * 0.85) }, 110)
    const done = () => {
      if (id !== session.current) return
      window.clearInterval(mouthTimer.current)
      window.clearTimeout(speakTimer.current)
      setMouth(0)
      setMood(f ? 'caring' : 'idle')
    }
    const synth = window.speechSynthesis
    const voice = synth?.getVoices().find(v => v.lang.toLowerCase().startsWith(lang))
    // Without a matching voice, animate and show the caption instead of mispronouncing it.
    if (!muted && voice) {
      const u = new SpeechSynthesisUtterance(line)
      u.voice = voice
      u.lang = voice.lang
      u.rate = 0.92
      u.onend = done
      u.onerror = done
      synth.speak(u)
      speakTimer.current = window.setTimeout(done, 3000 + line.length * 100)
    } else {
      if (!muted) setNote(t('No voice for this language on this device, so the answer is shown as text.', 'Iki gikoresho nta jwi ry’uru rurimi gifite; igisubizo cyanditse.'))
      speakTimer.current = window.setTimeout(done, Math.max(2500, line.length * 55))
    }
  }

  const answer = async (said: string) => {
    const value = said.trim()
    if (!value) return
    stopAll()
    const id = session.current
    setHeard(value)
    setCaption('')
    setNote('')
    setMood('thinking')
    
    // Try to get real AI response
    try {
      console.log('🎤 Voice input:', value);
      const aiResponse = await smartAI.generateResponse(
        [{ role: 'user', content: value }],
        'voice-session',
        lang === 'en' ? 'en' : 'rw'
      );
      console.log('✅ Voice AI response:', aiResponse.substring(0, 50) + '...');
      setFlag(null)
      thinkTimer.current = window.setTimeout(() => {
        if (id !== session.current) return
        setCaption(aiResponse)
        speak(aiResponse, null)
      }, 900)
    } catch (error) {
      console.error('❌ AI error in voice mode:', error)
      // Fallback to demo responses if API fails
      const r = replyFor(value, lang, turn.current++)
      setFlag(r.flag)
      thinkTimer.current = window.setTimeout(() => {
        if (id !== session.current) return
        setCaption(r.text)
        speak(r.text, r.flag)
      }, 900)
    }
  }

  const listen = () => {
    const w = window as SpeechWindow
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition
    if (!Ctor) { setNote(t('This browser cannot hear speech. Please type below.', 'Iyi mushakisha ntishobora kumva ijwi. Andika hasi.')); return }
    stopAll()
    setNote('')
    const r = new Ctor()
    rec.current = r
    r.lang = lang === 'rw' ? 'rw-RW' : 'en-US'
    r.interimResults = false
    let got = false
    r.onresult = e => {
      if (rec.current !== r) return
      got = true
      answer(e.results[0][0].transcript)
    }
    r.onerror = () => { if (rec.current === r) setNote(t('I could not hear you. Check the microphone or type below.', 'Sinakumvise. Reba mikoro cyangwa wandike hasi.')) }
    r.onend = () => { if (rec.current === r && !got) { rec.current = null; setMood('idle') } }
    try { r.start(); setMood('listening') } catch { rec.current = null; setMood('idle') }
  }

  const active = mood === 'listening' || mood === 'thinking' || mood === 'speaking'
  const pressMic = () => {
    if (active) stop()
    else if (consent) listen()
    else setAskMic(true)
  }
  const label = {
    idle: t('Tap to talk', 'Kanda uvuge'), caring: t('Tap to talk', 'Kanda uvuge'),
    listening: t('I’m listening. Tap to stop', 'Ndakumva. Kanda uhagarike'),
    thinking: t('Thinking…', 'Ndatekereza…'), speaking: t('Tap to stop', 'Kanda uhagarike'),
  }[mood]
  return (
    <section className="card mx-auto max-w-3xl text-center">
      <div className="flex items-start justify-between gap-3 text-left">
        <div><h1 className="h2">{t('Talk to Amina', 'Vugana na Amina')}</h1><p className="text-sm text-soft">{t('A cartoon AI listener, not a licensed therapist.', 'Igishushanyo cya AI, si umuvuzi wabyigiye.')}</p></div>
        <button className="btn-line" aria-pressed={muted} aria-label={t('Mute voice', 'Cecekesha ijwi')} onClick={() => { stop(); setMuted(!muted) }}>{muted ? <FiVolumeX aria-hidden /> : <FiVolume2 aria-hidden />}</button>
      </div>
      <Listener mood={mood} mouth={mouth} className="mx-auto mt-2 h-72 sm:h-80" />
      <div aria-live="polite" className="mx-auto min-h-24 max-w-xl py-3">
        {heard && <p className="text-sm text-soft">{t('You said:', 'Wavuze:')} “{heard}”</p>}
        <p className="mt-1 text-lg font-semibold">{caption || (!heard && t('I have time for you. Where would you like to begin?', 'Mfite umwanya wawe. Urashaka guhera he?'))}</p>
        {note && <p className="mt-1 text-sm text-soft">{note}</p>}
      </div>
      <button onClick={pressMic} aria-label={label} className={`mx-auto grid size-20 place-items-center rounded-full text-3xl text-white ${mood === 'listening' ? 'pulse-ring bg-rose' : 'bg-pine hover:bg-pine-dark'}`}>{active ? <FiSquare aria-hidden /> : <FiMic aria-hidden />}</button>
      <p className="mt-2 font-bold">{label}</p>
      {askMic && (
        <div className="mx-auto mt-4 max-w-xl rounded-2xl bg-sun-soft p-4 text-left">
          <p>{t('Your browser may send your voice to its provider (for example Google) to turn it into text. Make sure nobody unsafe can hear you.', 'Mushakisha yawe ishobora kohereza ijwi ryawe ku bayikoze (nka Google) kugira ngo rihindurwe inyandiko. Banza urebe ko nta muntu ukubangamiye ukumva.')}</p>
          <div className="mt-3 flex flex-wrap gap-2"><button className="btn-main" onClick={() => { setConsent(true); setAskMic(false); listen() }}>{t('Use microphone', 'Koresha mikoro')}</button><button className="btn-line" onClick={() => setAskMic(false)}>{t('I’ll type', 'Ndandika')}</button></div>
        </div>
      )}
      {flag && <div className="mt-5 text-left"><Suggestion flag={flag} /></div>}
      <form className="mt-6 flex gap-2" onSubmit={e => { e.preventDefault(); answer(text); setText('') }}>
        <input className="field" aria-label={t('Type instead', 'Andika')} value={text} onChange={e => setText(e.target.value)} placeholder={t('Or type here', 'Cyangwa wandike hano')} autoComplete="off" />
        <button className="btn-main" disabled={!text.trim()} aria-label={t('Send', 'Ohereza')}><FiSend aria-hidden /></button>
      </form>
    </section>
  )
}
