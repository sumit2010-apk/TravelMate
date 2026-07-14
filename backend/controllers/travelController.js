const Hotel = require("../models/Hotel");
const Package = require("../models/Package");

const getHotels = async (req, res) => {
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
};
const getPackages = async (req, res) => {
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
};
module.exports = {
  getHotels,
  getPackages
};