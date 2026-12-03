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
      <footer className="mt-16 bg-white border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-6 py-16">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">YourVoice</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-[280px]">
                {t('A safe space for mental health support in Rwanda. Connecting you with professional help and resources when you need them most.', 
                   'Ahantu hizewe ho kubona ubufasha bw\'ubuzima bwo mu mutwe mu Rwanda. Tugufasha kubona inzobere n\'ibikoresho igihe ubikeneye.')}
              </p>
              <a href="#" className="text-sm text-[#e8b44f] hover:text-[#d4a03e] font-medium transition-colors">
                {t('read more', 'soma ibindi')} →
              </a>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-6">
                {t('CATEGORIES', 'IBYICIRO')}
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/app/chat" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    {t('Mental Health Support', 'Ubufasha bw\'ubuzima bwo mu mutwe')}
                  </Link>
                </li>
                <li>
                  <Link to="/app/support" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    {t('Crisis Resources', 'Ibikoresho by\'ubutabazi')}
                  </Link>
                </li>
                <li>
                  <Link to="/app/support" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    {t('Professional Help', 'Ubufasha bw\'inzobere')}
                  </Link>
                </li>
                <li>
                  <Link to="/app/partners" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    {t('Community Support', 'Ubufasha bw\'abaturage')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Tag Cloud */}
            <div>
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-6">
                {t('TAG CLOUD', 'AMAGAMBO')}
              </h4>
              <div className="flex flex-wrap gap-2">
                <button className="px-4 py-2 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 uppercase transition-all">
                  {t('SUPPORT', 'UBUFASHA')}
                </button>
                <button className="px-4 py-2 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 uppercase transition-all">
                  {t('THERAPY', 'UBUVUZI')}
                </button>
                <button className="px-4 py-2 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 uppercase transition-all">
                  {t('WELLNESS', 'UBUZIMA')}
                </button>
                <button className="px-4 py-2 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 uppercase transition-all">
                  {t('COUNSELING', 'INAMA')}
                </button>
                <button className="px-4 py-2 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 uppercase transition-all">
                  {t('HELP', 'INKUNGA')}
                </button>
              </div>
            </div>

            {/* Subscribe */}
            <div>
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-6">
                {t('SUBSCRIBE', 'IYANDIKISHE')}
              </h4>
              <div className="flex mb-8">
                <input
                  type="email"
                  placeholder={t('Enter email address', 'Injira imeri yawe')}
                  className="flex-1 px-4 py-3 text-sm bg-gray-100 text-gray-900 placeholder-gray-500 border-none focus:outline-none focus:bg-gray-200"
                />
                <button className="px-8 py-3 bg-[#e8b44f] text-white text-lg font-bold hover:bg-[#d4a03e] transition-colors">
                  →
                </button>
              </div>

              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4">
                {t('FOLLOW US', 'DUKORANE')}
              </h4>
              <div className="flex gap-3">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/></svg>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-200 pt-8 flex flex-wrap justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              {t('Copyright ©2024 All rights reserved | This template is made with ♥ by YourVoice.rw', 
                 'Uburenganzira ©2024 Byose birabitswe | Byakozwe n\'urukundo na YourVoice.rw')}
            </p>
            <nav className="flex gap-8">
              <Link to="/terms" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                {t('Terms', 'Amabwiriza')}
              </Link>
              <Link to="/privacy" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                {t('Privacy', 'Ibanga')}
              </Link>
              <Link to="/compliance" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                {t('Compliances', 'Amategeko')}
              </Link>
            </nav>
          </div>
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
