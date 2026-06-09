import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import VenueList from './components/VenueList';
import VenueDetails from './components/VenueDetails'; // 1. IMPORT YOUR NEW COMPONENT
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/venues" element={<VenueList />} />
        
        {/* 2. ADD THIS DYNAMIC ROUTE */}
        {/* The ':id' allows the URL to be /venue/1, /venue/2, etc. */}
        <Route path="/venue/:id" element={<VenueDetails />} />
      </Routes>
    </Router>
  );
}

export default App;