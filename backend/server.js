const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");
const morgan = require("morgan");

dotenv.config();

const initialiseDatabase =
  require("./src/services/databaseInitService");

const calendarRoutes =
  require("./src/routes/calendarRoutes");

const availabilityRoutes =
  require("./src/routes/availabilityRoutes");

const bookingRoutes =
  require("./src/routes/bookingRoutes");

const authRoutes =
  require("./src/routes/authRoutes");


const app =
  express();

const PORT =
  process.env.PORT ||
  5000;


// ============================================================
// CORS
// ============================================================

const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "https://maleknaab.github.io",
].filter(Boolean);


app.use(
  cors({
    origin(origin, callback) {

      // Allow tools like Postman / server-to-server requests
      if (!origin) {
        return callback(null, true);
      }


      if (
        allowedOrigins.includes(origin)
      ) {
        return callback(null, true);
      }


      return callback(
        new Error(
          "Origin not allowed by CORS"
        )
      );
    },

    credentials: true,
  })
);


// ============================================================
// MIDDLEWARE
// ============================================================

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(helmet());

if (
  process.env.NODE_ENV !==
  "production"
) {
  app.use(morgan("dev"));
}


// ============================================================
// ROUTES
// ============================================================

app.get("/", (req, res) => {

  res.json({
    success: true,
    message:
      "Barber Booking API is running.",
  });
});


app.get(
  "/api/health",
  (req, res) => {

    res.status(200).json({
      success: true,
      message:
        "Barber Booking backend is healthy.",
      environment:
        process.env.NODE_ENV ||
        "development",
      timestamp:
        new Date().toISOString(),
    });
  }
);


app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/calendar",
  calendarRoutes
);

app.use(
  "/api/availability",
  availabilityRoutes
);

app.use(
  "/api/bookings",
  bookingRoutes
);


// ============================================================
// 404
// ============================================================

app.use((req, res) => {

  res.status(404).json({
    success: false,
    message:
      "API route not found.",
  });
});


// ============================================================
// ERROR HANDLER
// ============================================================

app.use(
  (
    err,
    req,
    res,
    next
  ) => {

    console.error(err);

    res.status(500).json({
      success: false,
      message:
        process.env.NODE_ENV ===
        "production"
          ? "Internal server error."
          : err.message,
    });
  }
);


// ============================================================
// START
// ============================================================

async function startServer() {

  try {

    await initialiseDatabase();


    app.listen(PORT, () => {

      console.log("");

      console.log(
        "========================================"
      );

      console.log(
        " BARBER BOOKING API"
      );

      console.log(
        "========================================"
      );

      console.log(
        `Environment: ${
          process.env.NODE_ENV ||
          "development"
        }`
      );

      console.log(
        `Server running on port ${PORT}`
      );

      console.log(
        "PostgreSQL connected"
      );

      console.log(
        "========================================"
      );

      console.log("");

    });

  } catch (error) {

    console.error(
      "Failed to start server:",
      error
    );

    process.exit(1);
  }
}


startServer();
