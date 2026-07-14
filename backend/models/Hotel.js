const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true
  },

  location: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  rating: {
    type: Number,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  description: {
    type: String,
    default: ""
  },

  amenities: {
    type: [String],
    default: []
  }
},
{
  timestamps: true
}
);

module.exports =
mongoose.model("Hotel", hotelSchema);