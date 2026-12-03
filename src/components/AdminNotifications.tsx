import React, { useState, useEffect } from 'react';
import { Box, VStack, HStack, Text, Badge, Button, Spinner } from '@chakra-ui/react';
import { Bell, CheckCheck, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  relatedId?: string;
  isRead: boolean;
  createdAt: string;
}

const AdminNotifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:8080/api/admin/notifications', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setNotifications(data);
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:8080/api/admin/notifications/${id}/read`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setNotifications(notifications.map(n => 
          n.id === id ? { ...n, isRead: true } : n
        ));
      }
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const handleViewRelated = (notification: Notification) => {
    if (notification.type === 'NGO_REGISTRATION' && notification.relatedId) {
      markAsRead(notification.id);
      navigate(`/admin/ngo/${notification.relatedId}`);
    }
  };

  const getNotificationIcon = (type: string) => {
    return <Bell size={20} color="#6B46C1" />;
  };

  if (loading) {
    return (
      <Box textAlign="center" py={8}>
        <Spinner size="xl" color="purple.500" />
      </Box>
    );
  }

  return (
    <Box bg="white" borderRadius="lg" shadow="sm" p={6}>
      <VStack align="stretch" gap={3}>
        {notifications.length === 0 ? (
          <Box textAlign="center" py={8}>
            <Text color="gray.600">No notifications</Text>
          </Box>
        ) : (
          notifications.map((notification) => (
            <Box
              key={notification.id}
              p={4}
              bg={notification.isRead ? 'gray.50' : 'purple.50'}
              borderRadius="md"
              borderLeft="4px"
              borderColor={notification.isRead ? 'gray.300' : 'purple.500'}
            >
              <HStack justify="space-between" align="start">
                <HStack align="start" flex={1}>
                  <Box mt={1}>
                    {getNotificationIcon(notification.type)}
                  </Box>
                  <VStack align="start" gap={1} flex={1}>
                    <HStack>
                      <Text fontWeight="medium">{notification.title}</Text>
                      {!notification.isRead && (
                        <Badge colorScheme="purple" fontSize="xs">New</Badge>
                      )}
                    </HStack>
                    <Text fontSize="sm" color="gray.700">
                      {notification.message}
                    </Text>
                    <Text fontSize="xs" color="gray.600">
                      {new Date(notification.createdAt).toLocaleString()}
                    </Text>
                  </VStack>
                </HStack>

                <HStack>
                  {notification.relatedId && (
                    <Button
                      size="sm"
                      variant="ghost"
                      colorScheme="purple"
                      onClick={() => handleViewRelated(notification)}
                    >
                      <ExternalLink size={16} />
                    </Button>
                  )}
                  {!notification.isRead && (
                    <Button
                      size="sm"
                      variant="ghost"
                      colorScheme="gray"
                      onClick={() => markAsRead(notification.id)}
                    >
                      <CheckCheck size={16} />
                    </Button>
                  )}
                </HStack>
              </HStack>
            </Box>
          ))
        )}
      </VStack>
    </Box>
  );
};

export default AdminNotifications;
