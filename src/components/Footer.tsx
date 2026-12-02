import { Box, Container, Grid, GridItem, Text, Input, Button, HStack, Link, VStack } from '@chakra-ui/react'
import { FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa'

export default function Footer() {
  return (
    <Box as="footer" bg="#2d2d2d" color="white" py={12}>
      <Container maxW="container.xl">
        <Grid
          templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }}
          gap={8}
          mb={8}
        >
          {/* Company Info */}
          <GridItem>
            <Text fontSize="xl" fontWeight="bold" mb={4}>
              YourVoice
            </Text>
            <Text fontSize="sm" color="gray.400" mb={4} lineHeight="tall">
              A safe space for mental health support in Rwanda. This is a UI prototype, not a live care service.
            </Text>
            <Link
              href="#"
              color="orange.400"
              fontSize="sm"
              _hover={{ color: 'orange.300' }}
            >
              read more →
            </Link>
          </GridItem>

          {/* Categories */}
          <GridItem>
            <Text fontSize="lg" fontWeight="semibold" mb={4} textTransform="uppercase">
              CATEGORIES
            </Text>
            <VStack align="flex-start" spacing={3}>
              <Link href="#" color="gray.400" _hover={{ color: 'white' }} fontSize="sm">
                Mental Health Support
              </Link>
              <Link href="#" color="gray.400" _hover={{ color: 'white' }} fontSize="sm">
                Crisis Resources
              </Link>
              <Link href="#" color="gray.400" _hover={{ color: 'white' }} fontSize="sm">
                Professional Help
              </Link>
              <Link href="#" color="gray.400" _hover={{ color: 'white' }} fontSize="sm">
                Community Support
              </Link>
            </VStack>
          </GridItem>

          {/* Tag Cloud */}
          <GridItem>
            <Text fontSize="lg" fontWeight="semibold" mb={4} textTransform="uppercase">
              TAG CLOUD
            </Text>
            <HStack spacing={2} flexWrap="wrap">
              <Box
                as="span"
                bg="gray.700"
                px={3}
                py={1}
                borderRadius="md"
                fontSize="xs"
                fontWeight="medium"
                cursor="pointer"
                _hover={{ bg: 'gray.600' }}
              >
                SUPPORT
              </Box>
              <Box
                as="span"
                bg="gray.700"
                px={3}
                py={1}
                borderRadius="md"
                fontSize="xs"
                fontWeight="medium"
                cursor="pointer"
                _hover={{ bg: 'gray.600' }}
              >
                THERAPY
              </Box>
              <Box
                as="span"
                bg="gray.700"
                px={3}
                py={1}
                borderRadius="md"
                fontSize="xs"
                fontWeight="medium"
                cursor="pointer"
                _hover={{ bg: 'gray.600' }}
              >
                WELLNESS
              </Box>
              <Box
                as="span"
                bg="gray.700"
                px={3}
                py={1}
                borderRadius="md"
                fontSize="xs"
                fontWeight="medium"
                cursor="pointer"
                _hover={{ bg: 'gray.600' }}
              >
                COUNSELING
              </Box>
              <Box
                as="span"
                bg="gray.700"
                px={3}
                py={1}
                borderRadius="md"
                fontSize="xs"
                fontWeight="medium"
                cursor="pointer"
                _hover={{ bg: 'gray.600' }}
              >
                HELP
              </Box>
            </HStack>
          </GridItem>

          {/* Subscribe */}
          <GridItem>
            <Text fontSize="lg" fontWeight="semibold" mb={4} textTransform="uppercase">
              SUBSCRIBE
            </Text>
            <HStack spacing={0} mb={6}>
              <Input
                placeholder="Enter email address"
                bg="gray.700"
                border="none"
                borderRadius="0"
                _placeholder={{ color: 'gray.500' }}
                _focus={{ outline: 'none' }}
              />
              <Button
                bg="orange.400"
                color="white"
                borderRadius="0"
                px={6}
                _hover={{ bg: 'orange.500' }}
              >
                →
              </Button>
            </HStack>

            <Text fontSize="lg" fontWeight="semibold" mb={4} textTransform="uppercase">
              FOLLOW US
            </Text>
            <HStack spacing={4}>
              <Link
                href="#"
                bg="gray.700"
                p={2}
                borderRadius="md"
                display="flex"
                alignItems="center"
                justifyContent="center"
                _hover={{ bg: 'gray.600' }}
              >
                <FaTwitter size={18} />
              </Link>
              <Link
                href="#"
                bg="gray.700"
                p={2}
                borderRadius="md"
                display="flex"
                alignItems="center"
                justifyContent="center"
                _hover={{ bg: 'gray.600' }}
              >
                <FaFacebook size={18} />
              </Link>
              <Link
                href="#"
                bg="gray.700"
                p={2}
                borderRadius="md"
                display="flex"
                alignItems="center"
                justifyContent="center"
                _hover={{ bg: 'gray.600' }}
              >
                <FaInstagram size={18} />
              </Link>
            </HStack>
          </GridItem>
        </Grid>

        {/* Bottom Bar */}
        <Box
          borderTop="1px solid"
          borderColor="gray.700"
          pt={6}
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={4}
        >
          <Text fontSize="sm" color="gray.500">
            Copyright ©2021 All rights reserved | Made with ♥ by YourVoice Team
          </Text>
          <HStack spacing={6}>
            <Link href="#" fontSize="sm" color="gray.400" _hover={{ color: 'white' }}>
              Terms
            </Link>
            <Link href="#" fontSize="sm" color="gray.400" _hover={{ color: 'white' }}>
              Privacy
            </Link>
            <Link href="#" fontSize="sm" color="gray.400" _hover={{ color: 'white' }}>
              Compliances
            </Link>
          </HStack>
        </Box>
      </Container>
    </Box>
  )
}
