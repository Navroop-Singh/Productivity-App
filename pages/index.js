import React from "react";
import HomeCarousel from "@/components/HomeCarousel";
import Home_Navbar from "@/components/Home_Navbar";
import Footer from "@/components/Footer";
import about from "@/assets/about.png";
import hero from "@/assets/pancake-hero.png";
import Image from "next/image";

export default function Home() {
  // you can import your components here

  return (
    <div className="page-container">
      <Home_Navbar />
      <div className="page-body">

        <div className="top-and-middle-body">
              <div className="angled-bg" />
              <div className="hero-wrapper">
                
                <div className="hero-left">
                  <div className="hero-title">Time Stacked Back in YOUR Favour!</div>
                  <button className="hero-btn">Join Free</button>
                </div>
                <div className="hero-right">
                  <Image  
                    src={hero}
                    alt="hero image"
                    style={{
                      width: "100%",
                      height: "auto",
                    }}
                  />
                </div>
              </div>
              <div className="about-section">
                <div className="about-img-wrapper">
                  <Image  
                    src={about}
                    alt="about image"
                    className="about-image"
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: "10px",
                    }}
                  />
                </div>
                <div className="about-text-container">
                  <h2 className="about-header">About Us</h2>
                  <p>eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                      minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
                      ea commodo consequat.  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                      eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                      minim veniam
                  </p>
                </div>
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
          gap: 200px;
        }

        .top-and-middle-body {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 300px;
          height: auto;
        }

        .angled-bg {
          position: absolute;
          top: -60%;
          width: 20%;
          height: 160%;
          background-color: #f4effb;
          transform: rotate(55deg) scale(1.6);
          z-index: -1;
        }

        .hero-wrapper {
          position: relative;
          display: flex;
          flex-direction: row;
          gap: 4rem;
          height: auto;
          padding-top: 4rem;
          overflow: hidden;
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
          height: 700px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 4rem;
          background-color: #F2EDF9;
          
        }

        .carousel-wrapper {
          display: flex;
          width: 80%;
          height: auto;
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

        .about-section {
          display: flex;
          flex-direction: row;
          gap: 2rem;
          justify-content: center;
          align-items: center;
          height: auto;
          
        }

        .about-text-container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          gap: 1rem;
          width: 50%;
          border-left: 1px solid #F0E6EF;
          padding-left: 2rem;
        }

        .about-img-wrapper {
          border-radius: 10px;
          width: 100%;
          max-width: 450px;
        }

        .about-header {
          font-size: 1.5rem;
          color: #292875;
          font-weight: bold;
        }

        @media (max-width: 600px) {
          .about-header {
            font-size: 1.2rem;
          }
          .about-text-container {
            font-size: 0.9rem;
          }

          .carousel-header {
            font-size: 1.2rem;
          }

          .hero-title {
            font-size: 1.2rem;
          }

          .hero-btn {
            font-size: 1rem;
          }

          .angled-bg {
            position: absolute;
            top: -50%;
            width: 55%;
            height: 120%;
            background-color: #f4effb;
            transform: rotate(55deg) scale(1.2);
            z-index: -1;
          }
        }

    

        

        


        



      `}</style>

      
    </div>
    
  );



}
