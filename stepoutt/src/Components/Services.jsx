import React from 'react'
import { Box, Text, SimpleGrid, VStack, Icon, Heading, Image, Flex } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { FaGlobeAfrica, FaHotel, FaCar, FaCamera } from 'react-icons/fa'


const MotionBox = motion.create(Box);
 const {ref:ref , inView:inView} = ({ triggerOnce:true , threshold:0.2
 })

const services = [
  {
    icon: FaGlobeAfrica,
    title: 'Guided Tours',
    desc: 'Experience curated adventures with local experts leading you through breathtaking destinations.',
    image: '/image2.jpg' ,
  },
  {
    icon: FaHotel,
    title: 'Hotel Reservations',
    desc: 'We help you book premium hotels at the best prices for a comfortable and safe stay.',
    image: '/image.jpg' ,
  },
  {
    icon: FaCar,
    title: 'Transportation',
    desc: 'Travel with ease — from airport pickups to destination transfers, we"ve got your ride covered.',
    image: '/image3.jpg' ,
  },
  {
    icon: FaCamera,
    title: 'Travel Photography',
    desc: 'Capture your memories in style with our professional travel photographers.',
    image: '/image.jpg' ,
  },
]
const Services = () => {
  return (
        <Box w="100%" h="fit-content"   bg="transparent"   border="4px solid white"
        
      p="1rem"
      align="center"
      justify="center">
      
              {/* Title */}
      <Heading mb={6} color="green.600" fontWeight="bold" fontSize="lg">
        Our Services
      </Heading>
            <Text mb={10} fontSize="sm" color="gray.600">
        Explore the range of experiences we offer to make your journey seamless and unforgettable.
      </Text>
      {/* Service cards/box */}
     <SimpleGrid columns={4} spacing={4}  rowGap={16} minChildWidth="250px"
     ref={ref}
     pt="1rem"
     w="100%"
     alignItems="center"
     justifyItems="center"

      bg="transparent">
        {services.map((service, index) => (
          <MotionBox m="2rem"
          boxShadow="0 0  3px  grey"
          _hover={{scale: 1.05}}
          key={index}
          whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0.4, y: 100 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 1.1 }} // stagger by index
          alignItems="center"
     justifyItems="center"
          w={{base:"260px", lg:"200px"}}
          h="100%"
          bg="transparent"
          borderTopLeftRadius="30px"
           borderTopRightRadius="30px"
          >
            <Image src={service.image} alt="service" borderTopLeftRadius="30px" borderTopRightRadius="30px" h="200px" w="100%" />
            <Icon as={service.icon} fontSize="3rem" color="green" bg="white"  mt="-40px" border="10px solid white" borderRadius="30px" />
            <Heading>
              <Text color="#115804ff" fontSize="lg" fontWeight="bold">{service.title}</Text>
            </Heading>
            <Text fontSize={{base:"12px", sm:"13px", lg:"15px", xl:"20px"}} p="0.2rem">{service.desc}</Text>

          </MotionBox>
        ))}
     </SimpleGrid>

       </Box>
  )
}

export default Services
