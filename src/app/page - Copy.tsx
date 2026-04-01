// src/app/page.tsx
"use client";

import React, { useState } from "react";
import SearchBar, { SearchData } from "../components/search/SearchBar";

const HomePage = () => {
  const [searchResult, setSearchResult] = useState<SearchData | null>(null);

  const handleSearch = (data: SearchData) => {
    setSearchResult(data);
    console.log("Search Data:", data);
    
    // You can add API call here later
    alert(`Searching for ${data.service} service in ${data.location}${data.query ? `: ${data.query}` : ''}`);
  };

  return (
    <div className="space-y-6 p-4 md:p-8">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Welcome to <span className="text-blue-600">HomeSolution</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Your trusted platform for all home services and solutions. 
          Find reliable service providers in your area.
        </p>
      </div>

      {/* Search Section */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        <SearchBar onSearch={handleSearch} />
        
        {searchResult && (
          <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-3">Search Results</h3>
            <div className="space-y-2">
              <p className="text-gray-700">
                <span className="font-semibold">Location:</span> {searchResult.location || "Not specified"}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Service:</span> {searchResult.service}
              </p>
              {searchResult.query && (
                <p className="text-gray-700">
                  <span className="font-semibold">Details:</span> {searchResult.query}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Services Preview */}
      <div className="mt-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Service Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🔧</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Repair Services</h3>
            <p className="text-gray-600">Plumbing, electrical, and appliance repairs.</p>
          </div>

          {/* Service Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🧹</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Cleaning</h3>
            <p className="text-gray-600">Home deep cleaning and regular maintenance.</p>
          </div>

          {/* Service Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🎨</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Painting</h3>
            <p className="text-gray-600">Interior and exterior painting services.</p>
          </div>
        </div>
      </div>

      {/* Tailwind Test Box */}
      <div className="mt-8 p-4">
        <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6 rounded-lg text-center">
          <h3 className="text-2xl font-bold">TAILWIND CSS IS WORKING!</h3>
          <p className="mt-2">If you see this colored box, Tailwind is configured correctly.</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;