import { useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Button,
  Input,
  Textarea,
  Select,
  Checkbox,
  useToast,
  Card,
  Badge,
  Spinner,
} from '@chakra-ui/react';
import { reportApi, type CaseType, type RiskLevel } from '../service/api';

interface IntegratedReportFormProps {
  userId?: string;
  onSuccess?: (reportId: string) => void;
  onCancel?: () => void;
}

export function IntegratedReportForm({ userId, onSuccess, onCancel }: IntegratedReportFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reportCode, setReportCode] = useState('');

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

  const toast = useToast();

  const handleSubmit = async () => {
    if (!description.trim()) {
      toast({
        title: 'Missing Information',
        description: 'Please provide a description',
        status: 'error',
        duration: 3000,
      });
      return;
    }

    setIsSubmitting(true);

    try {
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

      setReportCode(report.reportId);
      setSubmitted(true);

      toast({
        title: 'Report Submitted',
        description: `Your report has been saved with ID: ${report.reportId}`,
        status: 'success',
        duration: 5000,
      });

      onSuccess?.(report.id);
    } catch (error: any) {
      toast({
        title: 'Submission Failed',
        description: error.message || 'Could not submit report',
        status: 'error',
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <Box maxW="600px" mx="auto" p={6}>
        <Card.Root p={8} textAlign="center">
          <VStack gap={4}>
            <Box fontSize="4xl">✅</Box>
            <Heading size="lg">Report Submitted Successfully</Heading>
            <Text color="gray.600">
              Your report has been saved to our database and will be reviewed by professionals.
            </Text>
            
            <Box p={4} bg="blue.50" borderRadius="md" w="full">
              <Text fontSize="sm" fontWeight="medium" mb={2}>
                Your Report ID:
              </Text>
              <Text fontSize="2xl" fontWeight="bold" color="blue.600">
                {reportCode}
              </Text>
              <Text fontSize="sm" color="gray.600" mt={2}>
                Save this ID to track your report
              </Text>
            </Box>

            <HStack gap={3} w="full">
              <Button onClick={onCancel} flex={1}>
                Done
              </Button>
              <Button
                onClick={() => {
                  setSubmitted(false);
                  setDescription('');
                  setReportCode('');
                }}
                variant="outline"
                flex={1}
              >
                Submit Another
              </Button>
            </HStack>
          </VStack>
        </Card.Root>
      </Box>
    );
  }

  return (
    <Box maxW="800px" mx="auto" p={6}>
      <VStack gap={6} align="stretch">
        <Box>
          <Heading size="lg">Submit Confidential Report</Heading>
          <Text color="gray.600">
            Your report will be saved to our backend database
          </Text>
          <Badge colorScheme="green" mt={2}>Connected to Backend</Badge>
        </Box>

        <Card.Root p={6}>
          <VStack gap={4} align="stretch">
            <Box>
              <Text mb={2} fontWeight="medium">Case Type *</Text>
              <Select
                value={caseType}
                onChange={(e) => setCaseType(e.target.value as CaseType)}
              >
                <option value="MENTAL_HEALTH">Mental Health</option>
                <option value="CRISIS">Crisis</option>
                <option value="GBV">Gender-Based Violence</option>
                <option value="ABUSE">Abuse</option>
                <option value="OTHER">Other</option>
              </Select>
            </Box>

            <Box>
              <Text mb={2} fontWeight="medium">Risk Level *</Text>
              <Select
                value={riskLevel}
                onChange={(e) => setRiskLevel(e.target.value as RiskLevel)}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </Select>
            </Box>

            <Box>
              <Text mb={2} fontWeight="medium">Description *</Text>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Please describe your situation..."
                rows={5}
              />
            </Box>

            <Checkbox
              checked={isAnonymous}
              onCheckedChange={(e) => setIsAnonymous(e.checked as boolean)}
            >
              Submit anonymously (no contact information)
            </Checkbox>

            {!isAnonymous && (
              <Card.Root p={4} bg="blue.50">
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
              </Card.Root>
            )}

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

            <HStack gap={3} mt={4}>
              <Button
                onClick={handleSubmit}
                isLoading={isSubmitting}
                colorScheme="blue"
                flex={1}
                disabled={!description.trim()}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Report'}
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
        </Card.Root>

        <Box p={4} bg="green.50" borderRadius="md">
          <Text fontSize="sm" color="green.800">
            🔒 <strong>Your privacy is protected:</strong> Reports are stored securely 
            in our database. Only authorized professionals can access them.
          </Text>
        </Box>
      </VStack>
    </Box>
  );
}
