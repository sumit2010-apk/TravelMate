const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true
    },

    userEmail: {
      type: String,
      required: true
    },

    bookingType: {
      type: String,
      required: true
    },

    bookingName: {
      type: String,
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    paymentId: {
      type: String,
      required: true
    },

    orderId: {
      type: String,
      required: true
    },

    paymentStatus: {
      type: String,
      default: "Paid"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Booking",
  bookingSchema
);