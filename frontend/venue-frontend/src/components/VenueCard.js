import React from 'react';
import { useNavigate } from "react-router-dom"; 
import './VenueCard.css';

const VenueCard = ({ venue }) => {
  const navigate = useNavigate(); 

  return (
    <div className="venue-card">
      {/* Keeping your structure exactly as it is */}
      <img src={venue.imageUrl} alt={venue.name} />
      <h2>{venue.name}</h2>
      <p><strong>Location:</strong> {venue.location}</p>
      <p><strong>Capacity:</strong> {venue.capacity}</p>

      {/* Updating the button to use the dynamic ID from your JSON data */}
      <button 
        className="view-details-btn" 
        onClick={() => navigate(`/venue/${venue.id}`)}
      >
        View Details
      </button>
    </div>
  );
};

export default VenueCard;