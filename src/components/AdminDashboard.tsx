import React, { useState, useEffect } from 'react';
import { Box, Container, Heading, SimpleGrid, Stat, Tabs, Button, Badge, HStack } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  FileCheck, 
  Clock, 
  XCircle, 
  Bell, 
  AlertCircle,
  LogOut 
} from 'lucide-react';
import NGOListAdmin from './NGOListAdmin';
import AdminNotifications from './AdminNotifications';
import AdminCreateNGO from './AdminCreateNGO';

interface DashboardStats {
  ngos: {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
  };
  notifications: {
    unread: number;
  };
  reports: {
    total: number;
  };
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:8080/api/admin/dashboard/stats', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Header */}
      <Box bg="white" borderBottom="1px" borderColor="gray.200" py={4}>
        <Container maxW="container.xl">
          <HStack justify="space-between">
            <Heading size="lg" color="purple.600">
              YourVoice Admin Portal
            </Heading>
            <HStack>
              <AdminCreateNGO onSuccess={fetchStats} />
              <Button
                onClick={handleLogout}
                variant="ghost"
                colorScheme="red"
              >
                <LogOut size={18} style={{ marginRight: '8px' }} />
                Logout
              </Button>
            </HStack>
          </HStack>
        </Container>
      </Box>

      <Container maxW="container.xl" py={8}>
        {/* Stats Cards */}
        {stats && (
          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={6} mb={8}>
            <Stat.Root bg="white" p={6} borderRadius="lg" shadow="sm">
              <HStack justify="space-between">
                <Box>
                  <Stat.Label color="gray.600">Total NGOs</Stat.Label>
                  <Stat.ValueText fontSize="3xl" fontWeight="bold">
                    {stats.ngos.total}
                  </Stat.ValueText>
                </Box>
                <Box p={3} bg="purple.100" borderRadius="lg">
                  <Users size={24} color="#6B46C1" />
                </Box>
              </HStack>
            </Stat.Root>

            <Stat.Root bg="white" p={6} borderRadius="lg" shadow="sm">
              <HStack justify="space-between">
                <Box>
                  <Stat.Label color="gray.600">Pending Approval</Stat.Label>
                  <Stat.ValueText fontSize="3xl" fontWeight="bold" color="orange.500">
                    {stats.ngos.pending}
                  </Stat.ValueText>
                </Box>
                <Box p={3} bg="orange.100" borderRadius="lg">
                  <Clock size={24} color="#ED8936" />
                </Box>
              </HStack>
            </Stat.Root>

            <Stat.Root bg="white" p={6} borderRadius="lg" shadow="sm">
              <HStack justify="space-between">
                <Box>
                  <Stat.Label color="gray.600">Approved NGOs</Stat.Label>
                  <Stat.ValueText fontSize="3xl" fontWeight="bold" color="green.500">
                    {stats.ngos.approved}
                  </Stat.ValueText>
                </Box>
                <Box p={3} bg="green.100" borderRadius="lg">
                  <FileCheck size={24} color="#38A169" />
                </Box>
              </HStack>
            </Stat.Root>

            <Stat.Root bg="white" p={6} borderRadius="lg" shadow="sm">
              <HStack justify="space-between">
                <Box>
                  <Stat.Label color="gray.600">Notifications</Stat.Label>
                  <Stat.ValueText fontSize="3xl" fontWeight="bold" color="blue.500">
                    {stats.notifications.unread}
                  </Stat.ValueText>
                </Box>
                <Box p={3} bg="blue.100" borderRadius="lg">
                  <Bell size={24} color="#3182CE" />
                </Box>
              </HStack>
            </Stat.Root>
          </SimpleGrid>
        )}

        {/* Tabs */}
        <Tabs.Root value={activeTab} onValueChange={(e) => setActiveTab(e.value)}>
          <Tabs.List bg="white" borderRadius="lg" p={2} mb={6}>
            <Tabs.Trigger value="overview">
              Overview
            </Tabs.Trigger>
            <Tabs.Trigger value="pending">
              Pending NGOs
              {stats && stats.ngos.pending > 0 && (
                <Badge ml={2} colorScheme="orange">{stats.ngos.pending}</Badge>
              )}
            </Tabs.Trigger>
            <Tabs.Trigger value="all">
              All NGOs
            </Tabs.Trigger>
            <Tabs.Trigger value="notifications">
              Notifications
              {stats && stats.notifications.unread > 0 && (
                <Badge ml={2} colorScheme="blue">{stats.notifications.unread}</Badge>
              )}
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="overview">
            <Box bg="white" p={6} borderRadius="lg" shadow="sm">
              <Heading size="md" mb={4}>Recent Activity</Heading>
              <NGOListAdmin status="PENDING" limit={5} />
            </Box>
          </Tabs.Content>

          <Tabs.Content value="pending">
            <NGOListAdmin status="PENDING" />
          </Tabs.Content>

          <Tabs.Content value="all">
            <NGOListAdmin />
          </Tabs.Content>

          <Tabs.Content value="notifications">
            <AdminNotifications />
          </Tabs.Content>
        </Tabs.Root>
      </Container>
    </Box>
  );
};

export default AdminDashboard;
