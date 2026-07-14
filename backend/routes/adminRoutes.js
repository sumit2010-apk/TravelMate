const express = require("express");
const Hotel = require("../models/Hotel");
const Package =
require("../models/Package");
const router = express.Router();

router.post("/hotel", async (req, res) => {

  try {

    const hotel =
      await Hotel.create(req.body);

    res.status(201).json(hotel);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});
router.post("/package", async (req, res) => {

  try {

    const pkg =
      await Package.create(req.body);

    res.status(201).json(pkg);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});
router.delete("/hotel/:id", async (req, res) => {

  try {

    await Hotel.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Hotel Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});
router.delete("/package/:id", async (req, res) => {

  try {

    await Package.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Package Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});
module.exports = router;