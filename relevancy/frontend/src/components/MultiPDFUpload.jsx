import React, { useState, useRef } from 'react';
import { Upload, X, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MultiPDFUpload = ({ onUploadComplete }) => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (newFiles) => {
    const pdfFiles = newFiles.filter(file =>
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
    );

    if (pdfFiles.length === 0) {
      alert('Please select only PDF files');
      return;
    }

    const filesWithId = pdfFiles.map((file, index) => ({
      id: `${Date.now()}_${index}`,
      file: file,
      name: file.name,
      size: file.size,
      status: 'pending' // pending, uploading, done, error
    }));

    setFiles(prev => [...prev, ...filesWithId]);
  };

  const removeFile = (id) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const uploadFiles = async () => {
    if (files.length === 0) {
      alert('Please select at least one PDF file');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      files.forEach(fileObj => {
        formData.append('files', fileObj.file);
      });

      const response = await fetch('http://localhost:5000/api/upload_multiple_pdfs', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();

      // Mark all as done
      setFiles(prev => prev.map(f => ({ ...f, status: 'done' })));

      // Notify parent component
      if (onUploadComplete) {
        onUploadComplete(data.uploads);
      }

    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload PDFs. Please try again.');
      setFiles(prev => prev.map(f => ({ ...f, status: 'error' })));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Drag and Drop Zone */}
      <div
        className={`relative border-2 border-dashed rounded-xl p-12 transition-all duration-300 ${dragActive
            ? 'border-blue-500 bg-blue-50/10'
            : 'border-gray-600 hover:border-gray-500'
          }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,application/pdf"
          onChange={handleFileInput}
          className="hidden"
        />

        <div className="text-center">
          <Upload className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">
            Upload Multiple PDFs
          </h3>
          <p className="text-gray-400 mb-6">
            Drag and drop your PDF files here, or click to browse
          </p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-medium"
          >
            Select PDFs
          </button>
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold text-white">
              Selected Files ({files.length})
            </h4>
            <button
              onClick={() => setFiles([])}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Clear All
            </button>
          </div>

          <AnimatePresence>
            {files.map((fileObj) => (
              <motion.div
                key={fileObj.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <FileText className="h-8 w-8 text-blue-400" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">
                      {fileObj.name}
                    </p>
                    <p className="text-sm text-gray-400">
                      {formatFileSize(fileObj.size)}
                    </p>
                  </div>

                  {/* Status Icon */}
                  {fileObj.status === 'done' && (
                    <CheckCircle className="h-5 w-5 text-green-400" />
                  )}
                  {fileObj.status === 'error' && (
                    <AlertCircle className="h-5 w-5 text-red-400" />
                  )}
                  {fileObj.status === 'uploading' && (
                    <div className="animate-spin h-5 w-5 border-2 border-blue-400 border-t-transparent rounded-full" />
                  )}
                </div>

                <button
                  onClick={() => removeFile(fileObj.id)}
                  disabled={uploading}
                  className="ml-4 p-2 hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
                >
                  <X className="h-5 w-5 text-gray-400" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Upload Button */}
          <button
            onClick={uploadFiles}
            disabled={uploading || files.length === 0}
            className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? (
              <span className="flex items-center justify-center">
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-3" />
                Uploading & Extracting Text...
              </span>
            ) : (
              `Upload ${files.length} PDF${files.length > 1 ? 's' : ''}`
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default MultiPDFUpload;
