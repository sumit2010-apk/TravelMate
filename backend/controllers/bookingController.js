const Booking = require("../models/Booking");

const createBooking = async (req, res) => {
  try {

    const booking = await Booking.create(req.body);

    res.status(201).json({
      success: true,
      booking
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getUserBookings = async (req, res) => {

  try {

    const bookings =
      await Booking.find({
        userEmail: req.params.email
      });

    res.status(200).json(bookings);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {
  createBooking,
  getUserBookings
};