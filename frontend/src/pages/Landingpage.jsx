//import {useState} from "react";
//import axios from "axios";
import {Link} from "react-router-dom";
import LandingPages from "../components/LandingPage/landingPages";

// src/pages/LandingPage.jsx
//import { Navbar } from '../components/Navbar';
//import { Hero } from '../components/Hero';
//import { Features } from '../components/Features';
//import { ChatWidget } from '../components/ChatWidget';
//import { NavBar } from "../components/navBar";
//import { ProductsCarousel } from "../components/productsCarousel";
//import { ContentSection } from "../components/contentSection";  
/*
export function LandingPage() {
  return (
    <div className="relative font-sans text-gray-900">
      <NavBar />
      <main>
        <ProductsCarousel />
        <ContentSection />
      </main>
      <ChatWidget /> 

      <footer className="">

      </footer>
    </div>
  );
}
*/
const LandingPage = () =>{
    return(
        <div className="pt-14 bg-black">
            <LandingPages isAuthenticated={false} />
        </div>
    
    );
};

export default LandingPage;