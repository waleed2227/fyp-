import { motion } from 'framer-motion'
import { SearchX } from 'lucide-react'

const NoResults = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-card rounded-3xl p-12 text-center"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <SearchX className="w-24 h-24 text-gray-400 mx-auto mb-6" />
      </motion.div>
      
      <h3 className="text-3xl font-bold text-gray-800 mb-3">
        No Matches Found
      </h3>
      <p className="text-gray-600 text-lg max-w-md mx-auto">
        No projects passed the relevancy threshold. Try providing a more detailed 
        project summary with clear problem statements and technical details.
      </p>
      
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4 max-w-lg mx-auto">
        <h4 className="font-semibold text-blue-900 mb-2">💡 Tips for better results:</h4>
        <ul className="text-sm text-blue-800 text-left space-y-1">
          <li>• Include the problem your project solves</li>
          <li>• Mention key technologies and tools used</li>
          <li>• Describe your target users or audience</li>
          <li>• Explain your project's unique features</li>
        </ul>
      </div>
    </motion.div>
  )
}

export default NoResults

