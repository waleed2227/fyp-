import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

const LoadingSpinner = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="glass-card rounded-3xl p-12 text-center my-8"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="inline-block"
      >
        <Loader2 className="w-16 h-16 text-purple-600" />
      </motion.div>
      <h3 className="text-2xl font-bold text-gray-800 mt-6 mb-2">
        Analyzing Your Project...
      </h3>
      <p className="text-gray-600">
        Using advanced AI and NLP to find the most relevant matches
      </p>
      <div className="mt-6 flex justify-center gap-2">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity, delay: 0 }}
          className="w-3 h-3 bg-purple-600 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
          className="w-3 h-3 bg-pink-600 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
          className="w-3 h-3 bg-indigo-600 rounded-full"
        />
      </div>
    </motion.div>
  )
}

export default LoadingSpinner

