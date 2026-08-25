const express = require("express");

const {
  testCalendars
} = require("../controllers/calendarController");

const router = express.Router();

router.get("/test", testCalendars);

module.exports = router;
