const express = require("express");
const Hotel = require("../models/Hotel");
const Package = require("../models/Package");

const router = express.Router();

/*
====================================
GET HOTELS
/api/travel/hotels
/api/travel/hotels?location=goa
====================================
*/

router.get("/hotels", async (req, res) => {
  try {
    const location = req.query.location;

    let hotels;

    if (location) {
      hotels = await Hotel.find({
        location: {
          $regex: location,
          $options: "i"
        }
      });
    } else {
      hotels = await Hotel.find();
    }

    res.json(hotels);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

/*
====================================
GET PACKAGES
/api/travel/packages
/api/travel/packages?location=goa
====================================
*/

router.get("/packages", async (req, res) => {
  try {
    const location = req.query.location;

    let packages;

    if (location) {
      packages = await Package.find({
        place: {
          $regex: location,
          $options: "i"
        }
      });
    } else {
      packages = await Package.find();
    }

    res.json(packages);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

/*
====================================
HOTEL DETAILS
/api/travel/hotel/:id
====================================
*/

router.get("/hotel/:id", async (req, res) => {
  try {

    const hotel = await Hotel.findById(
      req.params.id
    );

    if (!hotel) {
      return res.status(404).json({
        message: "Hotel not found"
      });
    }

    res.json(hotel);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

/*
====================================
SMART HOTEL RECOMMENDATION
/api/travel/smart-hotel
====================================
*/

router.get("/smart-hotel", async (req, res) => {
  try {

    const { location, budget } = req.query;

    const hotels = await Hotel.find({
      location: {
        $regex: location,
        $options: "i"
      }
    }).sort({
      rating: -1
    });

    let recommendedHotel = null;

    for (const hotel of hotels) {

      if (
        Number(hotel.price) <=
        Number(budget) / 3
      ) {
        recommendedHotel = hotel;
        break;
      }

    }

    // If no hotel fits budget, return highest rated
    if (
      !recommendedHotel &&
      hotels.length > 0
    ) {
      recommendedHotel = hotels[0];
    }

    res.json(recommendedHotel);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});

module.exports = router;