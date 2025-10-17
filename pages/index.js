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
          <div className="hero">
            <div className="hero-title">Time Stacked Back in YOUR Favour!</div>
            <button className="hero-btn">Try Now</button>
          </div>
          <div className="about-section">

          </div>
        </div>
        <div className="carousel-container">
          <h2 className="carousel-header">Learn About Features</h2>
          <div className="carousel-wrapper">
            <HomeCarousel />
          </div>
          
        </div>

      </div>
      <Footer />


      <style jsx>{`
        .page-container {
          display: flex;
          flex-direction: column;
        }

        .page-body {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .top-and-middle-body {
          flex: 1;
          height: 70%;
        }

        .carousel-container {
          width: 100%;
          height: 600px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 4rem;
          background-color: #F2EDF9;
          
        }

        .carousel-wrapper {
          display: flex;
          width: 90%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .carousel-header {
          font-size: 1.7rem;
          color: #302640;
          font-weight: bold;
        
        }

      `}</style>

      
    </div>
    
  );



}
