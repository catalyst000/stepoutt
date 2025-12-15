import { Box, Text, Button } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const MotionButton = motion(Button);

export default function AdventureCTA() {
  return (
    <Box
      w="100%"
      h={{ base: "300px", md: "400px" }}
      bgImage="url('/CTAbgimage.webp')" 
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
      position="relative"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      textAlign="center"
      px="1rem"
      _after={{
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        w: "100%",
        h: "100%",
        bg: "rgba(0,0,0,0.4)", // dark overlay
        zIndex: 0,
      }}
    >
      <Text
        fontSize={{ base: "lg", md: "2xl" }}
        fontWeight="bold"
        color="white"
        mb="2rem"
        zIndex={1}
      >
        Your Next Adventure Awaits — Discover beautiful destinations
        and unforgettable experiences today.
      </Text>

      <MotionButton
        zIndex={1}
        as={Link}
        to="/Tours"
        bg="green"
        color="white"
        px="2.5rem"
        py="1.5rem"
        borderRadius="5px"
        _hover={{ bg: "#39FF14" }}
        whileHover={{ scale: 1.05 }}
        bgImage="url('/footlogo-removebg-preview.webp')"
      >
        Book a Tour
      </MotionButton>
    </Box>
  );
}
