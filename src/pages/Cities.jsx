import { useState } from "react";

import { Search, Heart } from "lucide-react";

import Sidebar from "../components/Sidebar";

import {
  getWeather,
  getWeatherCondition,
} from "../services/weatherApi";

import "./Weather.css";

function Cities() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();

    if (!city.trim()) return;

    try {
      setLoading(true);
      const result = await getWeather(city.trim());
      setData(result);
    } catch (error) {
      setData(null);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  function addToFavourites() {
    if (!data) return;

    const favourites = JSON.parse(
      localStorage.getItem("favourites") || "[]"
    );

    const exists = favourites.some(
      (item) =>
        item.name.toLowerCase() === data.location.name.toLowerCase() &&
        item.country === data.location.country
    );

    if (exists) {
      alert("City is already in your favourites.");
      return;
    }

    favourites.push({
      name: data.location.name,
      country: data.location.country,
      latitude: data.location.latitude,
      longitude: data.location.longitude,
    });

    localStorage.setItem("favourites", JSON.stringify(favourites));

    alert("City added to favourites!");
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <div className="top-header">
          <div>
            <h1>Explore Cities</h1>
            <p>Search weather conditions around the world.</p>
          </div>
        </div>

        <form className="city-search" onSubmit={handleSearch}>
          <Search size={20} />

          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {data && (
          <section className="city-weather-card">
            <div>
              <h2>
                {data.location.name}, {data.location.country}
              </h2>

              <h1>
                {Math.round(data.weather.current.temperature_2m)}°C
              </h1>

              <p>
                {getWeatherCondition(
                  data.weather.current.weather_code
                )}
              </p>

              <p>
                Feels like{" "}
                {Math.round(
                  data.weather.current.apparent_temperature
                )}°C
              </p>

              <p>
                Humidity:{" "}
                {data.weather.current.relative_humidity_2m}%
              </p>

              <p>
                Wind speed:{" "}
                {data.weather.current.wind_speed_10m} km/h
              </p>

              <button
                className="favorite-button"
                onClick={addToFavourites}
              >
                <Heart size={18} />
                Add to Favourites
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default Cities;