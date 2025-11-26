import React from 'react'
import { Box, VStack, Heading, Text, SimpleGrid, Icon } from '@chakra-ui/react'
import { FaGlobeAfrica, FaSmile, FaHotel, FaArrowLeft } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const features = [
  { icon: FaGlobeAfrica, title: 'Expert Guides', desc: 'Our guides know every corner of Nigeria’s beautiful spots.' },
  { icon: FaHotel, title: 'Comfort & Safety', desc: 'We provide safe and comfortable tours for all travelers.' },
  { icon: FaSmile, title: 'Memorable Experiences', desc: 'Every tour is crafted to create lifelong memories.' },
]

const AboutUs = () => {
  return (
    <Box w="100%" py="2rem" px={["1rem", "2rem", "4rem"]} bg="gray.50">
       <Link to="/"><FaArrowLeft/></Link>
      {/* Header */}
      <VStack spacing={3} textAlign="center" mb="4rem">
        <Heading fontSize={["3xl", "4xl", "5xl"]} color="green.700">
          About Us
        </Heading>
        <Text fontSize={["md", "lg"]} color="gray.600">
          Connecting you to Nigeria’s wonders
        </Text>
      </VStack>

      {/* Our Story */}
      <VStack spacing={5} maxW="800px" mx="auto" mb="5rem" textAlign="center">
        <Text color="gray.700">
          StepOutt was founded to showcase the beauty of Nigeria’s landscapes, culture, and experiences to both locals and international travelers.
        </Text>
        <Text color="gray.700">
          Our mission is to provide curated, safe, and unforgettable travel experiences that let you connect with nature, culture, and adventure.
        </Text>
      </VStack>

      {/* Why Choose Us */}
      <SimpleGrid columns={[1, 2, 3]} spacing="2rem">
        {features.map((feature, i) => (
          <Box
            key={i}
            bg="white"
            borderRadius="2xl"
            p="2rem"
            textAlign="center"
            boxShadow="md"
          >
            <Icon as={feature.icon} boxSize={10} mb={3} color="green.600" />
            <Heading fontSize="xl" mb={2} color="green.700">
              {feature.title}
            </Heading>
            <Text color="gray.600" fontSize="sm">
              {feature.desc}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default AboutUs
