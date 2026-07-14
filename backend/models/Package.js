const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema(
  {
    place: {
      type: String,
      required: true
    },

    image: {
      type: String,
      required: true
    },

    days: {
      type: String,
      required: true
    },

    hotel: {
      type: String,
      required: true
    },

    travel: {
      type: String,
      required: true
    },

    rating: {
      type: Number,
      required: true
    },

    discount: {
      type: Number,
      required: true
    },

    price: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Package",
  packageSchema
);