const crypto = require("crypto");

const calendar = require("./googleCalendarService");

const {
  calculateAvailability,
} = require("./availabilityService");

const {
  createBookingRecord,
} = require("../models/Booking");


const TIMEZONE = "Europe/London";

const bookingLocks = new Map();


function generateBookingReference() {

  const code = crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase();

  return `TF-${code}`;
}


function normalisePhone(phone) {
  return String(phone || "").trim();
}


function normaliseEmail(email) {
  return String(email || "")
    .trim()
    .toLowerCase();
}


function normaliseName(name) {
  return String(name || "").trim();
}


async function withBookingLock(key, callback) {

  while (bookingLocks.has(key)) {
    await bookingLocks.get(key);
  }

  let releaseLock;

  const lockPromise =
    new Promise((resolve) => {
      releaseLock = resolve;
    });

  bookingLocks.set(key, lockPromise);

  try {
    return await callback();
  } finally {
    bookingLocks.delete(key);
    releaseLock();
  }
}


async function createBooking({
  barber,
  service,
  date,
  time,
  customer,
}) {

  const lockKey = `${barber.id}:${date}`;

  return withBookingLock(
    lockKey,
    async () => {

      // ======================================================
      // RE-CHECK LIVE AVAILABILITY
      // ======================================================

      const availability =
        await calculateAvailability({
          barber,
          service,
          date,
        });


      if (availability.closed) {

        const error =
          new Error(
            "The barbershop is closed on this date."
          );

        error.code = "CLOSED";

        throw error;
      }


      const selectedSlot =
        availability.slots.find(
          (slot) => slot.start === time
        );


      if (!selectedSlot) {

        const error =
          new Error(
            "That appointment time is no longer available."
          );

        error.code = "SLOT_UNAVAILABLE";

        throw error;
      }


      const bookingReference =
        generateBookingReference();


      // ======================================================
      // GOOGLE CALENDAR EVENT
      // ======================================================

      const event = {

        summary:
          `${service.name.toUpperCase()} - ${customer.name}`,

        description:
`BARBER BOOKING

Booking Reference: ${bookingReference}

Customer
--------
Name: ${customer.name}
Phone: ${customer.phone}
Email: ${customer.email}

Appointment
-----------
Service: ${service.name}
Duration: ${service.duration} minutes
Price: £${service.price}
Barber: ${barber.name}
Date: ${date}
Time: ${selectedSlot.start} - ${selectedSlot.end}

Created through The Fade booking website.`,

        start: {
          dateTime: selectedSlot.startISO,
          timeZone: TIMEZONE,
        },

        end: {
          dateTime: selectedSlot.endISO,
          timeZone: TIMEZONE,
        },

        extendedProperties: {
          private: {
            bookingReference,
            barberId: barber.id,
            serviceId: service.id,
            customerEmail: customer.email,
          },
        },
      };


      let googleEvent = null;


      try {

        const response =
          await calendar.events.insert({
            calendarId: barber.calendarId,
            requestBody: event,
            sendUpdates: "none",
          });


        googleEvent = response.data;


        const bookingData = {

          bookingReference,

          googleEventId:
            googleEvent.id,

          googleEventLink:
            googleEvent.htmlLink,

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

          customer,

          date,

          start:
            selectedSlot.start,

          end:
            selectedSlot.end,

          startISO:
            selectedSlot.startISO,

          endISO:
            selectedSlot.endISO,
        };


        const databaseRecord =
          await createBookingRecord(
            bookingData
          );


        return {
          ...bookingData,

          databaseId:
            databaseRecord.id,

          status:
            databaseRecord.status,
        };


      } catch (error) {

        // If Google succeeded but database failed,
        // remove the Google event again.
        if (googleEvent?.id) {

          try {

            await calendar.events.delete({
              calendarId:
                barber.calendarId,

              eventId:
                googleEvent.id,

              sendUpdates:
                "none",
            });

          } catch (rollbackError) {

            console.error(
              "Google rollback failed:",
              rollbackError
            );
          }
        }


        if (error.code === "23505") {

          const slotError =
            new Error(
              "That appointment time is no longer available."
            );

          slotError.code =
            "SLOT_UNAVAILABLE";

          throw slotError;
        }


        throw error;
      }

    }
  );
}


module.exports = {
  createBooking,
  normaliseName,
  normaliseEmail,
  normalisePhone,
};
