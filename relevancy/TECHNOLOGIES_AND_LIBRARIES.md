# 📚 Complete Technologies & Libraries Used in FYP Relevancy Checker

## 🎯 Project Overview
**FYP Relevancy Checker** - An AI-Powered Project Matching System that uses semantic analysis, NLP, and machine learning to match Final Year Projects with relevant projects from a database.

---

## 🐍 Backend Technologies (Python/Flask)

### **Core Framework**
| Library | Version | Purpose |
|---------|---------|---------|
| **Flask** | 3.0.0 | Web framework for REST API |
| **flask-cors** | 4.0.0 | Cross-Origin Resource Sharing support |
| **Werkzeug** | 3.0.1 | WSGI utility library for Flask |

### **🤖 Machine Learning & AI**
| Library | Version | Purpose |
|---------|---------|---------|
| **sentence-transformers** | 2.2.2 | SBERT (Sentence-BERT) for semantic embeddings - Core AI model |
| **spacy** | 3.7.2 | Industrial-strength NLP for text analysis |
| **torch** | 2.1.0 | PyTorch - Deep learning framework (required by SBERT) |
| **transformers** | 4.35.0 | Hugging Face transformers library |
| **scikit-learn** | 1.3.2 | Machine learning utilities and algorithms |

**Additional NLP Models:**
- `en_core_web_sm` - spaCy English language model (downloaded separately)
- `all-MiniLM-L6-v2` - SBERT model for semantic similarity

### **📊 Data Processing**
| Library | Version | Purpose |
|---------|---------|---------|
| **pandas** | 2.1.3 | Data manipulation and Excel file handling |
| **numpy** | 1.26.2 | Numerical computing and array operations |
| **openpyxl** | 3.1.2 | Excel file reading/writing (.xlsx format) |
| **PyPDF2** | 3.0.1 | PDF text extraction for uploaded documents |

### **🔤 Text Processing**
| Library | Version | Purpose |
|---------|---------|---------|
| **nltk** | 3.8.1 | Natural Language Toolkit for text processing |
| **textblob** | 0.17.1 | Simplified text processing and sentiment analysis |

### **🛠️ Utilities**
| Library | Version | Purpose |
|---------|---------|---------|
| **python-dotenv** | 1.0.0 | Environment variable management |
| **requests** | 2.31.0 | HTTP library for API requests |
| **python-dateutil** | 2.8.2 | Date/time utilities |

### **⚡ Performance & Deployment**
| Library | Version | Purpose |
|---------|---------|---------|
| **gunicorn** | 21.2.0 | Production WSGI server for deployment |

---

## ⚛️ Frontend Technologies (React/Vite)

### **Core Framework**
| Library | Version | Purpose |
|---------|---------|---------|
| **React** | 18.2.0 | UI library for building user interface |
| **react-dom** | 18.2.0 | React rendering for web |
| **Vite** | 5.0.8 | Fast build tool and dev server |

### **📡 HTTP & API**
| Library | Version | Purpose |
|---------|---------|---------|
| **axios** | 1.6.2 | Promise-based HTTP client for API calls |

### **🎨 UI & Styling**
| Library | Version | Purpose |
|---------|---------|---------|
| **Tailwind CSS** | 3.3.6 | Utility-first CSS framework |
| **autoprefixer** | 10.4.16 | PostCSS plugin for vendor prefixes |
| **postcss** | 8.4.32 | CSS transformation tool |

### **✨ Animations & Icons**
| Library | Version | Purpose |
|---------|---------|---------|
| **framer-motion** | 10.16.16 | Animation library for smooth transitions |
| **lucide-react** | 0.294.0 | Beautiful icon library |

### **📊 Data Visualization**
| Library | Version | Purpose |
|---------|---------|---------|
| **recharts** | 2.10.3 | Charting library for data visualization |

### **🔧 Development Tools**
| Library | Version | Purpose |
|---------|---------|---------|
| **@vitejs/plugin-react** | 4.2.1 | Official Vite plugin for React |
| **eslint** | 8.55.0 | JavaScript linter for code quality |
| **eslint-plugin-react** | 7.33.2 | React-specific linting rules |
| **eslint-plugin-react-hooks** | 4.6.0 | Linting for React Hooks |
| **eslint-plugin-react-refresh** | 0.4.5 | React Fast Refresh support |
| **@types/react** | 18.2.43 | TypeScript definitions for React |
| **@types/react-dom** | 18.2.17 | TypeScript definitions for React DOM |

---

## 🏗️ Technology Stack Summary

### **Backend Stack**
```
Python 3.8+ → Flask → SBERT + spaCy → NLP Processing → REST API
```

**Key Technologies:**
- **Language**: Python 3.8+
- **Framework**: Flask (REST API)
- **AI/ML**: SBERT (Sentence Transformers), PyTorch, spaCy
- **Data**: pandas, numpy, openpyxl
- **PDF Processing**: PyPDF2
- **Server**: Gunicorn (production)

### **Frontend Stack**
```
React 18 → Vite → Tailwind CSS → Framer Motion → Axios → API
```

**Key Technologies:**
- **Language**: JavaScript (ES6+)
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **HTTP Client**: Axios

---

## 🧠 AI/ML Technologies Explained

### **1. SBERT (Sentence-BERT)**
- **Model**: `all-MiniLM-L6-v2`
- **Purpose**: Semantic similarity calculation
- **Output**: 384-dimensional embeddings
- **Use Case**: Comparing project summaries semantically

### **2. spaCy**
- **Model**: `en_core_web_sm`
- **Purpose**: NLP processing, dependency parsing
- **Features Used**:
  - Named Entity Recognition (NER)
  - Part-of-Speech (POS) tagging
  - Dependency parsing
  - Polarity analysis

### **3. PyTorch**
- **Purpose**: Deep learning backend for SBERT
- **Version**: 2.1.0
- **Use**: Tensor operations and neural network computations

---

## 📦 Additional Technologies

### **Data Storage**
- **Excel (.xlsx)**: Primary database using openpyxl
- **File System**: PDF storage and summary text files

### **Development Tools**
- **Version Control**: Git
- **Package Managers**: 
  - pip (Python)
  - npm (Node.js)
- **Environment**: Virtual environment (venv)

### **Browser Technologies**
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Tailwind
- **JavaScript ES6+**: Modern JavaScript features

---

## 🎯 Core Algorithms & Techniques

### **1. Semantic Analysis**
- **Cosine Similarity**: Measuring vector similarity
- **Embeddings**: 384-dimensional sentence vectors
- **Normalization**: L2 normalization for embeddings

### **2. Pattern Matching**
- **Regex Patterns**: Problem/solution detection
- **Keyword Matching**: Technology and domain identification
- **Fuzzy Matching**: Partial pattern matching

### **3. Scoring Algorithm**
```
Overall Score = (90% × Logic Score) + (10% × Semantic Score)

Logic Score = Rule Evidence + SBERT Component Matching
Semantic Score = (85% × SBERT Full Text) + (15% × Phrase Depth)
```

### **4. NLP Techniques**
- **Tokenization**: Breaking text into words/sentences
- **Lemmatization**: Word normalization
- **Dependency Parsing**: Understanding sentence structure
- **Polarity Analysis**: Detecting positive/negative context

---

## 🔍 Key Features Implemented

### **Backend Features**
1. ✅ PDF text extraction
2. ✅ Semantic similarity calculation
3. ✅ Logic component extraction
4. ✅ Polarity conflict detection
5. ✅ Multi-dimensional scoring
6. ✅ Excel database integration
7. ✅ Relevancy threshold checking (80%)
8. ✅ Alternative summary generation

### **Frontend Features**
1. ✅ Responsive React UI
2. ✅ Real-time API integration
3. ✅ Smooth animations
4. ✅ Interactive result cards
5. ✅ Detailed score breakdowns
6. ✅ PDF upload interface
7. ✅ Loading states
8. ✅ Error handling

---

## 📊 Performance Optimizations

### **Backend**
- Pre-computed embeddings for database projects
- Normalized vectors for faster cosine similarity
- Efficient regex compilation
- Caching of spaCy models

### **Frontend**
- Vite for fast builds and HMR (Hot Module Replacement)
- Code splitting
- Lazy loading components
- Optimized re-renders with React hooks

---

## 🌐 API Architecture

### **REST Endpoints**
```
GET  /                    → Serve React app
GET  /api/projects        → Get all projects
POST /api/check_relevancy → Analyze project relevancy
POST /api/upload_pdf      → Upload and process PDF
```

### **Request/Response Format**
- **Content-Type**: `application/json`
- **CORS**: Enabled for localhost:3000
- **Error Handling**: Structured JSON error responses

---

## 🎓 Academic Relevance

### **Computer Science Concepts**
1. **Information Retrieval**: Semantic search and ranking
2. **Natural Language Processing**: Text analysis and understanding
3. **Machine Learning**: Transformer models and embeddings
4. **Software Engineering**: Full-stack development
5. **Algorithm Design**: Custom scoring algorithms
6. **Data Structures**: Vector operations, similarity matrices
7. **Web Development**: REST API, SPA architecture

### **Research Areas**
- Semantic Similarity
- Text Mining
- Project Classification
- Recommendation Systems
- Human-Computer Interaction

---

## 🚀 Deployment Technologies

### **Development**
- Local development server (Flask debug mode)
- Vite dev server with HMR
- Hot reloading for both frontend and backend

### **Production Ready**
- Gunicorn WSGI server
- Vite production build
- Static file serving
- Environment variable configuration

---

## 📝 Configuration Files

### **Backend**
- `requirements.txt` - Python dependencies
- `app.py` - Main Flask application
- `.env` - Environment variables (optional)

### **Frontend**
- `package.json` - Node.js dependencies
- `vite.config.js` - Vite configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `.eslintrc.js` - ESLint rules

---

## 🎯 Summary

### **Total Libraries Count**
- **Backend (Python)**: 15+ libraries
- **Frontend (JavaScript)**: 20+ libraries
- **Total**: 35+ libraries and frameworks

### **Main Technology Categories**
1. 🤖 **AI/ML**: SBERT, spaCy, PyTorch, Transformers
2. 🌐 **Web Framework**: Flask, React, Vite
3. 📊 **Data Processing**: pandas, numpy, openpyxl
4. 🎨 **UI/UX**: Tailwind CSS, Framer Motion, Lucide
5. 🔧 **Development Tools**: ESLint, Autoprefixer, PostCSS
6. 📡 **Communication**: Axios, Flask-CORS

### **Programming Languages**
- **Python** (Backend, AI/ML)
- **JavaScript** (Frontend)
- **HTML/CSS** (UI)
- **JSON** (Data exchange)

---

**This comprehensive technology stack demonstrates a modern, full-stack AI application with state-of-the-art NLP and machine learning capabilities!** 🚀
