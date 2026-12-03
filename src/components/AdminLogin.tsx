import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Heading, 
  Input, 
  Button, 
  VStack, 
  HStack,
  Text,
  Card
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { Shield, AlertCircle } from 'lucide-react';
import { toaster } from './AppToaster';

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8080/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminUser', JSON.stringify(data.admin));
        
        toaster.create({
          title: 'Login successful',
          description: `Welcome back, ${data.admin.name}`,
          type: 'success',
        });

        navigate('/admin/dashboard');
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minH="100vh" bg="gray.50" display="flex" alignItems="center">
      <Container maxW="md">
        <Card.Root bg="white" p={8} borderRadius="lg" shadow="lg">
          <VStack gap={6}>
            {/* Logo */}
            <Box p={4} bg="purple.100" borderRadius="full">
              <Shield size={48} color="#6B46C1" />
            </Box>

            <VStack gap={2} textAlign="center">
              <Heading size="xl" color="purple.600">
                Admin Portal
              </Heading>
              <Text color="gray.600">
                Sign in to manage YourVoice platform
              </Text>
            </VStack>

            {/* Error Alert */}
            {error && (
              <Box 
                bg="red.50" 
                border="1px" 
                borderColor="red.200" 
                borderRadius="md" 
                p={3}
                w="full"
              >
                <HStack gap={2}>
                  <AlertCircle size={18} color="#E53E3E" />
                  <Text color="red.700" fontSize="sm">{error}</Text>
                </HStack>
              </Box>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} style={{ width: '100%' }}>
              <VStack gap={4}>
                <Box w="full">
                  <Text mb={2} fontWeight="medium">Email</Text>
                  <Input
                    type="email"
                    placeholder="admin@yourvoice.rw"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    size="lg"
                  />
                </Box>

                <Box w="full">
                  <Text mb={2} fontWeight="medium">Password</Text>
                  <Input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    size="lg"
                  />
                </Box>

                <Button
                  type="submit"
                  colorScheme="purple"
                  size="lg"
                  w="full"
                  loading={loading}
                  mt={2}
                >
                  Sign In
                </Button>
              </VStack>
            </form>

            <Text fontSize="sm" color="gray.600" textAlign="center">
              Default credentials: admin@yourvoice.rw / admin123456
            </Text>
          </VStack>
        </Card.Root>
      </Container>
    </Box>
  );
};

export default AdminLogin;
