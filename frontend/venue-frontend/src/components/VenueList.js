// src/components/VenueList.js
import React, { useEffect, useState } from 'react';
import VenueCard from './VenueCard';
import './VenueList.css';

const VenueList = () => {
  const [venues, setVenues] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('http://localhost:8080/venues')
      .then(response => response.json())
      .then(data => {
        console.log("Fetched venues:", data);
        setVenues(data);
      })
      .catch(error => console.error('Error fetching venues:', error));
  }, []);

  const filteredVenues = venues.filter(venue =>
    venue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    venue.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
  <div className="venue-list-container">
    <div className="search-bar-container">
      <input
        type="text"
        placeholder="Search by venue or location..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyPress={(e) => {
          if (e.key === 'Enter') {
            // Optional: trigger search logic here
          }
        }}
        className="search-input"
      />
      <button className="search-button">
        🔍
      </button>
    </div>

    <div className="venue-grid">
      {filteredVenues.map((venue, index) => (
        <VenueCard key={venue.id} venue={venue} index={index} />
      ))}
    </div>
  </div>
);
};

export default VenueList;