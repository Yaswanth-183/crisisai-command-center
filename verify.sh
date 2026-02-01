#!/bin/bash

# CrisisAI Command Center - Verification Script

echo "🔍 CrisisAI Command Center - Project Verification"
echo "=================================================="
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
passed=0
failed=0

# Function to check file existence
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
        ((passed++))
    else
        echo -e "${RED}✗${NC} $1 (MISSING)"
        ((failed++))
    fi
}

# Function to check directory
check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1/"
        ((passed++))
    else
        echo -e "${RED}✗${NC} $1/ (MISSING)"
        ((failed++))
    fi
}

echo "📁 Checking Project Structure..."
echo ""

# Root files
check_file "README.md"
check_file "QUICKSTART.md"
check_file "LICENSE"
check_file "Dockerfile"
check_file "docker-compose.yml"
check_file "start.sh"
check_file "start.bat"

echo ""
echo "🔧 Checking Backend Files..."
echo ""

check_dir "backend"
check_file "backend/main.py"
check_file "backend/requirements.txt"
check_file "backend/.env.example"
check_file "backend/.env"

check_dir "backend/crisisai_app"
check_file "backend/crisisai_app/config.py"
check_file "backend/crisisai_app/websocket_manager.py"

check_dir "backend/crisisai_app/db"
check_file "backend/crisisai_app/db/database.py"
check_file "backend/crisisai_app/db/models.py"

check_dir "backend/crisisai_app/ingestion"
check_file "backend/crisisai_app/ingestion/social.py"
check_file "backend/crisisai_app/ingestion/news.py"
check_file "backend/crisisai_app/ingestion/weather.py"

check_dir "backend/crisisai_app/analysis"
check_file "backend/crisisai_app/analysis/misinformation.py"
check_file "backend/crisisai_app/analysis/severity.py"

check_dir "backend/crisisai_app/genai"
check_file "backend/crisisai_app/genai/explainer.py"
check_file "backend/crisisai_app/genai/summarizer.py"

check_dir "backend/crisisai_app/core"
check_file "backend/crisisai_app/core/orchestrator.py"

echo ""
echo "🎨 Checking Frontend Files..."
echo ""

check_dir "frontend"
check_file "frontend/index.html"
check_file "frontend/style.css"
check_file "frontend/app.js"

echo ""
echo "📚 Checking Documentation..."
echo ""

check_dir "docs"
check_file "docs/ARCHITECTURE.md"
check_file "docs/PROJECT_SUMMARY.md"

echo ""
echo "=================================================="
echo ""
echo -e "Results: ${GREEN}${passed} passed${NC}, ${RED}${failed} failed${NC}"
echo ""

if [ $failed -eq 0 ]; then
    echo -e "${GREEN}✅ All files present! Project is complete.${NC}"
    echo ""
    echo "🚀 Next Steps:"
    echo "   1. Run: ./start.sh"
    echo "   2. Open: http://localhost:8080"
    echo "   3. Enjoy the crisis monitoring!"
    exit 0
else
    echo -e "${RED}❌ Some files are missing. Please check the project structure.${NC}"
    exit 1
fi
