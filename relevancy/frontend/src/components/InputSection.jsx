import { motion } from 'framer-motion'
import { Rocket, FileText } from 'lucide-react'

const InputSection = ({ value, onChange, onAnalyze, loading }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card rounded-3xl p-8 mb-8"
    >
      <div className="flex items-center gap-3 mb-4">
        <FileText className="w-6 h-6 text-purple-600" />
        <label htmlFor="projectInput" className="text-lg font-semibold text-gray-800">
          Enter Your Project Summary
        </label>
      </div>

      <textarea
        id="projectInput"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste your FYP project summary here... Include details about the problem, solution, technologies, and target users for best results."
        className="w-full h-56 p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-200 resize-none font-medium text-gray-700 placeholder-gray-400"
        disabled={loading}
      />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAnalyze}
          disabled={loading}
          className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Rocket className="w-5 h-5" />
          {loading ? 'Analyzing...' : 'Analyze Relevancy'}
        </motion.button>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span>Returns top-4 most relevant matches using AI analysis</span>
        </div>
      </div>
    </motion.div>
  )
}

export default InputSection

