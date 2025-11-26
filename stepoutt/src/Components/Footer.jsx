import React from 'react'
import { Box, Flex, Text, VStack, HStack, Link, Icon, Image } from '@chakra-ui/react'
import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <Box bg="gray.900" color="gray.200" py="4rem" px={["2rem", "4rem"]}>
      <Flex
        direction={["column", "row"]}
        justify="space-between"
        align="flex-start"
        mb="2rem"
      >
        {/* Brand / Logo */}
        <VStack align="flex-start" spacing={2} mb={["2rem", "0"]}>
          <Text fontSize="2xl" fontWeight="bold" color="green.400">
            StepOutt
          </Text>
          <Text fontSize="sm">
            Explore the best destinations in Nigeria with us
          </Text>
        </VStack>

        {/* Quick Links */}
        <VStack align="flex-start" spacing={2} mb={["2rem", "0"]}>
          <Text fontWeight="bold" color="green.400">Quick Links</Text>
          <Link href="/" _hover={{ textDecoration: 'underline' }}>Home</Link>
          <Link href="/destinations" _hover={{ textDecoration: 'underline' }}>Destinations</Link>
          <Link href="/packages" _hover={{ textDecoration: 'underline' }}>Packages</Link>
          <Link href="/blog" _hover={{ textDecoration: 'underline' }}>Blog</Link>
          <Link href="/contact" _hover={{ textDecoration: 'underline' }}>Contact</Link>
        </VStack>

        {/* Social Media */}
        <VStack align="flex-start" spacing={2}>
          <Text fontWeight="bold" color="green.400">Follow Us</Text>
          <HStack spacing={4}>
            <Link href="#"><Icon as={FaInstagram} boxSize={5} color="white" /></Link>
            <Link href="#"><Icon as={FaFacebook} boxSize={5} color="white" /></Link>
            <Link href="#" _hover={{color:"green.600"}}><Icon as={FaTwitter} boxSize={5} color="white"  /></Link>
          </HStack>
        </VStack>
      </Flex>

      {/* Bottom copyright */}
      <Text fontSize="sm" textAlign="center" borderTop="1px solid rgba(255,255,255,0.1)" pt="2rem">
        © 2025 StepOutt. All rights reserved.
      </Text>
    </Box>
  )
}

export default Footer
