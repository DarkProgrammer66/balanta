import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import {BrowserRouter, Route, Routes} from "react-router";
import Header from "./components/Header.jsx";

import 'bootstrap/dist/css/bootstrap.min.css'
import MainLayout from "./layout/MainLayout.jsx";
import Home from "./pages/Home.jsx";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <Routes>
            <Route element={<MainLayout />} >
                <Route path="/" element={<Home />} />
            </Route>
        </Routes>
    </BrowserRouter>
  </StrictMode>,
)
