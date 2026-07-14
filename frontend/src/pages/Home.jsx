import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Home() {

  const [destination, setDestination] =
    useState("");

  const navigate = useNavigate();

  const handleSearch = () => {

    if (!destination.trim()) {
      alert("Please enter a destination");
      return;
    }

    navigate(
      `/hotels?location=${destination}`
    );

  };

  return (
    <div>

      <section className="hero">

        <div className="hero-content">

          <h1>
            Explore The World With TravelMate
          </h1>

          <p>
            Discover amazing hotels,
            tour packages, AI-powered
            trip plans and unforgettable
            experiences.
          </p>

          <div className="search-box">

            <input
              type="text"
              value={destination}
              onChange={(e) =>
                setDestination(
                  e.target.value
                )
              }
              placeholder="Search Destination (Goa, Manali, Jaipur...)"
            />

            <button
              onClick={handleSearch}
            >
              Search
            </button>

          </div>

          <div className="hero-buttons">

            <Link to="/hotels">
              <button className="primary-btn">
                Explore Hotels
              </button>
            </Link>

            <Link to="/packages">
              <button className="secondary-btn">
                View Packages
              </button>
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;