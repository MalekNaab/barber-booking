const express =
  require("express");

const {
  createBookingController,
} = require("../controllers/bookingController");

const {
  listBookings,
  getBooking,
  cancelBookingController,
} = require("../controllers/adminBookingController");

const {
  requireAdmin,
} = require("../middleware/authMiddleware");


const router =
  express.Router();


// Public customer booking
router.post(
  "/",
  createBookingController
);


// Protected admin routes
router.get(
  "/",
  requireAdmin,
  listBookings
);


router.get(
  "/:reference",
  requireAdmin,
  getBooking
);


router.patch(
  "/:reference/cancel",
  requireAdmin,
  cancelBookingController
);


module.exports =
  router;
