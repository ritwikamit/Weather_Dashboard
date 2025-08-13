import React, { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import ErrorDisplay from './components/ErrorDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ThemeToggle from './components/ThemeToggle';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (city) => {
    setLoading(true);
    setError('');
    setWeather(null);
    try {
      const apiKey = '0e67697f8cfa584dea87448112195f59';
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.cod !== 200) {
        setError(data.message || 'City not found');
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError('Failed to fetch weather data.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider>
      <div className="relative min-h-screen flex flex-col items-center justify-center font-sans overflow-x-hidden overflow-y-auto bg-gradient-to-br from-blue-400 via-blue-600 to-blue-900 transition-all duration-500">
        {/* Subtle blurred accent circles */}
        <div className="absolute -top-32 -left-32 w-60 h-60 bg-blue-300 opacity-20 rounded-full filter blur-2xl z-0"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-800 opacity-15 rounded-full filter blur-2xl z-0"></div>

        <div className="relative z-10 w-full max-w-xl mx-auto mt-12 mb-8">
          <div className="flex justify-end mb-4">
            <ThemeToggle />
          </div>
          <div className="bg-white/80 dark:bg-darkBackground/80 backdrop-blur-xl rounded-2xl shadow-2xl p-10 flex flex-col items-center animate-fadeIn">
            <h1 className="text-4xl font-extrabold mb-6 text-blue-700 dark:text-blue-300 drop-shadow flex items-center gap-2">
              <span role="img" aria-label="Weather">🌤️</span>
              Weather Dashboard
            </h1>
            <SearchBar onSearch={fetchWeather} />
            {loading && <LoadingSpinner />}
            {error && <ErrorDisplay message={error} />}
            {weather && weather.main && !loading && !error && <WeatherDisplay data={weather} />}
          </div>
          <footer className="relative z-10 mt-8 text-blue-900 dark:text-gray-300 opacity-70 text-sm text-center">
            &copy; {new Date().getFullYear()} Weather Dashboard by HP
          </footer>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;

