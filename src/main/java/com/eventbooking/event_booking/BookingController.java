package com.eventbooking.event_booking;

import org.springframework.web.bind.annotation.*;
import com.eventbooking.event_booking.Booking;
import com.eventbooking.event_booking.model.Venue;

import java.util.List;

@RestController
@RequestMapping("/bookings")
@CrossOrigin(origins = "*") 
public class BookingController {

    private final BookingService bookingService;
    private final VenueService venueService;

    public BookingController(BookingService bookingService, VenueService venueService) {
        this.bookingService = bookingService;
        this.venueService = venueService;
    }

    @GetMapping
    public List<Booking> getAllBookings() {
    	return bookingService.getAllBookings();
    }

    @PostMapping
    public String createBooking(@RequestBody Booking booking) {
        Venue venue = venueService.getAllVenues()
                        .stream()
                        .filter(v -> v.getId().equals(booking.getVenue().getId()))
                        .findFirst()
                        .orElse(null);

        if (venue == null) {
            return "Venue not found!";
        }

        if (!bookingService.isVenueAvailable(venue, booking.getStartDate(), booking.getEndDate())) {
            return "Venue is not available for these dates!";
        }

        booking.setVenue(venue);
        bookingService.createBooking(booking);
        return "Booking successful! Total Price: " + booking.getTotalPrice();
    }
}
