import { motion } from 'framer-motion'
import { BookOpen, Sparkles, Target, Zap } from 'lucide-react'

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16 relative"
    >
      {/* Animated background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2, duration: 0.8 }}
        className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-accent-400 via-accent-500 to-accent-700 rounded-3xl mb-8 shadow-2xl shadow-accent-500/30 relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <BookOpen className="w-12 h-12 text-white relative z-10" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-6xl md:text-7xl lg:text-8xl font-serif font-black mb-6 relative"
      >
        <span className="bg-gradient-to-r from-accent-300 via-accent-400 to-accent-600 bg-clip-text text-transparent drop-shadow-2xl">
          FYP Relevancy
        </span>
        <br />
        <span className="bg-gradient-to-r from-accent-500 via-accent-600 to-accent-700 bg-clip-text text-transparent">
          Checker
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-xl md:text-2xl text-paper-300 max-w-4xl mx-auto leading-relaxed font-light mb-8"
      >
        Harness the power of <span className="text-accent-400 font-semibold">AI-driven analysis</span> to discover
        project relevance with <span className="text-accent-400 font-semibold">unmatched precision</span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="flex flex-wrap items-center justify-center gap-6 text-sm"
      >
        {[
          { icon: Sparkles, text: 'SBERT AI Engine', color: 'from-purple-400 to-purple-600' },
          { icon: Target, text: '90%+ Accuracy', color: 'from-green-400 to-green-600' },
          { icon: Zap, text: 'Real-time Analysis', color: 'from-yellow-400 to-yellow-600' }
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + idx * 0.1, duration: 0.4 }}
            className="flex items-center gap-2 px-4 py-2 bg-paper-800/60 backdrop-blur-sm rounded-full border border-paper-700/50 hover:border-accent-500/50 transition-all duration-300 group"
          >
            <item.icon className={`w-4 h-4 bg-gradient-to-r ${item.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`} />
            <span className="text-paper-300 font-medium">{item.text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mt-12 h-px w-64 mx-auto bg-gradient-to-r from-transparent via-accent-500/50 to-transparent"
      />
    </motion.header>
  )
}
