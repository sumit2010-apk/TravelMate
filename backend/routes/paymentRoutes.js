const express = require("express");
const Razorpay = require("razorpay");
const Payment = require("../models/Payment");

const router = express.Router();

console.log(
  "Razorpay Key:",
  process.env.RAZORPAY_KEY_ID
);

console.log(
  "Secret exists:",
  !!process.env.RAZORPAY_SECRET
);

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET
});

/*
------------------------------------
CREATE RAZORPAY ORDER
POST /api/payment/create-order
------------------------------------
*/

router.post(
  "/create-order",
  async (req, res) => {

    try {

      const options = {
        amount: req.body.amount * 100,
        currency: "INR",
        receipt:
          "receipt_" + Date.now()
      };

      const order =
        await razorpay.orders.create(
          options
        );

      res.status(200).json(order);

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          error.message
      });

    }

  }
);

/*
------------------------------------
SAVE PAYMENT DETAILS
POST /api/payment/save
------------------------------------
*/

router.post(
  "/save",
  async (req, res) => {

    try {

      const payment =
        await Payment.create({
          userId:
            req.body.userId,

          paymentId:
            req.body.paymentId,

          orderId:
            req.body.orderId,

          amount:
            req.body.amount,

          status:
            "Success"
        });

      res.status(201).json({
        success: true,
        payment
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          error.message
      });

    }

  }
);

/*
------------------------------------
GET ALL PAYMENTS
GET /api/payment/history
------------------------------------
*/

router.get(
  "/history",
  async (req, res) => {

    try {

      const payments =
        await Payment.find()
        .populate(
          "userId",
          "name email"
        )
        .sort({
          createdAt: -1
        });

      res.json(payments);

    } catch (error) {

      res.status(500).json({
        message:
          error.message
      });

    }

  }
);

module.exports = router;