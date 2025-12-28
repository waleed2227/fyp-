import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  Trophy, Award, Brain, Zap, TrendingUp,
  ChevronDown, ChevronUp, Target, Users,
  Code, AlertTriangle, CheckCircle2, Lightbulb,
  Package, ArrowRight
} from 'lucide-react'

const ResultCard = ({ match, rank, inputLogic }) => {
  const [expanded, setExpanded] = useState(rank === 1)
  const { project, scores, why } = match

  const rankConfig = {
    1: {
      badge: '🥇 #1 Best Match',
      badgeColor: 'from-yellow-400 to-yellow-600',
      borderColor: 'border-yellow-300',
      bgGradient: 'from-yellow-50 to-amber-50'
    },
    2: {
      badge: '🥈 #2 Second Match',
      badgeColor: 'from-gray-400 to-gray-500',
      borderColor: 'border-gray-300',
      bgGradient: 'from-gray-50 to-slate-50'
    },
    3: {
      badge: '🥉 #3 Third Match',
      badgeColor: 'from-orange-400 to-orange-600',
      borderColor: 'border-orange-300',
      bgGradient: 'from-orange-50 to-amber-50'
    },
    4: {
      badge: '🏅 #4 Fourth Match',
      badgeColor: 'from-blue-400 to-blue-600',
      borderColor: 'border-blue-300',
      bgGradient: 'from-blue-50 to-indigo-50'
    }
  }

  const config = rankConfig[rank] || rankConfig[4]

  const ScoreBar = ({ label, value, icon: Icon, color }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 font-semibold text-gray-700">
          <Icon className="w-4 h-4" />
          <span>{label}</span>
        </div>
        <span className="text-lg font-black text-gray-800">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay: 0.3 }}
          className={`h-full bg-gradient-to-r ${color} rounded-full`}
        />
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: rank * 0.1 }}
      className={`glass-card rounded-3xl p-6 md:p-8 border-2 ${config.borderColor} hover:shadow-2xl transition-all duration-300`}
    >
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-6">
        <div className="flex-1">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className={`inline-block px-4 py-2 bg-gradient-to-r ${config.badgeColor} text-white font-bold rounded-full text-sm shadow-lg mb-3`}
          >
            {config.badge}
          </motion.div>

          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-tight">
            {project.title}
          </h3>

          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-3 py-1 rounded-lg text-sm font-semibold">
            <Package className="w-4 h-4" />
            {project.domain}
          </div>
        </div>

        {/* Overall Score */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 150, delay: 0.2 }}
          className="min-w-[140px]"
        >
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl p-6 text-center shadow-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="text-5xl font-black mb-2"
            >
              {scores.overall}%
            </motion.div>
            <div className="text-xs uppercase tracking-wider font-semibold opacity-90">
              Match Score
            </div>
          </div>
        </motion.div>
      </div>

      {/* Problem Solved Section */}
      <div className={`bg-gradient-to-r ${config.bgGradient} border-l-4 ${config.borderColor} rounded-xl p-4 mb-6`}>
        <div className="flex items-start gap-3">
          <Target className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-bold text-gray-900 mb-1">Problem Solved</h4>
            <p className="text-gray-700 text-sm leading-relaxed">{project.problemSolved}</p>
          </div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <ScoreBar
          label="Logical"
          value={scores.logical}
          icon={Brain}
          color="from-purple-500 to-purple-600"
        />
        <ScoreBar
          label="Semantic"
          value={scores.semantic}
          icon={Zap}
          color="from-blue-500 to-blue-600"
        />
        <ScoreBar
          label="Flow"
          value={scores.flow}
          icon={TrendingUp}
          color="from-green-500 to-green-600"
        />
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
          <div className="text-2xl font-black text-blue-700 mb-1">
            {why.rule_total}%
          </div>
          <div className="text-xs font-semibold text-blue-600 uppercase">Rule Evidence</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
          <div className="text-2xl font-black text-green-700 mb-1">
            {why.sbert_to_project}%
          </div>
          <div className="text-xs font-semibold text-green-600 uppercase">SBERT Match</div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
          <div className="text-2xl font-black text-purple-700 mb-1">
            {why.phraseDepth}%
          </div>
          <div className="text-xs font-semibold text-purple-600 uppercase">Phrase Depth</div>
        </div>

        <div className={`bg-gradient-to-br ${why.polarityPenalty > 10 ? 'from-red-50 to-red-100 border-red-200' : 'from-emerald-50 to-emerald-100 border-emerald-200'} rounded-xl p-4 border`}>
          <div className={`text-2xl font-black ${why.polarityPenalty > 10 ? 'text-red-700' : 'text-emerald-700'} mb-1`}>
            {why.polarityPenalty}
          </div>
          <div className={`text-xs font-semibold ${why.polarityPenalty > 10 ? 'text-red-600' : 'text-emerald-600'} uppercase`}>Penalty</div>
        </div>
      </div>

      {/* Expand/Collapse Button */}
      <motion.button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 rounded-xl font-semibold text-purple-800 transition-all duration-200"
      >
        {expanded ? (
          <>
            <ChevronUp className="w-5 h-5" />
            Hide Detailed Analysis
          </>
        ) : (
          <>
            <ChevronDown className="w-5 h-5" />
            Show Detailed Analysis
          </>
        )}
      </motion.button>

      {/* Detailed Analysis - Expandable */}
      <motion.div
        initial={false}
        animate={{ height: expanded ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-6 space-y-6"
          >
            {/* Project Summary */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-indigo-600" />
                Project Summary
              </h4>
              <p className="text-gray-700 leading-relaxed">{project.summary}</p>
            </div>

            {/* Technology & Type Overlap */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Code className="w-5 h-5 text-blue-600" />
                  Technology Overlap
                </h4>
                <div className="flex flex-wrap gap-2">
                  {why.techOverlap && why.techOverlap.length > 0 ? (
                    why.techOverlap.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-lg text-sm font-semibold">
                        {tech}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 text-sm">No direct technology overlap found</span>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Package className="w-5 h-5 text-purple-600" />
                  Project Type Overlap
                </h4>
                <div className="flex flex-wrap gap-2">
                  {why.typeOverlap && why.typeOverlap.length > 0 ? (
                    why.typeOverlap.map((type, idx) => (
                      <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-lg text-sm font-semibold">
                        {type}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 text-sm">No direct type overlap found</span>
                  )}
                </div>
              </div>
            </div>

            {/* Core Technologies */}
            {project.coreTechnology && project.coreTechnology.length > 0 && (
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Code className="w-5 h-5 text-green-600" />
                  Core Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(project.coreTechnology) && project.coreTechnology.length > 0 ? (
                    project.coreTechnology.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 rounded-lg text-sm font-semibold border border-green-200">
                        {tech}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 text-sm">No specific technologies listed</span>
                  )}
                </div>
              </div>
            )}

            {/* Target Users */}
            {project.targetUsers && project.targetUsers.length > 0 && (
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Users className="w-5 h-5 text-orange-600" />
                  Target Users
                </h4>
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(project.targetUsers) && project.targetUsers.length > 0 ? (
                    project.targetUsers.map((user, idx) => (
                      <span key={idx} className="px-3 py-1 bg-orange-100 text-orange-800 rounded-lg text-sm font-semibold">
                        {user}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 text-sm">No specific target users listed</span>
                  )}
                </div>
              </div>
            )}

            {/* Fuzzy Detection */}
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                Fuzzy Pattern Detection
              </h4>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Problem', value: why.fuzzy?.problem },
                  { label: 'Solution', value: why.fuzzy?.solution },
                  { label: 'Technology', value: why.fuzzy?.tech }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                    <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                    {item.value ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-gray-300"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Matching Sentences - NEW! */}
            {match.matchingSentences && match.matchingSentences.length > 0 && (
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-200">
                <h4 className="font-bold text-cyan-900 mb-4 flex items-center gap-2 text-lg">
                  <Lightbulb className="w-6 h-6" />
                  Matching Sentences from Project
                </h4>
                <div className="space-y-3">
                  {match.matchingSentences.map((item, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-4 border border-cyan-200 hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                          {idx + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-800 leading-relaxed mb-2">{item.sentence}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                                style={{ width: `${item.similarity}%` }}
                              />
                            </div>
                            <span className="text-sm font-bold text-cyan-700">{item.similarity}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-xs text-cyan-800 bg-cyan-100 rounded-lg p-3">
                  💡 These sentences from the project description closely match the logic and meaning of your input
                </div>
              </div>
            )}

            {/* Why This Matched - Detailed Breakdown */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
              <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2 text-lg">
                <Lightbulb className="w-6 h-6" />
                Why This Project Matched
              </h4>
              <div className="space-y-3">
                {[
                  {
                    label: 'Rule-Based Evidence',
                    value: `${why.rule_total}%`,
                    desc: 'Pattern matching for problems, solutions, types, and technologies'
                  },
                  {
                    label: 'Semantic Logic Components',
                    value: `P:${why.prob_sem}% T:${why.tech_sem}% Ty:${why.type_sem}% S:${why.sol_sem}%`,
                    desc: 'AI analysis of problems, tech, type, and solutions'
                  },
                  {
                    label: 'SBERT AI Similarity',
                    value: `${why.sbert_to_project}%`,
                    desc: 'Direct semantic similarity using sentence transformers'
                  },
                  {
                    label: 'Phrase Depth Analysis',
                    value: `${why.phraseDepth}%`,
                    desc: 'Common multi-word phrases and concepts detected'
                  },
                  {
                    label: 'Full Text Similarity',
                    value: `${why.full_sem}%`,
                    desc: 'Overall semantic similarity between descriptions'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-white rounded-lg p-4 border border-green-200">
                    <ArrowRight className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-gray-900">{item.label}</span>
                        <span className="font-black text-green-700">{item.value}</span>
                      </div>
                      <p className="text-xs text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Model */}
            {project.businessModel && (
              <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-200">
                <h4 className="font-bold text-pink-900 mb-3 flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Business Model
                </h4>
                <p className="text-gray-700 leading-relaxed">{project.businessModel}</p>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default ResultCard

