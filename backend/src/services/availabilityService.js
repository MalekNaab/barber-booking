const { DateTime } = require("luxon");

const calendar = require("./googleCalendarService");
const workingHours = require("../config/workingHours");

const TIMEZONE = "Europe/London";
const SLOT_INTERVAL = 15;


function combineDateAndTime(date, time) {
  return DateTime.fromFormat(
    `${date} ${time}`,
    "yyyy-MM-dd HH:mm",
    {
      zone: TIMEZONE,
    }
  );
}


function overlaps(startA, endA, startB, endB) {
  return startA < endB && endA > startB;
}


async function getBusyPeriods(calendarId, dayStart, dayEnd) {

  const response = await calendar.freebusy.query({
    requestBody: {
      timeMin: dayStart.toUTC().toISO(),
      timeMax: dayEnd.toUTC().toISO(),
      timeZone: TIMEZONE,

      items: [
        {
          id: calendarId,
        },
      ],
    },
  });

  const calendarData =
    response.data.calendars?.[calendarId];

  if (!calendarData) {
    throw new Error(
      "Google Calendar returned no calendar availability data."
    );
  }

  if (calendarData.errors?.length) {
    throw new Error(
      calendarData.errors
        .map((error) => error.reason || error.domain)
        .join(", ")
    );
  }

  return (calendarData.busy || []).map((period) => ({
    start: DateTime.fromISO(period.start, {
      zone: TIMEZONE,
    }),

    end: DateTime.fromISO(period.end, {
      zone: TIMEZONE,
    }),
  }));
}


async function calculateAvailability({
  barber,
  service,
  date,
}) {

  const selectedDate = DateTime.fromISO(date, {
    zone: TIMEZONE,
  });

  if (!selectedDate.isValid) {
    throw new Error("Invalid date.");
  }


  const hours = workingHours[selectedDate.weekday];

  if (!hours) {
    return {
      closed: true,
      slots: [],
    };
  }


  const openingTime = combineDateAndTime(
    date,
    hours.open
  );

  const closingTime = combineDateAndTime(
    date,
    hours.close
  );


  const busyPeriods = await getBusyPeriods(
    barber.calendarId,
    openingTime,
    closingTime
  );


  const now = DateTime.now().setZone(TIMEZONE);

  const slots = [];

  let slotStart = openingTime;


  while (
    slotStart.plus({
      minutes: service.duration,
    }) <= closingTime
  ) {

    const slotEnd = slotStart.plus({
      minutes: service.duration,
    });


    const isPast =
      slotStart.toMillis() <= now.toMillis();


    const conflicts = busyPeriods.some(
      (busy) =>
        overlaps(
          slotStart.toMillis(),
          slotEnd.toMillis(),
          busy.start.toMillis(),
          busy.end.toMillis()
        )
    );


    if (!isPast && !conflicts) {

      slots.push({
        start: slotStart.toFormat("HH:mm"),
        end: slotEnd.toFormat("HH:mm"),

        startISO: slotStart.toISO(),
        endISO: slotEnd.toISO(),
      });

    }


    slotStart = slotStart.plus({
      minutes: SLOT_INTERVAL,
    });

  }


  return {
    closed: false,
    slots,
  };
}


module.exports = {
  calculateAvailability,
};
