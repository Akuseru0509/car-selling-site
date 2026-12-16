import { createBrowserRouter, Navigate } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import SiteLayout from './components/layout/SiteLayout'
import LandingScreen from './screens/LandingScreen'
import ModelScreen from './screens/ModelScreen'
import ServiceScreen from './screens/ServiceScreen'

const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: '/', element: <LandingScreen /> },
      { path: '/models', element: <ModelScreen /> },
      { path: '/services', element: <ServiceScreen /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
