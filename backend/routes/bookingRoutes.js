const express = require("express");

const {
  createBooking,
  getUserBookings
} = require("../controllers/bookingController");

const router = express.Router();

router.post("/create", createBooking);

router.get(
  "/user/:email",
  getUserBookings
);

module.exports = router;