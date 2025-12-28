# 🎯 FYP Relevancy Checker - AI-Powered Project Matching

An advanced AI-powered system that analyzes and matches your Final Year Project (FYP) with relevant projects from a curated database. Uses semantic analysis, Natural Language Processing (NLP), and machine learning to provide intelligent project recommendations.

## ✨ Features

- **🧠 AI-Powered Analysis**: Uses SBERT (Sentence-BERT) for semantic similarity
- **📊 Logic-Based Matching**: Custom rule-based patterns for problem/solution detection
- **🔍 NLP Processing**: spaCy integration for advanced text analysis
- **📈 Multi-Dimensional Scoring**: Logic (90%), Semantic (10%), and Flow analysis
- **🎨 Modern React UI**: Beautiful, responsive interface with Tailwind CSS
- **⚡ Real-Time Results**: Fast analysis with detailed breakdowns
- **📱 Responsive Design**: Works on desktop, tablet, and mobile devices
- **🎭 Smooth Animations**: Framer Motion for delightful user experience

## 🏗️ Architecture

### Backend (Python/Flask)
- Flask REST API
- SBERT for semantic embeddings
- spaCy for NLP processing
- Custom logic extraction engine
- Polarity analysis
- Database of 9 sample projects

### Frontend (React/Vite)
- React 18 with Hooks
- Vite for fast development
- Tailwind CSS for styling
- Framer Motion for animations
- Lucide React for icons
- Axios for API calls

## 📋 Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd relevancy
```

### 2. Backend Setup

#### Install Python Dependencies

```bash
pip install -r requirements.txt
```

#### Download spaCy Language Model

```bash
python -m spacy download en_core_web_sm
```

This downloads the English language model required for NLP processing.

### 3. Frontend Setup

#### Navigate to Frontend Directory

```bash
cd frontend
```

#### Install Node Dependencies

```bash
npm install
```

Or if you prefer yarn:

```bash
yarn install
```

## 🎮 Running the Application

### Option 1: Development Mode (Recommended)

This runs both backend and frontend in development mode with hot reloading.

#### Terminal 1 - Start Backend Server

```bash
# From project root directory
python app.py
```

The Flask backend will start on `http://127.0.0.1:5000`

#### Terminal 2 - Start Frontend Dev Server

```bash
# From frontend directory
cd frontend
npm run dev
```

The React frontend will start on `http://localhost:3000`

**Open your browser and navigate to:** `http://localhost:3000`

### Option 2: Production Build

#### Build the React Frontend

```bash
cd frontend
npm run build
```

This creates a production build in `frontend/dist/`

#### Run Flask Server

```bash
# From project root
python app.py
```

**Navigate to:** `http://127.0.0.1:5000`

## 📖 Usage Guide

### 1. Enter Your Project Summary

Paste or type your FYP project summary in the text area. For best results, include:

- **Problem Statement**: What problem does your project solve?
- **Solution Approach**: How does your project address the problem?
- **Technologies Used**: List key technologies, frameworks, and tools
- **Target Users**: Who will use your system?
- **Unique Features**: What makes your project special?

### Example Input:

```
Our platform is an innovative online marketplace designed to revolutionize 
the way art is bought and sold. We provide a seamless, interactive experience 
for customers to purchase artwork with confidence. The website enables customers 
to visualize paintings in their own personal space before making a purchase, 
solving the common challenge of how the art looks in personal space. Using 
augmented reality and computer vision, buyers can preview artwork virtually 
in their homes.
```

### 2. Click "Analyze Relevancy"

The system will:
- Extract logical components (problems, solutions, technologies)
- Calculate semantic similarity using AI
- Analyze text flow and structure
- Score each project in the database
- Return top 2 matches above the threshold

### 3. Review Results

Each result card shows:

#### 📊 Overall Match Score
- Weighted score combining logic, semantic, and flow analysis

#### 🎯 Score Breakdown
- **Logical Score**: Rule-based pattern matching
- **Semantic Score**: AI-powered similarity
- **Flow Score**: Text structure alignment

#### 📈 Quick Stats
- Rule Evidence Percentage
- SBERT Match Score
- Phrase Depth Analysis
- Polarity Penalty

#### 🔍 Detailed Analysis (Expandable)
- Full project summary
- Technology overlap
- Project type overlap
- Core technologies used
- Target users
- Fuzzy pattern detection
- Business model
- Detailed matching explanation

## 🎨 Configuration

### Backend Configuration (`app.py`)

```python
# Scoring Weights
LOGIC_W    = 0.90  # Logic-based score weight (90%)
SEMANTIC_W = 0.10  # Semantic similarity weight (10%)
FLOW_W     = 0.00  # Flow alignment weight (0%)

# Threshold for displaying results
THRESHOLD  = 65.0  # Only show matches >= 65%
```

### Frontend Configuration

#### API URL (`frontend/src/services/api.js`)

```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000'
```

You can set a custom API URL using environment variables:

```bash
# Create frontend/.env file
VITE_API_URL=http://your-api-url:5000
```

## 📁 Project Structure

```
relevancy/
├── app.py                          # Flask backend
├── requirements.txt                # Python dependencies
├── index.html                      # Legacy HTML (backup)
├── package.json                    # Node.js config (old)
├── Projects Samples (1).xlsx       # Sample projects data
├── README.md                       # This file
├── SETUP_GUIDE.md                  # Detailed setup instructions
└── frontend/
    ├── package.json                # Frontend dependencies
    ├── vite.config.js              # Vite configuration
    ├── tailwind.config.js          # Tailwind CSS config
    ├── postcss.config.js           # PostCSS config
    ├── index.html                  # HTML entry point
    ├── src/
    │   ├── main.jsx                # React entry point
    │   ├── App.jsx                 # Main App component
    │   ├── index.css               # Global styles
    │   ├── services/
    │   │   └── api.js              # API service
    │   └── components/
    │       ├── Header.jsx          # Header component
    │       ├── InputSection.jsx    # Input area
    │       ├── StatsCard.jsx       # Statistics display
    │       ├── ResultCard.jsx      # Result display
    │       ├── LoadingSpinner.jsx  # Loading state
    │       └── NoResults.jsx       # Empty state
    └── dist/                       # Production build (generated)
```

## 🔧 Troubleshooting

### Backend Issues

#### ModuleNotFoundError: No module named 'sentence_transformers'

```bash
pip install sentence-transformers
```

#### OSError: Can't find model 'en_core_web_sm'

```bash
python -m spacy download en_core_web_sm
```

#### Port 5000 already in use

Change the port in `app.py`:

```python
app.run(host="127.0.0.1", port=5001, debug=True)
```

### Frontend Issues

#### npm ERR! code ENOENT

Make sure you're in the frontend directory:

```bash
cd frontend
npm install
```

#### Port 3000 already in use

Vite will automatically try the next available port (3001, 3002, etc.)

#### CORS errors

Ensure the backend is running and CORS is enabled (already configured in `app.py`)

### API Connection Issues

Check that:
1. Backend is running on `http://127.0.0.1:5000`
2. Frontend proxy is configured in `vite.config.js`
3. No firewall blocking local connections

## 🧪 Testing the System

### Quick Test

Use this sample project summary:

```
TourEase is a mobile application that helps tourists discover and book verified 
tours in Pakistan. The app provides real-time GPS tracking, secure payment 
options, and an AI chatbot for personalized recommendations. It solves problems 
like unverified tour operators and lack of digital booking. Built with mobile 
app technology, GPS tracking, AI chatbot, and payment gateway integration.
```

Expected: Should match strongly with Project #1 (TourEase)

## 📊 How It Works

### 1. Logic Extraction
- Identifies problems, solutions, technologies, and project types
- Uses regex patterns and keyword matching
- Fuzzy matching for partial matches

### 2. Semantic Analysis
- SBERT encodes text into 384-dimensional vectors
- Calculates cosine similarity
- Compares full text and individual components

### 3. Scoring Algorithm

```
Overall Score = (0.90 × Logic Score) + (0.10 × Semantic Score)

Logic Score = Rule Evidence + SBERT Logic Components
Semantic Score = (0.85 × SBERT Full) + (0.15 × Phrase Depth)
```

### 4. Polarity Analysis
- Detects positive/negative context
- Penalizes contradictory concepts
- Uses spaCy dependency parsing

## 🎓 Academic Context

This project demonstrates:
- **Information Retrieval**: Semantic search and ranking
- **Natural Language Processing**: Text analysis and feature extraction
- **Machine Learning**: Transformer models for embeddings
- **Software Engineering**: Full-stack development with modern tools
- **UX Design**: User-centered interface design

## 📝 License

This project is for educational purposes as part of a Final Year Project (FYP).

## 🤝 Contributing

This is an academic project. For educational use and improvements, feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the setup guide
3. Ensure all dependencies are installed correctly

## 🎉 Acknowledgments

- **SBERT**: Sentence-BERT for semantic embeddings
- **spaCy**: Industrial-strength NLP
- **Flask**: Python web framework
- **React**: UI library
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library

---

**Built with ❤️ for Final Year Project (FYP) evaluation and demonstration**

