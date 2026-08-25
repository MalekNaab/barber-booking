const calendar = require("../services/googleCalendarService");

const barberCalendars = {
  james: process.env.JAMES_CALENDAR_ID,
  liam: process.env.LIAM_CALENDAR_ID,
  mason: process.env.MASON_CALENDAR_ID,
  ethan: process.env.ETHAN_CALENDAR_ID,
};

async function testCalendars(req, res) {
  try {
    const results = {};

    for (const [barber, calendarId] of Object.entries(barberCalendars)) {

      if (!calendarId) {
        results[barber] = {
          connected: false,
          error: "Calendar ID missing from .env",
        };

        continue;
      }

      try {
        const response = await calendar.events.list({
          calendarId,
          maxResults: 1,
          singleEvents: true,
          orderBy: "startTime",
          timeMin: new Date().toISOString(),
        });

        results[barber] = {
          connected: true,
          calendarId,
          eventsFound: response.data.items?.length || 0,
        };

      } catch (error) {
        results[barber] = {
          connected: false,
          error: error.message,
        };
      }
    }

    const allConnected = Object.values(results).every(
      (result) => result.connected
    );

    res.status(allConnected ? 200 : 500).json({
      success: allConnected,
      calendarConnected: allConnected,
      calendars: results,
    });

  } catch (error) {

    console.error("Calendar test failed:", error);

    res.status(500).json({
      success: false,
      calendarConnected: false,
      error: error.message,
    });
  }
}

module.exports = {
  testCalendars,
};
