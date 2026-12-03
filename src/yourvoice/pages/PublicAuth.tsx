import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiCheck, FiCopy } from 'react-icons/fi'
import { useApp } from '../lib/context'
import { 
  getOrCreateAnonymousUser, 
  getCurrentAnonymousUser,
  saveSecurityAnswers,
  recoverHashWithSecurityAnswers 
} from '../../service/anonymousAuth'

export function Join() {
  const { t, setAlias } = useApp()
  const nav = useNavigate()
  const [generatedHash, setGeneratedHash] = useState('')
  const [step, setStep] = useState<'questions' | 'show-id'>('questions')
  
  // Security questions
  const [favoriteColor, setFavoriteColor] = useState('')
  const [closeFriend, setCloseFriend] = useState('')
  const [birthYear, setBirthYear] = useState('')
  
  // After ID generation
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)
  
  const handleSetupSecurity = () => {
    if (!favoriteColor || !closeFriend || !birthYear) {
      return
    }
    
    // Generate new hash
    localStorage.removeItem('yourvoice_anonymous_hash')
    const newUser = getOrCreateAnonymousUser()
    
    // Save security answers
    saveSecurityAnswers(newUser.hash, {
      favoriteColor,
      closeFriend,
      birthYear
    })
    
    setGeneratedHash(newUser.hash)
    setAlias(newUser.hash)
    setStep('show-id')
  }
  
  const copy = async () => {
    try { 
      await navigator.clipboard.writeText(generatedHash)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { 
      setCopied(false) 
    }
  }
  
  const handleContinue = () => {
    const user = getCurrentAnonymousUser()
    if (user) {
      localStorage.setItem('yourvoice_anonymous_hash', JSON.stringify(user))
      nav('/app')
    }
  }
  
  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      {step === 'questions' ? (
        <div className="card">
          <h1 className="h1">{t('Create your anonymous account', 'Fungura konti yawe yihishe')}</h1>
          <p className="mt-2 text-soft">
            {t('Answer these 3 security questions to recover your ID if you forget it', 'Subiza ibibazo 3 kugira ngo ugarure ID yawe uyitaye')}
          </p>
          
          <div className="mt-6 space-y-5">
            {/* Question 1: Favorite Color */}
            <div>
              <label className="label" htmlFor="color">
                1. {t('What is your favorite color?', 'Ni irihe bara ukunda?')}
              </label>
              <input
                id="color"
                type="text"
                className="field"
                value={favoriteColor}
                onChange={e => setFavoriteColor(e.target.value)}
                placeholder={t('e.g., Blue, Red, Green', 'urugero: Ubururu, Umutuku, Icyatsi')}
                autoComplete="off"
              />
            </div>
            
            {/* Question 2: Close Friend */}
            <div>
              <label className="label" htmlFor="friend">
                2. {t('Name of a close friend or family member?', 'Izina ry\'incuti cyangwa umuryango?')}
              </label>
              <input
                id="friend"
                type="text"
                className="field"
                value={closeFriend}
                onChange={e => setCloseFriend(e.target.value)}
                placeholder={t('First name only', 'Izina ryambere gusa')}
                autoComplete="off"
              />
            </div>
            
            {/* Question 3: Birth Year */}
            <div>
              <label className="label" htmlFor="year">
                3. {t('What is your birth year?', 'Ni uwuhe mwaka wavukiyemo?')}
              </label>
              <input
                id="year"
                type="text"
                className="field"
                value={birthYear}
                onChange={e => setBirthYear(e.target.value)}
                placeholder={t('e.g., 1995, 2000, 2005', 'urugero: 1995, 2000, 2005')}
                maxLength={4}
                autoComplete="off"
              />
            </div>
          </div>
          
          <div className="mt-6 rounded-2xl bg-sun-soft p-4">
            <p className="text-sm font-semibold text-ink">
              ⚠️ {t('Important:', 'Ngombwa:')}
            </p>
            <p className="mt-2 text-sm text-soft">
              {t('Remember your answers exactly as you type them. They will help you recover your ID if you lose it.', 'Wibuke ibisubizo nkuko ubyanditse. Bizagufasha kugarura ID yawe uyitaye.')}
            </p>
          </div>
          
          <button 
            className="btn-main mt-6 w-full" 
            disabled={!favoriteColor || !closeFriend || !birthYear || birthYear.length !== 4}
            onClick={handleSetupSecurity}
          >
            {t('Create Account', 'Fungura Konti')}
          </button>
          
          <p className="mt-4 text-center text-sm text-soft">
            {t('Already have an ID?', 'Usanzwe ufite ID?')} {' '}
            <Link to="/login" className="font-semibold text-pine underline">
              {t('Login here', 'Injira hano')}
            </Link>
          </p>
        </div>
      ) : (
        <div className="card">
          <div className="text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-leaf">
              <FiCheck className="size-8 text-pine" />
            </div>
            <h1 className="h1 mt-4">{t('Your anonymous ID', 'ID yawe yihishe')}</h1>
            <p className="mt-2 text-soft">
              {t('Save this ID to access your conversations later', 'Bika iyi ID kugira ngo ugarure ibiganiro byawe nyuma')}
            </p>
          </div>
          
          <div className="mt-6 rounded-2xl bg-sun-soft p-5">
            <p className="text-center font-mono text-2xl font-bold text-pine break-all">
              {generatedHash}
            </p>
          </div>
          
          <button className="btn-line mt-3 w-full" onClick={copy}>
            {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
            {copied ? t('Copied!', 'Byakoporowe!') : t('Copy ID', 'Koporora ID')}
          </button>
          
          <div className="mt-6 rounded-2xl bg-leaf p-4">
            <p className="text-sm font-semibold text-pine">
              💡 {t('Recovery Options:', 'Uburyo bwo kugarura:')}
            </p>
            <ul className="mt-2 space-y-1 text-sm text-soft">
              <li>• {t('Write this ID on paper and keep it safe', 'Andika iyi ID ku rupapuro uyibike neza')}</li>
              <li>• {t('If you lose it, use your security answers to recover', 'Uyitakaye, koresha ibisubizo byawe kuyigarura')}</li>
              <li>• {t('Keep your answers private and secure', 'Bika ibisubizo byawe mu banga')}</li>
            </ul>
          </div>
          
          <label className="mt-6 flex items-center gap-3 font-semibold">
            <input 
              type="checkbox" 
              className="size-5 accent-pine" 
              checked={saved} 
              onChange={e => setSaved(e.target.checked)} 
            />
            {t('I have saved my ID', 'Nabitse ID yanjye')}
          </label>
          
          <button 
            className="btn-main mt-5 w-full" 
            disabled={!saved} 
            onClick={handleContinue}
          >
            {t('Continue', 'Komeza')}
          </button>
        </div>
      )}
    </div>
  )
}

export function Login() {
  const { t, setAlias } = useApp()
  const nav = useNavigate()
  const [mode, setMode] = useState<'login' | 'recover'>('login')
  
  // Login mode
  const [hashInput, setHashInput] = useState('')
  const [error, setError] = useState('')
  const [userInfo, setUserInfo] = useState<any>(null)
  
  // Recovery mode
  const [recoveryColor, setRecoveryColor] = useState('')
  const [recoveryFriend, setRecoveryFriend] = useState('')
  const [recoveryYear, setRecoveryYear] = useState('')
  const [recoveryError, setRecoveryError] = useState('')
  const [recoveredHash, setRecoveredHash] = useState('')
  
  const handleVerify = () => {
    const trimmed = hashInput.trim()
    
    if (!trimmed || trimmed.length < 5) {
      setError(t('ID must be at least 5 characters', 'ID igomba kuba nibura inyuguti 5'))
      return
    }
    
    // Check if this hash exists in localStorage
    try {
      const stored = localStorage.getItem('yourvoice_anonymous_hash')
      if (stored) {
        const user = JSON.parse(stored)
        if (user.hash === trimmed) {
          setUserInfo({
            hash: user.hash,
            createdAt: user.createdAt,
            conversationCount: user.conversationCount || 0
          })
          setError('')
          return
        }
      }
      
      // Hash not found - will create new account
      setUserInfo({
        hash: trimmed,
        isNew: true,
        conversationCount: 0
      })
      setError('')
    } catch (err) {
      setError(t('Could not verify ID', 'Ntidushobora kwemeza ID'))
    }
  }
  
  const handleLogin = () => {
    const trimmed = hashInput.trim()
    
    if (!trimmed || trimmed.length < 5) {
      setError(t('Please enter your ID', 'Injiza ID yawe'))
      return
    }
    
    try {
      // Check if existing user
      const stored = localStorage.getItem('yourvoice_anonymous_hash')
      if (stored) {
        const user = JSON.parse(stored)
        if (user.hash === trimmed) {
          // Existing user - restore their session
          user.lastActive = new Date()
          localStorage.setItem('yourvoice_anonymous_hash', JSON.stringify(user))
          setAlias(user.hash)
          nav('/app')
          return
        }
      }
      
      // New user with this hash
      const newUser = {
        hash: trimmed,
        createdAt: new Date(),
        lastActive: new Date(),
        conversationCount: 0
      }
      localStorage.setItem('yourvoice_anonymous_hash', JSON.stringify(newUser))
      setAlias(trimmed)
      nav('/app')
    } catch (err) {
      setError(t('Login failed. Please try again.', 'Kwinjira byanze. Ongera ugerageze.'))
    }
  }
  
  const handleRecover = () => {
    if (!recoveryColor || !recoveryFriend || !recoveryYear) {
      setRecoveryError(t('Please answer all security questions', 'Subiza ibibazo byose'))
      return
    }
    
    const recoveredId = recoverHashWithSecurityAnswers({
      favoriteColor: recoveryColor,
      closeFriend: recoveryFriend,
      birthYear: recoveryYear
    })
    
    if (recoveredId) {
      setRecoveredHash(recoveredId)
      setRecoveryError('')
    } else {
      setRecoveryError(t('Security answers do not match. Please try again.', 'Ibisubizo ntabwo bihuye. Ongera ugerageze.'))
    }
  }
  
  const handleUseRecovered = () => {
    if (recoveredHash) {
      setHashInput(recoveredHash)
      setMode('login')
      setRecoveredHash('')
      // Auto-verify
      setTimeout(() => {
        const stored = localStorage.getItem('yourvoice_anonymous_hash')
        if (stored) {
          const user = JSON.parse(stored)
          if (user.hash === recoveredHash) {
            setUserInfo({
              hash: user.hash,
              createdAt: user.createdAt,
              conversationCount: user.conversationCount || 0
            })
          }
        }
      }, 100)
    }
  }
  
  if (mode === 'recover') {
    return (
      <div className="card mx-auto mt-6 max-w-xl max-sm:mx-4">
        <h1 className="h1">{t('Recover your ID', 'Garura ID yawe')}</h1>
        <p className="mt-2 text-soft">
          {t('Answer your security questions to recover your anonymous ID', 'Subiza ibibazo byawe kugira ngo ugarure ID yawe')}
        </p>
        
        {recoveredHash ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-leaf p-5 text-center">
              <p className="font-semibold text-pine">
                ✅ {t('ID Recovered Successfully!', 'ID yagarutse neza!')}
              </p>
              <p className="mt-3 font-mono text-2xl font-bold text-pine break-all">
                {recoveredHash}
              </p>
            </div>
            
            <button 
              className="btn-main w-full" 
              onClick={handleUseRecovered}
            >
              {t('Use this ID to Login', 'Koresha iyi ID kwinjira')}
            </button>
            
            <button 
              className="btn-line w-full" 
              onClick={() => {
                setRecoveredHash('')
                setRecoveryColor('')
                setRecoveryFriend('')
                setRecoveryYear('')
              }}
            >
              {t('Try different answers', 'Gerageza ibisubizo bitandukanye')}
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 space-y-5">
              <div>
                <label className="label" htmlFor="recover-color">
                  1. {t('What is your favorite color?', 'Ni irihe bara ukunda?')}
                </label>
                <input
                  id="recover-color"
                  type="text"
                  className="field"
                  value={recoveryColor}
                  onChange={e => {
                    setRecoveryColor(e.target.value)
                    setRecoveryError('')
                  }}
                  placeholder={t('Enter your answer', 'Injiza igisubizo cyawe')}
                  autoComplete="off"
                />
              </div>
              
              <div>
                <label className="label" htmlFor="recover-friend">
                  2. {t('Name of a close friend or family member?', 'Izina ry\'incuti cyangwa umuryango?')}
                </label>
                <input
                  id="recover-friend"
                  type="text"
                  className="field"
                  value={recoveryFriend}
                  onChange={e => {
                    setRecoveryFriend(e.target.value)
                    setRecoveryError('')
                  }}
                  placeholder={t('Enter your answer', 'Injiza igisubizo cyawe')}
                  autoComplete="off"
                />
              </div>
              
              <div>
                <label className="label" htmlFor="recover-year">
                  3. {t('What is your birth year?', 'Ni uwuhe mwaka wavukiyemo?')}
                </label>
                <input
                  id="recover-year"
                  type="text"
                  className="field"
                  value={recoveryYear}
                  onChange={e => {
                    setRecoveryYear(e.target.value)
                    setRecoveryError('')
                  }}
                  placeholder={t('e.g., 1995', 'urugero: 1995')}
                  maxLength={4}
                  autoComplete="off"
                />
              </div>
            </div>
            
            {recoveryError && (
              <div className="mt-4 rounded-lg bg-rose-soft p-3 text-rose text-sm">
                {recoveryError}
              </div>
            )}
            
            <div className="mt-6 rounded-lg bg-sun-soft p-4">
              <p className="text-sm">
                <strong>{t('Important:', 'Ngombwa:')}</strong>
              </p>
              <p className="mt-1 text-sm text-soft">
                {t('Enter your answers exactly as you typed them when creating your account.', 'Andika ibisubizo nkuko wabyanditse ukoze konti yawe.')}
              </p>
            </div>
            
            <button 
              className="btn-main mt-6 w-full" 
              disabled={!recoveryColor || !recoveryFriend || !recoveryYear}
              onClick={handleRecover}
            >
              {t('Recover my ID', 'Garura ID yanjye')}
            </button>
          </>
        )}
        
        <button 
          className="btn-line mt-3 w-full" 
          onClick={() => setMode('login')}
        >
          {t('Back to Login', 'Subira ku kwinjira')}
        </button>
      </div>
    )
  }
  
  return (
    <div className="card mx-auto mt-6 max-w-xl max-sm:mx-4">
      <h1 className="h1">{t('Welcome back', 'Murakaza neza')}</h1>
      <p className="mt-2 text-soft">
        {t('Enter your anonymous ID to continue your conversations', 'Injiza ID yawe yo kwinjira mu biganiro byawe')}
      </p>
      
      <label className="label mt-6" htmlFor="hash">
        {t('Your Anonymous ID', 'ID yawe yihishe')}
      </label>
      <input 
        id="hash" 
        className="field font-mono uppercase" 
        autoComplete="off" 
        value={hashInput} 
        onChange={e => {
          setHashInput(e.target.value)
          setError('')
          setUserInfo(null)
        }}
        placeholder="YV-XXXXXXXXXXXXX" 
      />
      <p className="mt-1 text-sm text-soft">
        {t('Example: YV-ABC123DEF456', 'Urugero: YV-ABC123DEF456')}
      </p>
      
      {error && (
        <div className="mt-4 rounded-lg bg-rose-soft p-3 text-rose">
          {error}
        </div>
      )}
      
      {userInfo && (
        <div className={`mt-4 rounded-lg p-4 ${userInfo.isNew ? 'bg-sun-soft' : 'bg-leaf'}`}>
          <p className="font-semibold">
            {userInfo.isNew 
              ? t('New ID - will create new account', 'ID nshya - bizafungura konti nshya')
              : t('Existing account found!', 'Konti yabonetse!')
            }
          </p>
          {!userInfo.isNew && (
            <p className="mt-1 text-sm text-soft">
              {t('Created:', 'Yakozwe:')} {new Date(userInfo.createdAt).toLocaleDateString()} • 
              {userInfo.conversationCount} {t('conversations', 'ibiganiro')}
            </p>
          )}
        </div>
      )}
      
      <div className="mt-5 flex gap-3">
        <button 
          className="btn-line flex-1" 
          onClick={handleVerify}
          disabled={!hashInput.trim() || hashInput.trim().length < 5}
        >
          {t('Verify ID', 'Emeza ID')}
        </button>
        <button 
          className="btn-main flex-1" 
          onClick={handleLogin}
          disabled={!hashInput.trim() || hashInput.trim().length < 5}
        >
          {t('Login', 'Injira')}
        </button>
      </div>
      
      <div className="mt-6 rounded-lg bg-mist p-4">
        <p className="text-sm font-semibold">
          {t('Forgot your ID?', 'Wibagiwe ID yawe?')}
        </p>
        <p className="mt-1 text-sm text-soft">
          {t('Use your security questions to recover it', 'Koresha ibibazo byawe kuyigarura')}
        </p>
        <button 
          className="btn-line mt-3 w-full" 
          onClick={() => setMode('recover')}
        >
          {t('Recover ID with Security Questions', 'Garura ID ukoresheje ibibazo')}
        </button>
      </div>
      
      <div className="mt-4 rounded-lg bg-leaf/50 p-4">
        <p className="text-sm">
          <strong>{t("Don't have an account?", 'Nta konti ufite?')}</strong>
        </p>
        <Link className="btn-main mt-3 w-full inline-block text-center" to="/join">
          {t('Create new account', 'Fungura konti nshya')}
        </Link>
      </div>
    </div>
  )
}
