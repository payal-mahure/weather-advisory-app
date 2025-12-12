import React from "react";

export default function WeatherCard({ item }) {
  if (!item) return null;

  const weatherDesc = item.weather && item.weather[0] ? item.weather[0].description : "N/A";
  const feelsLike = item.main.feels_like;
  const windSpeed = (item.wind.speed * 3.6).toFixed(1); // m/s to km/h

  return (
    <div className="card" style={{ marginTop: 8, padding: 12, borderLeft: "3px solid #4dabf7" }}>
      <h4 style={{ marginTop: 0 }}>📅 {item.dt_txt}</h4>
      <p>
        🌡️ <strong>Temp:</strong> {item.main.temp}°C 
        &nbsp; | <strong>Feels like:</strong> {feelsLike}°C 
        &nbsp; | <strong>Humidity:</strong> {item.main.humidity}%
      </p>
      <p>
        💨 <strong>Wind:</strong> {windSpeed} km/h 
        &nbsp; | 💧 <strong>Rain Chance:</strong> {Math.round((item.pop || 0) * 100)}%
      </p>
      <p>
        ☁️ <strong>Weather:</strong> {weatherDesc.charAt(0).toUpperCase() + weatherDesc.slice(1)}
      </p>
    </div>
  );
}
