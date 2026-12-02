import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiCheck, FiCopy, FiFileText, FiMessageCircle, FiMic, FiUsers } from 'react-icons/fi'
import { useApp } from '../lib/context'
import { newAlias, newRecoveryCode } from '../lib/identity'

export function Landing() {
  const { t } = useApp()
  const navigate = useNavigate()
  const [alias] = useState(() => newAlias())
  const [copied, setCopied] = useState(false)
  
  const copy = async () => {
    try { 
      await navigator.clipboard.writeText(alias)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { 
      setCopied(false) 
    }
  }
  
  const startingPoints = [
    t("I've been feeling stressed", 'Nabaye mu guhangayika'),
    t('I need someone to listen', 'Nkeneye umuntu unkumva'),
    t('I want to find support', 'Nshaka gushaka ubufasha'),
  ]
  
  return (
    <div className="mx-auto max-w-7xl">
      {/* Hero Section */}
      <section className="grid gap-8 px-4 py-12 lg:grid-cols-2 lg:gap-12 lg:py-16">
        {/* Left: Welcome Message */}
        <div className="flex flex-col justify-center space-y-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-soft">
            {t("You don't have to carry it alone", 'Ntugomba kubitwara wenyine')}
          </p>
          <h1 className="text-4xl font-bold leading-tight text-ink lg:text-5xl">
            {t('A space to be heard, at your own pace.', 'Ahantu ho kumvwa, ku buryo bwawe.')}
          </h1>
          <p className="text-lg text-soft">
            {t('Whatever is on your mind, you can start here. Take a breath. Choose what feels comfortable for you today.', 'Icyo ari cyo cyose kiri ku mutima wawe, urashobora gutangira hano. Humeka. Hitamo icyakunezesha uyu munsi.')}
          </p>
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => navigate('/join')}
              className="btn-main px-6 py-3 text-lg flex items-center gap-2"
            >
              {t('Start anonymously', 'Tangira wihishe')} 
              <span>→</span>
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="btn-line px-6 py-3 text-lg"
            >
              {t('I have my ID', 'Mfite ID yanjye')}
            </button>
          </div>
        </div>

        {/* Right: Your Space Card */}
        <div className="flex items-center justify-center">
          <div className="card w-full max-w-md space-y-6 p-8">
            <div className="flex size-12 items-center justify-center rounded-full bg-leaf">
              <svg className="size-6 text-pine" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            
            <div>
              <h2 className="text-xl font-bold text-ink">
                {t('Your space, your ID', 'Umwanya wawe, indangamuntu yawe')}
              </h2>
              <p className="text-sm text-soft">
                {t("No name or account is needed for this prototype.", 'Nta zina cyangwa konti bisabwa kuri prototype.')}
              </p>
            </div>
            
            <div className="rounded-xl bg-leaf p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-lg font-bold text-pine">{alias}</span>
                <button 
                  onClick={copy}
                  className="rounded-lg p-2 hover:bg-white transition-colors" 
                  title={t('Copy ID', 'Koporora ID')}
                >
                  {copied ? (
                    <FiCheck className="size-5 text-pine" />
                  ) : (
                    <FiCopy className="size-5 text-pine" />
                  )}
                </button>
              </div>
            </div>
            
            <p className="text-xs text-soft">
              {t("Save this ID somewhere private. It helps you recognize this browser's space, but it cannot restore data on another device.", "Bika iyi ID ahantu h'ibanga. Ikugufasha kumenyekanisha umwanya w'iyi mushakisha, ariko ntishobora kugarura amakuru ku kindi gikoresho.")}
            </p>
          </div>
        </div>
      </section>

      {/* How to Connect Section */}
      <section className="px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-ink">
            {t('How would you like to connect?', 'Wifuza guhuza gute?')}
          </h2>
          <p className="mt-2 text-soft">
            {t('There is no right way to begin.', 'Nta nzira ikwiye yo gutangira.')}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Text Chat */}
          <Link to="/app/chat" className="card group hover:border-pine hover:shadow-md transition-all">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-leaf">
                <FiMessageCircle className="size-6 text-pine" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-ink">
                  {t('Text Chat', 'Ikiganiro cyanditse')}
                </h3>
                <p className="mt-1 text-soft">
                  {t('Put your thoughts into words, one message at a time.', 'Shyira ibitekerezo byawe mu magambo, ubutumwa bumwe icyarimwe.')}
                </p>
                <span className="mt-3 inline-flex items-center text-pine font-semibold group-hover:underline">
                  {t('Open text chat', 'Fungura ikiganiro cyanditse')} →
                </span>
              </div>
            </div>
          </Link>

          {/* Voice Therapist */}
          <Link to="/app/listen" className="card group hover:border-pine hover:shadow-md transition-all">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sun-soft">
                <FiMic className="size-6 text-ink" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-ink">
                  {t('Voice Therapist', 'Vugana na AI')}
                </h3>
                <p className="mt-1 text-soft">
                  {t('Explore a gentle, voice-inspired session preview.', 'Gerageza ibiganiro bijyanye n\'ijwi.')}
                </p>
                <span className="mt-3 inline-flex items-center text-ink font-semibold group-hover:underline">
                  {t('Explore voice mode', 'Gerageza uburyo bw\'ijwi')} →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Not sure what to say */}
      <section className="px-4 py-8">
        <h3 className="text-xl font-bold text-ink">
          {t('Not sure what to say?', 'Utazi icyo uvuga?')}
        </h3>
        <p className="mt-2 text-soft">
          {t('Try one of these starting points.', 'Gerageza imwe muri izi ngingo.')}
        </p>
        
        <div className="mt-4 flex flex-wrap gap-3">
          {startingPoints.map((point, i) => (
            <button 
              key={i}
              onClick={() => navigate('/app/chat')}
              className="btn-line px-4 py-2 text-sm hover:bg-leaf transition-colors"
            >
              "{point}"
            </button>
          ))}
        </div>
      </section>

      {/* Support Beyond */}
      <section className="px-4 py-8">
        <div className="card bg-leaf p-8">
          <h3 className="text-2xl font-bold text-ink">
            {t('Need support beyond this space?', 'Urashaka ubufasha burenze aka kantu?')}
          </h3>
          <p className="mt-3 max-w-2xl text-soft">
            {t('Find trusted contacts and practical next steps in Rwanda, whenever you need them.', 'Shakisha abantu n\'inzira zikoreshwa mu Rwanda, igihe cyose ubishaka.')}
          </p>
          <Link to="/app/support" className="btn-main mt-5 inline-flex items-center gap-2">
            {t('See support options', 'Reba uburyo bwo kubufasha')} 
            <span>→</span>
          </Link>
        </div>
      </section>

      {/* Footer Note */}
      <footer className="border-t border-line px-4 py-8 text-center">
        <p className="text-sm text-soft">
          {t('Made with care for young people in Rwanda. This is a UI prototype, not a live care service.', 'Yakozwe n\'urukundo ku rubyiruko mu Rwanda. Iyi ni prototype, si serivisi nyayo.')}
        </p>
        <p className="mt-2 text-xs text-soft">© YVoice 2.0</p>
      </footer>
    </div>
  )
}

// Keep existing Join and Login components unchanged
export { Join, Login } from './PublicAuth'
export { StaffLogin } from './Public'
