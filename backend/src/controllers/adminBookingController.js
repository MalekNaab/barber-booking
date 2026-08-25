const {
  getAllBookings,
  getBookingByReference,
} = require("../models/Booking");

const {
  cancelBooking,
} = require("../services/cancelBookingService");


async function listBookings(
  req,
  res
) {

  try {

    const bookings =
      await getAllBookings();


    return res.json({
      success: true,
      count: bookings.length,
      bookings,
    });


  } catch (error) {

    console.error(
      "List bookings error:",
      error
    );


    return res.status(500).json({
      success: false,
      message:
        "Unable to retrieve bookings.",
      error:
        error.message,
    });
  }
}


async function getBooking(
  req,
  res
) {

  try {

    const booking =
      await getBookingByReference(
        req.params.reference
      );


    if (!booking) {

      return res.status(404).json({
        success: false,
        message:
          "Booking not found.",
      });
    }


    return res.json({
      success: true,
      booking,
    });


  } catch (error) {

    console.error(
      "Get booking error:",
      error
    );


    return res.status(500).json({
      success: false,
      message:
        "Unable to retrieve booking.",
    });
  }
}


async function cancelBookingController(
  req,
  res
) {

  try {

    const booking =
      await cancelBooking(
        req.params.reference
      );


    return res.json({
      success: true,

      message:
        "Booking cancelled successfully.",

      booking,
    });


  } catch (error) {

    console.error(
      "Cancel booking error:",
      error
    );


    if (
      error.code ===
      "BOOKING_NOT_FOUND"
    ) {

      return res.status(404).json({
        success: false,
        message:
          error.message,
      });
    }


    if (
      error.code ===
      "ALREADY_CANCELLED"
    ) {

      return res.status(409).json({
        success: false,
        message:
          error.message,
      });
    }


    return res.status(500).json({
      success: false,

      message:
        "Unable to cancel booking.",

      error:
        error.message,
    });
  }
}


module.exports = {
  listBookings,
  getBooking,
  cancelBookingController,
};
