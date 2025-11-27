import React from 'react'
import { Box, SimpleGrid, Image, Heading, Text, Button, VStack } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'

const tours = [
  {
    name: 'Obudu Mountain Adventure',
    image: '/obudu.webp',
    desc: 'Hike mountains, enjoy cable cars and scenic views.',
    duration: '3 Days',
    price: '₦120,000',
  },
  {
    name: 'Zuma Rock Exploration',
    image: '/zuma.jpg',
    desc: 'Visit the iconic rock formation and surrounding nature.',
    duration: '1 Day',
    price: '₦40,000',
  },
  {
    name: 'Yankari Safari',
    image: '/yankari.jpg',
    desc: 'Experience wildlife and warm springs in Bauchi.',
    duration: '2 Days',
    price: '₦90,000',
  },
  {
    name: 'Lekki Canopy Walk',
    image: '/erin.jpg',
    desc: 'Walk among the trees and enjoy tropical wildlife.',
    duration: '1 Day',
    price: '₦30,000',
  },
]

const MotionBox = motion(Box)

const Tours = () => {
  return (
    <Box w="100%" py="2rem" px={["1rem", "2rem", "4rem"]} bg="gray.50">
      <Link to="/"><FaArrowLeft/></Link>
      {/* Page Header */}
      <VStack spacing={3} textAlign="center" mb="4rem">
        <Heading fontSize={["2xl", "3xl", "4xl"]} color="green.700">
          Explore Our Tours
        </Heading>
        <Text fontSize={["md", "lg"]} color="gray.600">
          Discover curated experiences across Nigeria
        </Text>
      </VStack>

      {/* Tours Grid */}
      <SimpleGrid columns={[1, 2, 3]} spacing="2rem">
        {tours.map((tour, i) => (
          <MotionBox
            key={i}
            whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            bg="white"
            boxShadow="md"
            borderRadius="2xl"
            overflow="hidden"
          >
            <Image
              src={tour.image}
              alt={tour.name}
              w="100%"
              h="200px"
              objectFit="cover"
            />
            <Box p="1.5rem">
              <Heading fontSize="xl" mb={2} color="green.700">
                {tour.name}
              </Heading>
              <Text fontSize="sm" color="gray.600" mb={3}>
                {tour.desc}
              </Text>
              <Text fontSize="sm" fontWeight="bold" mb={2}>
                Duration: {tour.duration} | Price: {tour.price}
              </Text>
              <Box colorScheme="green" border="1px solid green" w="fit-content" p="0.2rem" color="green" borderRadius="5px">
                <Link as="button" to="/Form" fontSize="sm"  variant="outline" >
                  Book Now
                </Link>
              </Box>
            </Box>
          </MotionBox>
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default Tours
