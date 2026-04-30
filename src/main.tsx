import { createRoot } from 'react-dom/client'
import LandingPage from "./pages/LandingPage";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";



const router = createBrowserRouter ([
  {
    path: '/',
    element: <LandingPage/>
  }
]);

createRoot(document.getElementById('root')!).render(
    <RouterProvider router= {router}/>
)
