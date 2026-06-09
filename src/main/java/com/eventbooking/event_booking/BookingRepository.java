package com.eventbooking.event_booking;



import org.springframework.data.jpa.repository.JpaRepository;
import com.eventbooking.event_booking.Booking;
import com.eventbooking.event_booking.model.Venue;
import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    // Find bookings for a venue that overlap with requested dates
    List<Booking> findByVenueAndStartDateLessThanEqualAndEndDateGreaterThanEqual(
        Venue venue, LocalDate endDate, LocalDate startDate);
}
