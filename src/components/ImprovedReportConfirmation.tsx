import { Box, VStack, HStack, Text, Heading, Button, Card } from '@chakra-ui/react';
import { FiCheckCircle, FiClock, FiShield, FiPhone, FiEye } from 'react-icons/fi';
import { motion } from 'framer-motion';

const MotionBox = motion.create(Box);

interface ImprovedReportConfirmationProps {
  reportId: string;
  caseType: string;
  riskLevel: string;
  onTrackReport?: () => void;
  onContinueChat?: () => void;
  onViewResources?: () => void;
}

export function ImprovedReportConfirmation({
  reportId,
  caseType,
  riskLevel,
  onTrackReport,
  onContinueChat,
  onViewResources,
}: ImprovedReportConfirmationProps) {
  const isUrgent = riskLevel === 'URGENT' || riskLevel === 'HIGH';

  return (
    <MotionBox
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      maxW="700px"
      mx="auto"
      p={6}
    >
      <Card.Root
        borderWidth="2px"
        borderColor={isUrgent ? 'red.300' : 'green.300'}
        bg={isUrgent ? 'red.50' : 'green.50'}
        boxShadow="lg"
      >
        <Card.Body p={8}>
          <VStack gap={6} align="stretch">
            {/* Success Icon */}
            <Box textAlign="center">
              <Box
                display="inline-flex"
                p={4}
                bg={isUrgent ? 'red.100' : 'green.100'}
                borderRadius="full"
                mb={3}
              >
                <Box color={isUrgent ? 'red.600' : 'green.600'} fontSize="4xl">
                  <FiCheckCircle />
                </Box>
              </Box>
              <Heading size="lg" mb={2}>
                {isUrgent ? '🚨 Urgent Report Created' : '✅ Report Submitted Successfully'}
              </Heading>
              <Text color="gray.600" fontSize="lg">
                You're not alone — help is here
              </Text>
            </Box>

            {/* Report ID */}
            <Box
              p={5}
              bg="white"
              borderRadius="lg"
              borderWidth="2px"
              borderColor={isUrgent ? 'red.200' : 'green.200'}
              textAlign="center"
            >
              <Text fontSize="sm" fontWeight="medium" color="gray.600" mb={2}>
                Your Confidential Report ID:
              </Text>
              <Heading size="xl" color={isUrgent ? 'red.600' : 'green.600'} fontFamily="mono">
                {reportId}
              </Heading>
              <Text fontSize="xs" color="gray.500" mt={2}>
                💡 Save this ID to track your report status
              </Text>
            </Box>

            {/* What Happens Next */}
            <Box
              p={5}
              bg="white"
              borderRadius="lg"
              borderWidth="1px"
              borderColor="gray.200"
            >
              <Heading size="sm" mb={4}>
                📋 What Happens Next:
              </Heading>
              <VStack gap={3} align="stretch">
                <HStack gap={3}>
                  <Box color="green.500" fontSize="xl" flexShrink={0}>
                    <FiCheckCircle />
                  </Box>
                  <Box flex={1}>
                    <Text fontWeight="medium" fontSize="sm">Report Received</Text>
                    <Text fontSize="xs" color="gray.600">
                      Your report has been securely saved to our database
                    </Text>
                  </Box>
                </HStack>

                <HStack gap={3}>
                  <Box color="blue.500" fontSize="xl" flexShrink={0}>
                    <FiClock />
                  </Box>
                  <Box flex={1}>
                    <Text fontWeight="medium" fontSize="sm">
                      Professional Review {isUrgent ? '(Within 1-2 hours)' : '(Within 24 hours)'}
                    </Text>
                    <Text fontSize="xs" color="gray.600">
                      Trained professionals will review your case and may reach out
                    </Text>
                  </Box>
                </HStack>

                <HStack gap={3}>
                  <Box color="purple.500" fontSize="xl" flexShrink={0}>
                    <FiShield />
                  </Box>
                  <Box flex={1}>
                    <Text fontWeight="medium" fontSize="sm">Your Privacy Protected</Text>
                    <Text fontSize="xs" color="gray.600">
                      Only authorized professionals can access your information
                    </Text>
                  </Box>
                </HStack>
              </VStack>
            </Box>

            {/* Urgent Help Section */}
            {isUrgent && (
              <Box
                p={5}
                bg="red.100"
                borderRadius="lg"
                borderWidth="2px"
                borderColor="red.300"
              >
                <Heading size="sm" mb={3} color="red.700">
                  ⚠️ Need Help Right Now?
                </Heading>
                <Text fontSize="sm" color="red.800" mb={4}>
                  If you're in immediate danger or crisis, please contact:
                </Text>
                <VStack gap={2}>
                  <Button
                    colorScheme="red"
                    size="lg"
                    w="full"
                    onClick={() => window.location.href = 'tel:112'}
                  >
                    <HStack gap={2}>
                      <FiPhone />
                      <Text>Emergency: 112</Text>
                    </HStack>
                  </Button>
                  <HStack w="full" gap={2}>
                    <Button
                      colorScheme="red"
                      variant="outline"
                      flex={1}
                      onClick={() => window.location.href = 'tel:3512'}
                    >
                      Crisis: 3512
                    </Button>
                    <Button
                      colorScheme="red"
                      variant="outline"
                      flex={1}
                      onClick={() => window.location.href = 'tel:+250788386200'}
                    >
                      Caraes Ndera
                    </Button>
                  </HStack>
                </VStack>
              </Box>
            )}

            {/* Action Buttons */}
            <VStack gap={3}>
              {onTrackReport && (
                <Button
                  colorScheme="blue"
                  size="lg"
                  w="full"
                  onClick={onTrackReport}
                >
                  <HStack gap={2}>
                    <FiEye />
                    <Text>Track My Report Status</Text>
                  </HStack>
                </Button>
              )}

              <HStack w="full" gap={3}>
                {onViewResources && (
                  <Button
                    variant="outline"
                    colorScheme="gray"
                    flex={1}
                    onClick={onViewResources}
                  >
                    View Resources
                  </Button>
                )}
                {onContinueChat && (
                  <Button
                    variant="outline"
                    colorScheme="blue"
                    flex={1}
                    onClick={onContinueChat}
                  >
                    Continue Chat
                  </Button>
                )}
              </HStack>
            </VStack>

            {/* Privacy Note */}
            <Box p={4} bg="gray.100" borderRadius="md">
              <Text fontSize="xs" color="gray.700" textAlign="center">
                🔒 <strong>Your safety matters:</strong> This report is confidential and secure. 
                Only trained professionals have access. You can track your report status 
                anytime using your Report ID.
              </Text>
            </Box>
          </VStack>
        </Card.Body>
      </Card.Root>
    </MotionBox>
  );
}
