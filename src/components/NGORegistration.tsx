import React, { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Input,
  Textarea,
  Button,
  VStack,
  HStack,
  Text,
  SimpleGrid,
  Card,
} from '@chakra-ui/react';
import { Building2, ArrowLeft, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toaster } from './AppToaster';

const rwandaProvinces = ['Kigali', 'Eastern', 'Northern', 'Southern', 'Western'];
const serviceAreaOptions = [
  'Mental Health',
  'Gender-Based Violence',
  'Child Protection',
  'Counseling',
  'Legal Aid',
  'Healthcare',
  'Education',
  'Community Support',
  'Crisis Intervention',
];

const NGORegistration: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    registrationNumber: '',
    description: '',
    address: '',
    province: '',
    district: '',
    website: '',
  });
  
  const [selectedServiceAreas, setSelectedServiceAreas] = useState<string[]>([]);
  const [selectedProvinces, setSelectedProvinces] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const toggleServiceArea = (area: string) => {
    setSelectedServiceAreas(prev =>
      prev.includes(area)
        ? prev.filter(a => a !== area)
        : [...prev, area]
    );
  };

  const toggleProvince = (province: string) => {
    setSelectedProvinces(prev =>
      prev.includes(province)
        ? prev.filter(p => p !== province)
        : [...prev, province]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (formData.password !== formData.confirmPassword) {
      toaster.create({
        title: 'Passwords do not match',
        type: 'error',
      });
      return;
    }

    if (selectedServiceAreas.length === 0) {
      toaster.create({
        title: 'Please select at least one service area',
        type: 'error',
      });
      return;
    }

    if (selectedProvinces.length === 0) {
      toaster.create({
        title: 'Please select at least one coverage province',
        type: 'error',
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/api/ngo/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          serviceAreas: selectedServiceAreas,
          coverageProvinces: selectedProvinces,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        toaster.create({
          title: 'Registration Successful',
          description: 'Your application is pending admin approval',
          type: 'success',
        });
      } else {
        toaster.create({
          title: 'Registration Failed',
          description: data.error || 'Please try again',
          type: 'error',
        });
      }
    } catch (error) {
      toaster.create({
        title: 'Network Error',
        description: 'Please check your connection and try again',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <Box minH="100vh" bg="gray.50" display="flex" alignItems="center">
        <Container maxW="md">
          <Card.Root bg="white" p={8} borderRadius="lg" shadow="lg" textAlign="center">
            <VStack gap={4}>
              <Box p={4} bg="green.100" borderRadius="full">
                <CheckCircle size={48} color="#38A169" />
              </Box>
              <Heading size="lg" color="green.600">
                Registration Submitted!
              </Heading>
              <Text color="gray.700">
                Thank you for registering with YourVoice. Your application is now pending
                admin approval. You will receive an email once your NGO has been verified.
              </Text>
              <Button
                colorScheme="purple"
                onClick={() => navigate('/')}
                mt={4}
              >
                Return to Home
              </Button>
            </VStack>
          </Card.Root>
        </Container>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg="gray.50" py={8}>
      <Container maxW="container.lg">
        <HStack mb={6}>
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={18} style={{ marginRight: '8px' }} />
            Back
          </Button>
        </HStack>

        <Card.Root bg="white" p={8} borderRadius="lg" shadow="lg">
          <VStack gap={6} align="stretch">
            {/* Header */}
            <VStack gap={2} textAlign="center">
              <Box p={4} bg="purple.100" borderRadius="full">
                <Building2 size={48} color="#6B46C1" />
              </Box>
              <Heading size="xl" color="purple.600">
                NGO Registration
              </Heading>
              <Text color="gray.600">
                Register your organization to partner with YourVoice
              </Text>
            </VStack>

            <form onSubmit={handleSubmit}>
              <VStack gap={6} align="stretch">
                {/* Organization Information */}
                <Box>
                  <Heading size="md" mb={4}>Organization Information</Heading>
                  <VStack gap={4}>
                    <Box w="full">
                      <Text mb={1} fontWeight="medium">Organization Name *</Text>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </Box>

                    <Box w="full">
                      <Text mb={1} fontWeight="medium">Registration Number *</Text>
                      <Input
                        name="registrationNumber"
                        value={formData.registrationNumber}
                        onChange={handleInputChange}
                        placeholder="Official NGO registration number"
                        required
                      />
                    </Box>

                    <Box w="full">
                      <Text mb={1} fontWeight="medium">Description *</Text>
                      <Textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        placeholder="Describe your organization's mission and activities"
                        rows={4}
                        required
                      />
                    </Box>
                  </VStack>
                </Box>

                {/* Contact Information */}
                <Box>
                  <Heading size="md" mb={4}>Contact Information</Heading>
                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                    <Box>
                      <Text mb={1} fontWeight="medium">Email *</Text>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </Box>

                    <Box>
                      <Text mb={1} fontWeight="medium">Phone *</Text>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </Box>

                    <Box>
                      <Text mb={1} fontWeight="medium">Website</Text>
                      <Input
                        type="url"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                        placeholder="https://example.org"
                      />
                    </Box>
                  </SimpleGrid>
                </Box>

                {/* Location */}
                <Box>
                  <Heading size="md" mb={4}>Location</Heading>
                  <VStack gap={4}>
                    <Box w="full">
                      <Text mb={1} fontWeight="medium">Address *</Text>
                      <Input
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                      />
                    </Box>

                    <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} w="full">
                      <Box>
                        <Text mb={1} fontWeight="medium">Province *</Text>
                        <select
                          name="province"
                          value={formData.province}
                          onChange={handleInputChange}
                          required
                          style={{
                            width: '100%',
                            padding: '8px',
                            borderRadius: '6px',
                            border: '1px solid #E2E8F0',
                          }}
                        >
                          <option value="">Select province</option>
                          {rwandaProvinces.map((province) => (
                            <option key={province} value={province}>
                              {province}
                            </option>
                          ))}
                        </select>
                      </Box>

                      <Box>
                        <Text mb={1} fontWeight="medium">District *</Text>
                        <Input
                          name="district"
                          value={formData.district}
                          onChange={handleInputChange}
                          required
                        />
                      </Box>
                    </SimpleGrid>
                  </VStack>
                </Box>

                {/* Service Areas */}
                <Box>
                  <Heading size="md" mb={4}>Service Areas *</Heading>
                  <Text fontSize="sm" color="gray.600" mb={3}>
                    Select all areas your organization provides services in
                  </Text>
                  <SimpleGrid columns={{ base: 2, md: 3 }} gap={2}>
                    {serviceAreaOptions.map((area) => (
                      <Button
                        key={area}
                        size="sm"
                        variant={selectedServiceAreas.includes(area) ? 'solid' : 'outline'}
                        colorScheme={selectedServiceAreas.includes(area) ? 'purple' : 'gray'}
                        onClick={() => toggleServiceArea(area)}
                      >
                        {area}
                      </Button>
                    ))}
                  </SimpleGrid>
                </Box>

                {/* Coverage Provinces */}
                <Box>
                  <Heading size="md" mb={4}>Coverage Provinces *</Heading>
                  <Text fontSize="sm" color="gray.600" mb={3}>
                    Select all provinces where your organization operates
                  </Text>
                  <HStack flexWrap="wrap" gap={2}>
                    {rwandaProvinces.map((province) => (
                      <Button
                        key={province}
                        size="sm"
                        variant={selectedProvinces.includes(province) ? 'solid' : 'outline'}
                        colorScheme={selectedProvinces.includes(province) ? 'purple' : 'gray'}
                        onClick={() => toggleProvince(province)}
                      >
                        {province}
                      </Button>
                    ))}
                  </HStack>
                </Box>

                {/* Account Credentials */}
                <Box>
                  <Heading size="md" mb={4}>Account Credentials</Heading>
                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                    <Box>
                      <Text mb={1} fontWeight="medium">Password *</Text>
                      <Input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        minLength={8}
                        required
                      />
                    </Box>

                    <Box>
                      <Text mb={1} fontWeight="medium">Confirm Password *</Text>
                      <Input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        minLength={8}
                        required
                      />
                    </Box>
                  </SimpleGrid>
                </Box>

                <Button
                  type="submit"
                  colorScheme="purple"
                  size="lg"
                  loading={loading}
                  w="full"
                >
                  Submit Registration
                </Button>
              </VStack>
            </form>
          </VStack>
        </Card.Root>
      </Container>
    </Box>
  );
};

export default NGORegistration;
