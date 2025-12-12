import React, { useState } from "react";
import axios from "axios";
import ForecastChart from "./components/ForecastChart";
import WeatherCard from "./components/WeatherCard";
import "./styles.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function generateAdvisories(firstItem) {
  if (!firstItem) return [];
  const adv = [];
  const temp = firstItem.main.temp;
  const humidity = firstItem.main.humidity;
  const pop = (firstItem.pop || 0) * 100;
  const wind = firstItem.wind.speed * 3.6; // m/s -> km/h

  if (pop > 60) adv.push("High rain probability (>60%): Avoid irrigation and pesticide spraying today.");
  if (temp > 35) adv.push("High temperature (>35°C): Increase irrigation frequency for heat-sensitive crops.");
  if (humidity > 80) adv.push("High humidity (>80%): Risk of fungal infection — monitor crops.");
  if (wind > 15) adv.push("Strong wind (>15 km/h): Do NOT spray pesticides due to drift risk.");
  if (wind < 10 && pop < 20) adv.push("Good spraying window: Wind <10 km/h and no rain expected in next 6 hours.");
  if (temp < 5) adv.push("Low temp (<5°C): Protect sensitive seedlings from frost.");

  return adv;
}

function App() {
  const [location, setLocation] = useState("");
  const [forecast, setForecast] = useState(null);
  const [advisories, setAdvisories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!location) return alert("Enter a location");
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("/api/weather/getWeather", { location });
      setForecast(res.data);
      const adv = generateAdvisories(res.data.list[0]);
      setAdvisories(adv);
    } catch (err) {
      console.error(err);
      setError("Error fetching weather. Check location and backend.");
      alert("Error fetching weather. Ensure backend is running and location is valid.");
    } finally { 
      setLoading(false); 
    }
  };

  const downloadPDF = async () => {
    const input = document.getElementById("report");
    if (!input) return alert("Nothing to export");
    try {
      const canvas = await html2canvas(input);
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("weather-advisory.pdf");
    } catch (err) {
      console.error("PDF export error:", err);
      alert("Error exporting PDF");
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h2>🌦️ Weather Forecast & Advisory</h2>
          <div>Made for Farmers</div>
        </div>
      </div>

      <div className="inputRow">
        <input 
          value={location} 
          onChange={e => setLocation(e.target.value)} 
          placeholder="Enter city name, e.g., Pune" 
          onKeyPress={(e) => e.key === 'Enter' && fetchWeather()}
        />
        <button className="btn" onClick={fetchWeather} disabled={loading}>
          {loading ? "Loading..." : "Get Forecast"}
        </button>
        {forecast && <button className="btn" onClick={downloadPDF}>Download PDF</button>}
      </div>

      {error && <div className="card" style={{color: '#ff6b6b'}}>{error}</div>}

      <div id="report">
        {forecast && (
          <>
            <div className="card">
              <h3>📍 Location: {forecast.city.name}, {forecast.city.country}</h3>
              <p>Data source: OpenWeather — 5-day / 3-hour forecast</p>
            </div>

            <div className="card">
              <h3>⚠️ Advisories</h3>
              <div className="advisory">
                <h3>Actionable advisories</h3>
                {advisories.length > 0 ? (
                  <ul>
                    {advisories.map((a, i) => <li key={i}>{a}</li>)}
                  </ul>
                ) : (
                  <p>No advisories at this time</p>
                )}
              </div>
            </div>

            <div className="card">
              <h3>📊 Temperature & Rain Forecast</h3>
              <ForecastChart forecast={forecast} />
            </div>

            <div className="card">
              <h3>📋 Detailed Forecast (First 6 Time Blocks)</h3>
              {forecast.list.slice(0, 6).map(item => <WeatherCard key={item.dt} item={item} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
