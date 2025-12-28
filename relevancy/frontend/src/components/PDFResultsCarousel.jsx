import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, XCircle, AlertTriangle, FileText, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PDFResultsCarousel = ({ results }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!results || results.length === 0) {
        return null;
    }

    const currentResult = results[currentIndex];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % results.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + results.length) % results.length);
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    return (
        <div className="space-y-6">
            {/* Header with Navigation */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">
                    Relevancy Check Results
                </h2>
                <div className="flex items-center space-x-4">
                    <span className="text-gray-400">
                        {currentIndex + 1} of {results.length}
                    </span>
                    <div className="flex space-x-2">
                        <button
                            onClick={prevSlide}
                            disabled={results.length <= 1}
                            className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="h-5 w-5 text-white" />
                        </button>
                        <button
                            onClick={nextSlide}
                            disabled={results.length <= 1}
                            className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="h-5 w-5 text-white" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Carousel Content */}
            <div className="relative min-h-[600px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                    >
                        {/* Status Card */}
                        <div className={`p-6 rounded-xl border-2 ${currentResult.is_duplicate
                            ? 'bg-red-900/20 border-red-500'
                            : 'bg-green-900/20 border-green-500'
                            }`}>
                            <div className="flex items-start justify-between">
                                <div className="flex items-start space-x-4">
                                    {currentResult.is_duplicate ? (
                                        <XCircle className="h-12 w-12 text-red-400 flex-shrink-0" />
                                    ) : (
                                        <CheckCircle className="h-12 w-12 text-green-400 flex-shrink-0" />
                                    )}
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-2">
                                            {currentResult.filename}
                                        </h3>
                                        <p className={`text-lg font-semibold ${currentResult.is_duplicate ? 'text-red-300' : 'text-green-300'
                                            }`}>
                                            {currentResult.is_duplicate
                                                ? `⚠️ Duplicate Detected (${currentResult.max_similarity}% similar)`
                                                : `✅ Unique Project (${currentResult.max_similarity}% similarity)`
                                            }
                                        </p>
                                        <p className="text-gray-400 mt-2">
                                            {currentResult.is_duplicate
                                                ? 'This project is too similar to an existing project and was NOT saved to the database.'
                                                : 'This project is unique and has been automatically saved to the database!'
                                            }
                                        </p>
                                        {currentResult.saved_to_database && (
                                            <p className="text-green-400 mt-2 font-medium">
                                                📁 Saved with ID: {currentResult.new_project_id}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-white">
                                        {currentResult.max_similarity}%
                                    </div>
                                    <div className="text-sm text-gray-400">
                                        Max Similarity
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Project Summary */}
                        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                            <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                                <FileText className="h-5 w-5 mr-2 text-blue-400" />
                                Project Summary
                            </h4>
                            <p className="text-gray-300 leading-relaxed">
                                {currentResult.summary}
                            </p>
                        </div>

                        {/* Extracted Components */}
                        {currentResult.input_logic && (
                            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                                <h4 className="text-lg font-semibold text-white mb-4">
                                    📊 Extracted Components
                                </h4>
                                <div className="grid grid-cols-2 gap-4">
                                    {/* Technologies */}
                                    {currentResult.input_logic.technologies && currentResult.input_logic.technologies.length > 0 && (
                                        <div>
                                            <h5 className="text-sm font-semibold text-gray-400 mb-2">Technologies</h5>
                                            <div className="flex flex-wrap gap-2">
                                                {currentResult.input_logic.technologies.map((tech, idx) => (
                                                    <span key={idx} className="px-3 py-1 bg-blue-900/30 text-blue-300 rounded-full text-sm border border-blue-500/30">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Project Types */}
                                    {currentResult.input_logic.types && currentResult.input_logic.types.length > 0 && (
                                        <div>
                                            <h5 className="text-sm font-semibold text-gray-400 mb-2">Project Types</h5>
                                            <div className="flex flex-wrap gap-2">
                                                {currentResult.input_logic.types.map((type, idx) => (
                                                    <span key={idx} className="px-3 py-1 bg-purple-900/30 text-purple-300 rounded-full text-sm border border-purple-500/30">
                                                        {type}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Problems */}
                                    {currentResult.input_logic.problems && currentResult.input_logic.problems.length > 0 && (
                                        <div className="col-span-2">
                                            <h5 className="text-sm font-semibold text-gray-400 mb-2">Problems Identified</h5>
                                            <div className="flex flex-wrap gap-2">
                                                {currentResult.input_logic.problems.slice(0, 5).map((prob, idx) => (
                                                    <span key={idx} className="px-3 py-1 bg-red-900/30 text-red-300 rounded-full text-sm border border-red-500/30">
                                                        {prob}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Solutions */}
                                    {currentResult.input_logic.solutions && currentResult.input_logic.solutions.length > 0 && (
                                        <div className="col-span-2">
                                            <h5 className="text-sm font-semibold text-gray-400 mb-2">Solutions Provided</h5>
                                            <div className="flex flex-wrap gap-2">
                                                {currentResult.input_logic.solutions.slice(0, 5).map((sol, idx) => (
                                                    <span key={idx} className="px-3 py-1 bg-green-900/30 text-green-300 rounded-full text-sm border border-green-500/30">
                                                        {sol}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Overlap Analysis */}
                        {(currentResult.tech_overlap?.length > 0 || currentResult.type_overlap?.length > 0) && (
                            <div className="bg-yellow-900/10 rounded-xl p-6 border border-yellow-500/30">
                                <h4 className="text-lg font-semibold text-yellow-300 mb-4">
                                    🔍 Overlap with Most Similar Project
                                </h4>
                                <div className="space-y-3">
                                    {currentResult.tech_overlap && currentResult.tech_overlap.length > 0 && (
                                        <div>
                                            <h5 className="text-sm font-semibold text-gray-400 mb-2">
                                                Technology Overlap ({currentResult.tech_overlap.length})
                                            </h5>
                                            <div className="flex flex-wrap gap-2">
                                                {currentResult.tech_overlap.map((tech, idx) => (
                                                    <span key={idx} className="px-3 py-1 bg-yellow-900/30 text-yellow-300 rounded-full text-sm border border-yellow-500/30">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {currentResult.type_overlap && currentResult.type_overlap.length > 0 && (
                                        <div>
                                            <h5 className="text-sm font-semibold text-gray-400 mb-2">
                                                Type Overlap ({currentResult.type_overlap.length})
                                            </h5>
                                            <div className="flex flex-wrap gap-2">
                                                {currentResult.type_overlap.map((type, idx) => (
                                                    <span key={idx} className="px-3 py-1 bg-yellow-900/30 text-yellow-300 rounded-full text-sm border border-yellow-500/30">
                                                        {type}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Scoring Breakdown */}
                        {currentResult.why && (
                            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                                <h4 className="text-lg font-semibold text-white mb-4">
                                    📈 Detailed Scoring Breakdown
                                </h4>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="text-center p-3 bg-gray-900/50 rounded-lg">
                                        <div className="text-2xl font-bold text-blue-400">{currentResult.why.rule_total}%</div>
                                        <div className="text-xs text-gray-400 mt-1">Rule Evidence</div>
                                    </div>
                                    <div className="text-center p-3 bg-gray-900/50 rounded-lg">
                                        <div className="text-2xl font-bold text-green-400">{currentResult.why.full_sem}%</div>
                                        <div className="text-xs text-gray-400 mt-1">SBERT Match</div>
                                    </div>
                                    <div className="text-center p-3 bg-gray-900/50 rounded-lg">
                                        <div className="text-2xl font-bold text-purple-400">{currentResult.why.tech_sem}%</div>
                                        <div className="text-xs text-gray-400 mt-1">Tech Semantic</div>
                                    </div>
                                    <div className="text-center p-3 bg-gray-900/50 rounded-lg">
                                        <div className="text-2xl font-bold text-pink-400">{currentResult.why.prob_sem}%</div>
                                        <div className="text-xs text-gray-400 mt-1">Problem Semantic</div>
                                    </div>
                                </div>
                                {currentResult.why.typeOverlap && currentResult.why.typeOverlap.length > 0 && (
                                    <div className="mt-4 p-3 bg-blue-900/20 rounded-lg border border-blue-500/30">
                                        <p className="text-sm text-blue-300">
                                            <strong>Type Matches:</strong> {currentResult.why.typeOverlap.join(', ')}
                                        </p>
                                    </div>
                                )}
                                {currentResult.why.techOverlap && currentResult.why.techOverlap.length > 0 && (
                                    <div className="mt-2 p-3 bg-green-900/20 rounded-lg border border-green-500/30">
                                        <p className="text-sm text-green-300">
                                            <strong>Tech Matches:</strong> {currentResult.why.techOverlap.join(', ')}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Most Similar Project (if duplicate) */}
                        {currentResult.is_duplicate && currentResult.most_similar_project && (
                            <div className="bg-red-900/10 rounded-xl p-6 border border-red-500/30">
                                <h4 className="text-lg font-semibold text-red-300 mb-3 flex items-center">
                                    <AlertTriangle className="h-5 w-5 mr-2" />
                                    Most Similar Existing Project
                                </h4>
                                <div className="space-y-3">
                                    <div>
                                        <span className="text-gray-400">Title:</span>
                                        <p className="text-white font-medium">
                                            {currentResult.most_similar_project.title}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-gray-400">Summary:</span>
                                        <p className="text-gray-300 mt-1">
                                            {currentResult.most_similar_project.summary}
                                        </p>
                                    </div>
                                    <div className="pt-3 border-t border-red-500/30">
                                        <span className="text-red-300 font-semibold">
                                            Similarity Score: {currentResult.most_similar_project.similarity}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Top Matching Projects */}
                        {currentResult.top_matches && currentResult.top_matches.length > 0 && (
                            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                                <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                                    <TrendingUp className="h-5 w-5 mr-2 text-purple-400" />
                                    Top Matching Projects ({currentResult.top_matches.length})
                                </h4>
                                <div className="space-y-4">
                                    {currentResult.top_matches.map((match, idx) => (
                                        <div
                                            key={idx}
                                            className="p-4 bg-gray-900/50 rounded-lg border border-gray-600"
                                        >
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex-1">
                                                    <h5 className="text-white font-semibold">
                                                        {match.project.title}
                                                    </h5>
                                                    <p className="text-sm text-gray-400">
                                                        {match.project.domain}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-xl font-bold text-blue-400">
                                                        {match.scores.overall}%
                                                    </div>
                                                    <div className="text-xs text-gray-400">Overall</div>
                                                </div>
                                            </div>
                                            <div className="flex space-x-4 text-sm">
                                                <div>
                                                    <span className="text-gray-400">Logical:</span>
                                                    <span className="text-green-400 ml-1 font-medium">
                                                        {match.scores.logical}%
                                                    </span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-400">Semantic:</span>
                                                    <span className="text-purple-400 ml-1 font-medium">
                                                        {match.scores.semantic}%
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Threshold Info */}
                        <div className="bg-blue-900/10 rounded-lg p-4 border border-blue-500/30">
                            <p className="text-sm text-blue-300">
                                <strong>Note:</strong> Projects with similarity ≥50% are considered duplicates.
                                Only unique projects ({"<"}50% similarity) are automatically saved to the database.
                            </p>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Dots Navigation */}
            {results.length > 1 && (
                <div className="flex justify-center space-x-2">
                    {results.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                ? 'w-8 bg-blue-500'
                                : 'w-2 bg-gray-600 hover:bg-gray-500'
                                }`}
                        />
                    ))}
                </div>
            )}

            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 text-center">
                    <div className="text-2xl font-bold text-white">
                        {results.length}
                    </div>
                    <div className="text-sm text-gray-400">Total Checked</div>
                </div>
                <div className="bg-green-900/20 rounded-lg p-4 border border-green-500/30 text-center">
                    <div className="text-2xl font-bold text-green-400">
                        {results.filter(r => r.saved_to_database).length}
                    </div>
                    <div className="text-sm text-gray-400">Saved to Database</div>
                </div>
                <div className="bg-red-900/20 rounded-lg p-4 border border-red-500/30 text-center">
                    <div className="text-2xl font-bold text-red-400">
                        {results.filter(r => r.is_duplicate).length}
                    </div>
                    <div className="text-sm text-gray-400">Duplicates Found</div>
                </div>
            </div>
        </div>
    );
};

export default PDFResultsCarousel;
