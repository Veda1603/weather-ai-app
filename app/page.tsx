"use client";

import { useState } from "react";
import axios from "axios";
import Link from "next/link";

import {
  Cloud,
  CloudRain,
  Sun,
  CloudSnow,
  CloudLightning,
  Wind,
  Droplets,
  Search,
  Mic,
  Volume2,
  MapPin,
} from "lucide-react";

import { WeatherData } from "./types/weather";

export default function Home() {

  const [city, setCity] = useState("");

  const [weather, setWeather] =
    useState<WeatherData | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  // 🌤️ Dynamic Weather Icon
  const getWeatherIcon = () => {

    if (!weather)
      return <Cloud size={40} />;

    const condition =
      weather.weather[0].main;

    switch (condition) {

      case "Clear":
        return (
          <Sun
            size={40}
            className="text-yellow-300"
          />
        );

      case "Clouds":
        return (
          <Cloud
            size={40}
            className="text-gray-200"
          />
        );

      case "Rain":
        return (
          <CloudRain
            size={40}
            className="text-blue-300"
          />
        );

      case "Snow":
        return (
          <CloudSnow
            size={40}
            className="text-white"
          />
        );

      case "Thunderstorm":
        return (
          <CloudLightning
            size={40}
            className="text-yellow-400"
          />
        );

      case "Haze":
      case "Mist":
      case "Fog":
        return (
          <Cloud
            size={40}
            className="text-gray-100"
          />
        );

      default:
        return <Cloud size={40} />;
    }
  };

  // 🌆 Dynamic Background
  const getBackgroundImage = () => {

    if (!weather)
      return "/weather-bg1.jpg";

    const condition =
      weather.weather[0].main;

    switch (condition) {

      case "Clear":
        return "/sunny.jpg";

      case "Rain":
      case "Drizzle":
        return "/rain.jpg";

      case "Clouds":
      case "Mist":
      case "Haze":
      case "Fog":
        return "/cloudy.jpg";

      case "Snow":
        return "/snow.jpg";

      default:
        return "/weather-bg1.jpg";
    }
  };

  // 🎤 Voice Search
  const startVoiceSearch = () => {

    try {

      const SpeechRecognition =
        (window as any)
          .webkitSpeechRecognition ||
        (window as any)
          .SpeechRecognition;

      if (!SpeechRecognition) {

        setError(
          "Voice search not supported"
        );

        return;
      }

      const recognition =
        new SpeechRecognition();

      recognition.lang = "en-US";

      recognition.onresult = (
        event: any
      ) => {

        const transcript =
          event.results[0][0].transcript;

        setCity(transcript);

        setError("");
      };

      recognition.onerror = () => {

        setError(
          "Voice recognition failed"
        );
      };

      recognition.start();

    } catch {

      setError(
        "Voice search unavailable"
      );
    }
  };

  // 🔊 Speak Weather
  const speakWeather = () => {

    if (!weather) {

      setError(
        "Search weather first"
      );

      return;
    }

    const message = `
      The current temperature in
      ${weather.name}
      is
      ${Math.round(weather.main.temp)}
      degrees with
      ${weather.weather[0].description}
    `;

    const speech =
      new SpeechSynthesisUtterance(
        message
      );

    speech.lang = "en-US";

    window.speechSynthesis.speak(
      speech
    );
  };

  // 🤖 AI Recommendation
  const getRecommendation = () => {

    if (!weather) return "";

    const temp = weather.main.temp;

    const condition =
      weather.weather[0].main;

    if (temp > 35) {
      return "🔥 It's extremely hot. Stay hydrated.";
    }

    if (temp < 10) {
      return "🧥 It's cold outside. Wear warm clothes.";
    }

    if (
      condition === "Rain" ||
      condition === "Drizzle"
    ) {
      return "☔ Carry an umbrella today.";
    }

    if (condition === "Snow") {
      return "❄️ Snowfall expected. Dress warmly.";
    }

    if (condition === "Thunderstorm") {
      return "⛈️ Thunderstorm alert. Stay indoors.";
    }

    if (condition === "Clear") {
      return "😎 Perfect weather to go outside!";
    }

    if (condition === "Clouds") {
      return "☁️ Cloudy and calm weather today.";
    }

    return "🌤️ Have a nice day!";
  };

  // 📍 Current Location Weather
  const getCurrentLocationWeather = () => {

    if (!navigator.geolocation) {

      setError(
        "Geolocation not supported"
      );

      return;
    }

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        try {

          setLoading(true);

          setError("");

          const {
            latitude,
            longitude,
          } = position.coords;

          const response =
            await axios.get(
              `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`
            );

          setWeather(response.data);

        } catch {

          setError(
            "Unable to fetch location weather"
          );

        } finally {

          setLoading(false);
        }
      },

      () => {

        setError(
          "Location permission denied"
        );
      }
    );
  };

  // 🔍 Search Weather
  const handleSearch = async () => {

    if (!city.trim()) {

      setError(
        "Please enter a city name"
      );

      setWeather(null);

      return;
    }

    try {

      setLoading(true);

      setError("");

      const response =
        await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`
        );

      setWeather(response.data);

    } catch (error: any) {

      console.log(
        error.response?.data || error
      );

      if (
        error.response?.status === 404
      ) {

        setError("City not found");

      } else if (
        error.response?.status === 401
      ) {

        setError("Invalid API key");

      } else if (
        error.code ===
        "ERR_NETWORK"
      ) {

        setError(
          "No internet connection"
        );

      } else {

        setError(
          "Something went wrong"
        );
      }

      setWeather(null);

    } finally {

      setLoading(false);
    }
  };

  return (

    <main
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${getBackgroundImage()})`,
      }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Main Card */}
      <div className="relative z-10 backdrop-blur-2xl bg-black/35 border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-[28px] p-5 w-full max-w-md text-white transition-all duration-300">

        {/* Header */}
        <div className="flex items-center justify-center gap-3 bg-white/90 text-black py-4 rounded-3xl shadow-2xl">

          <div className="text-blue-600">
            {getWeatherIcon()}
          </div>

          <h1 className="text-3xl font-extrabold tracking-wide whitespace-nowrap">
            Weather AI
          </h1>

        </div>

        {/* Subtitle */}
        <p className="text-center text-white/90 mt-3 text-base font-medium tracking-wide">
          AI Powered Weather Assistant
        </p>

        {/* Search Area */}
        <div className="mt-6 space-y-4">

          {/* Search Bar */}
          <div className="flex items-center gap-2">

            <input
              type="text"
              placeholder="Search city..."
              value={city}
              onChange={(e) =>
                setCity(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              className="flex-1 p-3 rounded-xl bg-white/95 text-black outline-none shadow-lg border border-white/30"
            />

            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-gradient-to-r from-cyan-400 to-blue-600 hover:scale-105 transition-all duration-300 px-5 py-3 rounded-xl shadow-xl disabled:opacity-50"
            >
              <Search size={22} />
            </button>

          </div>

          {/* Toolbar */}
          <div className="flex justify-center flex-wrap gap-3">

            <button
              onClick={startVoiceSearch}
              className="bg-white/15 hover:bg-white/25 transition-all duration-300 p-3 rounded-full shadow-xl"
            >
              <Mic size={20} />
            </button>

            <button
              onClick={speakWeather}
              className="bg-white/15 hover:bg-white/25 transition-all duration-300 p-3 rounded-full shadow-xl"
            >
              <Volume2 size={20} />
            </button>

            <button
              onClick={
                getCurrentLocationWeather
              }
              className="bg-white/15 hover:bg-white/25 transition-all duration-300 p-3 rounded-full shadow-xl"
            >
              <MapPin size={20} />
            </button>

          </div>
        </div>

        {/* Error */}
        {error && (

          <div className="mt-4 bg-red-500/20 border border-red-400 text-red-200 px-4 py-3 rounded-xl text-center">
            {error}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-5 flex-wrap">

          <Link href="/forecast">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-2xl text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl">
              View Forecast
            </button>
          </Link>

          <Link href="/map">
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 rounded-2xl text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl">
              Open Map
            </button>
          </Link>

        </div>

        {/* Loading */}
        {loading && (

          <p className="text-center mt-5 animate-pulse">
            Loading weather...
          </p>
        )}

        {/* Weather Result */}
        {weather && (

          <div className="mt-6 text-center">

            {/* Icon + City */}
            <div className="flex items-center justify-center gap-3 mb-2">

              {getWeatherIcon()}

              <h2 className="text-3xl font-bold">
                {weather.name}
              </h2>

            </div>

            {/* Temperature */}
            <p className="text-6xl font-bold mt-2">
              {Math.round(
                weather.main.temp
              )}°
            </p>

            {/* Description */}
            <p className="capitalize text-lg mt-2 text-white/90">
              {
                weather.weather[0]
                  .description
              }
            </p>

            {/* AI Recommendation */}
            <div className="mt-5 bg-white/15 border border-white/20 rounded-2xl p-4 text-center backdrop-blur-lg">

              <h3 className="text-lg font-bold mb-2">
                🤖 AI Recommendation
              </h3>

              <p className="text-white/90">
                {getRecommendation()}
              </p>

            </div>

            {/* Weather Cards */}
            <div className="grid grid-cols-2 gap-3 mt-6">

              {/* Humidity */}
              <div className="bg-white/20 rounded-2xl p-4">

                <Droplets className="mx-auto mb-2" />

                <p className="text-sm text-white/70">
                  Humidity
                </p>

                <p className="text-2xl font-bold mt-1">
                  {weather.main.humidity}%
                </p>

              </div>

              {/* Wind */}
              <div className="bg-white/20 rounded-2xl p-4">

                <Wind className="mx-auto mb-2" />

                <p className="text-sm text-white/70">
                  Wind
                </p>

                <p className="text-2xl font-bold mt-1">
                  {weather.wind.speed} km/h
                </p>

              </div>

            </div>

          </div>
        )}

      </div>

    </main>
  );
}