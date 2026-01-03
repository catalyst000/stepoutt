import { Box, Text, Button, Image } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const MotionButton = motion(Button);

export default function AdventureCTA() {
  return (
    <Box
      w="100%"
      h={{ base: "300px", md: "400px" }}
      position="relative"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      textAlign="center"
      px="1rem"
      overflow="hidden"
    >
      {/* Eager-loaded background image */}
      <Image
        src="/CTAbgimage.webp"
        alt="CTA Background"
        objectFit="cover"
        w="100%"
        h="100%"
        position="absolute"
        top="0"
        left="0"
        zIndex={0}
        loading="lazy"
      />

      {/* Dark overlay */}
      <Box
        position="absolute"
        top={0}
        left={0}
        w="100%"
        h="100%"
        bg="rgba(0,0,0,0.4)"
        zIndex={1}
      />

      {/* Text content */}
      <Text
        fontSize={{ base: "lg", md: "2xl" }}
        fontWeight="bold"
        color="white"
        mb="2rem"
        zIndex={2}
      >
        Your Next Adventure Awaits — Discover beautiful destinations
        and unforgettable experiences today.
      </Text>

      {/* Motion button */}
      <MotionButton
        as={Link}
        to="/Tours"
        zIndex={2}
        bg="green"
        color="white"
        px="2.5rem"
        py="1.5rem"
        borderRadius="5px"
        _hover={{ bg: "#39FF14" }}
        whileHover={{ scale: 1.05 }}
        bgImage="url('/footlogo-removebg-preview.webp')"
        bgRepeat="no-repeat"
        bgPos="center"
        bgSize="contain"
      >
        Book a Tour
      </MotionButton>
    </Box>
  );
}
