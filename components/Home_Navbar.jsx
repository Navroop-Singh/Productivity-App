import React, { useState } from "react";
import Image from "next/image";
import logo from "../assets/logo.png";
import hamburger from "../assets/hamburger.png";

import { useRouter } from "next/router";

const Home_Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const handleSignup = () => {
    router.push("/register");
  };

  const handleLogin = () => {
    router.push("/login");
  };

  return (
    <>
      <nav className="navbar">
        {/* ---------- Left: Logo ---------- */}
        <div className="navbar-logo">
          <Image src={logo} alt="Logo" width={60} height={55} />
          <span className="navbar-title">Pancake Productivity</span>
        </div>

        {/* ---------- Center: Links ---------- */}
        <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#contact">Contact Us</a></li>
          <li className="show-mobile"><a href="#signin">Sign In</a></li>
        </ul>

        {/* ---------- Right: Buttons + Hamburger ---------- */}
        <div className="navbar-actions">
          <button className="signin-btn hide-mobile" onClick={handleLogin}>Sign In</button>
          <button className="getstarted-btn" onClick={handleSignup}>Get Started</button>

          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <Image src={hamburger} alt="Menu" width={26} height={26} />
          </div>
        </div>
      </nav>

      <style jsx>{`
        .navbar {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #fff;
          height: 72px;
          padding: 0 40px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
          position: sticky;
          top: 0;
          z-index: 1000;
          font-family: "Roboto", sans-serif;
        }

        /* ---------- Left ---------- */
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .navbar-title {
          font-size: 20px;
          font-weight: 400;
          color: #302640;
          white-space: nowrap;
          line-height: 1;
        }

        /* ---------- Center Links ---------- */
        .navbar-links {
          flex: 1;
          list-style: none;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 40px;
          font-size: 20px;
          font-weight: 400;
          font-family: "Roboto", sans-serif;

          /*centering tweak */
          position: relative;
          right: 25px;
        }

        .navbar-links a {
          text-decoration: none;
          color: #2b2431;
          transition: color 0.2s ease;
          font-size: 20px;
        }

        .navbar-links a:hover {
          color: #8a74b3;
        }

        /* ---------- Right ---------- */
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .signin-btn {
          background: none;
          border: none;
          color: #2b2431;
          cursor: pointer;
          font-size: 20px;
          font-family: "Roboto", sans-serif;
        }

        .signin-btn:hover {
          color: #8a74b3;
        }

        .getstarted-btn {
          background-color: #9b84c7;
          color: #fff;
          border: none;
          margin: 10px;
          padding: 10px 10px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 20px;
          font-family: "Roboto", sans-serif;
          white-space: nowrap;
        }

        .getstarted-btn:hover {
          background-color: #8a74b3;
        }

        .hamburger {
          display: none;
          align-items: center;
          cursor: pointer;
          flex-shrink: 0;
        }

        /* ---------- Mobile ---------- */
        @media (max-width: 1000px) {
          .navbar {
            flex-wrap: nowrap;
            align-items: center;
            height: 70px;
            padding: 10px 10px;
          }

          .navbar-logo img {
            height: 45px;
            width: auto;
          }

          .navbar-title {
            font-size: 20px;
            transform: translateY(2px);
          }

          .navbar-links {
            display: none;
            flex-direction: column;
            align-items: center;
            width: 100%;
            text-align: center;
            gap: 20px;
            margin-top: 10px;
            padding-bottom: 15px;
            right: 0;
          }

          .navbar-links.active {
            display: flex;
            position: absolute;
            top: 70px;
            left: 0;
            background: #fff;
            box-shadow: 0 4px 8px rgba(0,0,0,0.05);
            padding: 20px 0;
          }

          .navbar-actions {
            gap: 10px;
          }

          .getstarted-btn {
            padding: 8px 14px;
            font-size: 20px;
          }

          .hamburger {
            display: flex;
          }

          .hide-mobile {
            display: none;
          }

          .show-mobile {
            display: block;
          }
        }

        /* ---------- Desktop ---------- */
        @media (min-width: 1001px) {
          .show-mobile {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Home_Navbar;