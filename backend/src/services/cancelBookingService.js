const calendar =
  require("./googleCalendarService");

const barbers =
  require("../config/barbers");

const {
  getBookingByReference,
  updateBookingStatus,
} = require("../models/Booking");


async function cancelBooking(reference) {

  const booking =
    await getBookingByReference(reference);


  if (!booking) {

    const error =
      new Error("Booking not found.");

    error.code =
      "BOOKING_NOT_FOUND";

    throw error;
  }


  if (booking.status === "cancelled") {

    const error =
      new Error(
        "This booking is already cancelled."
      );

    error.code =
      "ALREADY_CANCELLED";

    throw error;
  }


  const barber =
    barbers[booking.barber_id];


  if (!barber) {

    const error =
      new Error(
        "Unable to identify the barber calendar."
      );

    error.code =
      "BARBER_NOT_FOUND";

    throw error;
  }


  // ==========================================================
  // REMOVE GOOGLE CALENDAR EVENT
  // ==========================================================

  if (booking.google_event_id) {

    try {

      await calendar.events.delete({
        calendarId:
          barber.calendarId,

        eventId:
          booking.google_event_id,

        sendUpdates:
          "none",
      });

    } catch (error) {

      // If Google already no longer has the event,
      // still allow the database record to be cancelled.
      if (
        error.code !== 404 &&
        error.response?.status !== 404
      ) {
        throw error;
      }
    }
  }


  // ==========================================================
  // UPDATE DATABASE
  // ==========================================================

  const updatedBooking =
    await updateBookingStatus(
      reference,
      "cancelled"
    );


  return updatedBooking;
}


module.exports = {
  cancelBooking,
};
