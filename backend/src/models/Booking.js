const pool = require("../config/db");


async function createBookingRecord(booking) {

  const query = `
    INSERT INTO bookings (
      booking_reference,
      google_event_id,

      barber_id,
      barber_name,

      service_id,
      service_name,
      service_duration,
      service_price,

      customer_name,
      customer_email,
      customer_phone,

      booking_date,
      start_time,
      end_time,

      start_iso,
      end_iso,

      status
    )

    VALUES (
      $1, $2,
      $3, $4,
      $5, $6, $7, $8,
      $9, $10, $11,
      $12, $13, $14,
      $15, $16,
      $17
    )

    RETURNING *;
  `;

  const values = [
    booking.bookingReference,
    booking.googleEventId,

    booking.barber.id,
    booking.barber.name,

    booking.service.id,
    booking.service.name,
    booking.service.duration,
    booking.service.price,

    booking.customer.name,
    booking.customer.email,
    booking.customer.phone,

    booking.date,
    booking.start,
    booking.end,

    booking.startISO,
    booking.endISO,

    "confirmed",
  ];

  const result = await pool.query(
    query,
    values
  );

  return result.rows[0];
}


async function getAllBookings() {

  const result = await pool.query(`
    SELECT *
    FROM bookings
    ORDER BY
      booking_date ASC,
      start_time ASC;
  `);

  return result.rows;
}


async function getBookingByReference(reference) {

  const result = await pool.query(
    `
      SELECT *
      FROM bookings
      WHERE booking_reference = $1
      LIMIT 1;
    `,
    [reference]
  );

  return result.rows[0] || null;
}


async function updateBookingStatus(
  reference,
  status
) {

  const result = await pool.query(
    `
      UPDATE bookings
      SET
        status = $2,
        updated_at = NOW()
      WHERE booking_reference = $1
      RETURNING *;
    `,
    [
      reference,
      status,
    ]
  );

  return result.rows[0] || null;
}


module.exports = {
  createBookingRecord,
  getAllBookings,
  getBookingByReference,
  updateBookingStatus,
};
