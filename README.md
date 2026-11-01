# 🚨 CrisisAI Command Center
### AI-Powered Misinformation Detection & Real-Time Crisis Monitoring Platform

## 📌 Overview

CrisisAI Command Center is an AI-powered platform designed to identify potentially misleading information, analyse emerging crisis-related content, and provide real-time insights through an interactive monitoring dashboard.

During rapidly evolving situations such as natural disasters, public emergencies, and major breaking news events, misinformation can spread faster than verified information. This creates challenges for individuals and organisations trying to distinguish credible updates from misleading claims.

CrisisAI addresses this challenge by combining Large Language Models (LLMs), external news sources, backend processing, and real-time communication to assist in analysing information and monitoring potential misinformation.

The platform integrates Google Gemini AI for intelligent content analysis and provides an interactive dashboard that presents analysis results as they become available.

## 🎯 Problem Statement

During crisis situations, large volumes of information circulate across digital platforms. Some reports may be incomplete, misleading, outdated, or unverified.

Traditional manual verification is time-consuming and difficult to scale.

CrisisAI aims to simplify this process by providing an AI-assisted environment that can:

- Analyse incoming information using AI.
- Identify potentially misleading or suspicious claims.
- Support analysis with information from external news sources.
- Prioritise potentially critical information.
- Deliver analysis results through a real-time dashboard.

## ✨ Key Features

### 1. AI-Powered Content Analysis
- Integrates Google Gemini API for natural language understanding.
- Analyses submitted information and generates contextual assessments.
- Identifies potentially misleading claims and suspicious information.
- Provides AI-generated explanations to help users understand the analysis.

### 2. External News Integration
- Integrates NewsAPI and The Guardian API to retrieve relevant news information.
- Provides additional context from external news sources.
- Supports cross-referencing of information during analysis.

### 3. Real-Time Monitoring Dashboard
- Interactive dashboard developed using React.
- Displays incoming information and corresponding analysis results.
- Uses WebSocket communication to receive updates without repeatedly refreshing the page.
- Provides a centralised interface for monitoring information.

### 4. Backend Processing
- Built using Python and FastAPI.
- Handles incoming requests and coordinates AI-based analysis.
- Manages communication between the frontend, external APIs, and AI services.
- Uses WebSockets for real-time data delivery.

### 5. Data Management
- Uses a database to maintain application data and analysis records.
- Supports persistent storage of relevant information and results.

## 🏗️ System Architecture

The application follows a frontend-backend architecture with AI-powered analysis and real-time communication.

```text
             USER / INFORMATION INPUT
                       |
                       v
              REACT FRONTEND
                       |
                       v
               FASTAPI BACKEND
                       |
             +---------+---------+
             |                   |
             v                   v
        GOOGLE GEMINI       NEWS SOURCES
             |              /          \
             |          NewsAPI     Guardian API
             |              \          /
             +---------------+---------+
                             |
                             v
                    ANALYSIS RESULTS
                             |
                             v
                      DATABASE
                             |
                             v
                    WEBSOCKET SERVER
                             |
                             v
                  REAL-TIME DASHBOARD
```

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Artificial Intelligence | Google Gemini API |
| External Data Sources | NewsAPI, The Guardian API |
| Real-Time Communication | WebSockets |
| Database | SQLite / MySQL |
| Development Tools | Git, GitHub, VS Code |

## 🔄 Application Workflow

1. **Information Input:** Information is submitted to the platform for analysis.
2. **Backend Processing:** FastAPI receives the input and coordinates the analysis workflow.
3. **AI Analysis:** Google Gemini processes the content and generates an assessment.
4. **External Context:** Relevant information can be retrieved from integrated news sources to provide additional context.
5. **Result Processing:** The backend processes the analysis and prepares the results for presentation.
6. **Data Storage:** Relevant application records and analysis results are maintained in the database.
7. **Real-Time Updates:** WebSockets transmit available results to the React dashboard.
8. **Dashboard Visualisation:** Users can view the analysis and monitor information through a centralised interface.

## 🧠 Key Engineering Decisions

### 1. AI-Assisted Analysis Instead of Basic Keyword Matching

Instead of relying exclusively on predefined keywords or simple text-matching rules, I integrated Google Gemini to understand the context and meaning of submitted information.

This enables more contextual analysis of natural language content.

### 2. External Information Sources for Additional Context

AI-generated assessments should not be treated as unquestionable facts. Integrating external news sources provides additional information that can support the analysis and help users evaluate the available context.

### 3. WebSockets Instead of Continuous HTTP Polling

Traditional HTTP polling requires the frontend to repeatedly request updates from the backend.

I chose WebSockets to enable persistent, bidirectional communication, allowing the backend to push available analysis updates to the dashboard without unnecessary repeated requests.

## 📂 Project Structure

```text
CrisisAI-Command-Center/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── main.py
│   ├── routes/
│   ├── services/
│   ├── ai/
│   ├── database/
│   ├── websocket/
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

*Note: The structure above illustrates the logical organisation. Adjust the folder names to match your actual repository.*

## ⚙️ Installation and Setup

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git
- Google Gemini API Key
- NewsAPI API Key
- The Guardian API Key

### 1. Clone the Repository

```bash
git clone https://github.com/Yaswanth-183/crisisai-command-center
cd CrisisAI-Command-Center
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate the virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the API keys using environment variables in a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
NEWS_API_KEY=your_newsapi_key
GUARDIAN_API_KEY=your_guardian_api_key
```

Start the backend:

```bash
uvicorn main:app --reload
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local development URL displayed by Vite in your terminal.

## 🔐 Security Considerations

- API keys should be stored in environment variables.
- Sensitive credentials should never be committed to GitHub.
- AI-generated assessments should be treated as decision-support information rather than definitive proof.
- External information should be evaluated based on its source and context.

## 🚀 Future Enhancements

- Integration with additional verified information sources.
- Advanced claim-level verification and source credibility analysis.
- Multilingual misinformation detection.
- Improved anomaly and trend detection for emerging crisis situations.
- Historical analytics and misinformation trend visualisation.
- Human-in-the-loop verification for high-impact decisions.
- Scalable deployment using cloud infrastructure.

## 🎓 Project Information

**Project:** CrisisAI Command Center – AI-Powered Misinformation Detection

**Domain:** Artificial Intelligence | Full Stack Development | Real-Time Systems

**Team Size:** 2

**Development Period:** October – November 2025

**Objective:** To develop an AI-assisted platform that analyses potentially misleading information and supports real-time crisis monitoring through intelligent content analysis and interactive visualisation.

## 👨‍💻 Contributions

The project involved integrating multiple technologies into a unified application, including:

- Developing the interactive frontend using React and Tailwind CSS.
- Building backend APIs using Python and FastAPI.
- Integrating Google Gemini for AI-powered content analysis.
- Connecting external news APIs for additional information.
- Implementing WebSocket-based real-time communication.
- Integrating database support for application data.

## ⚠️ Disclaimer

CrisisAI is an experimental AI-assisted information analysis platform. AI-generated assessments may contain inaccuracies and should not be considered definitive fact-checking results. Users should independently verify critical information using reliable sources.

---

**Built to explore how AI, real-time systems, and external information sources can work together to support more informed decision-making during critical situations.**
