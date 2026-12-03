import React, { useState, useEffect } from 'react';
import {
  Box,
  Table,
  Button,
  Badge,
  HStack,
  Text,
  Spinner,
  VStack,
  Input,
} from '@chakra-ui/react';
import { Eye, CheckCircle, XCircle, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface NGO {
  id: string;
  name: string;
  email: string;
  phone: string;
  registrationNumber: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';
  province: string;
  district: string;
  submittedAt: string;
  serviceAreas: string[];
}

interface Props {
  status?: string;
  limit?: number;
}

const NGOListAdmin: React.FC<Props> = ({ status, limit }) => {
  const [ngos, setNgos] = useState<NGO[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchNGOs();
  }, [status]);

  const fetchNGOs = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const url = status 
        ? `http://localhost:8080/api/admin/ngos?status=${status}`
        : 'http://localhost:8080/api/admin/ngos';

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setNgos(limit ? data.slice(0, limit) : data);
      }
    } catch (error) {
      console.error('Failed to fetch NGOs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      PENDING: { colorScheme: 'orange', label: 'Pending' },
      APPROVED: { colorScheme: 'green', label: 'Approved' },
      REJECTED: { colorScheme: 'red', label: 'Rejected' },
      SUSPENDED: { colorScheme: 'gray', label: 'Suspended' },
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    return <Badge colorScheme={config.colorScheme}>{config.label}</Badge>;
  };

  const filteredNGOs = ngos.filter(ngo =>
    ngo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ngo.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ngo.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Box textAlign="center" py={8}>
        <Spinner size="xl" color="purple.500" />
        <Text mt={4} color="gray.600">Loading NGOs...</Text>
      </Box>
    );
  }

  return (
    <Box bg="white" borderRadius="lg" shadow="sm" overflow="hidden">
      {/* Search */}
      {!limit && (
        <Box p={4} borderBottom="1px" borderColor="gray.200">
          <HStack>
            <Search size={20} color="#718096" />
            <Input
              placeholder="Search by name, email, or registration number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </HStack>
        </Box>
      )}

      {/* Table */}
      {filteredNGOs.length === 0 ? (
        <Box p={8} textAlign="center">
          <Text color="gray.600">No NGOs found</Text>
        </Box>
      ) : (
        <Box overflowX="auto">
          <Table.Root size="sm">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Name</Table.ColumnHeader>
                <Table.ColumnHeader>Registration #</Table.ColumnHeader>
                <Table.ColumnHeader>Contact</Table.ColumnHeader>
                <Table.ColumnHeader>Location</Table.ColumnHeader>
                <Table.ColumnHeader>Status</Table.ColumnHeader>
                <Table.ColumnHeader>Submitted</Table.ColumnHeader>
                <Table.ColumnHeader>Actions</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {filteredNGOs.map((ngo) => (
                <Table.Row key={ngo.id}>
                  <Table.Cell>
                    <VStack align="start" gap={0}>
                      <Text fontWeight="medium">{ngo.name}</Text>
                      <Text fontSize="xs" color="gray.600">
                        {ngo.serviceAreas.slice(0, 2).join(', ')}
                      </Text>
                    </VStack>
                  </Table.Cell>
                  <Table.Cell>
                    <Text fontFamily="mono" fontSize="sm">{ngo.registrationNumber}</Text>
                  </Table.Cell>
                  <Table.Cell>
                    <VStack align="start" gap={0}>
                      <Text fontSize="sm">{ngo.email}</Text>
                      <Text fontSize="xs" color="gray.600">{ngo.phone}</Text>
                    </VStack>
                  </Table.Cell>
                  <Table.Cell>
                    <Text fontSize="sm">{ngo.district}, {ngo.province}</Text>
                  </Table.Cell>
                  <Table.Cell>
                    {getStatusBadge(ngo.status)}
                  </Table.Cell>
                  <Table.Cell>
                    <Text fontSize="sm" color="gray.600">
                      {new Date(ngo.submittedAt).toLocaleDateString()}
                    </Text>
                  </Table.Cell>
                  <Table.Cell>
                    <HStack gap={2}>
                      <Button
                        size="sm"
                        variant="ghost"
                        colorScheme="blue"
                        onClick={() => navigate(`/admin/ngo/${ngo.id}`)}
                      >
                        <Eye size={16} />
                      </Button>
                    </HStack>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      )}
    </Box>
  );
};

export default NGOListAdmin;
