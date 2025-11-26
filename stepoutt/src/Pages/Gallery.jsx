import React from 'react'
import { Box, SimpleGrid, Image, Heading, VStack } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'

const galleryImages = [
  '/obudu.webp',
  '/zuma.jpg',
  '/yankari.jpg',
  '/erin.jpg',
  '/conserv.jpg',
  '/sea.png',
  '/pine.jpg',
  '/occean.png',
]

const MotionBox = motion(Box)

const Gallery = () => {
  return (
    <Box w="100%" py="2rem" px={["1rem", "2rem", "4rem"]} bg="gray.50">
       <Link to="/"><FaArrowLeft/></Link>
      {/* Page Header */}
      <VStack spacing={3} textAlign="center" mb="4rem">
        <Heading fontSize={["3xl", "4xl", "5xl"]} color="green.700">
          Gallery
        </Heading>
        <Box fontSize={["md", "lg"]} color="gray.600">
          Explore Nigeria through our lens
        </Box>
      </VStack>

      {/* Gallery Grid */}
      <SimpleGrid columns={[1, 2, 3, 4]} spacing="1.5rem">
        {galleryImages.map((img, i) => (
          <MotionBox
            key={i}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            borderRadius="xl"
            overflow="hidden"
            boxShadow="md"
          >
            <Image
              src={img}
              alt={`Gallery image ${i + 1}`}
              w="100%"
              h="200px"
              objectFit="cover"
              bgPosition="center"
              bgSize="cover"

            />
          </MotionBox>
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default Gallery
