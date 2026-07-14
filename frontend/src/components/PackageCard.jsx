import React from "react";
import { useNavigate } from "react-router-dom";

function PackageCard({ pkg }) {

  const navigate = useNavigate();

  const handleBooking = () => {
    navigate("/payment", {
      state: {
        amount: pkg.price,
        type: "Package",
        name: pkg.place,
        days: pkg.days,
        hotel: pkg.hotel
      }
    });
  };

  return (
    <div className="package-card">

      <img
        src={pkg.image}
        alt={pkg.place}
      />

      <div className="package-content">

        <h2>{pkg.place}</h2>

        <p>🕒 {pkg.days}</p>

        <p>🏨 {pkg.hotel}</p>

        <p>✈️ {pkg.travel}</p>

        <p>⭐ {pkg.rating}</p>

        <p>
          🎁 {pkg.discount}% OFF
        </p>

        <h3>
          ₹ {pkg.price}
        </h3>

        <button
          onClick={handleBooking}
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "8px",
            background: "#ffb703",
            color: "black",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Book Package
        </button>

      </div>

    </div>
  );
}

export default PackageCard;