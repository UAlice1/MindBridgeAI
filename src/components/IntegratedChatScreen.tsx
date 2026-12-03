import { useState, useEffect, useRef } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Badge,
  useToast,
  Spinner,
  Button,
  Alert,
} from '@chakra-ui/react';
import { ChatHeader } from './ChatHeader';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { CrisisAlert } from './CrisisAlert';
import { conversationApi, reportApi, type Message, type CaseType, type RiskLevel } from '../service/api';
import { huggingFaceTherapist, type Message as HFMessage } from '../service/huggingface';

interface IntegratedChatScreenProps {
  userId: string;
  anonymousHash: string;
  onBack: () => void;
}

export function IntegratedChatScreen({ userId, anonymousHash, onBack }: IntegratedChatScreenProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showCrisis, setShowCrisis] = useState(false);
  const [showReportPrompt, setShowReportPrompt] = useState(false);
  const [pendingReportData, setPendingReportData] = useState<any>(null);
  const [conversationHistory, setConversationHistory] = useState<HFMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const toast = useToast();

  // Start conversation on mount
  useEffect(() => {
    startConversation();
    
    // Add greeting message from AI therapist
    const greeting = huggingFaceTherapist.getGreeting();
    const greetingMessage: Message = {
      id: `greeting-${Date.now()}`,
      conversationId: 'pending',
      role: 'AI',
      content: greeting,
      timestamp: new Date().toISOString(),
      language: 'EN',
    };
    setMessages([greetingMessage]);
    
    // Add to conversation history for Hugging Face
    setConversationHistory([
      { role: 'assistant', content: greeting }
    ]);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startConversation = async () => {
    try {
      const conversation = await conversationApi.create({
        userId,
        mode: 'TEXT',
        language: 'EN',
      });
      setConversationId(conversation.id);
      
      toast({
        title: 'Conversation Started',
        description: 'Your conversation is being saved',
        status: 'success',
        duration: 2000,
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to start conversation',
        status: 'error',
        duration: 5000,
      });
    }
  };

  const saveMessage = async (role: 'USER' | 'AI', content: string, emotion?: string) => {
    if (!conversationId) return null;

    try {
      const message = await conversationApi.addMessage(conversationId, {
        role,
        content,
        emotion,
        language: 'EN',
      });
      return message;
    } catch (error: any) {
      console.error('Failed to save message:', error);
      toast({
        title: 'Save Failed',
        description: 'Message displayed but not saved to server',
        status: 'warning',
        duration: 3000,
      });
      return null;
    }
  };

  const detectSensitiveCase = (content: string) => {
    const lowerContent = content.toLowerCase();
    
    // LEGALLY MANDATORY REPORTING (Rwanda Law) - Report automatically without asking
    const mandatoryKeywords = [
      // Child abuse (under 18)
      'child abuse', 'child molest', 'child rape', 'touch child', 'minor abuse',
      // Sexual violence/rape
      'rape', 'raped', 'sexual assault', 'forced sex', 'defiled',
      // Severe GBV requiring immediate intervention
      'beaten unconscious', 'tried to kill', 'stabbed', 'shot',
      // Human trafficking
      'traffick', 'force prostitut', 'sold me',
      // SUICIDE/SELF-HARM - Life threatening (ADDED)
      'suicide', 'kill myself', 'end my life', 'want to die', 'want to dead', 
      'going to kill', 'plan to die', 'hurt myself', 'cut myself', 'jump off',
      'take pills', 'overdose', 'hang myself'
    ];
    
    if (mandatoryKeywords.some(kw => lowerContent.includes(kw))) {
      // Determine case type
      const isSuicide = ['suicide', 'kill myself', 'end my life', 'want to die', 'want to dead', 
                         'hurt myself', 'cut myself', 'jump', 'overdose', 'hang'].some(kw => lowerContent.includes(kw));
      
      return { 
        type: (isSuicide ? 'CRISIS' : 'GBV') as CaseType, 
        risk: 'URGENT' as RiskLevel, 
        description: content,
        mandatory: true  // Automatic reporting required - LIFE IN DANGER
      };
    }
    
    // GBV/Abuse cases - Ask permission (less severe, not life-threatening)
    const gbvKeywords = ['abuse', 'abused', 'hit me', 'hurts me', 'beats me', 'violence', 'assault'];
    if (gbvKeywords.some(kw => lowerContent.includes(kw))) {
      return { 
        type: 'GBV' as CaseType, 
        risk: 'HIGH' as RiskLevel, 
        description: content,
        mandatory: false  // Ask user permission
      };
    }
    
    return null;
  };

  const handleCreateReport = async () => {
    if (!pendingReportData) return;
    
    try {
      const report = await reportApi.create({
        userId,
        caseType: pendingReportData.type,
        riskLevel: pendingReportData.risk,
        description: pendingReportData.description,
        isAnonymous: true,
        conversationId,
      });
      
      toast({
        title: 'Report Created',
        description: `Report ${report.reportId} has been sent to professionals`,
        status: 'success',
        duration: 5000,
      });
      
      // Add AI confirmation message
      const aiMessage: Message = {
        id: `temp-ai-${Date.now()}`,
        conversationId: conversationId!,
        role: 'AI',
        content: `I've created a confidential report (${report.reportId}) and sent it to trained professionals who can help you. They will review it and may reach out if needed. You are not alone.`,
        timestamp: new Date().toISOString(),
        language: 'EN',
      };
      setMessages(prev => [...prev, aiMessage]);
      await saveMessage('AI', aiMessage.content);
      
    } catch (error: any) {
      toast({
        title: 'Report Failed',
        description: error.message || 'Could not create report',
        status: 'error',
        duration: 5000,
      });
    } finally {
      setShowReportPrompt(false);
      setPendingReportData(null);
    }
  };

  const handleSend = async (content: string) => {
    if (!content.trim() || !conversationId) return;

    // Detect sensitive cases
    const sensitiveCase = detectSensitiveCase(content);
    
    // Show crisis alert for immediate help
    if (sensitiveCase) {
      setShowCrisis(true);
    }

    setIsLoading(true);
    setIsSaving(true);

    // Add user message locally
    const userMessage: Message = {
      id: `temp-${Date.now()}`,
      conversationId,
      role: 'USER',
      content,
      timestamp: new Date().toISOString(),
      language: 'EN',
    };
    setMessages(prev => [...prev, userMessage]);

    // Save user message to backend
    const savedUserMessage = await saveMessage('USER', content);
    if (savedUserMessage) {
      setMessages(prev => 
        prev.map(msg => msg.id === userMessage.id ? savedUserMessage : msg)
      );
    }

    setIsSaving(false);

    // Add user message to conversation history for Hugging Face
    setConversationHistory(prev => [
      ...prev,
      { role: 'user', content }
    ]);

    // Get AI therapist response using Hugging Face
    setTimeout(async () => {
      let aiResponse = "";
      
      if (sensitiveCase) {
        // MANDATORY REPORTING - Automatically create report (Life in danger or serious crime)
        if (sensitiveCase.mandatory) {
          if (sensitiveCase.type === 'CRISIS') {
            aiResponse = "⚠️ URGENT: I'm very concerned about your safety. What you've said indicates you may be in danger. I am legally required to report this to ensure you get immediate help.\n\n🚨 I am creating an urgent report now.\n\n📞 PLEASE CALL IMMEDIATELY:\n• Emergency: 112\n• Caraes Ndera (24/7): +250 788 386 200\n• Crisis Helpline: 3512\n\n🫂 You are not alone. Your life matters. Help is on the way.";
          } else if (sensitiveCase.type === 'GBV') {
            aiResponse = "⚠️ URGENT: What you've described is a serious crime that requires immediate intervention. I am legally required to report this to authorities to protect you and others.\n\n🚨 I am creating an urgent report now.\n\n📞 IMMEDIATE HELP:\n• Emergency: 112\n• GBV Hotline: 3512\n• Isange One Stop Center: +250 788 386 200\n\nYou are not alone. Help is coming.";
          }
          
          // Create report automatically without asking
          try {
            const report = await reportApi.create({
              userId,
              caseType: sensitiveCase.type,
              riskLevel: sensitiveCase.risk,
              description: sensitiveCase.description,
              isAnonymous: true,
              conversationId,
            });
            
            aiResponse += `\n\n✅ REPORT CREATED: ${report.reportId}\nThis report has been sent to trained professionals who will review it urgently and reach out to help you.`;
            
            toast({
              title: 'Urgent Report Created',
              description: `Report ${report.reportId} created - Your safety is our priority`,
              status: 'warning',
              duration: 10000,
            });
          } catch (error: any) {
            console.error('Failed to create mandatory report:', error);
            aiResponse += '\n\n⚠️ Report creation failed. Please call emergency services immediately: 112';
          }
        } 
        // NON-MANDATORY - Ask user permission (less severe cases)
        else {
          if (sensitiveCase.type === 'GBV') {
            aiResponse = "I'm so sorry you're experiencing this. What you've shared is very serious.\n\n📞 You can call:\n• GBV Hotline: 3512\n• Isange One Stop Center: +250 788 386 200\n\nWould you like me to create a confidential report so trained professionals can support you?";
          }
          
          // Store report data and show prompt for user to decide
          setPendingReportData(sensitiveCase);
          setShowReportPrompt(true);
        }
      } else {
        // No crisis - get natural therapist response from Hugging Face
        try {
          console.log('📤 Sending to AI:', conversationHistory);
          aiResponse = await huggingFaceTherapist.generateResponse(conversationHistory, 'en');
          console.log('📥 AI Response:', aiResponse);
          
          // Check if response is too generic/repeated
          const lastAIMessage = messages.filter(m => m.role === 'AI').pop();
          if (lastAIMessage && aiResponse === lastAIMessage.content) {
            console.warn('⚠️ AI gave same response, adding context');
            // Try again with more explicit context
            aiResponse = await huggingFaceTherapist.generateResponse([
              ...conversationHistory,
              { role: 'system', content: `Please provide a NEW response different from your last one: "${lastAIMessage.content}"` }
            ], 'en');
          }
        } catch (error: any) {
          console.error('Therapist AI error:', error);
          
          // Better fallback response based on message content
          const userMsg = content.toLowerCase();
          if (userMsg.includes('what can i do') || userMsg.includes('what should i do') || userMsg.includes('help me')) {
            aiResponse = "Let's work through this together. Based on what you've shared about your 5-year relationship ending, the most important thing right now is to allow yourself to feel your feelings. Have you been able to talk to anyone about this?";
          } else if (userMsg.includes('how') || userMsg.includes('why')) {
            aiResponse = "That's a really important question. Can you tell me more about what's behind it? What specifically are you struggling with right now?";
          } else {
            aiResponse = "I'm here to listen and support you. Can you tell me more about what you're experiencing?";
          }
          
          toast({
            title: 'AI Temporarily Unavailable',
            description: 'Using contextual fallback response.',
            status: 'warning',
            duration: 3000,
          });
        }
      }

      const aiMessage: Message = {
        id: `temp-ai-${Date.now()}`,
        conversationId,
        role: 'AI',
        content: aiResponse,
        timestamp: new Date().toISOString(),
        language: 'EN',
      };
      setMessages(prev => [...prev, aiMessage]);

      // Add AI response to conversation history
      setConversationHistory(prev => [
        ...prev,
        { role: 'assistant', content: aiResponse }
      ]);

      // Save AI message to backend
      const savedAiMessage = await saveMessage('AI', aiResponse);
      if (savedAiMessage) {
        setMessages(prev => 
          prev.map(msg => msg.id === aiMessage.id ? savedAiMessage : msg)
        );
      }

      setIsLoading(false);
    }, 1500);
  };

  const handleEndConversation = async () => {
    if (!conversationId) return;

    try {
      await conversationApi.end(conversationId, {
        summary: `Conversation with ${messages.length} messages`,
      });
      
      toast({
        title: 'Conversation Ended',
        description: 'Your conversation has been saved',
        status: 'success',
        duration: 3000,
      });
      
      onBack();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to end conversation',
        status: 'error',
        duration: 5000,
      });
    }
  };

  if (!conversationId) {
    return (
      <Box textAlign="center" py={10}>
        <Spinner size="xl" />
        <Text mt={4}>Starting conversation...</Text>
      </Box>
    );
  }

  return (
    <VStack h="100vh" gap={0} bg="gray.50">
      <ChatHeader
        anonymousHash={anonymousHash}
        onBack={handleEndConversation}
      />

      {showCrisis && <CrisisAlert onClose={() => setShowCrisis(false)} />}

      {showReportPrompt && (
        <Alert.Root status="warning" w="full" px={4} py={3}>
          <Alert.Indicator />
          <Alert.Content flex={1}>
            <Alert.Title>Create Confidential Report?</Alert.Title>
            <Alert.Description>
              This will send your case to trained professionals who can help. 
              Your identity remains private.
            </Alert.Description>
          </Alert.Content>
          <HStack>
            <Button
              size="sm"
              colorScheme="blue"
              onClick={handleCreateReport}
            >
              Yes, Create Report
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setShowReportPrompt(false);
                setPendingReportData(null);
              }}
            >
              No, Continue Chat
            </Button>
          </HStack>
        </Alert.Root>
      )}

      <HStack
        w="full"
        px={4}
        py={2}
        bg="blue.50"
        borderBottom="1px"
        borderColor="blue.200"
        justify="space-between"
      >
        <HStack>
          <Badge colorScheme="green">Connected to Backend</Badge>
          <Badge colorScheme={huggingFaceTherapist.isConfigured() ? 'purple' : 'orange'}>
            {huggingFaceTherapist.isConfigured() ? 'AI Therapist Active' : 'AI Fallback Mode'}
          </Badge>
          <Badge colorScheme="blue">{messages.length} messages</Badge>
        </HStack>
        {isSaving && (
          <HStack fontSize="sm" color="gray.600">
            <Spinner size="xs" />
            <Text>Saving...</Text>
          </HStack>
        )}
      </HStack>

      <Box flex={1} w="full" overflowY="auto" p={4}>
        <VStack gap={4} align="stretch" maxW="800px" mx="auto">
          {messages.length === 0 && (
            <Box textAlign="center" py={8}>
              <Text color="gray.500">
                Start by sharing what's on your mind...
              </Text>
            </Box>
          )}

          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message.content}
              isUser={message.role === 'USER'}
              timestamp={new Date(message.timestamp)}
            />
          ))}

          {isLoading && (
            <ChatMessage
              message="..."
              isUser={false}
              timestamp={new Date()}
            />
          )}

          <div ref={messagesEndRef} />
        </VStack>
      </Box>

      <ChatInput onSend={handleSend} disabled={isLoading} />
    </VStack>
  );
}
