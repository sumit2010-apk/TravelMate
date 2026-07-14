import { useEffect, useState } from "react";
import axios from "axios";

function AdminManage() {

  const [hotels, setHotels] = useState([]);
  const [packages, setPackages] = useState([]);

  const API_URL =
    "https://travelmate1-u8qz.onrender.com";

  useEffect(() => {
    fetchHotels();
    fetchPackages();
  }, []);

  const fetchHotels = async () => {
    try {

      const response = await axios.get(
        `${API_URL}/api/travel/hotels`
      );

      setHotels(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const fetchPackages = async () => {
    try {

      const response = await axios.get(
        `${API_URL}/api/travel/packages`
      );

      setPackages(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const deleteHotel = async (id) => {
    try {

      await axios.delete(
        `${API_URL}/api/admin/hotel/${id}`
      );

      alert("Hotel Deleted Successfully");

      fetchHotels();

    } catch (error) {

      console.log(error);

      alert("Failed to delete hotel");

    }
  };

  const deletePackage = async (id) => {
    try {

      await axios.delete(
        `${API_URL}/api/admin/package/${id}`
      );

      alert("Package Deleted Successfully");

      fetchPackages();

    } catch (error) {

      console.log(error);

      alert("Failed to delete package");

    }
  };

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "900px",
        margin: "auto"
      }}
    >
      <h1>Admin Management</h1>

      <h2>Hotels</h2>

      {hotels.length === 0 ? (
        <p>No Hotels Found</p>
      ) : (
        hotels.map((hotel) => (
          <div
            key={hotel._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              marginBottom: "15px",
              padding: "20px",
              background: "white",
              boxShadow:
                "0 2px 10px rgba(0,0,0,.1)"
            }}
          >
            <h3>{hotel.name}</h3>

            <p>📍 {hotel.location}</p>

            <p>⭐ {hotel.rating}</p>

            <p>₹ {hotel.price}</p>

            <button
              onClick={() =>
                deleteHotel(hotel._id)
              }
            >
              Delete Hotel
            </button>
          </div>
        ))
      )}

      <hr
        style={{
          margin: "40px 0"
        }}
      />

      <h2>Packages</h2>

      {packages.length === 0 ? (
        <p>No Packages Found</p>
      ) : (
        packages.map((pkg) => (
          <div
            key={pkg._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              marginBottom: "15px",
              padding: "20px",
              background: "white",
              boxShadow:
                "0 2px 10px rgba(0,0,0,.1)"
            }}
          >
            <h3>{pkg.place}</h3>

            <p>🕒 {pkg.days}</p>

            <p>🏨 {pkg.hotel}</p>

            <p>₹ {pkg.price}</p>

            <button
              onClick={() =>
                deletePackage(pkg._id)
              }
            >
              Delete Package
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminManage;