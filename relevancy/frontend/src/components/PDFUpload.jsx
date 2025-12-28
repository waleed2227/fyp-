import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { uploadPDF } from '../services/api'
import { CheckCircle2, FileText, Sparkles, AlertTriangle, XCircle } from 'lucide-react'

export default function PDFUpload({ onUploadSuccess }) {
    const [isDragging, setIsDragging] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(null)
    const [duplicate, setDuplicate] = useState(null)
    const fileInputRef = useRef(null)

    const handleDrag = (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragging(true)
        } else if (e.type === 'dragleave') {
            setIsDragging(false)
        }
    }

    const handleDrop = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0])
        }
    }

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0])
        }
    }

    const processFile = async (file) => {
        if (file.type !== 'application/pdf') {
            setError('Only PDF files are allowed')
            return
        }

        setUploading(true)
        setError(null)
        setSuccess(null)
        setDuplicate(null)

        try {
            const data = await uploadPDF(file)
            setSuccess(data)
            // Pass the extracted summary back to parent to auto-fill the analyzer
            onUploadSuccess(data)

            // Clear success message after 10 seconds
            setTimeout(() => setSuccess(null), 10000)
        } catch (err) {
            // Check if it's a duplicate error
            if (err.response && err.response.status === 409 && err.response.data.error === 'duplicate') {
                setDuplicate(err.response.data)
            } else {
                setError(err.message)
            }
        } finally {
            setUploading(false)
        }
    }

    return (
        <div className="mb-8">
            <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`
          relative overflow-hidden rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition-colors duration-300
          ${isDragging
                        ? 'border-accent-500 bg-accent-500/10'
                        : 'border-paper-600/30 hover:border-accent-500/50 hover:bg-paper-800/50'
                    }
          ${uploading ? 'pointer-events-none opacity-50' : ''}
        `}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleChange}
                    className="hidden"
                />

                <div className="flex flex-col items-center justify-center space-y-4">
                    <div className={`p-4 rounded-full bg-paper-800 transition-transform duration-300 ${isDragging ? 'scale-110' : ''}`}>
                        <span className="text-4xl">📄</span>
                    </div>

                    <div>
                        <h3 className="text-lg font-serif font-medium text-paper-100 mb-1">
                            Upload Project PDF
                        </h3>
                        <p className="text-sm text-paper-400">
                            Drag & drop or click to upload PDF for auto-analysis
                        </p>
                    </div>
                </div>

                {uploading && (
                    <div className="absolute inset-0 bg-paper-900/80 backdrop-blur-sm flex items-center justify-center">
                        <div className="flex flex-col items-center">
                            <div className="w-8 h-8 border-2 border-accent-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                            <span className="text-sm font-medium text-accent-400">Processing PDF...</span>
                        </div>
                    </div>
                )}
            </motion.div>

            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 text-red-400 text-sm text-center bg-red-900/20 py-2 rounded-lg border border-red-900/50"
                    >
                        {error}
                    </motion.div>
                )}

                {duplicate && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-4 bg-gradient-to-r from-amber-900/30 to-orange-900/30 border-2 border-amber-500/50 rounded-xl p-5"
                    >
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="w-7 h-7 text-amber-400 flex-shrink-0 mt-0.5 animate-pulse" />
                            <div className="flex-1">
                                <h4 className="text-amber-300 font-bold mb-2 flex items-center gap-2 text-lg">
                                    <XCircle className="w-5 h-5" />
                                    Duplicate Project Detected!
                                </h4>
                                <p className="text-paper-200 text-sm mb-3 leading-relaxed">
                                    {duplicate.message}
                                </p>

                                <div className="bg-paper-900/50 rounded-lg p-4 mb-3 border border-amber-500/30">
                                    <p className="text-xs text-amber-400 font-semibold mb-2 uppercase tracking-wide">
                                        Similar to existing project:
                                    </p>
                                    <p className="text-paper-100 font-bold mb-2">
                                        📚 {duplicate.similar_project?.title}
                                    </p>
                                    <p className="text-paper-300 text-sm mb-3 line-clamp-3">
                                        {duplicate.similar_project?.summary}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 bg-paper-800 rounded-full h-3 overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
                                                style={{ width: `${duplicate.similar_project?.similarity}%` }}
                                            />
                                        </div>
                                        <span className="text-amber-400 font-black text-lg">
                                            {duplicate.similar_project?.similarity}%
                                        </span>
                                    </div>
                                </div>

                                <div className="bg-amber-500/10 rounded-lg p-3 border border-amber-500/30">
                                    <p className="text-amber-300 text-xs font-medium">
                                        💡 {duplicate.recommendation}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {success && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-4 bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/50 rounded-xl p-4"
                    >
                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                                <h4 className="text-green-300 font-semibold mb-2 flex items-center gap-2">
                                    <FileText className="w-4 h-4" />
                                    PDF Processed Successfully!
                                </h4>
                                <p className="text-paper-300 text-sm mb-3">
                                    <strong>Title:</strong> {success.project?.title}
                                </p>
                                {success.max_similarity !== undefined && (
                                    <p className="text-paper-400 text-xs mb-3">
                                        ✓ Uniqueness verified: {success.max_similarity}% similarity (below 80% threshold)
                                    </p>
                                )}
                                {success.keywords && success.keywords.length > 0 && (
                                    <div className="mb-3">
                                        <p className="text-paper-400 text-xs mb-2 flex items-center gap-1">
                                            <Sparkles className="w-3 h-3" />
                                            Extracted Keywords:
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {success.keywords.slice(0, 8).map((keyword, idx) => (
                                                <span key={idx} className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs border border-green-500/30">
                                                    {keyword}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                <p className="text-paper-400 text-xs">
                                    Summary saved to: <code className="text-accent-400">{success.summary_saved}</code>
                                </p>
                                <p className="text-green-400 text-xs mt-2 font-medium">
                                    ✓ Summary has been auto-filled below. Click "Analyze" to check relevance!
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
