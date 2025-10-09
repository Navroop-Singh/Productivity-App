import React from "react";
import Image from "next/image";
import logo from "../assets/logo.png";

const Home_Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <Image src={logo} alt="Logo" width={72} height={65} />
          <span className="navbar-title">Pancake Productivity</span>
        </div>

        <ul className="navbar-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#contact">Contact Us</a></li>
        </ul>

        <div className="navbar-buttons">
          <button className="signin-btn">Sign In</button>
          <button className="getstarted-btn">Get Started</button>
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
          gap: 25px; /* increased gap */
        }

        .navbar-title {
          font-size: 20px;
          font-weight: 400;
          color: #302640;
          line-height: 65px;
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
          color: #302640;
          line-height: 84px;
          transition: color 0.2s ease;
        }

        .navbar-links a:hover {
          color: #8a74b3;
        }

        .navbar-buttons {
          display: flex;
          align-items: center;
          gap: 30px; /* increased gap */
        }

        .signin-btn,
        .getstarted-btn {
          font-family: "Roboto", sans-serif;
          font-size: 20px;
          font-weight: 400;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 40px;
          cursor: pointer;
          transition: color 0.2s ease, background-color 0.2s ease;
        }

        .signin-btn {
          background: none;
          border: none;
          color: #302640;
        }

        .signin-btn:hover {
          color: #8a74b3;
        }

        .getstarted-btn {
          background-color: #9C89B8;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
        }

        .getstarted-btn:hover {
          background-color: #8a74b3;
        }
      `}</style>
    </>
  );
};

export default Home_Navbar;
