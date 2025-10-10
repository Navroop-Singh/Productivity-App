import React, { useState } from "react";
import Image from "next/image";
import logo from "../assets/logo.png";
import hamburger from "../assets/hamburger.png";

const Home_Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">

        <div className="navbar-logo">
          <Image src={logo} alt="Logo" width={72} height={65} />
          <span className="navbar-title">Pancake Productivity</span>
        </div>

       
        <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#contact">Contact Us</a></li>
          <li className="mobile-only">
            <button className="signin-btn">Sign In</button>
          </li>
        </ul>

        {/* Buttons + Hamburger */}
        <div className="navbar-buttons">
          <button className="getstarted-btn">Get Started</button>

          {/* Hamburger icon for mobile only */}
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <Image
              src={hamburger}
              alt="Menu"
              width={30}
              height={30}
              className="hamburger-icon"
            />
          </div>
        </div>
      </nav>

      <style jsx>{`
        .navbar {
          width: 100%;
          max-width: 1920px;
          height: 84px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: #ffffff;
          padding: 0 40px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
          font-family: "Roboto", sans-serif;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .navbar-title {
          font-size: 20px;
          font-weight: 400;
          color: #302640;
          white-space: nowrap;
        }

       
        .navbar-links {
          list-style: none;
          display: flex;
          gap: 40px;
          font-size: 20px;
          font-weight: 400;
        }

        .navbar-links a {
          text-decoration: none;
          color: #2b2431;
          transition: color 0.2s ease;
          white-space: nowrap;
        }

        .navbar-links a:hover {
          color: #8a74b3;
        }

       
        .navbar-buttons {
          display: flex;
          align-items: center;
          gap: 25px;
        }

        .signin-btn {
          background: none;
          border: none;
          color: #2b2431;
          cursor: pointer;
          transition: color 0.2s ease;
          white-space: nowrap;
        }

        .signin-btn:hover {
          color: #8a74b3;
        }

        .getstarted-btn {
          background-color: #9b84c7;
          color: white;
          border: none;
          padding: 10px 22px;
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.2s ease;
          white-space: nowrap;
        }

        .getstarted-btn:hover {
          background-color: #8a74b3;
        }

        /* Hamburger Image for mobile (hidden on desktop) */
        .hamburger {
          display: none;
          cursor: pointer;
        }

        /* Mobile Layout */
        @media (max-width: 900px) {
          .navbar {
            flex-wrap: wrap;
            justify-content: space-between;
            padding: 10px 20px;
            height: auto;
          }

          .navbar-links {
            display: none;
            flex-direction: column;
            width: 100%;
            text-align: center;
            margin-top: 10px;
            gap: 20px;
          }

          .navbar-links.active {
            display: flex;
          }

          .hamburger {
            display: flex;
            align-items: center;
          }

          .navbar-buttons {
            display: flex;
            align-items: center;
            gap: 15px;
          }

          .mobile-only {
            display: block;
          }
        }

        @media (min-width: 901px) {
          .mobile-only {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Home_Navbar;
