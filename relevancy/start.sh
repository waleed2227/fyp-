#!/bin/bash

echo "========================================"
echo "FYP Relevancy Checker - Quick Start"
echo "========================================"
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo ""
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate
echo ""

# Check if dependencies are installed
echo "Checking Python dependencies..."
if ! pip show flask > /dev/null 2>&1; then
    echo "Installing Python dependencies..."
    pip install -r requirements.txt
    echo ""
    echo "Downloading spaCy model..."
    python -m spacy download en_core_web_sm
    echo ""
fi

# Check if frontend dependencies are installed
if [ ! -d "frontend/node_modules" ]; then
    echo "Installing frontend dependencies..."
    cd frontend
    npm install
    cd ..
    echo ""
fi

echo "========================================"
echo "Starting Backend Server..."
echo "========================================"
echo "Backend will run on: http://127.0.0.1:5000"
echo ""
echo "To start the frontend, open another terminal and run:"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo "========================================"
echo ""

# Start the Flask backend
python app.py

