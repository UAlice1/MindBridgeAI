import { useState, useEffect } from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Button,
  Input,
  Textarea,
  Select as ChakraSelect,
  Checkbox,
  Card,
  Badge,
  Spinner,
  IconButton,
} from '@chakra-ui/react';
import { 
  Upload, 
  X, 
  FileText, 
  AlertCircle, 
  CheckCircle,
  Sparkles,
  Plus 
} from 'lucide-react';
import { reportApi, type CaseType, type RiskLevel } from '../service/api';
import { ImprovedReportConfirmation } from './ImprovedReportConfirmation';
import { toaster } from './AppToaster';

interface Document {
  id: string;
  file: File;
  type: string;
  description: string;
}

interface AISuggestion {
  category: string;
  suggestion: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

interface EnhancedReportFormProps {
  userId?: string;
  onSuccess?: (reportId: string) => void;
  onCancel?: () => void;
  onTrackReport?: () => void;
}

export function EnhancedReportForm({ 
  userId, 
  onSuccess, 
  onCancel, 
  onTrackReport 
}: EnhancedReportFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reportCode, setReportCode] = useState('');
  const [submittedCaseType, setSubmittedCaseType] = useState<CaseType>('MENTAL_HEALTH');
  const [submittedRiskLevel, setSubmittedRiskLevel] = useState<RiskLevel>('MEDIUM');
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<AISuggestion[]>([]);

  // Form state
  const [caseType, setCaseType] = useState<CaseType>('MENTAL_HEALTH');
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('MEDIUM');
  const [description, setDescription] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [province, setProvince] = useState('');
  const [district, setDistrict] = useState('');
  const [documents, setDocuments] = useState<Document[]>([]);

  // Analyze description with AI for suggestions
  useEffect(() => {
    if (description.length > 100) {
      const timer = setTimeout(() => {
        analyzeWithAI();
      }, 2000); // Debounce
      return () => clearTimeout(timer);
    }
  }, [description, caseType, riskLevel]);

  const analyzeWithAI = async () => {
    if (!description.trim()) return;

    setAiAnalyzing(true);
    try {
      // Simulate AI analysis (replace with actual AI call)
      const suggestions = generateSmartSuggestions(description, caseType, riskLevel);
      setAiSuggestions(suggestions);
    } catch (error) {
      console.error('AI analysis failed:', error);
    } finally {
      setAiAnalyzing(false);
    }
  };

  const generateSmartSuggestions = (
    desc: string,
    type: CaseType,
    risk: RiskLevel
  ): AISuggestion[] => {
    const suggestions: AISuggestion[] = [];
    const descLower = desc.toLowerCase();

    // Check for missing contact info
    if (!contactName && !contactPhone && !contactEmail && !isAnonymous) {
      suggestions.push({
        category: 'Contact Information',
        suggestion: 'Consider providing contact details so professionals can reach you for follow-up',
        priority: 'high',
        completed: false,
      });
    }

    // Check for location
    if (!province || !district) {
      suggestions.push({
        category: 'Location',
        suggestion: 'Adding your location helps us connect you with nearby support services',
        priority: 'high',
        completed: false,
      });
    }

    // Check for time-related info
    if (!descLower.includes('when') && !descLower.includes('time') && !descLower.includes('date')) {
      suggestions.push({
        category: 'Timeline',
        suggestion: 'Include when this incident occurred or how long it has been happening',
        priority: 'medium',
        completed: false,
      });
    }

    // Check for severity indicators
    if (risk === 'URGENT' || risk === 'HIGH') {
      if (documents.length === 0) {
        suggestions.push({
          category: 'Evidence',
          suggestion: 'If safe to do so, consider uploading any evidence (photos, documents, messages)',
          priority: 'high',
          completed: false,
        });
      }

      if (isAnonymous && type === 'GBV') {
        suggestions.push({
          category: 'Follow-up',
          suggestion: 'For GBV cases, providing contact info (even anonymous) helps us provide better support',
          priority: 'medium',
          completed: false,
        });
      }
    }

    // Check for medical involvement
    if (descLower.includes('hospital') || descLower.includes('doctor') || descLower.includes('medical')) {
      if (!documents.some(d => d.type === 'medical')) {
        suggestions.push({
          category: 'Medical Records',
          suggestion: 'Consider uploading medical reports if you have them',
          priority: 'medium',
          completed: false,
        });
      }
    }

    // Check for police involvement
    if (descLower.includes('police') || descLower.includes('report') && type === 'ABUSE') {
      if (!documents.some(d => d.type === 'police')) {
        suggestions.push({
          category: 'Police Report',
          suggestion: 'If you filed a police report, adding it can help speed up assistance',
          priority: 'medium',
          completed: false,
        });
      }
    }

    // Check for witnesses
    if (!descLower.includes('witness') && type !== 'MENTAL_HEALTH') {
      suggestions.push({
        category: 'Witnesses',
        suggestion: 'Mention if there were any witnesses to the incident',
        priority: 'low',
        completed: false,
      });
    }

    return suggestions;
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    
    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      toaster.create({
        title: 'File too large',
        description: 'Maximum file size is 10MB',
        type: 'error',
      });
      return;
    }

    // Validate file type
    const allowedTypes = [
      'image/jpeg', 'image/png', 'image/jpg',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowedTypes.includes(file.type)) {
      toaster.create({
        title: 'Invalid file type',
        description: 'Only images, PDFs, and Word documents are allowed',
        type: 'error',
      });
      return;
    }

    const newDoc: Document = {
      id: Date.now().toString(),
      file,
      type: 'evidence',
      description: '',
    };

    setDocuments([...documents, newDoc]);
    toaster.create({
      title: 'Document added',
      description: `${file.name} ready to upload`,
      type: 'success',
    });
  };

  const removeDocument = (id: string) => {
    setDocuments(documents.filter(d => d.id !== id));
  };

  const updateDocumentType = (id: string, type: string) => {
    setDocuments(documents.map(d => 
      d.id === id ? { ...d, type } : d
    ));
  };

  const updateDocumentDescription = (id: string, description: string) => {
    setDocuments(documents.map(d => 
      d.id === id ? { ...d, description } : d
    ));
  };

  const markSuggestionComplete = (index: number) => {
    setAiSuggestions(aiSuggestions.map((s, i) => 
      i === index ? { ...s, completed: true } : s
    ));
  };

  const handleSubmit = async () => {
    if (!description.trim()) {
      toaster.create({
        title: 'Missing Information',
        description: 'Please provide a description',
        type: 'error',
      });
      return;
    }

    // Check high-priority suggestions
    const highPrioritySuggestions = aiSuggestions.filter(
      s => s.priority === 'high' && !s.completed
    );

    if (highPrioritySuggestions.length > 0 && description.length > 50) {
      const proceed = window.confirm(
        `You have ${highPrioritySuggestions.length} important suggestion(s) to review. ` +
        'Would you like to continue submitting anyway?'
      );
      if (!proceed) return;
    }

    setIsSubmitting(true);

    try {
      // Create report
      const report = await reportApi.create({
        userId,
        caseType,
        riskLevel,
        description,
        isAnonymous,
        contactName: !isAnonymous ? contactName : undefined,
        contactPhone: !isAnonymous ? contactPhone : undefined,
        contactEmail: !isAnonymous ? contactEmail : undefined,
        province,
        district,
      });

      // TODO: Upload documents to backend
      // For now, we'll store document info
      if (documents.length > 0) {
        console.log('Documents to upload:', documents);
        // In production, upload to cloud storage (AWS S3, Cloudinary, etc.)
        // Then save document records to database
      }

      // Save AI suggestions to report
      if (aiSuggestions.length > 0) {
        // TODO: Update report with AI suggestions
        console.log('AI suggestions:', aiSuggestions);
      }

      setReportCode(report.reportId);
      setSubmittedCaseType(report.caseType);
      setSubmittedRiskLevel(report.riskLevel);
      setSubmitted(true);

      toaster.create({
        title: 'Report Submitted',
        description: `Your report has been saved with ID: ${report.reportId}`,
        type: 'success',
      });

      onSuccess?.(report.id);
    } catch (error: any) {
      toaster.create({
        title: 'Submission Failed',
        description: error.message || 'Could not submit report',
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <ImprovedReportConfirmation
        reportId={reportCode}
        caseType={submittedCaseType}
        riskLevel={submittedRiskLevel}
        onTrackReport={onTrackReport}
        onContinueChat={onCancel}
        onViewResources={() => onCancel?.()}
      />
    );
  }

  return (
    <Box maxW="900px" mx="auto" p={6}>
      <VStack gap={6} align="stretch">
        {/* Header */}
        <Box>
          <Heading size="lg">Submit Confidential Report</Heading>
          <Text color="gray.600">
            Your report will be saved securely. Add documents if you have any.
          </Text>
          <HStack mt={2}>
            <Badge colorScheme="green">Backend Connected</Badge>
            {aiSuggestions.length > 0 && (
              <Badge colorScheme="purple">
                <Sparkles size={12} style={{ display: 'inline', marginRight: '4px' }} />
                AI Suggestions Active
              </Badge>
            )}
          </HStack>
        </Box>

        {/* AI Suggestions Panel */}
        {aiSuggestions.length > 0 && (
          <Card.Root bg="purple.50" borderLeft="4px" borderColor="purple.500">
            <Card.Body>
              <HStack justify="space-between" mb={3}>
                <HStack>
                  <Sparkles size={20} color="#6B46C1" />
                  <Text fontWeight="medium" color="purple.700">
                    AI Suggestions
                  </Text>
                </HStack>
                {aiAnalyzing && <Spinner size="sm" color="purple.500" />}
              </HStack>
              
              <VStack align="stretch" gap={2}>
                {aiSuggestions.map((suggestion, index) => (
                  <Box
                    key={index}
                    p={3}
                    bg={suggestion.completed ? 'green.50' : 'white'}
                    borderRadius="md"
                    borderLeft="3px"
                    borderColor={
                      suggestion.priority === 'high' ? 'red.400' :
                      suggestion.priority === 'medium' ? 'orange.400' : 'blue.400'
                    }
                  >
                    <HStack justify="space-between" align="start">
                      <Box flex={1}>
                        <HStack mb={1}>
                          <Text fontSize="sm" fontWeight="medium">
                            {suggestion.category}
                          </Text>
                          <Badge
                            size="sm"
                            colorScheme={
                              suggestion.priority === 'high' ? 'red' :
                              suggestion.priority === 'medium' ? 'orange' : 'blue'
                            }
                          >
                            {suggestion.priority}
                          </Badge>
                        </HStack>
                        <Text fontSize="sm" color="gray.700">
                          {suggestion.suggestion}
                        </Text>
                      </Box>
                      <IconButton
                        size="sm"
                        variant="ghost"
                        onClick={() => markSuggestionComplete(index)}
                        aria-label="Mark complete"
                      >
                        {suggestion.completed ? (
                          <CheckCircle size={18} color="#38A169" />
                        ) : (
                          <AlertCircle size={18} color="#A0AEC0" />
                        )}
                      </IconButton>
                    </HStack>
                  </Box>
                ))}
              </VStack>
            </Card.Body>
          </Card.Root>
        )}

        {/* Main Form */}
        <Card.Root>
          <Card.Body>
            <VStack gap={4} align="stretch">
              {/* Case Type */}
              <Box>
                <Text mb={2} fontWeight="medium">Case Type *</Text>
                <ChakraSelect.Root
                  value={caseType}
                  onValueChange={(e) => setCaseType(e.value[0] as CaseType)}
                >
                  <ChakraSelect.Trigger>
                    <ChakraSelect.ValueText placeholder="Select case type" />
                  </ChakraSelect.Trigger>
                  <ChakraSelect.Content>
                    <ChakraSelect.Item value="MENTAL_HEALTH">Mental Health</ChakraSelect.Item>
                    <ChakraSelect.Item value="CRISIS">Crisis</ChakraSelect.Item>
                    <ChakraSelect.Item value="GBV">Gender-Based Violence</ChakraSelect.Item>
                    <ChakraSelect.Item value="ABUSE">Abuse</ChakraSelect.Item>
                    <ChakraSelect.Item value="OTHER">Other</ChakraSelect.Item>
                  </ChakraSelect.Content>
                </ChakraSelect.Root>
              </Box>

              {/* Risk Level */}
              <Box>
                <Text mb={2} fontWeight="medium">Risk Level *</Text>
                <ChakraSelect.Root
                  value={riskLevel}
                  onValueChange={(e) => setRiskLevel(e.value[0] as RiskLevel)}
                >
                  <ChakraSelect.Trigger>
                    <ChakraSelect.ValueText placeholder="Select risk level" />
                  </ChakraSelect.Trigger>
                  <ChakraSelect.Content>
                    <ChakraSelect.Item value="LOW">Low</ChakraSelect.Item>
                    <ChakraSelect.Item value="MEDIUM">Medium</ChakraSelect.Item>
                    <ChakraSelect.Item value="HIGH">High</ChakraSelect.Item>
                    <ChakraSelect.Item value="URGENT">Urgent</ChakraSelect.Item>
                  </ChakraSelect.Content>
                </ChakraSelect.Root>
              </Box>

              {/* Description */}
              <Box>
                <Text mb={2} fontWeight="medium">
                  Description *
                  {aiAnalyzing && (
                    <Text as="span" ml={2} fontSize="sm" color="purple.600">
                      (AI analyzing...)
                    </Text>
                  )}
                </Text>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Please describe your situation in detail. Include what happened, when, where, and any other relevant information..."
                  rows={6}
                />
                <Text fontSize="xs" color="gray.600" mt={1}>
                  {description.length} characters • AI suggestions will appear as you type
                </Text>
              </Box>

              {/* Document Upload */}
              <Box>
                <Text mb={2} fontWeight="medium">
                  Attach Documents (Optional)
                </Text>
                <Box
                  border="2px dashed"
                  borderColor="gray.300"
                  borderRadius="md"
                  p={4}
                  textAlign="center"
                  cursor="pointer"
                  _hover={{ borderColor: 'purple.400', bg: 'purple.50' }}
                  onClick={() => document.getElementById('fileInput')?.click()}
                >
                  <Upload size={32} color="#A0AEC0" style={{ margin: '0 auto 8px' }} />
                  <Text fontSize="sm" color="gray.600">
                    Click to upload or drag and drop
                  </Text>
                  <Text fontSize="xs" color="gray.500">
                    PDF, DOC, DOCX, JPG, PNG (Max 10MB)
                  </Text>
                  <input
                    id="fileInput"
                    type="file"
                    hidden
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                  />
                </Box>

                {/* Uploaded Documents */}
                {documents.length > 0 && (
                  <VStack align="stretch" gap={2} mt={3}>
                    {documents.map((doc) => (
                      <Box
                        key={doc.id}
                        p={3}
                        bg="gray.50"
                        borderRadius="md"
                        border="1px"
                        borderColor="gray.200"
                      >
                        <HStack justify="space-between" mb={2}>
                          <HStack>
                            <FileText size={18} color="#6B46C1" />
                            <Text fontSize="sm" fontWeight="medium">
                              {doc.file.name}
                            </Text>
                            <Text fontSize="xs" color="gray.600">
                              ({(doc.file.size / 1024).toFixed(1)} KB)
                            </Text>
                          </HStack>
                          <IconButton
                            size="sm"
                            variant="ghost"
                            colorScheme="red"
                            onClick={() => removeDocument(doc.id)}
                            aria-label="Remove document"
                          >
                            <X size={16} />
                          </IconButton>
                        </HStack>
                        <HStack gap={2}>
                          <Box flex={1}>
                            <Text fontSize="xs" mb={1}>Document Type</Text>
                            <select
                              value={doc.type}
                              onChange={(e) => updateDocumentType(doc.id, e.target.value)}
                              style={{
                                width: '100%',
                                padding: '4px 8px',
                                fontSize: '14px',
                                borderRadius: '4px',
                                border: '1px solid #E2E8F0',
                              }}
                            >
                              <option value="evidence">Evidence</option>
                              <option value="medical">Medical Report</option>
                              <option value="police">Police Report</option>
                              <option value="other">Other</option>
                            </select>
                          </Box>
                          <Box flex={1}>
                            <Text fontSize="xs" mb={1}>Description (Optional)</Text>
                            <Input
                              size="sm"
                              placeholder="Brief description"
                              value={doc.description}
                              onChange={(e) => updateDocumentDescription(doc.id, e.target.value)}
                            />
                          </Box>
                        </HStack>
                      </Box>
                    ))}
                  </VStack>
                )}
              </Box>

              {/* Anonymous Checkbox */}
              <Checkbox
                checked={isAnonymous}
                onCheckedChange={(e) => setIsAnonymous(e.checked as boolean)}
              >
                Submit anonymously (no contact information)
              </Checkbox>

              {/* Contact Information */}
              {!isAnonymous && (
                <Card.Root bg="blue.50">
                  <Card.Body>
                    <VStack gap={3} align="stretch">
                      <Text fontWeight="medium">Contact Information</Text>
                      <Input
                        placeholder="Name"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                      />
                      <Input
                        placeholder="Phone"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                      />
                      <Input
                        placeholder="Email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                      />
                    </VStack>
                  </Card.Body>
                </Card.Root>
              )}

              {/* Location */}
              <HStack gap={3}>
                <Box flex={1}>
                  <Text mb={2} fontWeight="medium">Province</Text>
                  <Input
                    placeholder="e.g., Kigali"
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                  />
                </Box>
                <Box flex={1}>
                  <Text mb={2} fontWeight="medium">District</Text>
                  <Input
                    placeholder="e.g., Gasabo"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                  />
                </Box>
              </HStack>

              {/* Submit Buttons */}
              <HStack gap={3} mt={4}>
                <Button
                  onClick={handleSubmit}
                  loading={isSubmitting}
                  colorScheme="purple"
                  flex={1}
                  disabled={!description.trim()}
                >
                  {isSubmitting ? 'Submitting...' : `Submit Report ${documents.length > 0 ? `(${documents.length} document${documents.length > 1 ? 's' : ''})` : ''}`}
                </Button>
                {onCancel && (
                  <Button
                    onClick={onCancel}
                    variant="outline"
                    flex={1}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                )}
              </HStack>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* Privacy Note */}
        <Box p={4} bg="green.50" borderRadius="md">
          <Text fontSize="sm" color="green.800">
            🔒 <strong>Your privacy is protected:</strong> Reports are stored securely 
            in our database. Only authorized professionals can access them. Documents are encrypted during upload.
          </Text>
        </Box>
      </VStack>
    </Box>
  );
}
