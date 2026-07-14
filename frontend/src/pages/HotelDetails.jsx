import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Reviews from "../components/Reviews";

function HotelDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const API_URL =
    "https://travelmate1-u8qz.onrender.com";

  const [hotel, setHotel] =
    useState(null);

  useEffect(() => {
    fetchHotel();
  }, []);

  const fetchHotel = async () => {

    try {

      const response =
        await axios.get(
          `${API_URL}/api/travel/hotel/${id}`
        );

      setHotel(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const bookHotel = () => {

    navigate(
      "/payment",
      {
        state: {
          amount: hotel.price,
          name: hotel.name,
          type: "Hotel"
        }
      }
    );

  };

  if (!hotel) {

    return (
      <div
        style={{
          padding: "40px",
          textAlign: "center"
        }}
      >
        <h2>
          Loading Hotel Details...
        </h2>
      </div>
    );

  }

  return (

    <div
      style={{
        maxWidth: "900px",
        margin: "auto",
        padding: "40px"
      }}
    >

      <img
        src={hotel.image}
        alt={hotel.name}
        style={{
          width: "100%",
          height: "400px",
          objectFit: "cover",
          borderRadius: "15px"
        }}
      />

      <h1
        style={{
          marginTop: "30px"
        }}
      >
        {hotel.name}
      </h1>

      <p>
        📍 <strong>Location:</strong>{" "}
        {hotel.location}
      </p>

      <p>
        ⭐ <strong>Rating:</strong>{" "}
        {hotel.rating}
      </p>

      <p>
        💰 <strong>Price:</strong>{" "}
        ₹{hotel.price} / Night
      </p>

      <button
        onClick={bookHotel}
        style={{
          padding: "14px 30px",
          marginTop: "20px",
          border: "none",
          borderRadius: "10px",
          background: "#ffb703",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "16px"
        }}
      >
        Book Now
      </button>

      <hr
        style={{
          marginTop: "40px",
          marginBottom: "40px"
        }}
      />

      <Reviews hotelId={hotel._id} />

    </div>

  );
}

export default HotelDetails;