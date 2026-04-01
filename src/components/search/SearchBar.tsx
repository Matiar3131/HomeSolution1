// src/components/search/SearchBar.tsx
"use client";

import React, { useState } from "react";
import { FaSearch, FaMapMarkerAlt, FaTools } from "react-icons/fa";

// Type definitions
export type SearchData = {
  location: string;
  service: string;
  query: string;
};

export type SearchBarProps = {
  onSearch: (data: SearchData) => void;
};

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState("all");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ location, service, query });
  };

  // এলাকা লিস্ট (API থেকে আসবে)
  const locations = [
    "Select Area",
    "Gulshan", "Banani", "Dhanmondi", "Mirpur", "Uttara", 
    "Rampura", "Bashundhara", "Mohakhali", "Moghbazar", 
    "Khilgaon", "Shyamoli", "Farmgate", "Motijheel", 
    "Old Dhaka", "Niketon", "Baridhara", "Badda"
  ];

  // সার্ভিস লিস্ট (API থেকে আসবে)
  const services = [
    { value: "all", label: "All Services" },
    { value: "plumbing", label: "Plumbing" },
    { value: "electrical", label: "Electrical" },
    { value: "cleaning", label: "Cleaning" },
    { value: "painting", label: "Painting" },
    { value: "ac_repair", label: "AC Repair" },
    { value: "carpentry", label: "Carpentry" },
    { value: "pest_control", label: "Pest Control" },
    { value: "moving", label: "Moving & Shifting" }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Single Line Search Bar - Sheba.xyz Style */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-1">
          <div className="flex flex-col md:flex-row items-center gap-2">
            {/* Location Dropdown */}
            <div className="flex-1 w-full md:w-auto">
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <FaMapMarkerAlt />
                </div>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Service Dropdown */}
            <div className="flex-1 w-full md:w-auto">
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <FaTools />
                </div>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  {services.map((srv) => (
                    <option key={srv.value} value={srv.value}>
                      {srv.label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Search Input */}
            <div className="flex-2 w-full md:w-auto">
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <FaSearch />
                </div>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What service do you need? (e.g., plumber, electrician)"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="w-full md:w-auto">
              <button
                type="submit"
                className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <FaSearch />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>

        {/* Popular Searches */}
        <div className="flex flex-wrap gap-2 justify-center">
          <span className="text-gray-600 text-sm font-medium">Popular:</span>
          {["Plumber", "Electrician", "Cleaner", "Painter", "AC Repair", "Carpenter"].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setService(tag.toLowerCase().replace(' ', '_'));
                setQuery(`${tag} service`);
              }}
              className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1.5 rounded-full transition-colors font-medium"
            >
              {tag}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
};

export default SearchBar;