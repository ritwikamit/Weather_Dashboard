import { motion } from 'framer-motion';
import AnimatedWeatherIcon from './AnimatedWeatherIcon';

export default function WeatherDisplay({ data }) {
  if (!data || !data.weather || !data.main || !data.sys) {
    return (
      <div className="text-center text-gray-700 dark:text-gray-300">
        <p>Weather data is unavailable. Please try again later.</p>
      </div>
    );
  }

  const getBackgroundClass = () => {
    const condition = data.weather[0]?.main || 'Clear';
    const backgroundClasses = {
      Clear: 'from-blue-400 to-cyan-400 dark:from-blue-800 dark:to-cyan-800',
      Rain: 'from-gray-600 to-blue-600 dark:from-gray-800 dark:to-blue-900',
      Snow: 'from-blue-100 to-cyan-100 dark:from-blue-900 dark:to-cyan-900',
      Clouds: 'from-gray-400 to-gray-600 dark:from-gray-700 dark:to-gray-900',
      Thunderstorm: 'from-purple-900 to-gray-800 dark:from-purple-950 dark:to-gray-900',
    };
    return backgroundClasses[condition] || backgroundClasses['Clear'];
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div
      className={`bg-gradient-to-br ${getBackgroundClass()} rounded-2xl p-6 shadow-xl transition-all duration-500`}
      aria-label="Weather display"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card p-6"
      >
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white drop-shadow-md">
              {data.name}, {data.sys.country}
            </h2>
            <p className="text-white/90 drop-shadow-sm">{formatDate(data.dt)}</p>
          </div>
          <div className="flex flex-col items-center">
            <AnimatedWeatherIcon condition={data.weather[0]?.main} size={80} />
            <p className="text-white/90 capitalize drop-shadow-sm mt-2">
              {data.weather[0]?.description || 'No description available'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <WeatherMetricCard
            title="Temperature"
            value={`${Math.round(data.main.temp)}°C`}
            subtitle={`Feels like ${Math.round(data.main.feels_like)}°C`}
            icon="🌡️"
          />
          <WeatherMetricCard
            title="Humidity"
            value={`${data.main.humidity}%`}
            icon="💧"
          />
          <WeatherMetricCard
            title="Wind Speed"
            value={`${data.wind.speed} km/h`}
            icon="💨"
          />
          <WeatherMetricCard
            title="Pressure"
            value={`${data.main.pressure} hPa`}
            icon="📊"
          />
        </div>
      </motion.div>
    </div>
  );
}

function WeatherMetricCard({ title, value, subtitle, icon }) {
  return (
    <motion.div
      className="weather-card"
      whileHover={{ y: -5 }}
      aria-label={`${title}: ${value}`}
    >
      <div className="flex items-center gap-2">
        <span className="text-lg">{icon}</span>
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {title}
        </h3>
      </div>
      <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
        {value}
      </p>
      {subtitle && (
        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}