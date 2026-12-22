import { useEffect, useState } from "react";

import {
  Search,
  Sun,
  Droplets,
  Wind,
  Thermometer,
  Heart,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

import {
  getWeather,
  getWeatherCondition,
} from "../services/weatherApi";

import "./Weather.css";

function Dashboard() {
  const [city, setCity] = useState("Eluru");
  const [search, setSearch] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  async function loadWeather(cityName) {
    try {
      setLoading(true);
      const result = await getWeather(cityName);
      setData(result);
      setCity(result.location.name);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWeather("Eluru");
  }, []);

  function handleSearch(e) {
    e.preventDefault();

    if (search.trim()) {
      loadWeather(search.trim());
      setSearch("");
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

    const updated = [
      ...favourites,
      {
        name: data.location.name,
        country: data.location.country,
        latitude: data.location.latitude,
        longitude: data.location.longitude,
      },
    ];

    localStorage.setItem("favourites", JSON.stringify(updated));

    alert("City added to favourites!");
  }

  if (loading && !data) {
    return (
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">Loading weather...</main>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">Unable to load weather.</main>
      </div>
    );
  }

  const current = data.weather.current;
  const hourly = data.weather.hourly;
  const daily = data.weather.daily;

  const currentCondition = getWeatherCondition(current.weather_code);

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <div className="top-header">
          <div>
            <h1>Weather Dashboard</h1>
            <p>Welcome to WeatherLite</p>
          </div>

          <form className="search-box" onSubmit={handleSearch}>
            <Search size={19} />

            <input
              type="text"
              placeholder="Search city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit">Search</button>
          </form>
        </div>

        {loading && <p>Updating weather...</p>}

        <section className="weather-hero">
          <div>
            <p className="location-name">
              {data.location.name}, {data.location.country}
            </p>

            <h2>{Math.round(current.temperature_2m)}°C</h2>

            <p className="condition">{currentCondition}</p>

            <p>
              Feels like {Math.round(current.apparent_temperature)}°C
            </p>

            <button
              className="favorite-button"
              onClick={addToFavourites}
            >
              <Heart size={18} />
              Add to Favourites
            </button>
          </div>

          <Sun size={100} className="hero-sun" />
        </section>

        <h2 className="section-title">Today's Highlights</h2>

        <section className="highlights-grid">
          <div className="weather-card">
            <Droplets />
            <p>Humidity</p>
            <h2>{current.relative_humidity_2m}%</h2>
          </div>

          <div className="weather-card">
            <Wind />
            <p>Wind Speed</p>
            <h2>{current.wind_speed_10m} km/h</h2>
          </div>

          <div className="weather-card">
            <Thermometer />
            <p>Feels Like</p>
            <h2>{Math.round(current.apparent_temperature)}°C</h2>
          </div>
        </section>

        <h2 className="section-title">Hourly Forecast</h2>

        <section className="forecast-grid">
          {hourly.time.slice(0, 6).map((time, index) => (
            <div className="forecast-card" key={time}>
              <p>{new Date(time).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}</p>

              <Sun size={28} />

              <h3>{Math.round(hourly.temperature_2m[index])}°C</h3>

              <p>
                Rain: {hourly.precipitation_probability[index] ?? 0}%
              </p>
            </div>
          ))}
        </section>

        <h2 className="section-title">7-Day Forecast</h2>

        <section className="daily-list">
          {daily.time.map((date, index) => (
            <div className="daily-row" key={date}>
              <p>{new Date(date).toLocaleDateString([], {
                weekday: "long",
              })}</p>

              <p>{getWeatherCondition(daily.weather_code[index])}</p>

              <p>
                {Math.round(daily.temperature_2m_max[index])}° /
                {Math.round(daily.temperature_2m_min[index])}°
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;