const express = require("express");
const Review = require("../models/Review");

const router = express.Router();

/* Add Review */

router.post("/", async (req, res) => {

  try {

    const review =
      await Review.create(req.body);

    res.status(201).json(review);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* Get Reviews of Hotel */

router.get("/:hotelId", async (req, res) => {

  try {

    const reviews =
      await Review.find({
        hotelId:
          req.params.hotelId
      }).sort({
        createdAt: -1
      });

    res.json(reviews);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;