import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import router from './components/Router/Router.jsx'
import { RouterProvider } from 'react-router'
import '@fontsource/inter/400.css'; 
import '@fontsource/inter/700.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
