import { useState } from "react";
import { getWeather } from "../services/weatherService";

function Recommendation() {

  const [destination, setDestination] =
    useState("Goa");

  const [budget, setBudget] =
    useState("");

  const [people, setPeople] =
    useState("");

  const [result, setResult] =
    useState(null);

  const [weather, setWeather] =
    useState(null);

  const getRecommendation = async () => {

    try {

      const weatherData =
        await getWeather(destination);

      setWeather(weatherData);

    } catch (error) {

      console.log(
        "Weather Error:",
        error
      );

      setWeather(null);

    }

    let recommendation = {};

    if (
      destination === "Goa" &&
      budget >= 15000
    ) {

      recommendation = {
        package:
          "Goa Beach Package",

        weather:
          "Sunny ☀️",

        crowd:
          "Medium 👥",

        traffic:
          "Low 🚗",

        estimatedCost:
          18000,

        status:
          "Recommended ✅"
      };

    } else if (
      destination === "Manali" &&
      budget >= 18000
    ) {

      recommendation = {
        package:
          "Manali Adventure Package",

        weather:
          "Cold ❄️",

        crowd:
          "High 👥",

        traffic:
          "Medium 🚗",

        estimatedCost:
          20000,

        status:
          "Recommended ✅"
      };

    } else {

      recommendation = {
        package:
          "No Suitable Package",

        weather: "-",
        crowd: "-",
        traffic: "-",

        estimatedCost: 0,

        status:
          "Increase Budget ❌"
      };

    }

    setResult(
      recommendation
    );

  };

  return (

    <div
      style={{
        padding: "40px",
        maxWidth: "800px",
        margin: "auto"
      }}
    >

      <h1>
        Smart Travel Recommendation
      </h1>

      <select
        value={destination}
        onChange={(e) =>
          setDestination(
            e.target.value
          )
        }
      >
        <option>
          Goa
        </option>

        <option>
          Manali
        </option>
      </select>

      <br /><br />

      <input
        type="number"
        placeholder="Budget"
        value={budget}
        onChange={(e) =>
          setBudget(
            e.target.value
          )
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="People"
        value={people}
        onChange={(e) =>
          setPeople(
            e.target.value
          )
        }
      />

      <br /><br />

      <button
        onClick={
          getRecommendation
        }
      >
        Get Recommendation
      </button>

      {weather && (

        <div
          style={{
            border:
              "1px solid #ddd",

            padding:
              "20px",

            marginTop:
              "20px",

            borderRadius:
              "10px",

            background:
              "#f5f5f5"
          }}
        >

          <h2>
            Live Weather
          </h2>

          <p>
            🌡 Temperature:
            {" "}
            {weather.main.temp}°C
          </p>

          <p>
            ☁ Condition:
            {" "}
            {weather.weather[0].description}
          </p>

          <p>
            💧 Humidity:
            {" "}
            {weather.main.humidity}%
          </p>

          <p>
            🌬 Wind Speed:
            {" "}
            {weather.wind.speed} m/s
          </p>

        </div>

      )}

      {result && (

        <div
          style={{
            marginTop:
              "30px",

            border:
              "1px solid #ddd",

            padding:
              "20px",

            borderRadius:
              "10px"
          }}
        >

          <h2>
            {result.package}
          </h2>

          <p>
            Weather:
            {" "}
            {result.weather}
          </p>

          <p>
            Crowd:
            {" "}
            {result.crowd}
          </p>

          <p>
            Traffic:
            {" "}
            {result.traffic}
          </p>

          <p>
            Estimated Cost:
            ₹{result.estimatedCost}
          </p>

          <h3>
            {result.status}
          </h3>

        </div>

      )}

    </div>

  );

}

export default Recommendation;