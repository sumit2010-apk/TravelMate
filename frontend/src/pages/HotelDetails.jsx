import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Reviews from "../components/Reviews";

function HotelDetails() {

  const { id } = useParams();

  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    fetchHotel();
  }, []);

  const fetchHotel = async () => {
    try {

      const response = await axios.get(
        `http://localhost:5000/api/travel/hotel/${id}`
      );

      setHotel(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const bookHotel = () => {
    alert(
      `Booking initiated for ${hotel.name}`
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
        Loading Hotel Details...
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
          borderRadius: "12px"
        }}
      />

      <h1>{hotel.name}</h1>

      <p>
        📍 <strong>Location:</strong> {hotel.location}
      </p>

      <p>
        ⭐ <strong>Rating:</strong> {hotel.rating}
      </p>

      <p>
        💰 <strong>Price:</strong> ₹{hotel.price} / Night
      </p>

      <button
        onClick={bookHotel}
        style={{
          padding: "12px 20px",
          marginTop: "20px",
          cursor: "pointer"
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