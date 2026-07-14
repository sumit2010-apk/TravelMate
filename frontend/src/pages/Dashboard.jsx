import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const API_URL =
    "https://travelmate1-u8qz.onrender.com";

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [bookings, setBookings] =
    useState([]);

  useEffect(() => {

    if (!user) {
      navigate("/login");
      return;
    }

    fetchBookings();

  }, []);

  const fetchBookings = async () => {

    try {

      const response =
        await axios.get(
          `${API_URL}/api/bookings/user/${user.email}`
        );

      setBookings(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "1000px",
        margin: "auto"
      }}
    >

      <h1>
        Welcome {user?.name || "Traveler"} 👋
      </h1>

      <h2>
        Email: {user?.email}
      </h2>

      <hr
        style={{
          margin: "30px 0"
        }}
      />

      <h2>
        My Trips
      </h2>

      {bookings.length === 0 ? (

        <div
          style={{
            padding: "20px",
            background: "#fff",
            borderRadius: "10px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,.1)"
          }}
        >
          <h3>
            No Trips Found
          </h3>

          <p>
            Start booking your next adventure.
          </p>
        </div>

      ) : (

        bookings.map((trip) => (

          <div
            key={trip._id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "10px",
              background: "white",
              boxShadow:
                "0 2px 10px rgba(0,0,0,.1)"
            }}
          >

            <h3>
              📍 {trip.destination}
            </h3>

            <p>
              👥 People:
              {" "}
              {trip.people}
            </p>

            <p>
              📅 Days:
              {" "}
              {trip.days}
            </p>

            <p>
              💰 Total Cost:
              {" "}
              ₹{trip.totalCost}
            </p>

            <p>
              🕒 Booked On:
              {" "}
              {
                new Date(
                  trip.createdAt
                ).toLocaleDateString()
              }
            </p>

          </div>

        ))

      )}

    </div>
  );
}

export default Dashboard;