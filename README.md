
METERLINE - LLM COST OPTIMIZER

PROJECT OVERVIEW

Meterline is a web-based application designed to analyze, compare, and optimize the estimated costs of different Large Language Models (LLMs).

The application helps users understand AI workload costs and compare different AI models based on their requirements.

PROJECT FEATURES

Multiple workload management

AI model cost comparison

Estimated cost analysis

Workload validation

Cache and batch optimization estimates

Workload history tracking

PDF report generation

Shareable public reports

SQLite database integration

Responsive user interface

TECHNOLOGIES USED

Frontend: HTML5, CSS3, JavaScript

Backend: Node.js, Express.js

Database: SQLite

Libraries: jsPDF, dotenv, cors

SUPPORTED AI PROVIDERS

OpenAI

Anthropic

Google

Mistral

DeepSeek

Groq

Note: Model prices are configured sample rates and are not live verified provider prices.

PROJECT STRUCTURE

index.html

style.css

script.js

server.js

database.js

workloads.db

report.html

README.md

package.json

package-lock.json

INSTALLATION AND SETUP

Step 1: Open the project folder.

Step 2: Install dependencies.

npm install

Step 3: Start the server.

node server.js

Step 4: Open the application in your browser.

http://localhost:3000

API ENDPOINTS

GET /api/health - Check backend status

GET /api/test - Test API

POST /api/validate-workload - Validate workload

POST /api/workloads - Save workload

GET /api/workloads - Get workload history

POST /api/leads - Save lead information

POST /api/reports - Create shareable report

GET /api/reports/:publicId - View shared report

DATABASE

Meterline uses SQLite to store workload information, lead information, and shared report data.

FUTURE ENHANCEMENTS

Live AI provider pricing integration

Advanced cost optimization recommendations

More AI model support

User authentication

Detailed analytics dashboard

AUTHOR

Developed by Pragati Tripathi , an AI-focused software development project.

LICENSE

This project is developed for educational and demonstration purposes.
