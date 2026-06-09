package com.eventbooking.event_booking;

import com.eventbooking.event_booking.model.Venue;
import com.eventbooking.event_booking.repository.VenueRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VenueService {

    private final VenueRepository venueRepository;

    public VenueService(VenueRepository venueRepository) {
        this.venueRepository = venueRepository;
    }

    public List<Venue> getAllVenues() {
        return venueRepository.findAll();
    }

    public Venue saveVenue(Venue venue) {
        return venueRepository.save(venue);
    }
}
