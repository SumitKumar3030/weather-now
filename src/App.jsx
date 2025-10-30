import { useState } from "react";
import axios from "axios";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      setError("");
      setWeather(null);

      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
      const geoRes = await axios.get(geoUrl);

      if (!geoRes.data.results || geoRes.data.results.length === 0) {
        setError("City not found. Try another name.");
        return;
      }

      const { latitude, longitude, name, country } = geoRes.data.results[0];

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weathercode,wind_speed_10m`;
      const weatherRes = await axios.get(weatherUrl);

      setWeather({
        city: name,
        country,
        temp: weatherRes.data.current.temperature_2m,
        wind: weatherRes.data.current.wind_speed_10m,
        code: weatherRes.data.current.weathercode,
      });
    } catch {
      setError("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-indigo-600 flex flex-col items-center justify-center text-white px-4">
      <h1 className="text-4xl font-bold mb-6 text-center">🌤️ Weather Now</h1>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-4 py-2 rounded-lg text-black w-64 outline-none"
        />
        <button
          onClick={fetchWeather}
          className="bg-white text-blue-600 font-semibold px-5 py-2 rounded-lg hover:bg-blue-100 transition"
        >
          Get Weather
        </button>
      </div>

      {error && <p className="text-red-200 text-center">{error}</p>}

      {weather && (
        <div className="flex justify-center w-full">
          <div className="bg-white/20 backdrop-blur-md rounded-xl p-6 text-center shadow-lg w-[300px]">
            <h2 className="text-2xl font-semibold mb-2">
              {weather.city}, {weather.country}
            </h2>
            <p className="text-5xl font-bold mb-2">{weather.temp}°C</p>
            <p className="text-lg">💨 Wind: {weather.wind} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}
