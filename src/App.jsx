import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

//-----------------------------------------------------Components
import Home from "../comp/Home"
import Navbar from '../comp/Navbar';
import Deals from '../comp/Deals'
import AdminLogin from "./Adminlogin"; 
import AdminDashboard from "./Admindashboard";
import Userlogin from '../Userlogin';
import ContactUs from '../comp/Contactus';
// import Aboutus from '../comp/Aboutus';
import Gallery from '../comp/Gallery';
import "./App.css"
import 'boxicons'
//---------------------------------------------------------------
 

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/userlogin" element={< Userlogin/>} />
        <Route path="/contactus" element={< ContactUs/>} />
        {/* <Route path="/aboutus" element={< Aboutus/>} /> */}
        <Route path="/gallery" element={< Gallery/>} />
        
      </Routes>
    </Router>
  </StrictMode>
);