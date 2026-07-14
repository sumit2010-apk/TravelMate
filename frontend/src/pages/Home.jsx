import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      <section className="hero">

        <div className="hero-content">

          <h1>
            Explore The World With TravelMate
          </h1>

          <p>
            Discover amazing hotels, tour packages,
            AI-powered trip plans and unforgettable experiences.
          </p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search Destination (Goa, Manali, Jaipur...)"
            />

            <button>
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