package com.eventbooking.event_booking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.eventbooking.event_booking.model.Venue;

public interface VenueRepository extends JpaRepository<Venue, Long> {
}
