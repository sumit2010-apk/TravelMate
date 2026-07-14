import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Hotels() {

  const API_URL =
    "https://travelmate1-u8qz.onrender.com";

  const [hotels, setHotels] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const navigate =
    useNavigate();

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {

    try {

      const response =
        await axios.get(
          `${API_URL}/api/travel/hotels?location=${search}`
        );

      setHotels(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleBooking =
    (hotel) => {

    navigate(
      "/payment",
      {
        state: {
          amount:
            hotel.price,

          type:
            "Hotel",

          name:
            hotel.name,

          location:
            hotel.location
        }
      }
    );

  };

  return (

    <div className="hotel-page">

      <h1>
        Best Hotels
      </h1>

      <div
        style={{
          textAlign:
            "center",

          marginBottom:
            "30px"
        }}
      >

        <input
          type="text"
          placeholder="Search Goa, Manali..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            padding:
              "12px",

            width:
              "300px",

            borderRadius:
              "8px",

            border:
              "1px solid #ccc"
          }}
        />

        <button
          onClick={
            fetchHotels
          }
          style={{
            marginLeft:
              "10px",

            padding:
              "12px 20px"
          }}
        >
          Search
        </button>

      </div>

      <div className="hotel-grid">

        {hotels.map(
          (hotel) => (

          <div
            className="hotel-card"
            key={hotel._id}
          >

            <img
              src={
                hotel.image
              }
              alt={
                hotel.name
              }
            />

            <div className="hotel-content">

              <Link
                to={`/hotel/${hotel._id}`}
                style={{
                  textDecoration:
                    "none",

                  color:
                    "black"
                }}
              >
                <h2>
                  {hotel.name}
                </h2>
              </Link>

              <p>
                📍 {hotel.location}
              </p>

              <p>
                ⭐ {hotel.rating}
              </p>

              <p>
                ₹ {hotel.price}
                {" "} / Night
              </p>

              <div
                style={{
                  display:
                    "flex",

                  gap:
                    "10px",

                  marginTop:
                    "15px"
                }}
              >

                <Link
                  to={`/hotel/${hotel._id}`}
                  style={{
                    flex: 1
                  }}
                >
                  <button
                    style={{
                      width:
                        "100%"
                    }}
                  >
                    View Details
                  </button>
                </Link>

                <button
                  style={{
                    flex: 1,
                    background:
                      "#ffb703",

                    color:
                      "black",

                    border:
                      "none",

                    borderRadius:
                      "8px",

                    cursor:
                      "pointer",

                    fontWeight:
                      "bold"
                  }}
                  onClick={() =>
                    handleBooking(
                      hotel
                    )
                  }
                >
                  Book Now
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Hotels;