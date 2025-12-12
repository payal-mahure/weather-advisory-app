import React from "react";

export default function ForecastChart({ forecast }) {
  if (!forecast || !forecast.list) return null;

  const maxTemp = Math.max(...forecast.list.map(i => i.main.temp));
  const minTemp = Math.min(...forecast.list.map(i => i.main.temp));
  const tempRange = maxTemp - minTemp || 1;

  return (
    <div style={{ marginTop: 20 }}>
      <h3>📊 Temperature Trend (5 Days)</h3>
      <div style={{ 
        display: "flex", 
        alignItems: "flex-end", 
        gap: "6px", 
        height: "300px",
        borderBottom: "2px solid #4dabf7",
        padding: "20px 0",
        overflow: "auto"
      }}>
        {forecast.list.map((item, idx) => {
          const tempPercent = ((item.main.temp - minTemp) / tempRange) * 100;
          const rainChance = (item.pop || 0) * 100;
          
          return (
            <div key={idx} style={{ textAlign: "center", flex: "0 0 auto", minWidth: "40px" }}>
              <div 
                style={{ 
                  height: `${tempPercent}px`,
                  background: tempPercent > 50 ? "#ff6b6b" : "#4dabf7",
                  borderRadius: "4px 4px 0 0",
                  margin: "0 auto",
                  minHeight: "20px",
                  width: "30px",
                  position: "relative",
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}
                title={`${item.dt_txt}\nTemp: ${item.main.temp}°C\nRain: ${rainChance.toFixed(0)}%`}
              />
              <div style={{ fontSize: "9px", color: "#b0bec5", marginTop: "4px" }}>
                {item.main.temp.toFixed(0)}°
              </div>
              <div style={{ fontSize: "8px", color: "#90a4ae" }}>
                {rainChance > 20 ? `💧${rainChance.toFixed(0)}%` : ""}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: "20px", fontSize: "12px", color: "#b0bec5" }}>
        <p>🔵 = Temperature bars | 💧 = Rain probability</p>
        <p>Range: {minTemp.toFixed(1)}°C - {maxTemp.toFixed(1)}°C</p>
      </div>
    </div>
  );
}

