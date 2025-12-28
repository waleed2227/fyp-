# 🚀 Complete Setup Guide - FYP Relevancy Checker

This guide provides step-by-step instructions for setting up and running the FYP Relevancy Checker on your system.

## 📋 System Requirements

### Minimum Requirements
- **OS**: Windows 10/11, macOS 10.15+, or Linux (Ubuntu 18.04+)
- **RAM**: 4GB (8GB recommended)
- **Disk Space**: 2GB free space
- **Python**: 3.8 or higher
- **Node.js**: 16.x or higher

### Software Prerequisites
- Git (for cloning repository)
- Python 3.8+ with pip
- Node.js 16+ with npm
- Text editor (VS Code recommended)

## 🔧 Step-by-Step Installation

### Step 1: Verify Prerequisites

#### Check Python Installation

```bash
python --version
# or
python3 --version
```

Expected output: `Python 3.8.x` or higher

If not installed, download from [python.org](https://www.python.org/downloads/)

#### Check Node.js Installation

```bash
node --version
npm --version
```

Expected output: Node `v16.x.x` or higher, npm `8.x.x` or higher

If not installed, download from [nodejs.org](https://nodejs.org/)

### Step 2: Clone or Download Project

```bash
# If using git
git clone <repository-url>
cd relevancy

# Or download ZIP and extract
# Then navigate to the directory
cd relevancy
```

### Step 3: Set Up Python Virtual Environment (Recommended)

#### On Windows

```bash
# Create virtual environment
python -m venv venv

# Activate it
venv\Scripts\activate
```

#### On macOS/Linux

```bash
# Create virtual environment
python3 -m venv venv

# Activate it
source venv/bin/activate
```

You should see `(venv)` prefix in your terminal.

### Step 4: Install Python Dependencies

```bash
# Upgrade pip first
pip install --upgrade pip

# Install all dependencies
pip install -r requirements.txt
```

This will install:
- Flask (web framework)
- flask-cors (CORS support)
- sentence-transformers (SBERT AI)
- spacy (NLP)
- torch (PyTorch for ML)
- pandas, numpy (data processing)
- and more...

**Note**: This may take 5-10 minutes depending on your internet speed.

### Step 5: Download spaCy Language Model

```bash
python -m spacy download en_core_web_sm
```

This downloads the English language model (~40MB) required for NLP processing.

**Troubleshooting**: If you get an SSL error, try:

```bash
python -m spacy download en_core_web_sm --no-cache-dir
```

### Step 6: Verify Backend Setup

Test if Flask can run:

```bash
python app.py
```

You should see:

```
 * Serving Flask app 'app'
 * Debug mode: on
WARNING: This is a development server. Do not use it in a production deployment.
 * Running on http://127.0.0.1:5000
```

Press `Ctrl+C` to stop the server.

### Step 7: Set Up Frontend

Open a **new terminal** (keep the old one for backend later).

#### Navigate to Frontend Directory

```bash
cd frontend
```

#### Install Node Dependencies

```bash
npm install
```

This installs:
- React 18
- Vite (build tool)
- Tailwind CSS (styling)
- Framer Motion (animations)
- Axios (HTTP client)
- and more...

**Note**: This may take 2-5 minutes.

**Troubleshooting**: If you get permission errors on macOS/Linux:

```bash
sudo npm install
```

### Step 8: Verify Frontend Setup

```bash
npm run dev
```

You should see:

```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

Press `Ctrl+C` to stop.

## ▶️ Running the Application

### Development Mode (Recommended for Testing)

You need **TWO terminals**.

#### Terminal 1: Backend

```bash
# From project root
# Activate virtual environment if not already active
# On Windows: venv\Scripts\activate
# On macOS/Linux: source venv/bin/activate

python app.py
```

Keep this running. You should see:

```
 * Running on http://127.0.0.1:5000
```

#### Terminal 2: Frontend

```bash
# From project root
cd frontend
npm run dev
```

Keep this running. You should see:

```
➜  Local:   http://localhost:3000/
```

#### Access the Application

Open your browser and go to: **http://localhost:3000**

### Production Mode

If you want to build for production:

#### 1. Build Frontend

```bash
cd frontend
npm run build
```

This creates optimized files in `frontend/dist/`

#### 2. Run Backend

The Flask app will automatically serve the built React app:

```bash
python app.py
```

Access at: **http://127.0.0.1:5000**

## 🧪 Testing the Installation

### Backend API Test

With the backend running, open another terminal:

```bash
curl -X POST http://127.0.0.1:5000/check \
  -H "Content-Type: application/json" \
  -d '{"inputSummary":"A mobile app for tourism with GPS tracking and AI chatbot"}'
```

Or visit in browser: http://127.0.0.1:5000/api/projects

### Frontend Test

1. Go to http://localhost:3000
2. You should see a beautiful purple/pink gradient header
3. Paste this test summary:

```
TourEase is a mobile application for discovering verified tours with GPS tracking,
AI chatbot, and secure payments in Pakistan.
```

4. Click "Analyze Relevancy"
5. You should see 1-2 matching projects with scores

## 🐛 Common Issues and Solutions

### Issue 1: "Module not found" errors

**Solution:**

```bash
pip install -r requirements.txt --force-reinstall
```

### Issue 2: spaCy model not found

**Solution:**

```bash
python -m spacy download en_core_web_sm
```

Verify installation:

```bash
python -c "import spacy; nlp = spacy.load('en_core_web_sm'); print('OK')"
```

### Issue 3: Port already in use

**Backend (Port 5000):**

Edit `app.py` line 517:

```python
app.run(host="127.0.0.1", port=5001, debug=True)  # Change to 5001
```

Also update `frontend/vite.config.js`:

```javascript
target: 'http://127.0.0.1:5001',  // Match new port
```

**Frontend (Port 3000):**

Vite will automatically suggest next available port (3001, 3002, etc.)

### Issue 4: CORS errors in browser

Make sure `flask-cors` is installed:

```bash
pip install flask-cors
```

Verify in `app.py`:

```python
from flask_cors import CORS
CORS(app)
```

### Issue 5: npm install fails

Clear npm cache:

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue 6: Virtual environment activation doesn't work

**Windows PowerShell:**

If you get execution policy error:

```bash
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then retry activation.

**Alternative (without venv):**

You can install globally, but not recommended:

```bash
pip install -r requirements.txt
```

### Issue 7: Torch/PyTorch installation takes forever

For CPU-only (faster installation):

```bash
pip install torch --index-url https://download.pytorch.org/whl/cpu
```

### Issue 8: Frontend shows blank page

Check browser console (F12). Common fixes:

1. **API not running**: Start backend server
2. **Wrong API URL**: Check `frontend/src/services/api.js`
3. **Build cache**: Clear browser cache and refresh

## 📊 Performance Optimization

### Backend Optimization

For faster SBERT loading, set environment variable:

```bash
# Windows
set TRANSFORMERS_CACHE=./cache

# macOS/Linux
export TRANSFORMERS_CACHE=./cache
```

### Frontend Optimization

Production build is already optimized, but for dev mode:

```bash
# In vite.config.js, adjust:
server: {
  hmr: {
    overlay: false  # Disable error overlay
  }
}
```

## 🔒 Security Notes

### Development vs Production

- **Development**: Uses Flask debug mode (NOT for production)
- **Production**: Use a proper WSGI server

For production deployment:

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Environment Variables

Create `.env` file for sensitive config:

```bash
# .env
FLASK_SECRET_KEY=your-secret-key
API_BASE_URL=http://your-domain.com
```

## 📚 Additional Resources

### Learning Resources
- [Flask Documentation](https://flask.palletsprojects.com/)
- [React Documentation](https://react.dev/)
- [SBERT Documentation](https://www.sbert.net/)
- [spaCy Documentation](https://spacy.io/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

### Useful Commands

```bash
# Backend
pip list                    # List installed packages
pip freeze > requirements.txt  # Update requirements
python -m flask --help     # Flask CLI help

# Frontend
npm list                   # List installed packages
npm outdated              # Check for updates
npm run build             # Production build
npm run preview           # Preview production build

# Both
deactivate                # Deactivate Python venv
```

## 🎯 Next Steps

1. ✅ Verify both servers are running
2. ✅ Test with sample input
3. ✅ Explore the detailed analysis
4. ✅ Try different project summaries
5. ✅ Customize the project database (edit `app.py`)
6. ✅ Adjust scoring weights if needed
7. ✅ Customize the UI colors/theme

## 💡 Tips for Best Results

### Writing Good Project Summaries

Include these elements:
1. **Problem statement** (what issue you're solving)
2. **Solution approach** (how you solve it)
3. **Key technologies** (specific tools/frameworks)
4. **Target users** (who benefits)
5. **Unique features** (what makes it special)

### Example of Good Summary

```
HealthTracker is a mobile health monitoring app that helps patients 
track their vitals and medications. It uses AI to provide personalized 
health recommendations and sends alerts for medication reminders. 
Built with React Native, TensorFlow, and Firebase, it serves elderly 
patients and chronic disease management. The app features real-time 
vital monitoring through wearable device integration and emergency 
contact notifications.
```

## 🆘 Getting Help

If you're still stuck:

1. Check error messages carefully
2. Search the error on Google
3. Review the troubleshooting section
4. Ensure all prerequisites are correctly installed
5. Try reinstalling dependencies

## ✅ Verification Checklist

Before running, make sure:

- [ ] Python 3.8+ is installed
- [ ] Node.js 16+ is installed
- [ ] All Python packages installed (`pip list`)
- [ ] spaCy model downloaded (`python -m spacy download en_core_web_sm`)
- [ ] All Node packages installed (`npm list` in frontend/)
- [ ] No port conflicts (5000, 3000)
- [ ] Virtual environment activated (if using)
- [ ] Both terminal windows ready

## 🎉 Success!

If everything is working, you should see:

- ✅ Backend: `Running on http://127.0.0.1:5000`
- ✅ Frontend: `Local: http://localhost:3000/`
- ✅ Beautiful UI with gradient header
- ✅ Analysis returns relevant matches
- ✅ Detailed results with scores and explanations

**Congratulations! Your FYP Relevancy Checker is ready to use! 🚀**

---

**Need more help?** Re-read the README.md for usage instructions and project details.

