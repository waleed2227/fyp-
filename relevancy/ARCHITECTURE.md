# 🏗️ System Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                     http://localhost:3000                        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND (Vite)                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Components Layer                                         │  │
│  │  • Header.jsx          • StatsCard.jsx                    │  │
│  │  • InputSection.jsx    • ResultCard.jsx                   │  │
│  │  • LoadingSpinner.jsx  • NoResults.jsx                    │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  State Management (React Hooks)                           │  │
│  │  • useState  • useEffect                                  │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Services Layer                                           │  │
│  │  • api.js (Axios HTTP Client)                             │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP POST /check
                             │ HTTP GET /api/projects
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   FLASK BACKEND API                              │
│                  http://127.0.0.1:5000                           │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Routes Layer                                             │  │
│  │  • POST /check        - Analyze project                   │  │
│  │  • GET /api/projects  - Get all projects                  │  │
│  │  • GET /             - Serve frontend                     │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Core Analysis Engine                                     │  │
│  │  • extract_logical_components()                           │  │
│  │  • analyze_logical_flow()                                 │  │
│  │  • calculate_semantic_logic()                             │  │
│  │  • polarity_conflict_penalty()                            │  │
│  │  • calculate_phrase_depth()                               │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  AI/ML Models                                             │  │
│  │  • SBERT (all-MiniLM-L6-v2)  - Semantic embeddings       │  │
│  │  • spaCy (en_core_web_sm)    - NLP processing            │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Project Database (In-Memory)                             │  │
│  │  • 9 Sample FYP Projects                                  │  │
│  │  • Pre-computed SBERT embeddings                          │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
┌─────────────┐
│    User     │
│   Types     │
│  Summary    │
└──────┬──────┘
       │
       ▼
┌──────────────────┐
│  InputSection    │
│  Component       │
└──────┬───────────┘
       │ onClick
       ▼
┌──────────────────┐
│  analyzeProject  │
│   (api.js)       │
└──────┬───────────┘
       │ POST /check
       ▼
┌──────────────────────────┐
│  Flask /check endpoint   │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│  Step 1: Extract Logical Components  │
│  • Problems, Solutions, Technologies  │
│  • Project Types, Fuzzy Detection     │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│  Step 2: Analyze Flow                │
│  • Sentence structure                 │
│  • Problem/Solution context           │
│  • Technical details presence         │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│  Step 3: For Each Project (9 total)  │
│  ┌─────────────────────────────────┐ │
│  │ Calculate Logic Score            │ │
│  │ • Rule-based pattern matching    │ │
│  │ • SBERT component similarity     │ │
│  └─────────────────────────────────┘ │
│  ┌─────────────────────────────────┐ │
│  │ Calculate Semantic Score         │ │
│  │ • Full text SBERT similarity     │ │
│  │ • Phrase depth analysis          │ │
│  └─────────────────────────────────┘ │
│  ┌─────────────────────────────────┐ │
│  │ Apply Polarity Penalty           │ │
│  │ • Detect concept contradictions  │ │
│  └─────────────────────────────────┘ │
│  ┌─────────────────────────────────┐ │
│  │ Compute Overall Score            │ │
│  │ • (90% Logic + 10% Semantic)     │ │
│  └─────────────────────────────────┘ │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│  Step 4: Filter & Sort                │
│  • Keep only matches >= 65%          │
│  • Sort by overall score DESC         │
│  • Return top 2 matches               │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│  Return JSON Response                 │
│  • top_matches (array)                │
│  • inputFlow (analysis)               │
│  • inputLogic (extracted components)  │
│  • weights, threshold, stats          │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│  Frontend Receives Data               │
│  • Updates state                      │
│  • Renders StatsCard                  │
│  • Renders ResultCards                │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│  User Sees Results                    │
│  • Overall match scores               │
│  • Detailed breakdowns                │
│  • Technology overlaps                │
│  • Why it matched                     │
└───────────────────────────────────────┘
```

## Component Hierarchy

```
App.jsx
│
├── Header.jsx
│   └── (Logo, Title, Description)
│
├── InputSection.jsx
│   ├── Textarea
│   └── AnalyzeButton
│
├── [Loading State]
│   └── LoadingSpinner.jsx
│
├── [Results State]
│   ├── StatsCard.jsx
│   │   ├── Configuration Stats
│   │   └── Input Flow Score
│   │
│   └── ResultCard.jsx (×2)
│       ├── Project Header
│       │   ├── Badge (Rank)
│       │   ├── Title
│       │   └── Overall Score
│       │
│       ├── Problem Solved Section
│       │
│       ├── Score Breakdown
│       │   ├── Logical Score
│       │   ├── Semantic Score
│       │   └── Flow Score
│       │
│       ├── Quick Stats Grid
│       │
│       ├── Expand/Collapse Button
│       │
│       └── [Expanded Details]
│           ├── Project Summary
│           ├── Technology Overlap
│           ├── Type Overlap
│           ├── Core Technologies
│           ├── Target Users
│           ├── Fuzzy Detection
│           ├── Detailed Matching Explanation
│           └── Business Model
│
└── [No Results State]
    └── NoResults.jsx
```

## Technology Stack Layers

```
┌────────────────────────────────────────────┐
│           Presentation Layer               │
│  • HTML5, CSS3 (Tailwind)                  │
│  • Framer Motion (Animations)              │
│  • Lucide React (Icons)                    │
└────────────────┬───────────────────────────┘
                 │
┌────────────────▼───────────────────────────┐
│           Application Layer                │
│  • React 18 (UI Components)                │
│  • React Hooks (State Management)          │
│  • Vite (Build Tool)                       │
└────────────────┬───────────────────────────┘
                 │
┌────────────────▼───────────────────────────┐
│           Communication Layer              │
│  • Axios (HTTP Client)                     │
│  • REST API (JSON)                         │
│  • CORS (Cross-Origin)                     │
└────────────────┬───────────────────────────┘
                 │
┌────────────────▼───────────────────────────┐
│           Backend Layer                    │
│  • Flask (Web Framework)                   │
│  • Python 3.8+ (Runtime)                   │
└────────────────┬───────────────────────────┘
                 │
┌────────────────▼───────────────────────────┐
│           Business Logic Layer             │
│  • Custom algorithms                       │
│  • Pattern matching                        │
│  • Scoring engine                          │
└────────────────┬───────────────────────────┘
                 │
┌────────────────▼───────────────────────────┐
│           AI/ML Layer                      │
│  • SBERT (Sentence Transformers)           │
│  • spaCy (NLP)                             │
│  • PyTorch (ML Framework)                  │
└────────────────┬───────────────────────────┘
                 │
┌────────────────▼───────────────────────────┐
│           Data Layer                       │
│  • In-Memory Database                      │
│  • Pre-computed Embeddings                 │
│  • Project Metadata                        │
└────────────────────────────────────────────┘
```

## Scoring Algorithm Flow

```
Input Text
    │
    ▼
┌──────────────────────┐
│ Extract Components   │
│ • Problems           │
│ • Solutions          │
│ • Technologies       │
│ • Types              │
└──────┬───────────────┘
       │
       ├─────────────────────┬──────────────────┐
       ▼                     ▼                  ▼
┌──────────────┐    ┌────────────────┐  ┌──────────────┐
│ Rule-Based   │    │ SBERT Semantic │  │ Phrase Depth │
│ Pattern      │    │ Similarity     │  │ Analysis     │
│ Matching     │    │ (per component)│  │              │
└──────┬───────┘    └────────┬───────┘  └──────┬───────┘
       │                     │                  │
       ├─────────────────────┴──────────────────┤
       ▼                                        ▼
┌──────────────┐                      ┌────────────────┐
│ Logic Score  │                      │ Semantic Score │
│   (90%)      │                      │     (10%)      │
└──────┬───────┘                      └────────┬───────┘
       │                                       │
       └───────────────┬───────────────────────┘
                       ▼
              ┌─────────────────┐
              │ Overall Score   │
              │                 │
              │ Logic × 0.90 +  │
              │ Semantic × 0.10 │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │ Polarity Check  │
              │ (subtract       │
              │  penalty)       │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │ Threshold       │
              │ Filter (≥65%)   │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │ Sort & Return   │
              │ Top 2 Matches   │
              └─────────────────┘
```

## File Structure Tree

```
relevancy/
│
├── 📄 app.py                    # Flask backend (496 lines)
├── 📄 requirements.txt          # Python dependencies
├── 📄 index.html                # Legacy HTML (backup)
├── 📄 package.json              # Old package.json (legacy)
│
├── 📁 frontend/
│   ├── 📄 package.json          # Frontend dependencies
│   ├── 📄 vite.config.js        # Vite configuration
│   ├── 📄 tailwind.config.js    # Tailwind CSS config
│   ├── 📄 postcss.config.js     # PostCSS config
│   ├── 📄 .eslintrc.cjs         # ESLint config
│   ├── 📄 index.html            # HTML entry point
│   │
│   ├── 📁 src/
│   │   ├── 📄 main.jsx          # React entry point
│   │   ├── 📄 App.jsx           # Main component
│   │   ├── 📄 index.css         # Global styles
│   │   │
│   │   ├── 📁 components/
│   │   │   ├── 📄 Header.jsx
│   │   │   ├── 📄 InputSection.jsx
│   │   │   ├── 📄 StatsCard.jsx
│   │   │   ├── 📄 ResultCard.jsx
│   │   │   ├── 📄 LoadingSpinner.jsx
│   │   │   └── 📄 NoResults.jsx
│   │   │
│   │   └── 📁 services/
│   │       └── 📄 api.js         # API service
│   │
│   └── 📁 dist/                  # Production build (generated)
│
├── 📁 venv/                      # Python virtual environment
│
├── 📄 README.md                  # Main documentation
├── 📄 SETUP_GUIDE.md             # Detailed setup instructions
├── 📄 INSTALL.md                 # Quick installation guide
├── 📄 COMMANDS.md                # Command reference
├── 📄 ARCHITECTURE.md            # This file
├── 📄 PROJECT_SUMMARY.md         # Project overview
│
├── 📄 start.bat                  # Windows quick start
├── 📄 start.sh                   # macOS/Linux quick start
│
├── 📄 .gitignore                 # Git ignore patterns
│
└── 📄 Projects Samples (1).xlsx  # Sample projects data
```

## Database Schema (In-Memory)

```python
projectDatabase = [
    {
        "id": int,                    # Unique identifier (1-9)
        "title": str,                 # Project title
        "summary": str,               # Full description
        "domain": str,                # Domain/category
        "problemSolved": str,         # Problem statement
        "coreTechnology": [str],      # Array of technologies
        "targetUsers": [str],         # Array of user types
        "businessModel": str          # Business model description
    },
    # ... 9 projects total
]
```

## API Endpoints

### POST /check
**Request:**
```json
{
    "inputSummary": "string (project description)"
}
```

**Response:**
```json
{
    "top_matches": [
        {
            "project": {
                "id": 1,
                "title": "string",
                "summary": "string",
                "domain": "string",
                "problemSolved": "string",
                "coreTechnology": ["string"],
                "targetUsers": ["string"],
                "businessModel": "string"
            },
            "scores": {
                "overall": 85.23,
                "logical": 88.50,
                "semantic": 75.30,
                "flow": 100.00
            },
            "pass_threshold": true,
            "why": {
                "rule_total": 80.00,
                "prob_sem": 85.20,
                "tech_sem": 90.00,
                "type_sem": 75.00,
                "sol_sem": 70.50,
                "full_sem": 82.30,
                "sbert_to_project": 78.90,
                "phraseDepth": 65.00,
                "polarityPenalty": 5.00,
                "typeOverlap": ["marketplace", "mobile"],
                "techOverlap": ["AI", "GPS"],
                "fuzzy": {
                    "problem": true,
                    "solution": true,
                    "tech": true
                }
            }
        }
    ],
    "checked_ids": [1, 2, 3, 4, 5, 6, 7, 8, 9],
    "inputFlow": {
        "score": 85,
        "elements": { ... },
        "sentenceCount": 5,
        "averageSentenceLength": 120.5
    },
    "inputLogic": {
        "problems": ["string"],
        "solutions": ["string"],
        "technologies": ["string"],
        "types": ["string"]
    },
    "weights": {
        "logic": 0.90,
        "semantic": 0.10,
        "flow": 0.00
    },
    "threshold": 65.0,
    "sbertEnabled": true,
    "spacyEnabled": true,
    "totalProjects": 9
}
```

### GET /api/projects
**Response:**
```json
{
    "projects": [
        {
            "id": 1,
            "title": "string",
            "summary": "string",
            "domain": "string",
            "problemSolved": "string",
            "coreTechnology": ["string"],
            "targetUsers": ["string"],
            "businessModel": "string"
        }
    ]
}
```

## Deployment Architecture

```
┌────────────────────────────────────────────┐
│          Development Environment           │
│                                            │
│  Backend:   http://127.0.0.1:5000         │
│  Frontend:  http://localhost:3000         │
│  Dev Server with Hot Module Reload         │
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│         Production Environment             │
│                                            │
│  Option 1: Integrated                      │
│  Flask serves React build from /dist       │
│  URL: http://your-domain.com:5000          │
│                                            │
│  Option 2: Separated                       │
│  Frontend: Netlify/Vercel                  │
│  Backend:  Heroku/AWS/Azure                │
│  Connected via API calls with CORS         │
└────────────────────────────────────────────┘
```

## Security Layers

```
┌────────────────────────────────────────────┐
│          Input Validation Layer            │
│  • Check for empty/null inputs             │
│  • Sanitize user text                      │
└────────────────┬───────────────────────────┘
                 │
┌────────────────▼───────────────────────────┐
│          CORS Protection Layer             │
│  • Allowed origins configured              │
│  • Headers validated                       │
└────────────────┬───────────────────────────┘
                 │
┌────────────────▼───────────────────────────┐
│          Rate Limiting Layer               │
│  • (Can be added with Flask-Limiter)       │
└────────────────┬───────────────────────────┘
                 │
┌────────────────▼───────────────────────────┐
│          Error Handling Layer              │
│  • Try-catch blocks                        │
│  • Graceful error messages                 │
└────────────────────────────────────────────┘
```

## Performance Considerations

1. **SBERT Model Loading**: ~2 seconds on first start (cached after)
2. **Embedding Generation**: ~100ms per text
3. **Pattern Matching**: <10ms per project
4. **Total Analysis Time**: 1-2 seconds for 9 projects
5. **Frontend Render**: <500ms
6. **Network Latency**: <100ms (localhost)

## Scalability Path

```
Current: 9 projects → Can handle up to ~100 projects with current setup

For 100+ projects:
1. Add database (PostgreSQL/MongoDB)
2. Cache embeddings in database
3. Use vector similarity search (FAISS/Pinecone)
4. Add pagination for results
5. Implement background processing (Celery)
6. Add Redis for caching

For 1000+ projects:
1. Microservices architecture
2. Separate embedding service
3. Load balancing
4. CDN for frontend
5. Distributed caching
6. Message queues
```

---

**This architecture supports the current implementation and provides clear paths for future scaling.**

