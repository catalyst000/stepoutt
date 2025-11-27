import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Heading,
  VStack,
} from "@chakra-ui/react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function ContactForm() {
  return (
    <>
    <Link to="/" ><FaArrowLeft/></Link>
    <Box
      maxW="500px"
      mx="auto"
      mt="2rem"
      p={6}
      borderRadius="lg"
      bg="white"
      boxShadow="0 0 10px  green"
    >
      <Heading mb={4} size="lg" textAlign="center" color="green">
        Booking
      </Heading>

      <VStack spacing={4}>
        <FormControl>
          <FormLabel>Name</FormLabel>
          <Input placeholder="Enter your name" />
        </FormControl>

        <FormControl>
          <FormLabel>Email</FormLabel>
          <Input type="email" placeholder="Enter your email" />
        </FormControl>

        <FormControl>
          <FormLabel>Number of individuals intended for the adventure</FormLabel>
          <Input type="number" placeholder="" />
        </FormControl>

        <Button
          width="100%"
          colorScheme="blackAlpha"
          bg="white"
          boxShadow="0 0 4px  green"
          color="green"
          _hover={{ bg: "green.800", color:"white" }}
        >
          Send Message
        </Button>
      </VStack>
    </Box>
    </>
  );
}
