import React from "react";
import HomeCarousel from "@/components/HomeCarousel";
import Home_Navbar from "@/components/Home_Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  // you can import your components here

  return (
    <div className="page-container">
      <Home_Navbar />
      <div className="page-body">
        <div className="top-and-middle-body">

        </div>
        <div className="carousel-container">
          <HomeCarousel />
        </div>

      </div>
      <Footer />

      
    </div>
    
  );



}
