import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './VenueDetails.css';

const VenueDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Your unique venue data
  const venues = [
    { "id": 1, "name": "Banquet Hall", "location": "City Center", "capacity": 200, "imageUrl": "http://localhost:8080/images/imageone.jpeg" },
    { "id": 2, "name": "Party Hall", "location": "City Outskirts", "capacity": 150, "imageUrl": "http://localhost:8080/images/imagetwo.jpeg" },
    { "id": 3, "name": "Conference Hall", "location": "Downtown", "capacity": 100, "imageUrl": "http://localhost:8080/images/imagethree.jpeg" },
    { "id": 4, "name": "Banquet Lawn", "location": "Beachside", "capacity": 250, "imageUrl": "http://localhost:8080/images/imagefour.jpeg" },
    { "id": 5, "name": "Rooftop Terrace", "location": "City Center", "capacity": 150, "imageUrl": "http://localhost:8080/images/imagefive.jpeg" },
    { "id": 6, "name": "Grand Hall", "location": "Suburbs", "capacity": 300, "imageUrl": "http://localhost:8080/images/imagesix.jpeg" },
    { "id": 7, "name": "Garden Pavilion", "location": "Park Area", "capacity": 200, "imageUrl": "http://localhost:8080/images/imageseven.jpeg" },
    { "id": 8, "name": "Heritage Hall", "location": "Old Town", "capacity": 180, "imageUrl": "http://localhost:8080/images/imageeight.jpeg" }
  ];

  const venue = venues.find((v) => v.id === parseInt(id));

  if (!venue) {
    return <div className="details-container"><h2>Venue not found!</h2></div>;
  }

  return (
    <div className="venue-details-page">
      <div className="details-container">
        <button onClick={() => navigate(-1)} className="back-btn">Back to Venues</button>

        <div className="content-wrapper">
          {/* Left Side: Venue Info */}
          <section className="info-column">
            <img src={venue.imageUrl} alt={venue.name} className="hero-image" />
            
            <div className="header-text">
              <h1>{venue.name}</h1>
              <p className="location-tag">📍 {venue.location}</p>
            </div>

            <div className="description-section">
              <h3>About this venue</h3>
              <p>Welcome to {venue.name}. This space is perfectly suited for your special events, offering a capacity for {venue.capacity} guests with top-notch amenities.</p>
            </div>

            <div className="amenities-grid">
              <div className="amenity">Free Wi-Fi</div>
              <div className="amenity">Air Conditioned</div>
              <div className="amenity">Parking Space</div>
              <div className="amenity">Catering</div>
            </div>
          </section>

          {/* Right Side: Booking Sidebar */}
          <aside className="booking-sidebar">
            <div className="booking-card">
              <h2>Book Now</h2>
              <p className="price">Starting from <span>$500</span></p>
              
              <form>
                <div className="form-group">
                  <label>Event Date</label>
                  <input type="date" required />
                </div>
                <div className="form-group">
                  <label>Number of Guests</label>
                  <input type="number" placeholder={`Max: ${venue.capacity}`} required />
                </div>
                <button type="submit" className="confirm-btn">Check Availability</button>
              </form>
              <p className="small-print">No payment required yet</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default VenueDetails;