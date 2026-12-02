import { useEffect, useRef, type ReactNode } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { FiActivity, FiFileText, FiHeart, FiHome, FiLogOut, FiMessageCircle, FiMic, FiPhone, FiSettings, FiUsers, FiGrid, FiShield, FiInbox } from 'react-icons/fi'
import { useApp } from '../lib/context'

// Leaves immediately and replaces this entry, so "back" does not return to this page.
const quickExit = () => window.location.replace('https://www.google.com')

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      {/* Icon: Head with heart + supporting hand */}
      <svg viewBox="0 0 120 120" className="size-12 shrink-0" aria-hidden="true">
        <g>
          {/* Head shape */}
          <path 
            d="M 40,25 Q 35,20 35,30 L 35,70 Q 35,85 45,92 L 60,98 L 70,92 Q 80,85 80,70 L 80,30 Q 80,20 75,25 Q 70,30 60,30 Q 50,30 40,25 Z" 
            fill="#0D5F4E"
          />
          {/* Heart symbol (white cutout) */}
          <path 
            d="M 52,50 C 52,46 54,44 56,44 C 58,44 60,46 60,50 C 60,46 62,44 64,44 C 66,44 68,46 68,50 C 68,58 60,66 60,66 C 60,66 52,58 52,50 Z" 
            fill="white"
          />
          {/* Supporting hand */}
          <path 
            d="M 30,85 Q 25,82 25,90 L 35,97 L 70,97 L 78,93 L 82,97 L 35,105 Q 28,100 30,85 Z" 
            fill="#F4B942"
          />
        </g>
      </svg>
      
      {/* Text logo */}
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-pine">YVoice</span>
        <span className="text-xs font-medium text-pine">Be Heard. Get Support. Live Better.</span>
      </div>
    </Link>
  )
}

function PreviewBar() {
  const { t } = useApp()
  return (
    <p className="bg-ink px-4 py-1.5 text-center text-sm text-white">
      {t('Design preview: sample data only. Nothing is sent to anyone.', 'Igerageza: amakuru ni ay’urugero. Nta kintu cyoherezwa.')}
    </p>
  )
}

function LangSwitch() {
  const { lang, setLang } = useApp()
  return (
    <div className="flex rounded-full bg-white p-0.5 text-sm font-bold shadow-md" role="group" aria-label="Language">
      {(['en', 'rw'] as const).map(l => (
        <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)} className={`rounded-full px-3 py-2 ${lang === l ? 'bg-pine text-white' : 'text-soft'}`}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

function SafetyButtons() {
  const { t, openHelp } = useApp()
  return (
    <div className="flex items-center gap-2">
      <button 
        className="flex items-center gap-2 rounded-lg bg-rose px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-rose/90" 
        onClick={openHelp}
      >
        <FiPhone aria-hidden className="size-4" />
        <span className="max-sm:sr-only">{t('Urgent help', 'Ubutabazi')}</span>
      </button>
      <button 
        className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-soft shadow-md transition-colors hover:text-pine" 
        onClick={quickExit} 
        title={t('Leave this site now', 'Va kuri uru rubuga')}
      >
        <FiLogOut aria-hidden className="size-4" />
        <span className="max-sm:sr-only">{t('Quick exit', 'Sohoka vuba')}</span>
      </button>
    </div>
  )
}

export function HelpDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useApp()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])
  const lines = [
    ['112', t('Police emergency: immediate danger', 'Polisi: uri mu kaga ako kanya')],
    ['3512', t('Gender-based violence', 'Ihohoterwa rishingiye ku gitsina')],
    ['116', t('Child helpline', 'Umurongo w’abana')],
  ]
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="help-title" className="m-auto w-[min(94vw,28rem)] rounded-3xl bg-white p-6 text-ink backdrop:bg-ink/60">
      <h2 id="help-title" className="h2">{t('Get help now', 'Saba ubufasha nonaha')}</h2>
      <p className="mt-1 text-soft">{t('Tap a number to call. Move to a safer place first if you can.', 'Kanda nimero uhamagare. Niba ubishoboye, banza ujye ahatekanye.')}</p>
      <div className="mt-4 grid gap-2">
        {lines.map(([n, d]) => (
          <a key={n} href={`tel:${n}`} className="flex items-center gap-4 rounded-2xl bg-rose-soft p-4 hover:bg-leaf">
            <span className="w-16 text-2xl font-extrabold text-rose">{n}</span><span className="font-semibold">{d}</span>
          </a>
        ))}
      </div>
      <button className="btn-line mt-4 w-full" onClick={onClose}>{t('Close', 'Funga')}</button>
    </dialog>
  )
}

export function PublicLayout() {
  const { t } = useApp()
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Logo />
          <LangSwitch />
        </div>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="mt-16 bg-white shadow-lg">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4 py-8 text-soft">
          <p className="max-w-md">{t('YourVoice supports, and does not replace, professional care.', 'YourVoice yunganira inzobere, ntizisimbura.')}</p>
          <nav className="flex flex-wrap gap-5 font-bold">
            <Link to="/partners">{t('Partners', 'Abafatanyabikorwa')}</Link>
            <Link to="/staff/login">{t('For professionals', 'Inzobere')}</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}

type Item = [to: string, label: string, icon: ReactNode]

function Shell({ items, end, foot, safety }: { items: Item[]; end: string; foot: ReactNode; safety: boolean }) {
  const { t, alias } = useApp()
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-1 max-lg:flex-col">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 border-r border-line bg-white max-lg:w-full lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
          {/* Logo */}
          <div className="px-6 py-5">
            <Logo />
          </div>
          
          {/* Navigation */}
          <nav aria-label={t('Main', 'Ibikubiyemo')} className="p-4 space-y-1">
            {items.map(([to, label, icon]) => (
              <NavLink 
                key={to} 
                to={to} 
                end={to === end} 
                className={({ isActive }) => 
                  `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-pine text-white' 
                      : 'text-soft hover:bg-leaf hover:text-ink'
                  }`
                }
              >
                <span className="text-lg">{icon}</span>
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
          
          {/* Bottom section */}
          <div className="mt-auto p-4">
            {/* Anonymous ID */}
            <div className="mb-4 rounded-lg bg-leaf p-3">
              <p className="text-xs font-medium text-soft">{t('Anonymous as', 'Izina ryihishe')}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-ink">{alias}</p>
            </div>
            
            {/* Language Switcher */}
            <div className="space-y-2">
              <LangSwitch />
            </div>
          </div>
        </aside>
        
        {/* Main Content */}
        <div className="min-w-0 flex-1 bg-white">
          <div className="px-6 py-4 lg:px-8">
            {safety && (
              <div className="flex justify-end">
                <SafetyButtons />
              </div>
            )}
            <main className="py-6">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AppLayout() {
  const { t, alias } = useApp()
  const items: Item[] = [
    ['/app', t('Home', 'Ahabanza'), <FiHome key="i" aria-hidden />],
    ['/app/chat', t('AI chat', 'Andikira AI'), <FiMessageCircle key="i" aria-hidden />],
    ['/app/listen', t('AI Therapist', 'Vugana na Amina'), <FiMic key="i" aria-hidden />],
    ['/app/support', t('Human support', 'Inzobere'), <FiUsers key="i" aria-hidden />],
    ['/app/reports', t('My reports', 'Raporo zanjye'), <FiInbox key="i" aria-hidden />],
    ['/app/partners', t('Partners', 'Abafatanyabikorwa'), <FiHeart key="i" aria-hidden />],
    ['/app/settings', t('Privacy', 'Ubuzima bwite'), <FiSettings key="i" aria-hidden />],
  ]
  return <Shell items={items} end="/app" safety foot={<p className="rounded-2xl bg-leaf p-4 text-sm text-soft">{t('Anonymous as', 'Izina ryihishe')}<br /><b className="text-base text-ink">{alias}</b></p>} />
}

export function StaffLayout() {
  const items: Item[] = [
    ['/staff', 'Requests', <FiInbox key="i" aria-hidden />],
    ['/staff/cases', 'Cases', <FiFileText key="i" aria-hidden />],
    ['/staff/messages', 'Messages', <FiMessageCircle key="i" aria-hidden />],
    ['/admin', 'Admin', <FiGrid key="i" aria-hidden />],
  ]
  return <Shell items={items} end="/staff" safety={false} foot={<p className="flex items-center gap-2 text-soft"><FiShield aria-hidden /> Staff area</p>} />
}
