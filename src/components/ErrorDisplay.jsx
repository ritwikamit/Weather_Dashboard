import { motion } from 'framer-motion';
import { FiAlertTriangle } from 'react-icons/fi';
import PropTypes from 'prop-types';

export default function ErrorDisplay({ message }) {
  const variants = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  };

  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={variants}
      className="bg-red-100 dark:bg-red-900/50 border-l-4 border-red-500 dark:border-red-600 text-red-700 dark:text-red-200 p-4 rounded-lg mb-6 shadow-md"
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-center gap-3">
        <FiAlertTriangle className="flex-shrink-0" size={24} />
        <div>
          <h3 className="font-medium">Error fetching weather data</h3>
          <p className="text-sm">{message || 'An unknown error occurred.'}</p>
        </div>
      </div>
    </motion.div>
  );
}

ErrorDisplay.propTypes = {
  message: PropTypes.string, // Made optional since a fallback is provided
};