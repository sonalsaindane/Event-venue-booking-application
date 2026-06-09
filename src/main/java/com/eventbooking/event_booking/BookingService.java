package com.eventbooking.event_booking;

import org.springframework.stereotype.Service;
import com.eventbooking.event_booking.Booking;        // Booking entity
import com.eventbooking.event_booking.model.Venue;          // Venue entity
import com.eventbooking.event_booking.BookingRepository;  // Booking repository

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;

    public BookingService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // Get all bookings
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // Check if venue is available
    public boolean isVenueAvailable(Venue venue, LocalDate startDate, LocalDate endDate) {
        List<Booking> overlapping = bookingRepository
            .findByVenueAndStartDateLessThanEqualAndEndDateGreaterThanEqual(venue, endDate, startDate);
        return overlapping.isEmpty();
    }

    // Calculate total price (example: 1000 per day)
    public double calculatePrice(long days) {
        return days * 1000; // Change price logic if needed
    }

    // Save booking
    public Booking createBooking(Booking booking) {
        long days = ChronoUnit.DAYS.between(booking.getStartDate(), booking.getEndDate()) + 1;
        booking.setTotalPrice(calculatePrice(days));
        return bookingRepository.save(booking);
    }
}
