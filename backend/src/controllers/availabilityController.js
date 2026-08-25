const barbers = require("../config/barbers");
const services = require("../config/services");

const {
  calculateAvailability,
} = require("../services/availabilityService");


async function getAvailability(req, res) {

  try {

    const {
      barber: barberId,
      service: serviceId,
      date,
    } = req.query;


    if (!barberId || !serviceId || !date) {

      return res.status(400).json({
        success: false,
        message:
          "barber, service and date are required.",
      });

    }


    const barber = barbers[barberId];

    if (!barber) {

      return res.status(400).json({
        success: false,
        message: "Invalid barber.",
      });

    }


    const service = services[serviceId];

    if (!service) {

      return res.status(400).json({
        success: false,
        message: "Invalid service.",
      });

    }


    if (!barber.calendarId) {

      return res.status(500).json({
        success: false,
        message:
          "Calendar ID is not configured for this barber.",
      });

    }


    const availability =
      await calculateAvailability({
        barber,
        service,
        date,
      });


    return res.json({
      success: true,

      barber: {
        id: barber.id,
        name: barber.name,
      },

      service: {
        id: service.id,
        name: service.name,
        duration: service.duration,
        price: service.price,
      },

      date,

      timezone: "Europe/London",

      closed: availability.closed,

      slotCount: availability.slots.length,

      availableSlots: availability.slots,
    });

  } catch (error) {

    console.error(
      "Availability error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to calculate availability.",
      error: error.message,
    });

  }

}


module.exports = {
  getAvailability,
};
