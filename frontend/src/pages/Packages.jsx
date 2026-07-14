import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Packages() {

  const API_URL =
    "https://travelmate1-u8qz.onrender.com";

  const [packages, setPackages] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const navigate =
    useNavigate();

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {

    try {

      const response =
        await axios.get(
          `${API_URL}/api/travel/packages?location=${search}`
        );

      setPackages(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleBooking = (pkg) => {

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

    <div className="package-page">

      <h1>Best Tour Packages</h1>

      <div
        style={{
          textAlign: "center",
          marginBottom: "20px"
        }}
      >

        <input
          type="text"
          placeholder="Search Goa, Manali..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={{
            padding: "12px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        <button
          onClick={fetchPackages}
          style={{
            marginLeft: "10px",
            padding: "12px 20px"
          }}
        >
          Search
        </button>

      </div>

      <div className="package-grid">

        {packages.map((pkg) => (

          <div
            className="package-card"
            key={pkg._id}
          >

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
                onClick={() =>
                  handleBooking(pkg)
                }
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "none",
                  borderRadius: "8px",
                  background: "#ffb703",
                  color: "black",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "16px"
                }}
              >
                Book Package
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Packages;