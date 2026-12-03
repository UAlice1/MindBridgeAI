import { useState, useEffect } from 'react'
import { Box, HStack, Button } from '@chakra-ui/react'
import { AnimatePresence } from 'framer-motion'
import Sidebar from './components/Sidebar'
import HomeScreen from './components/HomeScreen'
import ChatScreen from './components/ChatScreen'
import AvatarChatScreen from './components/AvatarChatScreen'
import ProfessionalDashboard from './components/ProfessionalDashboard'
import DashboardLogin from './components/DashboardLogin'
import SubmissionReport from './components/SubmissionReport'
// 🔗 Integrated components with backend saving
import { IntegratedChatScreen } from './components/IntegratedChatScreen'
import { IntegratedReportForm } from './components/IntegratedReportForm'
import { IntegratedDashboard } from './components/IntegratedDashboard'
import { AnonymousLogin } from './components/AnonymousLogin'
import { UserHistory } from './components/UserHistory'
import Footer from './components/Footer'

type Screen = 'login' | 'history' | 'home' | 'chat' | 'avatar-chat' | 'dashboard' | 'submission-report'
type ChatMode = 'text' | 'avatar'

export default function App() {
  const [screen, setScreen]             = useState<Screen>('login')
  const [language, setLanguage]         = useState<'en' | 'rw'>('en')
  const [sidebarOpen, setSidebarOpen]   = useState(false)
  const [sessionCount, setSessionCount] = useState(1)
  const [initialMessage, setInitialMessage] = useState<string | undefined>()
  const [showLogin, setShowLogin]       = useState(false)
  const [chatMode, setChatMode]         = useState<ChatMode>('text')
  const [anonymousHash, setAnonymousHash] = useState<string>('')
  const [userId, setUserId] = useState<string>('')
  const [userData, setUserData] = useState<any>(null)

  // Check for existing session on mount and auto-login
  useEffect(() => {
    const savedHash = localStorage.getItem('anonymousHash')
    if (savedHash && !userData) {
      // Auto-login with saved hash
      console.log('🔐 Auto-logging in with saved hash:', savedHash)
      
      // Call the login API
      import('./service/api/auth.api').then(({ authApi }) => {
        authApi.login(savedHash)
          .then((data) => {
            console.log('✅ Auto-login successful')
            handleLoginSuccess(data)
          })
          .catch((error) => {
            console.warn('Auto-login failed, showing login screen:', error)
            // Clear invalid hash
            localStorage.removeItem('anonymousHash')
            setScreen('login')
          })
      })
    }
  }, [])

  const handleLoginSuccess = (data: any) => {
    setUserData(data)
    setUserId(data.user.id)
    setAnonymousHash(data.user.anonymousHash)
    localStorage.setItem('anonymousHash', data.user.anonymousHash)
    setScreen('history')
  }

  const handleLogout = () => {
    setUserData(null)
    setUserId('')
    setAnonymousHash('')
    localStorage.removeItem('anonymousHash')
    setScreen('login')
  }

  const handleStartChat = (text: string, mode: ChatMode = 'text') => {
    setInitialMessage(text)
    setChatMode(mode)
    setScreen(mode === 'avatar' ? 'avatar-chat' : 'chat')
    setSidebarOpen(false)
  }

  const handleNewChat = () => {
    setSessionCount((prev) => prev + 1)
    setInitialMessage(undefined)
    setScreen('history')
    setSidebarOpen(false)
    setChatMode('text')
  }

  // Called when user clicks "Professional Dashboard" — show login first
  const handleOpenDashboard = () => {
    setSidebarOpen(false)
    setShowLogin(true)
  }

  // Called after professional dashboard login
  const handleDashboardLoginSuccess = () => {
    setShowLogin(false)
    setScreen('dashboard')
  }

  const handleCloseDashboard = () => {
    setScreen('home')
  }

  const handleOpenSubmissionReport = () => {
    setSidebarOpen(false)
    setScreen('submission-report')
  }

  const handleCloseSubmissionReport = () => {
    setScreen('home')
  }

  // Not logged in - show login
  if (!userData || screen === 'login') {
    return <AnonymousLogin onLoginSuccess={handleLoginSuccess} />
  }

  return (
    <HStack spacing={0} h="100vh" w="100vw" bg="#ffffff" overflow="hidden" align="stretch">

      {/* Sidebar — hidden on dashboard and submission report screens */}
      {screen !== 'dashboard' && screen !== 'submission-report' && screen !== 'history' && (
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onNewChat={handleNewChat}
          onOpenDashboard={handleOpenDashboard}
          onOpenSubmissionReport={handleOpenSubmissionReport}
          language={language}
          anonymousHash={anonymousHash}
        />
      )}

      {/* Main content with footer */}
      <Box flex={1} h="100%" overflow="auto" display="flex" flexDirection="column">
        <Box flex={1} overflow="auto">
          <AnimatePresence mode="wait">
            {screen === 'history' ? (
              <UserHistory
                key="history"
                anonymousHash={anonymousHash}
                onLogout={handleLogout}
                onStartChat={() => setScreen('home')}
              />
            ) : screen === 'home' ? (
              <HomeScreen
                key="home"
                language={language}
                onLanguageChange={setLanguage}
                onSend={handleStartChat}
                onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                onOpenDashboard={handleOpenDashboard}
                onOpenSubmissionReport={handleOpenSubmissionReport}
                anonymousHash={anonymousHash}
              />
            ) : screen === 'chat' ? (
              chatMode === 'text' ? (
                <IntegratedChatScreen
                  key={`chat-${sessionCount}`}
                  userId={userId}
                  anonymousHash={anonymousHash}
                  onBack={handleNewChat}
                />
              ) : (
                <ChatScreen
                  key={`chat-${sessionCount}`}
                  language={language}
                  initialMessage={initialMessage}
                  onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                  onNewChat={handleNewChat}
                />
              )
            ) : screen === 'avatar-chat' ? (
              <AvatarChatScreen
                key={`avatar-chat-${sessionCount}`}
                language={language}
                initialMessage={initialMessage}
                onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                onNewChat={handleNewChat}
              />
            ) : screen === 'submission-report' ? (
              <IntegratedReportForm
                key="submission-report"
                userId={userId}
                onSuccess={(reportId) => {
                  console.log('Report submitted:', reportId);
                  handleCloseSubmissionReport();
                }}
                onCancel={handleCloseSubmissionReport}
              />
            ) : (
              <Box>
                <Button 
                  onClick={handleCloseDashboard} 
                  position="absolute" 
                  top={4} 
                  left={4}
                  variant="outline"
                >
                  ← Back
                </Button>
                <IntegratedDashboard
                  key="dashboard"
                />
              </Box>
            )}
          </AnimatePresence>
        </Box>
        
        {/* Footer - shown on all screens except chat and dashboard */}
        {screen !== 'chat' && screen !== 'avatar-chat' && screen !== 'dashboard' && (
          <Footer />
        )}
      </Box>

      {/* Login gate — shown before professional dashboard is revealed */}
      <DashboardLogin
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSuccess={handleDashboardLoginSuccess}
        language={language}
      />

    </HStack>
  )
}
