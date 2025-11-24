import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom';
import './main.css'
import AppRoutes from "./Routes/AppRouter"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={AppRoutes}/>
  </StrictMode>,
);


