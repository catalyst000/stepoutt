import React from 'react'
import { Box, Image, Text, VStack, Heading } from '@chakra-ui/react'
import { motion } from 'framer-motion'

const destinations = [
  { name: 'Obudu Mountain Resort', image: '/obudu.webp' },
  { name: 'Zuma Rock', image: '/zuma.jpg' },
  { name: 'Yankari National Park', image: '/yankari.jpg' },
  { name: 'Lekki Conservation Centre', image: '/conserv.jpg' },
  { name: 'Erin Ijesha Waterfall', image: '/erin.jpg' },
  { name: 'Ngwo Pine Forest', image: '/pine.jpg' },
]

const MotionBox = motion(Box)

const TopDestinations = () => {
  return (
    <Box w="100%" bg="white" py="2rem" overflow="hidden">
      <VStack spacing={2}  mb="1.5rem">
        <Heading fontSize={["xl", "2xl"]} color="green.700">
          Top Destinations
        </Heading>
        <Text fontSize="sm">
          Swipe to explore beautiful places
        </Text>
      </VStack>

      <Box
        display="flex"
        gap="1rem"
        overflowX="scroll"
        px="1rem"
        py="0.5rem"
        sx={{
          '&::-webkit-scrollbar': { display: 'none' },
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
        }}
      >
        {destinations.map((dest, i) => (
          <MotionBox
            key={i}
            flex="0 0 auto"
            w="250px"
            h="150px"
            borderRadius="xl"
            overflow="hidden"
            position="relative"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
            bg="white"
            boxShadow="0 0 4px  black"
            _hover={{scale:1.03}}
          >
            <Image
              src={dest.image}
              alt={dest.name}
              w="100%"
              h="100%"
              objectFit="cover"
            />
            <Box
              position="absolute"
              bottom="0"
              left="0"
              right="0"
              bg="rgba(0, 100, 0, 0.4)"
              color="white"
              p="0.5rem"
              fontSize="sm"
              fontWeight="bold"
              textAlign="center"
            >
              {dest.name}
            </Box>
          </MotionBox>
        ))}
      </Box>
    </Box>
  )
}

export default TopDestinations
