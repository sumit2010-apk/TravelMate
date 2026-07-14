import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <h2>✈️ TravelMate</h2>

      <p>
        Explore the world with AI powered travel planning.
      </p>

      <p>
        © {new Date().getFullYear()} TravelMate.
        All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;