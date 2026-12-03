import { useState, useEffect } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Heading,
  Badge,
  Button,
  Card,
  Tabs,
  Spinner,
  useToast
} from '@chakra-ui/react';
import { authApi, type Conversation, type Report } from '../service/api/auth.api';

interface UserHistoryProps {
  anonymousHash: string;
  onLogout?: () => void;
}

export function UserHistory({ anonymousHash, onLogout }: UserHistoryProps) {
  const [loading, setLoading] = useState(true);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [stats, setStats] = useState<any>(null);
  const toast = useToast();

  useEffect(() => {
    loadHistory();
  }, [anonymousHash]);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const history = await authApi.getHistory(anonymousHash);
      setConversations(history.conversations);
      setReports(history.reports);
      setStats(history.statistics);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to load history',
        status: 'error',
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteData = async () => {
    if (!confirm('Are you sure? This will permanently delete all your data.')) {
      return;
    }

    try {
      await authApi.deleteAllData(anonymousHash);
      toast({
        title: 'Data Deleted',
        description: 'All your data has been permanently deleted',
        status: 'success',
        duration: 3000,
      });
      onLogout?.();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete data',
        status: 'error',
        duration: 5000,
      });
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" py={10}>
        <Spinner size="xl" />
        <Text mt={4}>Loading your history...</Text>
      </Box>
    );
  }

  return (
    <Box maxW="1200px" mx="auto" p={6}>
      <VStack gap={6} align="stretch">
        {/* Header */}
        <HStack justify="space-between">
          <Box>
            <Heading size="lg">Your History</Heading>
            <Text color="gray.600">Hash: {anonymousHash}</Text>
          </Box>
          <HStack>
            <Button onClick={loadHistory} variant="outline" size="sm">
              Refresh
            </Button>
            <Button onClick={onLogout} variant="outline" size="sm">
              Logout
            </Button>
            <Button
              onClick={handleDeleteData}
              colorScheme="red"
              variant="outline"
              size="sm"
            >
              Delete All Data
            </Button>
          </HStack>
        </HStack>

        {/* Statistics */}
        {stats && (
          <Card.Root p={6}>
            <HStack gap={8} justify="center">
              <VStack>
                <Text fontSize="3xl" fontWeight="bold" color="blue.600">
                  {stats.totalConversations}
                </Text>
                <Text color="gray.600">Conversations</Text>
              </VStack>
              <VStack>
                <Text fontSize="3xl" fontWeight="bold" color="green.600">
                  {stats.totalMessages}
                </Text>
                <Text color="gray.600">Messages</Text>
              </VStack>
              <VStack>
                <Text fontSize="3xl" fontWeight="bold" color="purple.600">
                  {stats.totalReports}
                </Text>
                <Text color="gray.600">Reports</Text>
              </VStack>
            </HStack>
          </Card.Root>
        )}

        {/* Tabs for Conversations and Reports */}
        <Tabs.Root defaultValue="conversations">
          <Tabs.List>
            <Tabs.Trigger value="conversations">
              Conversations ({conversations.length})
            </Tabs.Trigger>
            <Tabs.Trigger value="reports">
              Reports ({reports.length})
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="conversations">
            <VStack gap={4} mt={4} align="stretch">
              {conversations.length === 0 ? (
                <Text color="gray.500" textAlign="center" py={8}>
                  No conversations yet
                </Text>
              ) : (
                conversations.map((conv) => (
                  <Card.Root key={conv.id} p={4}>
                    <VStack align="start" gap={2}>
                      <HStack justify="space-between" w="full">
                        <HStack>
                          <Badge colorScheme={conv.mode === 'VOICE' ? 'purple' : 'blue'}>
                            {conv.mode}
                          </Badge>
                          <Badge>{conv.language}</Badge>
                          <Text fontSize="sm" color="gray.600">
                            {conv.messageCount} messages
                          </Text>
                        </HStack>
                        <Text fontSize="sm" color="gray.500">
                          {new Date(conv.startedAt).toLocaleString()}
                        </Text>
                      </HStack>
                      {conv.summary && (
                        <Text fontSize="sm" color="gray.700">
                          {conv.summary}
                        </Text>
                      )}
                      {conv.messages.length > 0 && (
                        <Box
                          mt={2}
                          p={3}
                          bg="gray.50"
                          borderRadius="md"
                          w="full"
                          maxH="200px"
                          overflowY="auto"
                        >
                          <VStack gap={2} align="stretch">
                            {conv.messages.slice(0, 5).map((msg) => (
                              <Box key={msg.id}>
                                <Text fontSize="xs" color="gray.600" mb={1}>
                                  {msg.role} · {new Date(msg.timestamp).toLocaleTimeString()}
                                </Text>
                                <Text fontSize="sm">{msg.content}</Text>
                              </Box>
                            ))}
                            {conv.messages.length > 5 && (
                              <Text fontSize="xs" color="gray.500" textAlign="center">
                                ... and {conv.messages.length - 5} more messages
                              </Text>
                            )}
                          </VStack>
                        </Box>
                      )}
                    </VStack>
                  </Card.Root>
                ))
              )}
            </VStack>
          </Tabs.Content>

          <Tabs.Content value="reports">
            <VStack gap={4} mt={4} align="stretch">
              {reports.length === 0 ? (
                <Text color="gray.500" textAlign="center" py={8}>
                  No reports yet
                </Text>
              ) : (
                reports.map((report) => (
                  <Card.Root key={report.id} p={4}>
                    <VStack align="start" gap={2}>
                      <HStack justify="space-between" w="full">
                        <HStack>
                          <Badge
                            colorScheme={
                              report.riskLevel === 'URGENT'
                                ? 'red'
                                : report.riskLevel === 'HIGH'
                                ? 'orange'
                                : report.riskLevel === 'MEDIUM'
                                ? 'yellow'
                                : 'green'
                            }
                          >
                            {report.riskLevel}
                          </Badge>
                          <Badge>{report.caseType}</Badge>
                          <Text fontSize="sm" fontWeight="medium">
                            {report.reportId}
                          </Text>
                        </HStack>
                        <Badge
                          colorScheme={
                            report.status === 'RESOLVED'
                              ? 'green'
                              : report.status === 'IN_PROGRESS'
                              ? 'blue'
                              : 'gray'
                          }
                        >
                          {report.status}
                        </Badge>
                      </HStack>
                      <Text fontSize="sm" color="gray.500">
                        Submitted: {new Date(report.submittedAt).toLocaleString()}
                      </Text>
                      {report.referrals.length > 0 && (
                        <Box mt={2}>
                          <Text fontSize="sm" fontWeight="medium" mb={1}>
                            Referrals:
                          </Text>
                          <VStack gap={1} align="start">
                            {report.referrals.map((ref, idx) => (
                              <HStack key={idx} fontSize="sm">
                                <Badge size="sm">{ref.status}</Badge>
                                <Text>{ref.ngoName}</Text>
                              </HStack>
                            ))}
                          </VStack>
                        </Box>
                      )}
                    </VStack>
                  </Card.Root>
                ))
              )}
            </VStack>
          </Tabs.Content>
        </Tabs.Root>
      </VStack>
    </Box>
  );
}
