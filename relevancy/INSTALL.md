# Quick Installation Instructions

## Windows Users

### Method 1: Using the Start Script (Easiest)

1. Double-click `start.bat`
2. Wait for installation to complete
3. Open another terminal and run:
   ```
   cd frontend
   npm run dev
   ```
4. Open http://localhost:3000 in your browser

### Method 2: Manual Installation

```bash
# 1. Create and activate virtual environment
python -m venv venv
venv\Scripts\activate

# 2. Install Python dependencies
pip install -r requirements.txt
python -m spacy download en_core_web_sm

# 3. Install frontend dependencies
cd frontend
npm install
cd ..

# 4. Start backend (Terminal 1)
python app.py

# 5. Start frontend (Terminal 2)
cd frontend
npm run dev
```

## macOS/Linux Users

### Method 1: Using the Start Script

```bash
# Make script executable
chmod +x start.sh

# Run the script
./start.sh

# In another terminal, start frontend
cd frontend
npm run dev
```

### Method 2: Manual Installation

```bash
# 1. Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate

# 2. Install Python dependencies
pip install -r requirements.txt
python -m spacy download en_core_web_sm

# 3. Install frontend dependencies
cd frontend
npm install
cd ..

# 4. Start backend (Terminal 1)
python app.py

# 5. Start frontend (Terminal 2)
cd frontend
npm run dev
```

## Access the Application

Once both servers are running:

- **Development UI**: http://localhost:3000
- **Backend API**: http://127.0.0.1:5000

## Requirements

- Python 3.8+
- Node.js 16+
- 4GB RAM minimum
- 2GB free disk space

## Quick Test

Paste this in the input box:

```
A mobile tourism app with GPS tracking, AI chatbot, and secure payments 
for discovering verified tours in Pakistan.
```

Expected: Should match with TourEase project at 80%+ score.

## Troubleshooting

**Backend won't start?**
- Check if Python 3.8+ is installed: `python --version`
- Install dependencies: `pip install -r requirements.txt`
- Download spaCy model: `python -m spacy download en_core_web_sm`

**Frontend won't start?**
- Check if Node.js is installed: `node --version`
- Install dependencies: `cd frontend && npm install`

**Port conflicts?**
- Backend: Change port in `app.py` (line 517)
- Frontend: Vite will auto-select next available port

For detailed help, see `SETUP_GUIDE.md`

## Need More Help?

1. Read `README.md` for full documentation
2. Check `SETUP_GUIDE.md` for detailed setup
3. Review troubleshooting section in setup guide

