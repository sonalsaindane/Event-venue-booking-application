import React from 'react';
import './HomePage.css';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="home-container"
      style={{
        backgroundImage: "url('/images/homeimage.jpeg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        color: 'white',
        position: 'relative',
      }}
    >
      <nav className="navbar">
        <div className="logo">EventBooking</div>
        <ul className="nav-links">
          <li>Home</li>
          <li onClick={() => navigate('/venues')}>Venues</li>
          <li>Contact</li>
        </ul>
      </nav>

      <div className="hero">
        <h1 className="hero-heading">Your Function, Our Responsibility</h1>
        <button className="hero-button" onClick={() => navigate('/venues')}>Explore Venues</button>
      </div>
    </div>
  );
};

export default HomePage;