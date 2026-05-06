"use client";

import Link from "next/link";

export default function WeatherMapPage() {

  return (

    <main
      className="min-h-screen bg-black text-white flex flex-col items-center p-6"
    >

      {/* Heading */}
      <h1 className="text-5xl font-bold mb-6">
        Live Weather Map
      </h1>

      {/* Back Button */}
      <Link href="/">
        <button className="mb-6 bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 rounded-2xl hover:scale-105 transition-all duration-300">
          Back to Home
        </button>
      </Link>

      {/* Weather Map */}
      <div className="w-full max-w-6xl h-[75vh] rounded-3xl overflow-hidden shadow-2xl border border-white/20">

        <iframe
          title="Weather Map"
          width="100%"
          height="100%"
          src={`https://openweathermap.org/weathermap?basemap=map&cities=true&layer=temperature&lat=20&lon=78&zoom=4`}
          className="border-0"
        />

      </div>

    </main>
  );
}