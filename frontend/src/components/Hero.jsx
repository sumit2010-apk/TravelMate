import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Explore The World With TravelMate
        </h1>

        <p>
          Discover amazing hotels,
          tour packages,
          AI-powered trip plans
          and unforgettable experiences.
        </p>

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
  );
}

export default Hero;