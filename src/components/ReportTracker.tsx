import { useState, useEffect } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Heading,
  Input,
  Button,
  Card,
  Badge,
  Spinner,
} from '@chakra-ui/react';
import { FiSearch, FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { reportApi, type Report } from '../service/api';
import { toaster } from './AppToaster';

interface ReportTrackerProps {
  userId?: string;
  onBack?: () => void;
}

export function ReportTracker({ userId, onBack }: ReportTrackerProps) {
  const [reportId, setReportId] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!reportId.trim()) {
      toaster.create({
        title: 'Enter Report ID',
        description: 'Please enter your report ID (e.g., RPT-ABC12345)',
        type: 'warning',
      });
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const fetchedReport = await reportApi.getByReportId(reportId.trim());
      setReport(fetchedReport);
    } catch (err: any) {
      setError('Report not found. Please check your ID and try again.');
      setReport(null);
      toaster.create({
        title: 'Not Found',
        description: 'Report not found. Please check your ID.',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'PENDING':
        return {
          icon: FiClock,
          color: 'orange',
          label: 'Pending Review',
          description: 'Your report has been received and is waiting for a professional to review it.',
        };
      case 'IN_PROGRESS':
        return {
          icon: FiAlertCircle,
          color: 'blue',
          label: 'In Progress',
          description: 'A professional has been assigned and is working on your case.',
        };
      case 'RESOLVED':
        return {
          icon: FiCheckCircle,
          color: 'green',
          label: 'Resolved',
          description: 'Your case has been resolved. If you have questions, contact support.',
        };
      case 'CLOSED':
        return {
          icon: FiCheckCircle,
          color: 'gray',
          label: 'Closed',
          description: 'This case has been closed.',
        };
      default:
        return {
          icon: FiClock,
          color: 'gray',
          label: status,
          description: '',
        };
    }
  };

  const getRiskLevelColor = (risk: string) => {
    switch (risk) {
      case 'URGENT': return 'red';
      case 'HIGH': return 'orange';
      case 'MEDIUM': return 'yellow';
      case 'LOW': return 'green';
      default: return 'gray';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Box minH="100vh" bg="gray.50" py={8} px={4}>
      <VStack maxW="800px" mx="auto" gap={6} align="stretch">
        {/* Header */}
        <Box>
          <Heading size="lg" mb={2}>Track Your Report</Heading>
          <Text color="gray.600">
            Enter your report ID to check the status of your case
          </Text>
        </Box>

        {/* Search Box */}
        <Card.Root>
          <Card.Body>
            <VStack gap={4}>
              <HStack w="full" gap={2}>
                <Input
                  placeholder="Enter Report ID (e.g., RPT-ABC12345)"
                  value={reportId}
                  onChange={(e) => setReportId(e.target.value.toUpperCase())}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  size="lg"
                />
                <Button
                  onClick={handleSearch}
                  colorScheme="blue"
                  size="lg"
                  px={8}
                  loading={loading}
                >
                  <HStack gap={2}>
                    <FiSearch />
                    <Text>Search</Text>
                  </HStack>
                </Button>
              </HStack>

              <Text fontSize="sm" color="gray.600">
                💡 Your report ID was given to you when you submitted your report
              </Text>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* Error Message */}
        {error && (
          <Card.Root bg="red.50" borderColor="red.200">
            <Card.Body>
              <HStack gap={3}>
                <Box color="red.500" fontSize="xl">
                  <FiAlertCircle />
                </Box>
                <Text color="red.700">{error}</Text>
              </HStack>
            </Card.Body>
          </Card.Root>
        )}

        {/* Report Details */}
        {report && (
          <VStack gap={4} align="stretch">
            {/* Status Card */}
            <Card.Root>
              <Card.Body>
                <VStack gap={4} align="stretch">
                  <HStack justify="space-between" align="flex-start">
                    <Box>
                      <Text fontSize="sm" color="gray.600" mb={1}>Report ID</Text>
                      <Heading size="md">{report.reportId}</Heading>
                    </Box>
                    <Badge
                      colorScheme={getStatusInfo(report.status).color}
                      fontSize="sm"
                      px={3}
                      py={1}
                    >
                      <HStack gap={2}>
                        {(() => {
                          const StatusIcon = getStatusInfo(report.status).icon;
                          return <StatusIcon />;
                        })()}
                        <Text>{getStatusInfo(report.status).label}</Text>
                      </HStack>
                    </Badge>
                  </HStack>

                  <Box
                    p={4}
                    bg={`${getStatusInfo(report.status).color}.50`}
                    borderRadius="md"
                  >
                    <Text color="gray.700">
                      {getStatusInfo(report.status).description}
                    </Text>
                  </Box>
                </VStack>
              </Card.Body>
            </Card.Root>

            {/* Case Details */}
            <Card.Root>
              <Card.Header>
                <Heading size="sm">Case Details</Heading>
              </Card.Header>
              <Card.Body>
                <VStack gap={4} align="stretch">
                  <HStack justify="space-between">
                    <Text color="gray.600">Case Type:</Text>
                    <Badge colorScheme="purple">
                      {report.caseType.replace('_', ' ')}
                    </Badge>
                  </HStack>

                  <HStack justify="space-between">
                    <Text color="gray.600">Risk Level:</Text>
                    <Badge colorScheme={getRiskLevelColor(report.riskLevel)}>
                      {report.riskLevel}
                    </Badge>
                  </HStack>

                  <HStack justify="space-between">
                    <Text color="gray.600">Submitted:</Text>
                    <Text fontWeight="medium">{formatDate(report.submittedAt)}</Text>
                  </HStack>

                  {report.assignedAt && (
                    <HStack justify="space-between">
                      <Text color="gray.600">Assigned:</Text>
                      <Text fontWeight="medium">{formatDate(report.assignedAt)}</Text>
                    </HStack>
                  )}

                  {report.resolvedAt && (
                    <HStack justify="space-between">
                      <Text color="gray.600">Resolved:</Text>
                      <Text fontWeight="medium">{formatDate(report.resolvedAt)}</Text>
                    </HStack>
                  )}
                </VStack>
              </Card.Body>
            </Card.Root>

            {/* Timeline */}
            <Card.Root>
              <Card.Header>
                <Heading size="sm">Timeline</Heading>
              </Card.Header>
              <Card.Body>
                <VStack gap={4} align="stretch">
                  <HStack gap={3}>
                    <Box color="green.500" fontSize="xl">
                      <FiCheckCircle />
                    </Box>
                    <Box flex={1}>
                      <Text fontWeight="medium">Report Created</Text>
                      <Text fontSize="sm" color="gray.600">
                        {formatDate(report.submittedAt)}
                      </Text>
                    </Box>
                  </HStack>

                  {report.status !== 'PENDING' && (
                    <HStack gap={3}>
                      <Box color="green.500" fontSize="xl">
                        <FiCheckCircle />
                      </Box>
                      <Box flex={1}>
                        <Text fontWeight="medium">Assigned to Professional</Text>
                        <Text fontSize="sm" color="gray.600">
                          {report.assignedAt ? formatDate(report.assignedAt) : 'Processing...'}
                        </Text>
                      </Box>
                    </HStack>
                  )}

                  {report.status === 'IN_PROGRESS' && (
                    <HStack gap={3}>
                      <Box color="blue.500" fontSize="xl">
                        <FiClock />
                      </Box>
                      <Box flex={1}>
                        <Text fontWeight="medium">Professional Working on Case</Text>
                        <Text fontSize="sm" color="gray.600">In progress</Text>
                      </Box>
                    </HStack>
                  )}

                  {(report.status === 'RESOLVED' || report.status === 'CLOSED') && (
                    <HStack gap={3}>
                      <Box color="green.500" fontSize="xl">
                        <FiCheckCircle />
                      </Box>
                      <Box flex={1}>
                        <Text fontWeight="medium">Case Resolved</Text>
                        <Text fontSize="sm" color="gray.600">
                          {report.resolvedAt ? formatDate(report.resolvedAt) : 'Recently'}
                        </Text>
                      </Box>
                    </HStack>
                  )}
                </VStack>
              </Card.Body>
            </Card.Root>

            {/* Professional Response */}
            {report.responseMessage && (
              <Card.Root bg="blue.50" borderColor="blue.200">
                <Card.Header>
                  <Heading size="sm">Message from Professional</Heading>
                </Card.Header>
                <Card.Body>
                  <Text>{report.responseMessage}</Text>
                </Card.Body>
              </Card.Root>
            )}

            {/* Emergency Resources */}
            <Card.Root bg="red.50" borderColor="red.200">
              <Card.Header>
                <Heading size="sm">Need Immediate Help?</Heading>
              </Card.Header>
              <Card.Body>
                <VStack gap={2} align="stretch">
                  <Text fontSize="sm" fontWeight="medium">Emergency Contacts:</Text>
                  <HStack justify="space-between">
                    <Text fontSize="sm">Emergency Services:</Text>
                    <Button
                      size="sm"
                      colorScheme="red"
                      onClick={() => window.location.href = 'tel:112'}
                    >
                      Call 112
                    </Button>
                  </HStack>
                  <HStack justify="space-between">
                    <Text fontSize="sm">Crisis Hotline:</Text>
                    <Button
                      size="sm"
                      colorScheme="red"
                      onClick={() => window.location.href = 'tel:3512'}
                    >
                      Call 3512
                    </Button>
                  </HStack>
                  <HStack justify="space-between">
                    <Text fontSize="sm">Caraes Ndera (24/7):</Text>
                    <Button
                      size="sm"
                      colorScheme="red"
                      onClick={() => window.location.href = 'tel:+250788386200'}
                    >
                      Call Now
                    </Button>
                  </HStack>
                </VStack>
              </Card.Body>
            </Card.Root>
          </VStack>
        )}

        {/* Back Button */}
        {onBack && (
          <Button onClick={onBack} variant="outline" size="lg">
            Back to Home
          </Button>
        )}
      </VStack>
    </Box>
  );
}
