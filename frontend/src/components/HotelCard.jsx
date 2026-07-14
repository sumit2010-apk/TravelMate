import React from "react";
import { Link, useNavigate } from "react-router-dom";

function HotelCard({ hotel }) {

  const navigate = useNavigate();

  const handleBooking = () => {
    navigate("/payment", {
      state: {
        amount: hotel.price,
        type: "Hotel",
        name: hotel.name,
        location: hotel.location
      }
    });
  };

  return (
    <div className="hotel-card">

      <img
        src={hotel.image}
        alt={hotel.name}
      />

      <div className="hotel-content">

        <Link
          to={`/hotel/${hotel._id}`}
          style={{
            textDecoration: "none",
            color: "black"
          }}
        >
          <h2>{hotel.name}</h2>
        </Link>

        <p>📍 {hotel.location}</p>

        <p>⭐ {hotel.rating}</p>

        <p>₹ {hotel.price} / Night</p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "15px"
          }}
        >
          <Link
            to={`/hotel/${hotel._id}`}
            style={{ flex: 1 }}
          >
            <button
              style={{
                width: "100%"
              }}
            >
              View Details
            </button>
          </Link>

          <button
            onClick={handleBooking}
            style={{
              flex: 1,
              background: "#ffb703",
              color: "black",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Book Now
          </button>
        </div>

      </div>

    </div>
  );
}

export default HotelCard;