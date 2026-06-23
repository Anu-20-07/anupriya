import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [result, setResult] = useState("");

  const showWeather = () => {
    if (city === "") {
      alert("Enter city name");
      return;
    }

    if (city.toLowerCase() === "chennai") {
      setResult("🌤 Chennai - 32°C, Sunny");
    } else if (city.toLowerCase() === "madurai") {
      setResult("🌧 Madurai - 28°C, Rainy");
    } else if (city.toLowerCase() === "coimbatore") {
      setResult("☁ Coimbatore - 25°C, Cloudy");
    } else {
      setResult("Weather data not available");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={showWeather}>Search</button>

      <h2>{result}</h2>
    </div>
  );
}

export default App;
