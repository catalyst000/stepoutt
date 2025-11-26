import { Avatar, Box, Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react'
import React from 'react'
import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'

const MotionBox = motion.create(Box);
 const {ref:ref , inView:inView} = ({ triggerOnce:true , threshold:0.2
 })


const Testimonials = () => {
  return (
    <Box w="100%" 
          h="fit-content"   
          bg="transparent"
          border="4px solid white"  
          p="1rem"
          align="center"
          justify="center">
              <Heading mb={6} color="green.600"fontSize="lg"  fontWeight="bold">
                What our customers say?
              </Heading>
              
<SimpleGrid
ref={ref}
        columns={{ base: 1, md: 2, lg: 3 }}
        spacing={{ base: 6, md: 8 }}
        justifyItems="space-evenly"
      >

        {/* Review 1 */}
        <MotionBox

    initial={{ opacity: 0.4, y: 100 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 1.1 }}
         p="0.5rem"
          bg="green.100"
          h="fit-content"
          maxW="350px"
          rounded="2xl"
          m="auto"
          _hover={{boxShadow:"0  0 3px green"}}
        >
          <Flex align="start">
            <Text fontSize="100px" color="green" fontWeight="bold" lineHeight="1" textAlign="center"  >❛❛</Text>
          </Flex>
          <Text p="1rem" fontSize="lg" color="gray.700">
            StepOutt planned everything perfectly! From the tours to the hotel, every detail was handled smoothly. I felt completely taken care of.
          </Text>
          <Flex w="100%" h="40px" align="center" justify="end" textAlign="center" >
            {/* Avatar */}
            <Box bgImage="url('/boy.webp')" h="30px" w="30px" borderRadius="40px" bgRepeat="no-repeat" bgSize="cover" bgPosition="cover">
            </Box>
             
          <Flex w="fit-content" h="fit-content" flexDirection="column">
            <Heading fontSize="12px"  ml="0.4rem" textAlign="center" mr="1rem" color="green.600">
             Alex j.
            </Heading>
            {/*  rating */}
            <Flex>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar color="grey"        fontSize="10px"/>
            </Flex>
          </Flex>
          </Flex>
        </MotionBox>

          {/* Review 2 */}
        <MotionBox
         initial={{ opacity: 0.4, y: 100 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, amount: 0.2 }}
         transition={{ duration: 1.1 }}
         p="0.8rem"
          bg="green.100"
          h="fit-content"
          maxW="350px"
          rounded="2xl"
          m="auto"
          _hover={{boxShadow:"0  0 3px green"}}
        >
          <Flex align="start">
            <Text fontSize="100px" color="green" fontWeight="bold" lineHeight="1" textAlign="center"  >❛❛</Text>
          </Flex>
          <Text p="1rem" fontSize="lg" color="gray.700">
            StepOutt made my trip unforgettable! Their attention to detail and personalized service exceeded my expectations. Highly recommend!
          </Text>
          <Flex w="100%" h="40px" align="center" justify="end" textAlign="center" >
            {/* Avatar */}
            <Box bgImage="url('/erin.jpg')" h="30px" w="30px" borderRadius="40px" bgRepeat="no-repeat" bgSize="cover" bgPosition="cover">
            </Box>
             
          <Flex w="fit-content" h="fit-content" flexDirection="column">
            <Heading fontSize="12px"  ml="0.4rem" textAlign="center" mr="1rem" color="green.600">
             Erin Danss.
            </Heading>
            {/*  rating */}
            <Flex>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar  color="#f0a418ff"        fontSize="10px"/>
            </Flex>
          </Flex>
          </Flex>
        </MotionBox>



        {/* Review 3 */}
        <MotionBox
            initial={{ opacity: 0.4, y: 100 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, amount: 0.2 }}
         transition={{ duration: 1.1 }}
         p="0.5rem"
          bg="green.100"
          h="fit-content"
          maxW="350px"
          rounded="2xl"
          m="auto"
          _hover={{boxShadow:"0  0 3px green"}}
        >
          <Flex align="start">
            <Text fontSize="100px" color="green" fontWeight="bold" lineHeight="1" textAlign="center"  >❛❛</Text>
          </Flex>
          <Text p="1rem" fontSize="lg" color="gray.700">
            StepOutt handled my trip flawlessly. From transport to activities, everything was arranged with care and precision.
          </Text>
          <Flex w="100%" h="40px" align="center" justify="end" textAlign="center" >
            {/* Avatar */}
            <Box bgImage="url('/tom.webp')" h="30px" w="30px" borderRadius="40px" bgRepeat="no-repeat" bgSize="cover" bgPosition="cover">
            </Box>       
          <Flex w="fit-content" h="fit-content" flexDirection="column">
            <Heading fontSize="12px"  ml="0.4rem" textAlign="center" mr="1rem" color="green.600">
             Tom kins 
            </Heading>
            {/*  rating */}
            <Flex>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar color="#f0a418ff" fontSize="10px"/>
            <FaStar color="grey" fontSize="10px"/>
            <FaStar color="grey"        fontSize="10px"/>
            </Flex>
          </Flex>
          </Flex>
        </MotionBox>
      </SimpleGrid>        
    </Box>
  )
}

export default Testimonials
