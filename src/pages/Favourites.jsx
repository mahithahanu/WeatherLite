import { useEffect, useState } from "react";

import { Heart, Trash2, CloudSun } from "lucide-react";

import Sidebar from "../components/Sidebar";

import {
  getWeather,
  getWeatherCondition,
} from "../services/weatherApi";

import "./Weather.css";

function Favourites() {
  const [cities, setCities] = useState([]);
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFavourites() {
      const savedCities = JSON.parse(
        localStorage.getItem("favourites") || "[]"
      );

      setCities(savedCities);

      try {
        const results = await Promise.all(
          savedCities.map(async (city) => {
            try {
              return await getWeather(city.name);
            } catch {
              return null;
            }
          })
        );

        setWeatherData(results);
      } finally {
        setLoading(false);
      }
    }

    loadFavourites();
  }, []);

  function removeFavourite(cityToRemove) {
    const updatedCities = cities.filter(
      (city) =>
        !(
          city.name === cityToRemove.name &&
          city.country === cityToRemove.country
        )
    );

    setCities(updatedCities);

    localStorage.setItem(
      "favourites",
      JSON.stringify(updatedCities)
    );

    setWeatherData((previous) =>
      previous.filter(
        (item) =>
          item &&
          !(
            item.location.name === cityToRemove.name &&
            item.location.country === cityToRemove.country
          )
      )
    );
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <div className="top-header">
          <div>
            <h1>Favourite Cities</h1>
            <p>Your saved cities and their latest weather.</p>
          </div>

          <Heart size={30} color="#ff718b" />
        </div>

        {loading ? (
          <p>Loading favourite cities...</p>
        ) : cities.length === 0 ? (
          <div className="empty-favourites">
            <CloudSun size={55} />
            <h2>No Favourite Cities Yet</h2>
            <p>
              Search for a city and add it to your favourites.
            </p>
          </div>
        ) : (
          <section className="favourites-grid">
            {cities.map((city, index) => {
              const result = weatherData[index];

              return (
                <div
                  className="favourite-card"
                  key={`${city.name}-${city.country}`}
                >
                  <div className="favourite-card-header">
                    <div>
                      <h2>{city.name}</h2>
                      <p>{city.country}</p>
                    </div>

                    <button
                      className="remove-favourite"
                      onClick={() => removeFavourite(city)}
                      title="Remove from favourites"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  {result ? (
                    <>
                      <h1>
                        {Math.round(
                          result.weather.current.temperature_2m
                        )}°C
                      </h1>

                      <p>
                        {getWeatherCondition(
                          result.weather.current.weather_code
                        )}
                      </p>

                      <p>
                        Humidity:{" "}
                        {result.weather.current.relative_humidity_2m}%
                      </p>

                      <p>
                        Wind:{" "}
                        {result.weather.current.wind_speed_10m} km/h
                      </p>
                    </>
                  ) : (
                    <p>Weather information unavailable.</p>
                  )}
                </div>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}

export default Favourites;