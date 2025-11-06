import React, { useEffect, useState } from "react";
import "./Weather.css";
import search_icon from "../search.png";
import clear_icon from "../clear.png";
import cloud_icon from "../cloud.png";
import drizzle_icon from "../drizzle.png";
import humidity_icon from "../humidity.png";
import rain_icon from "../rain.png";
import snow_icon from "../snow.png";
import wind_icon from "../wind.png";

const Weather = () => {
  const [weatherData, setWeatherData] = useState({});
  const [city, setCity] = useState("London");

  const allIcons = {
    1000: clear_icon,
    1003: cloud_icon,
    1006: cloud_icon,
    1009: cloud_icon,
    1030: drizzle_icon,
    1135: drizzle_icon,
    1147: drizzle_icon,
    1063: rain_icon,
    1150: rain_icon,
    1153: rain_icon,
    1180: rain_icon,
    1183: rain_icon,
    1186: rain_icon,
    1189: rain_icon,
    1192: rain_icon,
    1195: rain_icon,
    1240: rain_icon,
    1243: rain_icon,
    1246: rain_icon,
    1066: snow_icon,
    1069: snow_icon,
    1114: snow_icon,
    1117: snow_icon,
    1210: snow_icon,
    1213: snow_icon,
    1216: snow_icon,
    1219: snow_icon,
    1222: snow_icon,
    1225: snow_icon,
    1237: snow_icon,
    1087: rain_icon,
    1273: rain_icon,
    1276: rain_icon,
    1279: snow_icon,
    1282: snow_icon,
  };

  const search = async (city) => {
    try {
      const url = `https://api.weatherapi.com/v1/current.json?key=f35c17cd9aa8419e93c122022252810&q=${encodeURIComponent(
        city
      )}&aqi=no`;

      
      const response = await fetch(url);
      const data = await response.json();

      if (data.error) {
        console.error("Error:", data.error.message);
        return;
      }

      const condition = data.current;
      const location = data.location;
      const icon = allIcons[condition.condition.code] || clear_icon;

      setWeatherData({
        humidity: condition.humidity,
        windspeed: condition.wind_kph,
        temperature: condition.temp_c,
        location: `${location.name}, ${location.country}`,
        icon: icon,
        apiIcon: `https:${condition.condition.icon}`,
        conditionText: condition.condition.text,
      });
    } catch (error) {
      console.error("Fetch failed:", error);
    }
  };

  useEffect(() => {
    search(city);
  }, []);

  return (
    <div className="weather">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search(city)}
        />
        <img src={search_icon} alt="Search" onClick={() => search(city)} />
      </div>

      <img
        src={weatherData.icon || clear_icon}
        alt="weather icon"
        className="weather-icon"
      />
      <p className="temperature">
        {weatherData.temperature ? `${weatherData.temperature}°C` : "°C"}
      </p>
      <p className="location">
        {weatherData.location || "Enter a city to start"}
      </p>

      <div className="weather-data">
        <div className="col">
          <img src={humidity_icon} alt="humidity icon" />
          <p>{weatherData.humidity}</p>
          <span>Humidity</span>
        </div>

        <div className="col">
          <img src={wind_icon} alt="wind icon" />
          <p>{weatherData.windspeed} km/h</p>
          <span>Wind Speed</span>
        </div>
      </div>
    </div>
  );
};

export default Weather;
