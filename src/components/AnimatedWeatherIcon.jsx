import { motion } from 'framer-motion';
import { WiDaySunny, WiRain, WiSnow, WiCloudy, WiThunderstorm, WiFog } from 'react-icons/wi';
import PropTypes from 'prop-types';

export default function AnimatedWeatherIcon({ condition, size = 100 }) {
  const iconProps = {
    size: size,
    className: "drop-shadow-lg",
  };

  const variants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 10,
      },
    },
    hover: {
      scale: 1.1,
      transition: { duration: 0.3 },
    },
  };

  const getIcon = () => {
    const colorClasses = {
      Clear: 'text-yellow-400',
      Rain: 'text-blue-400',
      Snow: 'text-blue-200',
      Clouds: 'text-gray-300',
      Thunderstorm: 'text-purple-400',
      Fog: 'text-gray-400',
      Mist: 'text-gray-400',
      Haze: 'text-gray-400',
    };

    const iconClass = `text-current ${colorClasses[condition] || 'text-gray-400'}`;

    switch (condition) {
      case 'Clear':
        return <WiDaySunny {...iconProps} className={iconClass} />;
      case 'Rain':
        return <WiRain {...iconProps} className={iconClass} />;
      case 'Snow':
        return <WiSnow {...iconProps} className={iconClass} />;
      case 'Clouds':
        return <WiCloudy {...iconProps} className={iconClass} />;
      case 'Thunderstorm':
        return <WiThunderstorm {...iconProps} className={iconClass} />;
      case 'Fog':
      case 'Mist':
      case 'Haze':
        return <WiFog {...iconProps} className={iconClass} />;
      default:
        console.warn(`Unknown weather condition: "${condition}". Defaulting to 'Clear'.`);
        return <WiDaySunny {...iconProps} className={iconClass} />;
    }
  };

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      className="inline-block"
    >
      {getIcon()}
    </motion.div>
  );
}

AnimatedWeatherIcon.propTypes = {
  condition: PropTypes.oneOf([
    'Clear',
    'Rain',
    'Snow',
    'Clouds',
    'Thunderstorm',
    'Fog',
    'Mist',
    'Haze',
  ]).isRequired,
  size: PropTypes.number,
};