import { useState } from "react";
import axios from "axios";
function Booking() {

  const [destination, setDestination] = useState("Goa");
  const [people, setPeople] = useState(1);
  const [days, setDays] = useState(1);
  const [coupon, setCoupon] = useState("");

  const calculateCost = () => {

    let hotelCost = days * 3500;
    let travelCost = 3000;
    let foodCost = days * 800;

    let total =
      (hotelCost + travelCost + foodCost) * people;

    if (coupon === "TRAVEL10") {
      total = total - total * 0.10;
    }

    return Math.round(total);
  };
  const handleBooking = async () => {

  try {

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    const bookingData = {
      userEmail: user.email,
      destination,
      people,
      days,
      totalCost: calculateCost()
    };

    const response = await axios.post(
      "http://localhost:5000/api/bookings/create",
      bookingData
    );

    alert("Booking Saved Successfully");

    console.log(response.data);

  } catch (error) {

    alert("Booking Failed");

    console.log(error);

  }

};

  return (
    <div className="booking-page">

      <h1>Book Your Trip</h1>

      <div className="booking-form">

        <label>Destination</label>

        <select
          value={destination}
          onChange={(e) =>
            setDestination(e.target.value)
          }
        >
          <option>Goa</option>
          <option>Manali</option>
          <option>Jaipur</option>
        </select>

        <label>Number of People</label>

        <input
          type="number"
          value={people}
          min="1"
          onChange={(e) =>
            setPeople(e.target.value)
          }
        />

        <label>Number of Days</label>

        <input
          type="number"
          value={days}
          min="1"
          onChange={(e) =>
            setDays(e.target.value)
          }
        />

        <label>Coupon Code</label>

        <input
          type="text"
          placeholder="TRAVEL10"
          value={coupon}
          onChange={(e) =>
            setCoupon(e.target.value)
          }
        />

        <h2>
          Estimated Cost: ₹ {calculateCost()}
        </h2>

        <button onClick={handleBooking}>
  Proceed To Booking
</button>

      </div>

    </div>
  );
}

export default Booking;