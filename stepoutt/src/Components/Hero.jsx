import { Box, Button, Flex, Text } from '@chakra-ui/react'
import Navbar from './Navbar'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
const MotionButton = motion.create(Button)

const Hero = () => {
  return (
    <Box w="100%" h="80vh" minH="fit-content" loading="eager" bgImage="url('/hero-image.webp')" bgSize="cover" bgPosition="center" 
    border="4px solid white"
     borderRadius="20px"
      p="1rem">
        <Navbar/>
    <Flex h="60vh" w="100%" bg="transparent" align="center" justify="center" display="flex" flexDirection="column" >
        <Flex w="100%" h="fit-content" bg="transparent" align="center" justify="center" flexDirection="column">
            <Text as="h1" textAlign="center" 
            fontFamily="'Dancing Script', cursive"
            fontSize={["3xl", "4xl", "5xl", "6xl", "6xl"]}
            fontWeight="900"
            color="#39FF14"
            mb="1rem"
            >Beauty of Nature</Text>
            <Text as="h2" fontSize={["sm", "md", "lg", "xl"]} color="white" 
             mb="1rem"
             textAlign="center">Find peace, adventure, and beauty in every step you take.
Your journey begins with StepOutt.</Text>

            <MotionButton  as={Link} to="/Tours" bg="green" outline="none"
             border="none" h="40px" p="0 4em  0 4em"
              color="white"
              alt="explore button"
                      bgImage="url('/footlogo-removebg-preview.webp')"
               transition="all 0.3s ease-in-out"
               _hover={{bg:"#39FF14"}}
       whileHover={{
    scale: [1, 1.05, 1],
    boxShadow: "0 0 15px #39FF14",
    transition: { duration: 0.5, repeat: Infinity, ease: "easeInOut" },
  }}
>Explore</MotionButton>
        </Flex>
    </Flex>
       <Box id="circle" w="40px"
         h="40px" bg="white"
          borderRadius="40px"
            boxShadow="0 0 7px green"
             bgImage="url('/footlogo-removebg-preview.webp')"
              bgPosition="center" bgSize="contain"
               bgRepeat="no-repeat" 
               transition="all 0.3s ease-in-out"
               _hover={{ transform: "scale(1.1)", boxShadow: "0 0 15px green" }}>
    </Box>

  
    
    </Box>
    
  )
}

export default Hero

