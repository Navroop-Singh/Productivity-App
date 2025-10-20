import React from "react";
import HomeCarousel from "@/components/HomeCarousel";
import Home_Navbar from "@/components/Home_Navbar";
import Footer from "@/components/Footer";
import about from "@/assets/about.png";
import hero from "@/assets/pancake-hero.png";

export default function Home() {
  // you can import your components here

  return (
    <div className="page-container">
      <Home_Navbar />
      <div className="page-body">
        <div className="top-and-middle-body">
          <div className="hero-wrapper">
            <div className="hero-left">
              <div className="hero-title">Time Stacked Back in YOUR Favour!</div>
              <button className="hero-btn">Join Free</button>
            </div>
            <div className="hero-right">
              <img src={hero.src} alt="hero image" width={450} height={300} />
            </div>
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
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 4rem;
          padding: 2rem;
        }

        .hero-wrapper {
          display: flex;
          flex-direction: row;
          gap: 4rem;
        }
        .hero-left {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 2rem;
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

        

        .hero-btn {
          background-color: #9b84c7;
          color: #fff;
          padding: 10px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-size: 1.2rem;
        }

        .hero-btn:hover {
          background-color: #8a74b3;
        }

        .hero-title {
          font-size: 1.7rem;
          color: #302640;
          text-align: center;
        }

      `}</style>

      
    </div>
    
  );



}
