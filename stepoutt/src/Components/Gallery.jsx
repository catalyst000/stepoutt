import React from 'react'
import { Box, SimpleGrid, Image, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const Gallery = () => {
    const galleryImages = [
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
    "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
    "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
    "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
    "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
    "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
    "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
  "/image.jpg",
];

  return (
    <Box w="100%">
      <Text
        fontSize={["2xl", "3xl", "4xl"]}
        fontWeight="bold"
        color="green.300"
        textAlign="center"
        mb="4rem"
      >
        Explore Our Destinations
      </Text>

      <SimpleGrid columns={[1, 2, 3]} spacing="1rem" bg="red" w="100%" 
      p="0.6rem">
        {galleryImages.map((src, index) => (
          <MotionBox
          bg="red"
            key={index}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            borderRadius="20px"
            overflow="hidden"
            cursor="pointer"
          >
            <Image
              src={src}
              alt={`Gallery image ${index + 1}`}
              objectFit="cover"
              w="100%"
              h="250px"
              loading="eager"
            />
          </MotionBox>
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default Gallery

