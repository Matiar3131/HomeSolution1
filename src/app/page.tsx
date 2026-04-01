"use client";

import React, { useState } from "react";
import SearchBar, { SearchData } from "../components/search/SearchBar";

const HomePage = () => {
  const [searchResult, setSearchResult] = useState<SearchData | null>(null);

  const handleSearch = (data: SearchData) => {
    setSearchResult(data);
    console.log("Search Data:", data);
  };

  const services = [
    {
      title: "Repair Services",
      desc: "Plumbing, electrical, and appliance repairs by experts.",
      icon: "🔧",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Cleaning",
      desc: "Home deep cleaning and regular maintenance solutions.",
      icon: "🧹",
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Painting",
      desc: "High-quality interior and exterior painting services.",
      icon: "🎨",
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      {/* Hero Section */}
      <div className="pt-16 pb-12 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Welcome to <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">HomeSolution</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Your trusted platform for all home services. Find the best professionals in your neighborhood with just one click.
        </p>
      </div>

      {/* Search Section */}
      <div className="max-w-5xl mx-auto px-4 -mt-2 mb-16">
        <div className="bg-white p-2 md:p-4 rounded-3xl shadow-2xl shadow-blue-100 border border-gray-100">
          <SearchBar onSearch={handleSearch} />
        </div>
        
        {searchResult && (
          <div className="mt-6 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="p-5 bg-blue-600 rounded-2xl text-white shadow-lg">
              <h3 className="font-bold text-lg mb-1">Showing results for:</h3>
              <p className="opacity-90">{searchResult.service} in {searchResult.location}</p>
            </div>
          </div>
        )}
      </div>

      {/* Services Section */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Our Services</h2>
          <button className="text-blue-600 font-semibold hover:underline">View All</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all duration-300 cursor-pointer"
            >
              <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.desc}
              </p>
              <div className="flex items-center text-blue-600 font-bold group-hover:gap-2 transition-all">
                Book Now <span className="ml-2">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why Us Section (Replacing the red Tailwind box) */}
      <div className="max-w-7xl mx-auto px-4 mt-24">
        <div className="bg-gray-900 rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to get started?</h2>
              <p className="text-gray-400 text-lg max-w-md">Join thousands of happy homeowners who trust our verified professionals.</p>
            </div>
            <div className="flex gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition-colors">
                Find a Pro
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-bold backdrop-blur-sm transition-colors">
                Learn More
              </button>
            </div>
          </div>
          {/* Decorative Gradient Background */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;