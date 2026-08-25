const pool = require("../config/db");

async function initialiseDatabase() {

  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings (

      id BIGSERIAL PRIMARY KEY,

      booking_reference VARCHAR(30)
        UNIQUE
        NOT NULL,

      google_event_id TEXT
        UNIQUE,

      barber_id VARCHAR(50)
        NOT NULL,

      barber_name VARCHAR(100)
        NOT NULL,

      service_id VARCHAR(80)
        NOT NULL,

      service_name VARCHAR(120)
        NOT NULL,

      service_duration INTEGER
        NOT NULL,

      service_price NUMERIC(10,2)
        NOT NULL,

      customer_name VARCHAR(150)
        NOT NULL,

      customer_email VARCHAR(200)
        NOT NULL,

      customer_phone VARCHAR(50)
        NOT NULL,

      booking_date DATE
        NOT NULL,

      start_time TIME
        NOT NULL,

      end_time TIME
        NOT NULL,

      start_iso TIMESTAMPTZ
        NOT NULL,

      end_iso TIMESTAMPTZ
        NOT NULL,

      status VARCHAR(30)
        NOT NULL
        DEFAULT 'confirmed',

      created_at TIMESTAMPTZ
        NOT NULL
        DEFAULT NOW(),

      updated_at TIMESTAMPTZ
        NOT NULL
        DEFAULT NOW()
    );
  `);


  await pool.query(`
    CREATE INDEX IF NOT EXISTS
    idx_bookings_barber_date
    ON bookings (
      barber_id,
      booking_date
    );
  `);


  await pool.query(`
    CREATE INDEX IF NOT EXISTS
    idx_bookings_customer_email
    ON bookings (
      customer_email
    );
  `);


  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS
    idx_unique_confirmed_booking_start
    ON bookings (
      barber_id,
      start_iso
    )
    WHERE status = 'confirmed';
  `);


  console.log("PostgreSQL booking table ready.");
}

module.exports = initialiseDatabase;
