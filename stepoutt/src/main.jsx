import React, { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import Gallery from './Pages/Gallery.jsx'
import Tours from './Pages/Tours.jsx'
import AboutUs from './Pages/AboutUs.jsx'
import { ChakraProvider } from '@chakra-ui/react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Form from './Pages/Form.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/Gallery',
    element: <Gallery/>,
  },
  {
    path:'/Tours',
    element: <Tours/>,
  },
  {
    path:'/AboutUs',
    element: <AboutUs/>,
  },
  {
    path:'/Form',
    element:<Form/>,
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChakraProvider>
      <RouterProvider router={router} />
    </ChakraProvider>
  </StrictMode>
)
