import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter,createRoutesFromElements, Route, Router, RouterProvider } from "react-router-dom";
import './index.css'
import {App} from './App.tsx'
import { RRDApp } from './test_code/react_router_dom/RRD_App.tsx'


// pages
import { Home } from "./pages/home";
import { Company } from './pages/company.tsx';
import { SingIn } from './pages/singIn.tsx';
import { PostJob } from './pages/postJob.tsx';


const router= createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App/>} >
      <Route path="" element={<Home/>} />
      <Route path="company" element={<Company/>} />
      <Route path="signIn" element={<SingIn/>} />
      <Route path="postJob" element={<PostJob/>} />
    </Route>
  )
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
  
    
    {/* <RouterProvider router={router}/> */}
    {/* <App /> */}
    <RRDApp/>
  </StrictMode>,
)
