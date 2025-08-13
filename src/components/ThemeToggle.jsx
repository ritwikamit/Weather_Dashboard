import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { ThemeContext } from '../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = () => {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <motion.button
      onClick={() => setDark(!dark)}
      className="p-2 rounded-full bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm shadow-md"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={dark ? 'Enable light mode' : 'Enable dark mode'}
    >
      {dark ? (
        <FiSun className="text-yellow-400" size={20} />
      ) : (
        <FiMoon className="text-gray-700 dark:text-gray-300" size={20} />
      )}
    </motion.button>
  );
};

export default ThemeToggle;