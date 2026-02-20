import React, { useState, useEffect } from 'react'
import './App.css'

const API_KEY = 'a008ec9063ddd82a38db685b5e0c5e77'

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("C");
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  const convertTemp = (temp) => {
    return unit === "C" ? temp : (temp * 9) / 5 + 32;
  };

  const isNight = () => {
    if (!weather) return false;
    const now = dateTime.getTime() / 1000;
    return now < weather.sys.sunrise || now > weather.sys.sunset;
  };

  return (
    <div
      className={`app 
        ${weather ? weather.weather[0].main.toLowerCase() : ""} 
        ${weather ? (isNight() ? "night" : "day") : ""}
      `}
    >
      <div className="header">
        <h1>WEATHER APP</h1>
      </div>

      <div className="section">
        <div className="search">
          <input
            type="text"
            placeholder="Enter your city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-card">
            <h2>{weather.name}</h2>

            <p className="datetime">
              {dateTime.toLocaleDateString()} |{" "}
              {dateTime.toLocaleTimeString()}
            </p>

            <p>
              🌡️ {convertTemp(weather.main.temp).toFixed(1)} °{unit}
            </p>
            <p>☁️ {weather.weather[0].description}</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>💨 Wind: {weather.wind.speed} m/s</p>

            <button
              className="toggle-btn"
              onClick={() => setUnit(unit === "C" ? "F" : "C")}
            >
              Switch to °{unit === "C" ? "F" : "C"}
            </button>
          </div>
        )}
      </div>

      <div className="footer">
        <p>© Gaurav | All rights reserved</p>
      </div>
    </div>
  );
}