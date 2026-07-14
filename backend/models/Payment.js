const mongoose = require("mongoose");

const paymentSchema =
new mongoose.Schema(
{
  userId: {
    type:
      mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  paymentId: {
    type: String,
    required: true
  },

  orderId: {
    type: String,
    required: true
  },

  amount: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    default: "Success"
  }
},
{
  timestamps: true
}
);

module.exports =
mongoose.model(
  "Payment",
  paymentSchema
);