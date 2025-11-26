import { Box, Flex, Image, Link } from '@chakra-ui/react'
import { Link as RouterLink } from "react-router-dom";
import React from 'react'

const Navbar = () => {
  return (
    <Flex bg="transparent" w="100%" h="80px" justify="space-between" align="center">
        <Image src="/footlogo-removebg-preview.webp" alt="Logo"  w="40px" h="40px" m="0.4rem"/>
        <Flex w="fit-ontent" h="100%" justify="flex-end" align="center" bg="transparent" m="0.4rem" >
            <Link  to="/Tours"  as={RouterLink}  mx="0.2rem" my="2rem" fontSize={{base:"0.85rem", lg:"1.2rem"}} fontWeight="bold" color="#39FF14" transition="all 0.3s ease-in-out" _hover={{borderBottom:"3px solid green", textDecoration:"none", color:"white"}}>Tours </Link>
            <Link to="/Gallery"  as={RouterLink} mx="0.2rem" my="2rem" fontSize={{base:"0.85rem", lg:"1.2rem"}} fontWeight="bold" color="#39FF14" transition="all 0.3s ease-in-out" _hover={{borderBottom:"3px solid green", textDecoration:"none", color:"white"}}>Gallery</Link>
            <Link to="/AboutUs"  as={RouterLink} mx="0.2rem" my="2rem" fontSize={{base:"0.85rem", lg:"1.2rem"}} fontWeight="bold" color="#39FF14" transition="all 0.3s ease-in-out" _hover={{borderBottom:"3px solid green", textDecoration:"none", color:"white"}} >AboutUs</Link>
        </Flex>
    </Flex>
  )
}

export default Navbar
