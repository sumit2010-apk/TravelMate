import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [bookings, setBookings] =
    useState([]);

  useEffect(() => {

    fetchBookings();

  }, []);

  const fetchBookings = async () => {

    try {

      const response =
        await axios.get(
          `http://localhost:5000/api/bookings/user/${user.email}`
        );

      setBookings(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div style={{ padding: "40px" }}>

      <h1>
        Welcome {user?.name}
      </h1>

      <h2>
        Email: {user?.email}
      </h2>

      <hr />

      <h2>My Trips</h2>

      {bookings.map((trip) => (

        <div
          key={trip._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px"
          }}
        >

          <h3>
            {trip.destination}
          </h3>

          <p>
            People: {trip.people}
          </p>

          <p>
            Days: {trip.days}
          </p>

          <p>
            Total Cost: ₹{trip.totalCost}
          </p>

        </div>

      ))}

    </div>
  );
}

export default Dashboard;