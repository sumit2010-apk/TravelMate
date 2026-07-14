const mongoose = require("mongoose");
require("dotenv").config();

const Hotel = require("./models/Hotel");
const Package = require("./models/Package");

mongoose.connect(process.env.MONGO_URI);

const seedData = async () => {
  try {

    await Hotel.deleteMany();
    await Package.deleteMany();

    await Hotel.insertMany([
      {
        name: "Sea View Resort",
        location: "Goa",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        rating: 4.8,
        price: 3500,
        facilities: ["WiFi", "Pool", "Breakfast"]
      },
      {
        name: "Mountain Paradise",
        location: "Manali",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
        rating: 4.7,
        price: 4200,
        facilities: ["WiFi", "Heater", "Parking"]
      }
    ]);

    await Package.insertMany([
      {
        place: "Goa",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
        days: "3 Days / 2 Nights",
        hotel: "Sea View Resort",
        travel: "Flight + Cab",
        rating: 4.8,
        discount: 15,
        price: 12000
      },
      {
        place: "Manali",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        days: "5 Days / 4 Nights",
        hotel: "Mountain Paradise",
        travel: "Volvo + Hotel",
        rating: 4.7,
        discount: 10,
        price: 18000
      }
    ]);

    console.log("Data Inserted Successfully");

    process.exit();

  } catch (error) {

    console.log(error);
    process.exit();

  }
};

seedData();