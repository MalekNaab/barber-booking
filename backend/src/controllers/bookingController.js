const barbers =
  require("../config/barbers");

const services =
  require("../config/services");

const {
  createBooking,
  normaliseName,
  normaliseEmail,
  normalisePhone,
} = require("../services/bookingService");


function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email
  );
}


function isValidDate(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(
    String(date || "")
  );
}


function isValidTime(time) {
  return /^\d{2}:\d{2}$/.test(
    String(time || "")
  );
}


async function createBookingController(
  req,
  res
) {

  try {

    const {
      barber: barberId,
      service: serviceId,
      date,
      time,
      name,
      email,
      phone,
    } = req.body;


    // ========================================================
    // BASIC REQUIRED FIELDS
    // ========================================================

    if (
      !barberId ||
      !serviceId ||
      !date ||
      !time ||
      !name ||
      !email ||
      !phone
    ) {

      return res.status(400).json({
        success: false,

        message:
          "barber, service, date, time, name, email and phone are required.",
      });

    }


    // ========================================================
    // BARBER
    // ========================================================

    const barber =
      barbers[barberId];


    if (!barber) {

      return res.status(400).json({
        success: false,
        message: "Invalid barber.",
      });

    }


    // ========================================================
    // SERVICE
    // ========================================================

    const service =
      services[serviceId];


    if (!service) {

      return res.status(400).json({
        success: false,
        message: "Invalid service.",
      });

    }


    // ========================================================
    // DATE / TIME VALIDATION
    // ========================================================

    if (!isValidDate(date)) {

      return res.status(400).json({
        success: false,
        message:
          "Date must use YYYY-MM-DD format.",
      });

    }


    if (!isValidTime(time)) {

      return res.status(400).json({
        success: false,
        message:
          "Time must use HH:mm format.",
      });

    }


    // ========================================================
    // CUSTOMER VALIDATION
    // ========================================================

    const customer = {
      name:
        normaliseName(name),

      email:
        normaliseEmail(email),

      phone:
        normalisePhone(phone),
    };


    if (customer.name.length < 2) {

      return res.status(400).json({
        success: false,
        message:
          "Please enter a valid customer name.",
      });

    }


    if (!isValidEmail(customer.email)) {

      return res.status(400).json({
        success: false,
        message:
          "Please enter a valid email address.",
      });

    }


    if (customer.phone.length < 7) {

      return res.status(400).json({
        success: false,
        message:
          "Please enter a valid phone number.",
      });

    }


    // ========================================================
    // CREATE BOOKING
    // ========================================================

    const booking =
      await createBooking({
        barber,
        service,
        date,
        time,
        customer,
      });


    return res.status(201).json({

      success: true,

      message:
        "Appointment successfully booked.",

      booking,

    });


  } catch (error) {

    console.error(
      "Booking creation error:",
      error
    );


    // Slot was taken between customer viewing
    // availability and pressing Confirm.
    if (
      error.code ===
      "SLOT_UNAVAILABLE"
    ) {

      return res.status(409).json({
        success: false,

        code:
          "SLOT_UNAVAILABLE",

        message:
          "That appointment time is no longer available. Please choose another time.",
      });

    }


    if (
      error.code ===
      "CLOSED"
    ) {

      return res.status(400).json({
        success: false,

        code:
          "CLOSED",

        message:
          error.message,
      });

    }


    return res.status(500).json({

      success: false,

      message:
        "Unable to create appointment.",

      error:
        error.message,

    });

  }

}


module.exports = {
  createBookingController,
};
