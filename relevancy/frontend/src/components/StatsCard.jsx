import { motion } from 'framer-motion'
import { Brain, Zap, TrendingUp, Database, CheckCircle, XCircle } from 'lucide-react'

const StatsCard = ({ data }) => {
  const { weights, threshold, inputFlow, sbertEnabled, spacyEnabled, totalProjects } = data

  const stats = [
    {
      label: 'Logic Weight',
      value: `${Math.round(weights.logic * 100)}%`,
      icon: Brain,
      color: 'from-purple-500 to-purple-600'
    },
    {
      label: 'Semantic Weight',
      value: `${Math.round(weights.semantic * 100)}%`,
      icon: Zap,
      color: 'from-blue-500 to-blue-600'
    },
    {
      label: 'Threshold',
      value: threshold,
      icon: TrendingUp,
      color: 'from-green-500 to-green-600'
    },
    {
      label: 'Projects Checked',
      value: totalProjects,
      icon: Database,
      color: 'from-orange-500 to-orange-600'
    },
    {
      label: 'SBERT AI',
      value: sbertEnabled ? '✅' : '❌',
      icon: sbertEnabled ? CheckCircle : XCircle,
      color: sbertEnabled ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600'
    },
    {
      label: 'spaCy NLP',
      value: spacyEnabled ? '✅' : '❌',
      icon: spacyEnabled ? CheckCircle : XCircle,
      color: spacyEnabled ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card rounded-3xl p-8 mb-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800">Analysis Configuration</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
            className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-4 border border-gray-200 hover:shadow-lg transition-all duration-200"
          >
            <div className={`inline-flex p-2 bg-gradient-to-br ${stat.color} rounded-lg mb-3`}>
              <stat.icon className="w-5 h-5 text-white" />
            </div>
            <div className={`text-3xl font-black bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-1`}>
              {stat.value}
            </div>
            <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {inputFlow && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Your Input Flow Score:</span>
            <span className="text-2xl font-black text-purple-600">{inputFlow.score}/100</span>
          </div>
          <div className="mt-2 text-xs text-gray-600">
            Based on logical structure, problem context, and solution clarity
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default StatsCard

