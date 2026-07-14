import { useState } from "react";

function TripPlanner() {

  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("");
  const [people, setPeople] = useState("");
  const [interest, setInterest] = useState("");
  const [coupon, setCoupon] = useState("");

  const [plan, setPlan] = useState("");
  const [travelStatus, setTravelStatus] = useState("");
  const [estimatedCost, setEstimatedCost] = useState(0);
  const [finalCost, setFinalCost] = useState(0);
  const [discount, setDiscount] = useState(0);

  const generatePlan = () => {

    let itinerary = "";
    let costPerPersonPerDay = 0;
    let status = "";

    // ================= GOA =================

    if (destination.toLowerCase() === "goa") {

      costPerPersonPerDay = 2500;

      if (interest.toLowerCase() === "adventure") {

        itinerary = `
Day 1
🏖 Calangute Beach
🌅 Baga Beach

Day 2
🤿 Scuba Diving
🪂 Parasailing
🚤 Jet Ski

Day 3
🏰 Fort Aguada
🚢 Dinner Cruise

Day 4
🛍 Shopping
✈ Return Journey
`;

      }

      else if (interest.toLowerCase() === "family") {

        itinerary = `
Day 1
🏖 Miramar Beach
🍽 Family Dinner

Day 2
🐬 Dolphin Trip
🚢 Cruise Ride

Day 3
🏰 Fort Aguada
🛍 Market Visit

Day 4
☕ Breakfast
✈ Return Journey
`;

      }

      else if (interest.toLowerCase() === "religious") {

        itinerary = `
Day 1
⛪ Basilica of Bom Jesus

Day 2
🕍 Se Cathedral

Day 3
🙏 Mangueshi Temple

Day 4
✈ Return Journey
`;

      }

      else {

        itinerary =
          "Please select Adventure, Family or Religious.";

      }

      status = `
☀ Weather: Sunny
🚗 Traffic: Medium
👥 Crowd: Medium

✅ Best Time To Visit:
November to February
`;

    }

    // ================= MANALI =================

    else if (
      destination.toLowerCase() === "manali"
    ) {

      costPerPersonPerDay = 3000;

      if (
        interest.toLowerCase() === "adventure"
      ) {

        itinerary = `
Day 1
🏔 Hadimba Temple

Day 2
🎿 Solang Valley

Day 3
❄ Rohtang Pass

Day 4
🛍 Mall Road
`;

      }

      else if (
        interest.toLowerCase() === "family"
      ) {

        itinerary = `
Day 1
🌲 Nature Walk

Day 2
🚡 Ropeway Ride

Day 3
🏔 Solang Valley

Day 4
🛍 Shopping
`;

      }

      else {

        itinerary =
          "Please select Adventure or Family.";

      }

      status = `
❄ Weather: Cold
🚗 Traffic: Low
👥 Crowd: High

⚠ Carry warm clothes.
`;

    }

    else {

      itinerary =
        "Destination not available.";

      status =
        "No recommendation available.";

    }

    let totalCost =
      Number(days) *
      Number(people) *
      costPerPersonPerDay;

    let discountPercentage = 0;

    if (coupon === "WELCOME10") {
      discountPercentage = 10;
    }

    if (coupon === "SUMMER20") {
      discountPercentage = 20;
    }

    if (coupon === "GOA500") {
      discountPercentage = 5;
    }

    const discountedPrice =
      totalCost -
      (totalCost *
        discountPercentage) /
        100;

    setEstimatedCost(totalCost);
    setDiscount(discountPercentage);
    setFinalCost(discountedPrice);

    setTravelStatus(status);
    setPlan(itinerary);

  };

  return (

    <div
      style={{
        maxWidth: "700px",
        margin: "auto",
        padding: "40px"
      }}
    >

      <h1>AI Trip Planner</h1>

      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) =>
          setDestination(e.target.value)
        }
      />

      <br /><br />

      <input
        placeholder="Budget"
        value={budget}
        onChange={(e) =>
          setBudget(e.target.value)
        }
      />

      <br /><br />

      <input
        placeholder="Days"
        value={days}
        onChange={(e) =>
          setDays(e.target.value)
        }
      />

      <br /><br />

      <input
        placeholder="People"
        value={people}
        onChange={(e) =>
          setPeople(e.target.value)
        }
      />

      <br /><br />

      <input
        placeholder="Interest (Adventure / Family / Religious)"
        value={interest}
        onChange={(e) =>
          setInterest(e.target.value)
        }
      />

      <br /><br />

      <input
        placeholder="Coupon Code"
        value={coupon}
        onChange={(e) =>
          setCoupon(e.target.value)
        }
      />

      <br /><br />

      <button onClick={generatePlan}>
        Generate Trip Plan
      </button>

      <hr />

      <h2>Estimated Cost: ₹{estimatedCost}</h2>

      <h2>Discount: {discount}%</h2>

      <h2>Final Cost: ₹{finalCost}</h2>

      <h2>Travel Recommendation</h2>

      <pre>{travelStatus}</pre>

      <h2>Generated Itinerary</h2>

      <pre>{plan}</pre>

    </div>

  );

}

export default TripPlanner;