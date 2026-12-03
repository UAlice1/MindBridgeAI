import { Box, Container, Grid, GridItem, Text, Input, Button, HStack, Link, VStack } from '@chakra-ui/react'
import { FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa'

export default function Footer() {
  return (
    <Box as="footer" bg="#1a1a1a" color="white" py={16}>
      <Container maxW="container.xl">
        <Grid
          templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }}
          gap={12}
          mb={12}
        >
          {/* Company Info */}
          <GridItem>
            <Text fontSize="2xl" fontWeight="bold" mb={6} color="white">
              YourVoice
            </Text>
            <Text fontSize="sm" color="#8b8b8b" mb={6} lineHeight="1.8" maxW="280px">
              A safe space for mental health support in Rwanda. Connecting you with professional help and resources when you need them most.
            </Text>
            <Link
              href="#"
              color="#e8b44f"
              fontSize="sm"
              fontWeight="medium"
              _hover={{ color: '#d4a03e' }}
              transition="color 0.2s"
            >
              read more →
            </Link>
          </GridItem>

          {/* Categories */}
          <GridItem>
            <Text 
              fontSize="xs" 
              fontWeight="bold" 
              mb={6} 
              textTransform="uppercase" 
              letterSpacing="1px"
              color="white"
            >
              CATEGORIES
            </Text>
            <VStack align="flex-start" spacing={3}>
              <Link 
                href="#" 
                color="#8b8b8b" 
                _hover={{ color: 'white' }} 
                fontSize="sm"
                transition="color 0.2s"
              >
                Mental Health Support
              </Link>
              <Link 
                href="#" 
                color="#8b8b8b" 
                _hover={{ color: 'white' }} 
                fontSize="sm"
                transition="color 0.2s"
              >
                Crisis Resources
              </Link>
              <Link 
                href="#" 
                color="#8b8b8b" 
                _hover={{ color: 'white' }} 
                fontSize="sm"
                transition="color 0.2s"
              >
                Professional Help
              </Link>
              <Link 
                href="#" 
                color="#8b8b8b" 
                _hover={{ color: 'white' }} 
                fontSize="sm"
                transition="color 0.2s"
              >
                Community Support
              </Link>
            </VStack>
          </GridItem>

          {/* Tag Cloud */}
          <GridItem>
            <Text 
              fontSize="xs" 
              fontWeight="bold" 
              mb={6} 
              textTransform="uppercase" 
              letterSpacing="1px"
              color="white"
            >
              TAG CLOUD
            </Text>
            <Box display="flex" flexWrap="wrap" gap={2}>
              <Box
                as="button"
                bg="#2b2b2b"
                color="#8b8b8b"
                px={4}
                py={2}
                fontSize="xs"
                fontWeight="medium"
                textTransform="uppercase"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ bg: '#3b3b3b', color: 'white' }}
              >
                SUPPORT
              </Box>
              <Box
                as="button"
                bg="#2b2b2b"
                color="#8b8b8b"
                px={4}
                py={2}
                fontSize="xs"
                fontWeight="medium"
                textTransform="uppercase"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ bg: '#3b3b3b', color: 'white' }}
              >
                THERAPY
              </Box>
              <Box
                as="button"
                bg="#2b2b2b"
                color="#8b8b8b"
                px={4}
                py={2}
                fontSize="xs"
                fontWeight="medium"
                textTransform="uppercase"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ bg: '#3b3b3b', color: 'white' }}
              >
                WELLNESS
              </Box>
              <Box
                as="button"
                bg="#2b2b2b"
                color="#8b8b8b"
                px={4}
                py={2}
                fontSize="xs"
                fontWeight="medium"
                textTransform="uppercase"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ bg: '#3b3b3b', color: 'white' }}
              >
                COUNSELING
              </Box>
              <Box
                as="button"
                bg="#2b2b2b"
                color="#8b8b8b"
                px={4}
                py={2}
                fontSize="xs"
                fontWeight="medium"
                textTransform="uppercase"
                cursor="pointer"
                transition="all 0.2s"
                _hover={{ bg: '#3b3b3b', color: 'white' }}
              >
                HELP
              </Box>
            </Box>
          </GridItem>

          {/* Subscribe */}
          <GridItem>
            <Text 
              fontSize="xs" 
              fontWeight="bold" 
              mb={6} 
              textTransform="uppercase" 
              letterSpacing="1px"
              color="white"
            >
              SUBSCRIBE
            </Text>
            <HStack spacing={0} mb={8}>
              <Input
                placeholder="Enter email address"
                bg="#2b2b2b"
                border="none"
                borderRadius="0"
                color="white"
                px={4}
                py={6}
                fontSize="sm"
                _placeholder={{ color: '#5b5b5b' }}
                _focus={{ outline: 'none', bg: '#333' }}
              />
              <Button
                bg="#e8b44f"
                color="white"
                borderRadius="0"
                px={8}
                py={6}
                fontSize="lg"
                fontWeight="bold"
                _hover={{ bg: '#d4a03e' }}
                transition="background 0.2s"
              >
                →
              </Button>
            </HStack>

            <Text 
              fontSize="xs" 
              fontWeight="bold" 
              mb={4} 
              textTransform="uppercase" 
              letterSpacing="1px"
              color="white"
            >
              FOLLOW US
            </Text>
            <HStack spacing={3}>
              <Link
                href="https://twitter.com"
                bg="#2b2b2b"
                w="40px"
                h="40px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                transition="all 0.2s"
                _hover={{ bg: '#3b3b3b' }}
              >
                <FaTwitter size={16} />
              </Link>
              <Link
                href="https://facebook.com"
                bg="#2b2b2b"
                w="40px"
                h="40px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                transition="all 0.2s"
                _hover={{ bg: '#3b3b3b' }}
              >
                <FaFacebook size={16} />
              </Link>
              <Link
                href="https://instagram.com"
                bg="#2b2b2b"
                w="40px"
                h="40px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                transition="all 0.2s"
                _hover={{ bg: '#3b3b3b' }}
              >
                <FaInstagram size={16} />
              </Link>
            </HStack>
          </GridItem>
        </Grid>

        {/* Bottom Bar */}
        <Box
          borderTop="1px solid"
          borderColor="#2b2b2b"
          pt={8}
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={4}
        >
          <Text fontSize="sm" color="#5b5b5b">
            Copyright ©2024 All rights reserved | This template is made with ♥ by YourVoice.rw
          </Text>
          <HStack spacing={8}>
            <Link 
              href="#" 
              fontSize="sm" 
              color="#8b8b8b" 
              _hover={{ color: 'white' }}
              transition="color 0.2s"
            >
              Terms
            </Link>
            <Link 
              href="#" 
              fontSize="sm" 
              color="#8b8b8b" 
              _hover={{ color: 'white' }}
              transition="color 0.2s"
            >
              Privacy
            </Link>
            <Link 
              href="#" 
              fontSize="sm" 
              color="#8b8b8b" 
              _hover={{ color: 'white' }}
              transition="color 0.2s"
            >
              Compliances
            </Link>
          </HStack>
        </Box>
      </Container>
    </Box>
  )
}
