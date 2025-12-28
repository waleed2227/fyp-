import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const analyzeProject = async (inputSummary) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/check`, {
      inputSummary
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    return response.data
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || 'Server error occurred')
    } else if (error.request) {
      throw new Error('No response from server. Please ensure the backend is running.')
    } else {
      throw new Error('Failed to send request')
    }
  }
}

export const getProjects = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/projects`)
    return response.data
  } catch (error) {
    throw new Error('Failed to fetch projects')
  }
}


export const uploadPDF = async (file) => {
  const formData = new FormData()
  formData.append('file', file)

  try {
    const response = await axios.post(`${API_BASE_URL}/api/upload_pdf`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || 'Upload failed')
    }
    throw new Error('Failed to upload PDF')
  }
}

// NEW: Upload multiple PDFs
export const uploadMultiplePDFs = async (files) => {
  const formData = new FormData()
  files.forEach(file => {
    formData.append('files', file)
  })

  try {
    const response = await axios.post(`${API_BASE_URL}/api/upload_multiple_pdfs`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || 'Upload failed')
    }
    throw new Error('Failed to upload PDFs')
  }
}

// NEW: Batch check relevancy
export const batchCheckRelevancy = async (uploads) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/batch_check_relevancy`, {
      uploads
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    return response.data
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || 'Batch check failed')
    } else if (error.request) {
      throw new Error('No response from server. Please ensure the backend is running.')
    } else {
      throw new Error('Failed to send request')
    }
  }
}
