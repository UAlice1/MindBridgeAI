import { useState, useEffect } from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Button,
  Badge,
  Card,
  Tabs,
  Spinner,
  useToast,
  Input,
} from '@chakra-ui/react';
import { reportApi, analyticsApi, type Report } from '../service/api';

export function IntegratedDashboard() {
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState<Report[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState<string>('');
  const toast = useToast();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [reportsData, statsData] = await Promise.all([
        reportApi.getAll({ limit: 50 }),
        analyticsApi.getDashboardStats(),
      ]);

      setReports(reportsData.reports);
      setStats(statsData);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to load dashboard data',
        status: 'error',
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  const filterReports = async (status: string) => {
    setFilterStatus(status);
    try {
      const data = await reportApi.getAll({
        status: status as any,
        limit: 50,
      });
      setReports(data.reports);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to filter reports',
        status: 'error',
        duration: 3000,
      });
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" py={10}>
        <Spinner size="xl" />
        <Text mt={4}>Loading dashboard data from backend...</Text>
      </Box>
    );
  }

  return (
    <Box maxW="1400px" mx="auto" p={6}>
      <VStack gap={6} align="stretch">
        {/* Header */}
        <HStack justify="space-between">
          <Box>
            <Heading size="lg">Professional Dashboard</Heading>
            <Text color="gray.600">Real-time data from backend</Text>
          </Box>
          <HStack>
            <Badge colorScheme="green">Backend Connected</Badge>
            <Button onClick={loadDashboardData} variant="outline" size="sm">
              Refresh
            </Button>
          </HStack>
        </HStack>

        {/* Statistics Cards */}
        {stats && (
          <HStack gap={4}>
            <Card.Root flex={1} p={4}>
              <VStack>
                <Text fontSize="3xl" fontWeight="bold" color="blue.600">
                  {stats.overview.totalUsers}
                </Text>
                <Text color="gray.600">Total Users</Text>
              </VStack>
            </Card.Root>

            <Card.Root flex={1} p={4}>
              <VStack>
                <Text fontSize="3xl" fontWeight="bold" color="green.600">
                  {stats.overview.totalConversations}
                </Text>
                <Text color="gray.600">Conversations</Text>
              </VStack>
            </Card.Root>

            <Card.Root flex={1} p={4}>
              <VStack>
                <Text fontSize="3xl" fontWeight="bold" color="purple.600">
                  {stats.overview.totalReports}
                </Text>
                <Text color="gray.600">Reports</Text>
              </VStack>
            </Card.Root>

            <Card.Root flex={1} p={4}>
              <VStack>
                <Text fontSize="3xl" fontWeight="bold" color="red.600">
                  {stats.overview.crisisSessions}
                </Text>
                <Text color="gray.600">Crisis Sessions</Text>
              </VStack>
            </Card.Root>
          </HStack>
        )}

        {/* Filter Tabs */}
        <HStack gap={2}>
          <Button
            size="sm"
            variant={filterStatus === '' ? 'solid' : 'outline'}
            onClick={() => filterReports('')}
          >
            All ({reports.length})
          </Button>
          <Button
            size="sm"
            variant={filterStatus === 'PENDING' ? 'solid' : 'outline'}
            onClick={() => filterReports('PENDING')}
          >
            Pending
          </Button>
          <Button
            size="sm"
            variant={filterStatus === 'IN_PROGRESS' ? 'solid' : 'outline'}
            onClick={() => filterReports('IN_PROGRESS')}
          >
            In Progress
          </Button>
          <Button
            size="sm"
            variant={filterStatus === 'RESOLVED' ? 'solid' : 'outline'}
            onClick={() => filterReports('RESOLVED')}
          >
            Resolved
          </Button>
        </HStack>

        {/* Reports List */}
        <VStack gap={4} align="stretch">
          <Heading size="md">
            Reports ({reports.length})
          </Heading>

          {reports.length === 0 ? (
            <Text color="gray.500" textAlign="center" py={8}>
              No reports found
            </Text>
          ) : (
            reports.map((report) => (
              <Card.Root key={report.id} p={4}>
                <VStack align="start" gap={3}>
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
                      <Text fontWeight="medium">{report.reportId}</Text>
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

                  <Text fontSize="sm" noOfLines={2}>
                    {report.description}
                  </Text>

                  <HStack fontSize="sm" color="gray.600">
                    <Text>
                      Submitted: {new Date(report.submittedAt).toLocaleString()}
                    </Text>
                    {report.province && (
                      <Text>
                        • {report.province}, {report.district}
                      </Text>
                    )}
                  </HStack>

                  {report.responseMessage && (
                    <Box p={2} bg="blue.50" borderRadius="md" w="full">
                      <Text fontSize="sm" fontWeight="medium" mb={1}>
                        Response:
                      </Text>
                      <Text fontSize="sm">{report.responseMessage}</Text>
                    </Box>
                  )}

                  <HStack gap={2}>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    {report.status === 'PENDING' && (
                      <Button size="sm" colorScheme="blue">
                        Accept Case
                      </Button>
                    )}
                  </HStack>
                </VStack>
              </Card.Root>
            ))
          )}
        </VStack>
      </VStack>
    </Box>
  );
}
