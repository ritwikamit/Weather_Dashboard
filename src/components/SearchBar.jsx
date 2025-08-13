import React, { useState } from "react";
import axios from "axios";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false); // Loader for fetching suggestions

  const API_KEY = "284c8c6067msh110017d0907a507p1befaejsn84ca9ef8cc3f"; // GeoDB API Key

  const fetchCitySuggestions = async (query) => {
    if (!query) {
      setSuggestions([]);
      return;
    }
    setLoading(true); // Show loader during API call
    const options = {
      method: "GET",
      url: "https://wft-geo-db.p.rapidapi.com/v1/geo/cities",
      params: { namePrefix: query },
      headers: {
        "x-rapidapi-key": API_KEY,
        "x-rapidapi-host": "wft-geo-db.p.rapidapi.com",
      },
    };

    try {
      const response = await axios.request(options);
      setSuggestions(response.data.data); // Update suggestions with API response
    } catch (error) {
      console.error("Error fetching city suggestions:", error);
      setSuggestions([]); // Clear suggestions on error
    } finally {
      setLoading(false); // Hide loader after API call
    }
  };

  const handleInputChange = (e) => {
    const query = e.target.value;
    setCity(query);
    fetchCitySuggestions(query); // Fetch suggestions dynamically
  };

  const handleSuggestionClick = (selectedCity) => {
    setCity(selectedCity);
    setSuggestions([]); // Clear suggestions after selection
    onSearch(selectedCity); // Trigger search for the selected city
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity("");
      setSuggestions([]);
    }
  };

  return (
    <div className="relative mb-8">
      {/* Search Input */}
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={city}
          onChange={handleInputChange}
          placeholder="Search for a city..."
          className="w-full p-4 pl-12 pr-16 bg-white rounded-xl shadow-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500 transition-all"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg shadow-md transition-all"
        >
          Search
        </button>
      </form>

      {/* Loader */}
      {loading && (
        <div className="absolute left-1/2 transform -translate-x-1/2 mt-4">
          <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-blue-500"></div>
        </div>
      )}

      {/* Suggestions Dropdown */}
      {suggestions.length > 0 && (
        <ul className="absolute z-10 bg-white border rounded-lg shadow-lg w-full mt-2 max-h-60 overflow-auto">
          {suggestions.map((suggestion, index) => (
            <li
              key={index}
              onClick={() => handleSuggestionClick(`${suggestion.name}, ${suggestion.country}`)}
              className="p-3 hover:bg-gray-100 cursor-pointer"
            >
              {suggestion.name}, {suggestion.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}