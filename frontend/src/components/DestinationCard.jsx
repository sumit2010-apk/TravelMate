import React from "react";

function DestinationCard({ image, name, description }) {
  return (
    <div className="destination-card">
      <img src={image} alt={name} />

      <div className="destination-content">
        <h3>{name}</h3>

        <p>{description}</p>
      </div>
    </div>
  );
}

export default DestinationCard;