import React, { useState } from 'react';
import {
  Box,
  Button,
  Input,
  Textarea,
  VStack,
  HStack,
  Text,
  SimpleGrid,
  DialogRoot,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogTitle,
  DialogCloseTrigger,
} from '@chakra-ui/react';
import { Plus } from 'lucide-react';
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

interface Props {
  onSuccess?: () => void;
}

const AdminCreateNGO: React.FC<Props> = ({ onSuccess }) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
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

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      registrationNumber: '',
      description: '',
      address: '',
      province: '',
      district: '',
      website: '',
    });
    setSelectedServiceAreas([]);
    setSelectedProvinces([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:8080/api/admin/ngos/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          serviceAreas: selectedServiceAreas,
          coverageProvinces: selectedProvinces,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toaster.create({
          title: 'NGO Created Successfully',
          description: `${formData.name} has been registered and approved`,
          type: 'success',
        });
        resetForm();
        setOpen(false);
        onSuccess?.();
      } else {
        toaster.create({
          title: 'Failed to Create NGO',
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

  return (
    <>
      <Button
        colorScheme="purple"
        onClick={() => setOpen(true)}
      >
        <Plus size={18} style={{ marginRight: '8px' }} />
        Create NGO
      </Button>

      <DialogRoot open={open} onOpenChange={(e) => setOpen(e.open)} size="xl">
        <DialogContent maxH="90vh" overflowY="auto">
          <DialogHeader>
            <DialogTitle>Create New NGO</DialogTitle>
            <DialogCloseTrigger />
          </DialogHeader>

          <form onSubmit={handleSubmit}>
            <DialogBody>
              <VStack gap={4} align="stretch">
                {/* Organization Information */}
                <Box>
                  <Text fontSize="lg" fontWeight="medium" mb={3}>
                    Organization Information
                  </Text>
                  <VStack gap={3}>
                    <Box w="full">
                      <Text mb={1} fontSize="sm" fontWeight="medium">
                        Organization Name *
                      </Text>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </Box>

                    <Box w="full">
                      <Text mb={1} fontSize="sm" fontWeight="medium">
                        Registration Number *
                      </Text>
                      <Input
                        name="registrationNumber"
                        value={formData.registrationNumber}
                        onChange={handleInputChange}
                        required
                      />
                    </Box>

                    <Box w="full">
                      <Text mb={1} fontSize="sm" fontWeight="medium">
                        Description *
                      </Text>
                      <Textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        rows={3}
                        required
                      />
                    </Box>
                  </VStack>
                </Box>

                {/* Contact Information */}
                <Box>
                  <Text fontSize="lg" fontWeight="medium" mb={3}>
                    Contact Information
                  </Text>
                  <SimpleGrid columns={2} gap={3}>
                    <Box>
                      <Text mb={1} fontSize="sm" fontWeight="medium">
                        Email *
                      </Text>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </Box>

                    <Box>
                      <Text mb={1} fontSize="sm" fontWeight="medium">
                        Phone *
                      </Text>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </Box>

                    <Box>
                      <Text mb={1} fontSize="sm" fontWeight="medium">
                        Password *
                      </Text>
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
                      <Text mb={1} fontSize="sm" fontWeight="medium">
                        Website
                      </Text>
                      <Input
                        type="url"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                      />
                    </Box>
                  </SimpleGrid>
                </Box>

                {/* Location */}
                <Box>
                  <Text fontSize="lg" fontWeight="medium" mb={3}>
                    Location
                  </Text>
                  <VStack gap={3}>
                    <Box w="full">
                      <Text mb={1} fontSize="sm" fontWeight="medium">
                        Address *
                      </Text>
                      <Input
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                      />
                    </Box>

                    <SimpleGrid columns={2} gap={3} w="full">
                      <Box>
                        <Text mb={1} fontSize="sm" fontWeight="medium">
                          Province *
                        </Text>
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
                        <Text mb={1} fontSize="sm" fontWeight="medium">
                          District *
                        </Text>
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
                  <Text fontSize="lg" fontWeight="medium" mb={3}>
                    Service Areas *
                  </Text>
                  <SimpleGrid columns={2} gap={2}>
                    {serviceAreaOptions.map((area) => (
                      <Button
                        key={area}
                        size="sm"
                        variant={
                          selectedServiceAreas.includes(area) ? 'solid' : 'outline'
                        }
                        colorScheme={
                          selectedServiceAreas.includes(area) ? 'purple' : 'gray'
                        }
                        onClick={() => toggleServiceArea(area)}
                        type="button"
                      >
                        {area}
                      </Button>
                    ))}
                  </SimpleGrid>
                </Box>

                {/* Coverage Provinces */}
                <Box>
                  <Text fontSize="lg" fontWeight="medium" mb={3}>
                    Coverage Provinces *
                  </Text>
                  <HStack flexWrap="wrap" gap={2}>
                    {rwandaProvinces.map((province) => (
                      <Button
                        key={province}
                        size="sm"
                        variant={
                          selectedProvinces.includes(province) ? 'solid' : 'outline'
                        }
                        colorScheme={
                          selectedProvinces.includes(province) ? 'purple' : 'gray'
                        }
                        onClick={() => toggleProvince(province)}
                        type="button"
                      >
                        {province}
                      </Button>
                    ))}
                  </HStack>
                </Box>
              </VStack>
            </DialogBody>

            <DialogFooter>
              <HStack>
                <Button
                  variant="ghost"
                  onClick={() => setOpen(false)}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  colorScheme="purple"
                  loading={loading}
                >
                  Create & Approve NGO
                </Button>
              </HStack>
            </DialogFooter>
          </form>
        </DialogContent>
      </DialogRoot>
    </>
  );
};

export default AdminCreateNGO;
