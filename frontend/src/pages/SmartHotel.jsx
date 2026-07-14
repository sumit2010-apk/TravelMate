import { useState } from "react";
import axios from "axios";

function SmartHotel() {

  const [location, setLocation] =
    useState("");

  const [budget, setBudget] =
    useState("");

  const [hotel, setHotel] =
    useState(null);

  const recommendHotel =
    async () => {

      try {

        const response =
          await axios.get(
            `http://localhost:5000/api/travel/smart-hotel?location=${location}&budget=${budget}`
          );

        setHotel(
          response.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div
      style={{
        padding: "40px"
      }}
    >

      <h1>
        Smart Hotel Recommendation
      </h1>

      <input
        placeholder="Destination"
        value={location}
        onChange={(e) =>
          setLocation(
            e.target.value
          )
        }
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
      />

      <br /><br />

      <button
        onClick={
          recommendHotel
        }
      >
        Find Best Hotel
      </button>

      {
        hotel && (

          <div
            style={{
              marginTop: "30px",
              border:
                "1px solid #ddd",
              padding: "20px"
            }}
          >

            <img
              src={hotel.image}
              alt={hotel.name}
              width="400"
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
              ₹ {hotel.price}
            </p>

          </div>

        )
      }

    </div>

  );

}

export default SmartHotel;