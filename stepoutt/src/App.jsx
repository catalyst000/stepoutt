import { Box, Text } from '@chakra-ui/react'
import Hero from './Components/Hero'
import Services from './Components/Services'
import Testimonials from './Components/Testimonials'
import Footer from './Components/Footer'
import TopDestinations from './Components/TopDestinations'
import BottomCTA from './Components/BottomCTA'

const App = () => {
  return (
    <Box>
      <Box h="fit-content" w="100%" ><Hero/></Box>
      <Box h="fit-content" w="100%" ><Services/></Box>
      <Box h="fit-content" w="100%" ><TopDestinations/></Box>
      <Box h="fit-content" w="100%" ><Testimonials/></Box>
      <Box h="fit-content" w="100%" ><BottomCTA/></Box>
      <Box h="fit-content" w="100%" ><Footer/></Box>
    </Box>
  )
}

export default App
