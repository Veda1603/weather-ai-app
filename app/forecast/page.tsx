"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Cloud,
  CloudRain,
  Sun,
  CloudSnow,
  CloudLightning,
  Wind,
  Droplets,
  Thermometer,
} from "lucide-react";

export default function ForecastPage() {
  const [city, setCity] = useState("");
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Dynamic Weather Icons
  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case "Clear":
        return (
          <Sun
            size={38}
            className="text-yellow-300"
          />
        );

      case "Clouds":
        return (
          <Cloud
            size={38}
            className="text-gray-200"
          />
        );

      case "Rain":
      case "Drizzle":
        return (
          <CloudRain
            size={38}
            className="text-blue-300"
          />
        );

      case "Snow":
        return (
          <CloudSnow
            size={38}
            className="text-white"
          />
        );

      case "Thunderstorm":
        return (
          <CloudLightning
            size={38}
            className="text-yellow-400"
          />
        );

      default:
        return (
          <Cloud
            size={38}
            className="text-white"
          />
        );
    }
  };

  // Forecast Fetch
  const handleForecast = async () => {

    if (!city.trim()) {

      setError("Please enter city");

      return;
    }

    try {

      setLoading(true);

      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== "200") {

        setError("City not found");

        setForecast([]);

        return;
      }

      setForecast(data.list);

    } catch {

      setError("Something went wrong");

    } finally {

      setLoading(false);
    }
  };

  return (

    <main
      className="min-h-screen bg-cover bg-center relative flex items-center justify-center p-4 overflow-hidden"
      style={{
        backgroundImage:
          "url('/forecast-bg.jpg')",
      }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl">

      <div className="mb-6">
         <Link href="/">
            <button className="bg-white/20 hover:bg-white/30 px-5 py-2 rounded-2xl text-white transition-all duration-300">
                ← Back to Home
            </button>
         </Link>
      </div>
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-white mb-8 drop-shadow-2xl">
          5 Day Forecast
        </h1>

        {/* Search Section */}
        <div className="flex justify-center mb-8">

          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-4 flex gap-3 items-center shadow-2xl w-full max-w-2xl">

            <input
              type="text"
              placeholder="Search city..."
              value={city}
              onChange={(e) =>
                setCity(e.target.value)
              }
              className="flex-1 p-4 rounded-2xl bg-white/90 text-black outline-none"
            />

            <button
              onClick={handleForecast}
              className="bg-gradient-to-r from-cyan-400 to-blue-600 px-7 py-4 rounded-2xl text-white font-semibold hover:scale-105 transition-all duration-300"
            >
              Search
            </button>

          </div>

        </div>

        {/* Error */}
        {error && (

          <div className="text-center mb-6">

            <p className="bg-red-500/20 border border-red-400 text-red-200 px-5 py-3 rounded-2xl inline-block">
              {error}
            </p>

          </div>
        )}

        {/* Loading */}
        {loading && (

          <p className="text-center text-white text-lg animate-pulse mb-6">
            Loading forecast...
          </p>
        )}

        {/* Empty State */}
        {forecast.length === 0 &&
          !loading &&
          !error && (

            <p className="text-white/70 text-center text-lg mt-10">
              Search a city to view forecast
            </p>
          )}

        {/* Forecast Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {forecast.slice(0, 6).map(
            (item: any, index) => (

              <div
                key={index}
                className="backdrop-blur-xl bg-white/10 border border-white/20 p-5 rounded-3xl shadow-xl hover:scale-[1.03] transition-all duration-300 text-white"
              >

               {/* Icon + Temperature */}
            <div className="flex items-center gap-3 mb-4">
                {getWeatherIcon(
                   item.weather[0].main
                 )}

           <h2 className="text-4xl font-bold">
                {Math.round(
                  item.main.temp
                )}°

           </h2>
          </div>

                {/* Weather */}
                <p className="capitalize mt-2 text-lg text-white/90">

                  {
                    item.weather[0]
                      .description
                  }

                </p>

                {/* Date */}
                <p className="mt-3 text-sm text-white/70">

                  {new Date(
                    item.dt_txt
                  ).toLocaleString()}

                </p>

                {/* Extra Info */}
                <div className="mt-5 space-y-3">

                  {/* Feels Like */}
                  <div className="flex items-center gap-3">

                    <Thermometer
                      size={16}
                      className="text-orange-300"
                    />

                    <p className="text-sm text-white/80">

                      Feels like:
                      {" "}
                      {Math.round(
                        item.main.feels_like
                      )}°

                    </p>

                  </div>

                  {/* Humidity */}
                  <div className="flex items-center gap-3">

                    <Droplets
                      size={16}
                      className="text-cyan-300"
                    />

                    <p className="text-sm text-white/80">

                      Humidity:
                      {" "}
                      {item.main.humidity}%

                    </p>

                  </div>

                  {/* Wind */}
                  <div className="flex items-center gap-3">

                    <Wind
                      size={16}
                      className="text-gray-200"
                    />

                    <p className="text-sm text-white/80">

                      Wind:
                      {" "}
                      {item.wind.speed}
                      {" "}km/h

                    </p>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </main>
  );
}