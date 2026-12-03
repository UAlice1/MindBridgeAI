import { useState } from 'react';
import {
  Box,
  Button,
  Input,
  VStack,
  Text,
  Heading,
  useToast,
  Card,
  HStack,
  Badge,
  Spinner,
  Alert
} from '@chakra-ui/react';
import { authApi, type LoginResponse } from '../service/api/auth.api';

interface AnonymousLoginProps {
  onLoginSuccess: (data: LoginResponse) => void;
}

export function AnonymousLogin({ onLoginSuccess }: AnonymousLoginProps) {
  const [hash, setHash] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [verifyData, setVerifyData] = useState<any>(null);
  const toast = useToast();

  const handleVerify = async () => {
    if (!hash || hash.length < 5) {
      toast({
        title: 'Invalid Hash',
        description: 'Hash must be at least 5 characters',
        status: 'error',
        duration: 3000,
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await authApi.verify(hash);
      setVerifyData(result);
      
      if (result.exists) {
        toast({
          title: 'Hash Found!',
          description: 'You can login with this hash',
          status: 'success',
          duration: 3000,
        });
      } else {
        toast({
          title: 'New User',
          description: 'This hash will create a new account',
          status: 'info',
          duration: 3000,
        });
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to verify hash',
        status: 'error',
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!hash || hash.length < 5) {
      toast({
        title: 'Invalid Hash',
        description: 'Hash must be at least 5 characters',
        status: 'error',
        duration: 3000,
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await authApi.login(hash);
      
      toast({
        title: 'Login Successful!',
        description: `Welcome back! Found ${result.history.conversationCount} conversations`,
        status: 'success',
        duration: 3000,
      });

      // Store hash in localStorage
      localStorage.setItem('anonymousHash', hash);
      
      onLoginSuccess(result);
    } catch (error: any) {
      toast({
        title: 'Login Failed',
        description: error.message || 'Could not login with this hash',
        status: 'error',
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box maxW="500px" mx="auto" mt={8} p={6}>
      <VStack gap={6} align="stretch">
        <Box textAlign="center">
          <Heading size="lg" mb={2}>Anonymous Login</Heading>
          <Text color="gray.600">
            Enter your anonymous hash to access your previous conversations
          </Text>
        </Box>

        <Card.Root p={6}>
          <VStack gap={4} align="stretch">
            <Box>
              <Text mb={2} fontWeight="medium">
                Your Anonymous Hash
              </Text>
              <Input
                placeholder="YV-XXXXX or any unique identifier"
                value={hash}
                onChange={(e) => {
                  setHash(e.target.value);
                  setVerifyData(null);
                }}
                size="lg"
                disabled={isLoading}
              />
              <Text fontSize="sm" color="gray.500" mt={1}>
                At least 5 characters. Example: YV-A1B2C3
              </Text>
            </Box>

            {verifyData && (
              <Alert.Root status={verifyData.exists ? 'success' : 'info'}>
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>
                    {verifyData.exists ? 'Existing User' : 'New User'}
                  </Alert.Title>
                  <Alert.Description>
                    {verifyData.exists ? (
                      <VStack align="start" gap={1} mt={2}>
                        <Text>
                          Member since: {new Date(verifyData.user.memberSince).toLocaleDateString()}
                        </Text>
                        <HStack>
                          <Badge colorScheme="blue">
                            {verifyData.user.conversationCount} conversations
                          </Badge>
                          <Badge colorScheme="green">
                            {verifyData.user.reportCount} reports
                          </Badge>
                        </HStack>
                      </VStack>
                    ) : (
                      <Text>{verifyData.message}</Text>
                    )}
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>
            )}

            <HStack gap={3}>
              <Button
                onClick={handleVerify}
                isLoading={isLoading}
                variant="outline"
                flex={1}
                disabled={!hash || hash.length < 5}
              >
                Verify Hash
              </Button>
              <Button
                onClick={handleLogin}
                isLoading={isLoading}
                colorScheme="blue"
                flex={1}
                disabled={!hash || hash.length < 5}
              >
                {verifyData?.exists ? 'Login' : 'Create & Login'}
              </Button>
            </HStack>
          </VStack>
        </Card.Root>

        <Box textAlign="center" p={4} bg="blue.50" borderRadius="md">
          <Text fontSize="sm" color="blue.800">
            🔒 <strong>Privacy First:</strong> No personal information required. 
            Your hash is your only identifier.
          </Text>
        </Box>

        <Box textAlign="center">
          <Text fontSize="sm" color="gray.600">
            Don't have a hash? Enter any unique text to create one.
          </Text>
        </Box>
      </VStack>
    </Box>
  );
}
