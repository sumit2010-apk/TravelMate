import { useState } from "react";
import axios from "axios";

function SmartHotel() {

  const API_URL =
    "https://travelmate1-u8qz.onrender.com";

  const [location, setLocation] =
    useState("");

  const [budget, setBudget] =
    useState("");

  const [hotel, setHotel] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const recommendHotel =
    async () => {

      if (!location || !budget) {
        alert(
          "Please enter destination and budget."
        );
        return;
      }

      try {

        setLoading(true);

        const response =
          await axios.get(
            `${API_URL}/api/travel/smart-hotel?location=${location}&budget=${budget}`
          );

        setHotel(
          response.data
        );

      } catch (error) {

        console.log(error);

        alert(
          "No suitable hotel found."
        );

        setHotel(null);

      } finally {

        setLoading(false);

      }

    };

  return (

    <div
      style={{
        padding: "40px",
        maxWidth: "800px",
        margin: "auto",
        textAlign: "center"
      }}
    >

      <h1>
        Smart Hotel Recommendation
      </h1>

      <input
        type="text"
        placeholder="Destination"
        value={location}
        onChange={(e) =>
          setLocation(
            e.target.value
          )
        }
        style={{
          padding: "12px",
          width: "300px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Budget"
        value={budget}
        onChange={(e) =>
          setBudget(
            e.target.value
          )
        }
        style={{
          padding: "12px",
          width: "300px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <br /><br />

      <button
        onClick={
          recommendHotel
        }
        style={{
          padding: "12px 25px",
          background: "#023047",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        {
          loading
            ? "Searching..."
            : "Find Best Hotel"
        }
      </button>

      {hotel && (

        <div
          style={{
            marginTop: "40px",
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "12px",
            background: "white",
            boxShadow:
              "0 5px 15px rgba(0,0,0,.1)"
          }}
        >

          <img
            src={hotel.image}
            alt={hotel.name}
            style={{
              width: "100%",
              maxWidth: "500px",
              borderRadius: "10px"
            }}
          />

          <h2>
            {hotel.name}
          </h2>

          <p>
            📍 {hotel.location}
          </p>

          <p>
            ⭐ {hotel.rating}
          </p>

          <p>
            💰 ₹ {hotel.price}
          </p>

        </div>

      )}

    </div>

  );

}

export default SmartHotel;