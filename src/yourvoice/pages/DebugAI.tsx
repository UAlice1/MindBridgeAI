import { useState } from 'react'
import { smartAI } from '../../service/smartAI'
import { huggingFaceTherapist } from '../../service/huggingface'
import { createChatSession, sendMessage } from '../../service/groq'
import { API_BASE_URL } from '../../service/api/client'

export function DebugAI() {
  const [logs, setLogs] = useState<string[]>([])
  
  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${msg}`])
    console.log(msg)
  }

  const checkEnvVars = () => {
    addLog('=== Checking Environment Variables ===')
    addLog('API keys are server-side only; checking backend status...')
    fetch(`${API_BASE_URL}/ai/status`).then(r => r.json()).then(s => addLog(`Backend AI status: groq=${s.groq ? '✅' : '❌'} huggingface=${s.huggingface ? '✅' : '❌'}`)).catch(e => addLog('❌ Backend unreachable: ' + e.message))
    addLog(`HuggingFace configured: ${huggingFaceTherapist.isConfigured() ? '✅ YES' : '❌ NO'}`)
  }

  const testHuggingFace = async () => {
    addLog('=== Testing HuggingFace ===')
    try {
      const response = await huggingFaceTherapist.generateResponse([
        { role: 'user', content: 'I feel sad' }
      ])
      addLog('✅ HuggingFace Response: ' + response.substring(0, 100) + '...')
    } catch (error) {
      addLog('❌ HuggingFace Error: ' + (error as Error).message)
    }
  }

  const testGroq = async () => {
    addLog('=== Testing Groq ===')
    try {
      const session = createChatSession()
      const response = await sendMessage(session, 'I feel sad')
      addLog('✅ Groq Response: ' + response.substring(0, 100) + '...')
    } catch (error) {
      addLog('❌ Groq Error: ' + (error as Error).message)
    }
  }

  const testSmartAI = async () => {
    addLog('=== Testing Smart AI ===')
    try {
      const response = await smartAI.generateResponse([
        { role: 'user', content: 'My boyfriend broke up with me and I am heartbroken' }
      ], 'debug-session', 'en')
      addLog('✅ Smart AI Response: ' + response.substring(0, 100) + '...')
    } catch (error) {
      addLog('❌ Smart AI Error: ' + (error as Error).message)
    }
  }

  const testOffTopic = async () => {
    addLog('=== Testing Off-Topic Detection ===')
    try {
      const response = await smartAI.generateResponse([
        { role: 'user', content: 'How do I code in Python?' }
      ], 'debug-session', 'en')
      addLog('Response: ' + response)
    } catch (error) {
      addLog('❌ Error: ' + (error as Error).message)
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">🔧 AI Debug Panel</h1>
      
      <div className="space-x-2 mb-4">
        <button onClick={checkEnvVars} className="btn-main">Check Env Vars</button>
        <button onClick={testHuggingFace} className="btn-main">Test HuggingFace</button>
        <button onClick={testGroq} className="btn-main">Test Groq</button>
        <button onClick={testSmartAI} className="btn-main">Test Smart AI</button>
        <button onClick={testOffTopic} className="btn-line">Test Off-Topic</button>
        <button onClick={() => setLogs([])} className="btn-line">Clear</button>
      </div>

      <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm h-96 overflow-y-auto">
        {logs.length === 0 ? (
          <div className="text-gray-500">Click buttons above to test AI services...</div>
        ) : (
          logs.map((log, i) => <div key={i}>{log}</div>)
        )}
      </div>

      <div className="mt-4 p-4 bg-blue-50 rounded">
        <h2 className="font-bold mb-2">Instructions:</h2>
        <ol className="list-decimal ml-5 space-y-1">
          <li>Click "Check Env Vars" first to see if API keys are loaded</li>
          <li>Click "Test HuggingFace" to test HuggingFace API directly</li>
          <li>Click "Test Groq" to test Groq API directly</li>
          <li>Click "Test Smart AI" to test the full smart AI system</li>
          <li>Click "Test Off-Topic" to test off-topic detection</li>
        </ol>
        <p className="mt-2 text-sm text-gray-600">
          Check browser console (F12) for more detailed logs.
        </p>
      </div>
    </div>
  )
}
