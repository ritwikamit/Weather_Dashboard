import { motion } from 'framer-motion';

export default function LoadingSpinner() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center p-12 gap-6"
      role="status"
      aria-label="Loading weather data"
    >
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          rotate: {
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          },
          scale: {
            duration: 1.5,
            repeat: Infinity,
            repeatType: 'reverse',
          },
        }}
        className="h-20 w-20 rounded-full border-4 border-t-blue-500 border-r-blue-500 border-b-transparent border-l-transparent"
      />
      <motion.p
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-gray-700 dark:text-gray-300 font-medium text-lg text-center"
      >
        Loading weather data...
      </motion.p>
    </motion.div>
  );
}