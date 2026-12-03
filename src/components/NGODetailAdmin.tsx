import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Heading,
  Button,
  Badge,
  HStack,
  VStack,
  Text,
  Spinner,
  SimpleGrid,
  Textarea,
  Card,
} from '@chakra-ui/react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  FileText, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  Users
} from 'lucide-react';
import { toaster } from './AppToaster';

interface NGO {
  id: string;
  name: string;
  email: string;
  phone: string;
  registrationNumber: string;
  description: string;
  serviceAreas: string[];
  coverageProvinces: string[];
  address: string;
  province: string;
  district: string;
  website?: string;
  status: string;
  submittedAt: string;
  verifiedAt?: string;
  rejectionReason?: string;
  documents: Array<{
    id: string;
    documentType: string;
    fileName: string;
    fileUrl?: string;
    uploadedAt: string;
  }>;
  staff: Array<{
    id: string;
    name: string;
    email: string;
    position: string;
  }>;
}

const NGODetailAdmin: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ngo, setNgo] = useState<NGO | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);

  useEffect(() => {
    fetchNGODetails();
  }, [id]);

  const fetchNGODetails = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:8080/api/admin/ngos/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setNgo(data);
      }
    } catch (error) {
      console.error('Failed to fetch NGO details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    setActionLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:8080/api/admin/ngos/${id}/verify`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: 'APPROVED' }),
      });

      if (response.ok) {
        toaster.create({
          title: 'NGO Approved',
          description: `${ngo?.name} has been approved successfully`,
          type: 'success',
        });
        fetchNGODetails();
      }
    } catch (error) {
      toaster.create({
        title: 'Error',
        description: 'Failed to approve NGO',
        type: 'error',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      toaster.create({
        title: 'Rejection reason required',
        type: 'error',
      });
      return;
    }

    setActionLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:8080/api/admin/ngos/${id}/verify`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ 
          status: 'REJECTED',
          rejectionReason 
        }),
      });

      if (response.ok) {
        toaster.create({
          title: 'NGO Rejected',
          description: 'The NGO application has been rejected',
          type: 'info',
        });
        fetchNGODetails();
        setShowRejectForm(false);
      }
    } catch (error) {
      toaster.create({
        title: 'Error',
        description: 'Failed to reject NGO',
        type: 'error',
      });
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <Box minH="100vh" display="flex" alignItems="center" justifyContent="center">
        <Spinner size="xl" color="purple.500" />
      </Box>
    );
  }

  if (!ngo) {
    return (
      <Box minH="100vh" display="flex" alignItems="center" justifyContent="center">
        <Text>NGO not found</Text>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg="gray.50" py={8}>
      <Container maxW="container.xl">
        {/* Header */}
        <HStack justify="space-between" mb={6}>
          <HStack>
            <Button
              variant="ghost"
              onClick={() => navigate('/admin/dashboard')}
            >
              <ArrowLeft size={18} style={{ marginRight: '8px' }} />
              Back to Dashboard
            </Button>
          </HStack>
          <HStack>
            {ngo.status === 'PENDING' && (
              <>
                <Button
                  colorScheme="green"
                  onClick={handleApprove}
                  loading={actionLoading}
                >
                  <CheckCircle size={18} style={{ marginRight: '8px' }} />
                  Approve NGO
                </Button>
                <Button
                  colorScheme="red"
                  onClick={() => setShowRejectForm(true)}
                  loading={actionLoading}
                >
                  <XCircle size={18} style={{ marginRight: '8px' }} />
                  Reject NGO
                </Button>
              </>
            )}
          </HStack>
        </HStack>

        {/* Reject Form */}
        {showRejectForm && (
          <Card.Root bg="red.50" p={4} mb={6}>
            <VStack align="stretch" gap={3}>
              <Text fontWeight="medium">Rejection Reason</Text>
              <Textarea
                placeholder="Explain why this NGO application is being rejected..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                rows={3}
              />
              <HStack>
                <Button
                  colorScheme="red"
                  onClick={handleReject}
                  loading={actionLoading}
                >
                  Confirm Rejection
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setShowRejectForm(false)}
                >
                  Cancel
                </Button>
              </HStack>
            </VStack>
          </Card.Root>
        )}

        {/* NGO Info Card */}
        <Card.Root bg="white" p={6} mb={6}>
          <HStack justify="space-between" mb={4}>
            <VStack align="start" gap={1}>
              <Heading size="xl">{ngo.name}</Heading>
              <Text color="gray.600">{ngo.registrationNumber}</Text>
            </VStack>
            <Badge 
              colorScheme={
                ngo.status === 'APPROVED' ? 'green' :
                ngo.status === 'PENDING' ? 'orange' : 'red'
              }
              fontSize="md"
              p={2}
            >
              {ngo.status}
            </Badge>
          </HStack>

          <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} mt={6}>
            <VStack align="start" gap={3}>
              <HStack>
                <Mail size={18} color="#6B46C1" />
                <Text>{ngo.email}</Text>
              </HStack>
              <HStack>
                <Phone size={18} color="#6B46C1" />
                <Text>{ngo.phone}</Text>
              </HStack>
              <HStack>
                <MapPin size={18} color="#6B46C1" />
                <Text>{ngo.address}, {ngo.district}, {ngo.province}</Text>
              </HStack>
              <HStack>
                <Calendar size={18} color="#6B46C1" />
                <Text>Submitted: {new Date(ngo.submittedAt).toLocaleDateString()}</Text>
              </HStack>
            </VStack>

            <VStack align="start" gap={3}>
              <Box>
                <Text fontWeight="medium" mb={1}>Service Areas</Text>
                <HStack flexWrap="wrap" gap={2}>
                  {ngo.serviceAreas.map((area, index) => (
                    <Badge key={index} colorScheme="purple">{area}</Badge>
                  ))}
                </HStack>
              </Box>
              <Box>
                <Text fontWeight="medium" mb={1}>Coverage Provinces</Text>
                <HStack flexWrap="wrap" gap={2}>
                  {ngo.coverageProvinces.map((province, index) => (
                    <Badge key={index} colorScheme="blue">{province}</Badge>
                  ))}
                </HStack>
              </Box>
            </VStack>
          </SimpleGrid>

          <Box mt={6}>
            <Text fontWeight="medium" mb={2}>Description</Text>
            <Text color="gray.700">{ngo.description}</Text>
          </Box>

          {ngo.rejectionReason && (
            <Box mt={6} p={4} bg="red.50" borderRadius="md">
              <Text fontWeight="medium" color="red.700" mb={2}>Rejection Reason</Text>
              <Text color="red.600">{ngo.rejectionReason}</Text>
            </Box>
          )}
        </Card.Root>

        {/* Documents */}
        <Card.Root bg="white" p={6} mb={6}>
          <Heading size="md" mb={4}>Verification Documents</Heading>
          {ngo.documents.length === 0 ? (
            <Text color="gray.600">No documents uploaded</Text>
          ) : (
            <VStack align="stretch" gap={3}>
              {ngo.documents.map((doc) => (
                <HStack
                  key={doc.id}
                  p={4}
                  bg="gray.50"
                  borderRadius="md"
                  justify="space-between"
                >
                  <HStack>
                    <FileText size={20} color="#6B46C1" />
                    <VStack align="start" gap={0}>
                      <Text fontWeight="medium">{doc.fileName}</Text>
                      <Text fontSize="sm" color="gray.600">
                        {doc.documentType.replace(/_/g, ' ')}
                      </Text>
                    </VStack>
                  </HStack>
                  <Button size="sm" colorScheme="purple">
                    View
                  </Button>
                </HStack>
              ))}
            </VStack>
          )}
        </Card.Root>

        {/* Staff */}
        {ngo.staff.length > 0 && (
          <Card.Root bg="white" p={6}>
            <Heading size="md" mb={4}>Staff Members</Heading>
            <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
              {ngo.staff.map((member) => (
                <HStack key={member.id} p={4} bg="gray.50" borderRadius="md">
                  <Users size={20} color="#6B46C1" />
                  <VStack align="start" gap={0}>
                    <Text fontWeight="medium">{member.name}</Text>
                    <Text fontSize="sm" color="gray.600">{member.position}</Text>
                    <Text fontSize="sm" color="gray.600">{member.email}</Text>
                  </VStack>
                </HStack>
              ))}
            </SimpleGrid>
          </Card.Root>
        )}
      </Container>
    </Box>
  );
};

export default NGODetailAdmin;
