import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import InputSection from './components/InputSection'
import StatsCard from './components/StatsCard'
import ResultCard from './components/ResultCard'
import LoadingSpinner from './components/LoadingSpinner'
import NoResults from './components/NoResults'
import MultiPDFUpload from './components/MultiPDFUpload'
import PDFResultsCarousel from './components/PDFResultsCarousel'
import { analyzeProject, batchCheckRelevancy } from './services/api'

import PDFUpload from './components/PDFUpload'

function App() {
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)

  // Multi-PDF state
  const [uploadedPDFs, setUploadedPDFs] = useState([])
  const [batchResults, setBatchResults] = useState(null)
  const [checkingBatch, setCheckingBatch] = useState(false)
  const [activeTab, setActiveTab] = useState('text') // 'text' or 'batch'

  const handleAnalyze = async () => {
    if (!inputText.trim()) {
      alert('⚠️ Please enter your project summary first!')
      return
    }

    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const data = await analyzeProject(inputText)
      setResults(data)
    } catch (err) {
      setError(err.message || 'An error occurred while analyzing your project')
    } finally {
      setLoading(false)
    }
  }

  const handleUploadSuccess = (data) => {
    // Auto-fill the summary from uploaded PDF
    if (data.project && data.project.summary) {
      setInputText(data.project.summary)
    }
  }

  // NEW: Handle multi-PDF upload completion
  const handleMultiPDFUpload = (uploads) => {
    setUploadedPDFs(uploads)
    setBatchResults(null)
  }

  // NEW: Handle batch relevancy check
  const handleBatchCheck = async () => {
    if (uploadedPDFs.length === 0) {
      alert('⚠️ Please upload PDFs first!')
      return
    }

    setCheckingBatch(true)
    setError(null)
    setBatchResults(null)

    try {
      const data = await batchCheckRelevancy(uploadedPDFs)
      setBatchResults(data.results)
    } catch (err) {
      setError(err.message || 'An error occurred while checking relevancy')
    } finally {
      setCheckingBatch(false)
    }
  }

  return (
    <div className="min-h-screen py-6 px-4 sm:px-6 lg:px-8 text-paper-100">
      <div className="max-w-7xl mx-auto">
        <Header />

        {/* Tab Selector */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('text')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === 'text'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
          >
            📝 Text Input Mode
          </button>
          <button
            onClick={() => setActiveTab('batch')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === 'batch'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
          >
            📄 Batch PDF Mode
          </button>
        </div>

        {/* Text Input Mode */}
        {activeTab === 'text' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <PDFUpload onUploadSuccess={handleUploadSuccess} />

            <InputSection
              value={inputText}
              onChange={setInputText}
              onAnalyze={handleAnalyze}
              loading={loading}
            />
          </motion.div>
        )}

        {/* Batch PDF Mode */}
        {activeTab === 'batch' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <MultiPDFUpload onUploadComplete={handleMultiPDFUpload} />

            {uploadedPDFs.length > 0 && !batchResults && (
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-semibold text-white mb-4">
                  ✅ {uploadedPDFs.length} PDF{uploadedPDFs.length > 1 ? 's' : ''} Uploaded Successfully
                </h3>
                <p className="text-gray-400 mb-6">
                  Click the button below to check relevancy against the database.
                  Projects with similarity {"<"}50% will be automatically saved.
                </p>
                <button
                  onClick={handleBatchCheck}
                  disabled={checkingBatch}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {checkingBatch ? (
                    <span className="flex items-center justify-center">
                      <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-3" />
                      Checking Relevancy...
                    </span>
                  ) : (
                    `🔍 Check Relevancy for ${uploadedPDFs.length} PDF${uploadedPDFs.length > 1 ? 's' : ''}`
                  )}
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoadingSpinner />
            </motion.div>
          )}

          {checkingBatch && (
            <motion.div
              key="checking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoadingSpinner />
            </motion.div>
          )}

          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mt-8"
            >
              <div className="glass-card rounded-2xl p-8 text-center border-red-200">
                <div className="text-6xl mb-4">❌</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Error Occurred</h3>
                <p className="text-gray-600">{error}</p>
              </div>
            </motion.div>
          )}

          {/* Batch Results (Carousel) */}
          {batchResults && !checkingBatch && activeTab === 'batch' && (
            <motion.div
              key="batch-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-8"
            >
              <PDFResultsCarousel results={batchResults} />
            </motion.div>
          )}

          {/* Text Input Results */}
          {results && !loading && activeTab === 'text' && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <StatsCard data={results} />

              {results.top_matches && results.top_matches.length > 0 ? (
                <div className="space-y-6">
                  {results.top_matches.map((match, idx) => (
                    <ResultCard
                      key={match.project.id}
                      match={match}
                      rank={idx + 1}
                      inputLogic={results.inputLogic}
                    />
                  ))}
                </div>
              ) : (
                <NoResults />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
