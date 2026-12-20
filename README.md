METERLINE – LLM COST OPTIMIZER

PROJECT OVERVIEW

Meterline is a web-based LLM Cost Optimizer designed to analyze, compare, and optimize estimated Large Language Model API costs.

It helps developers, startups, and businesses understand AI workload costs and explore potential cost-saving opportunities.

LIVE APPLICATION

https://meterline-llm-cost-optimizer.onrender.com/

GITHUB REPOSITORY

https://github.com/pragatitripathi0008-art/meterline-llm-cost-optimizer

PROJECT FEATURES

1. Multiple workload management
2. AI model cost comparison
3. Estimated monthly cost analysis
4. Workload input validation
5. Cache and batch optimization estimates
6. Workload history tracking
7. PDF report generation
8. Shareable public reports
9. SQLite database integration
10. Responsive user interface
11. Backend API integration

SUPPORTED AI PROVIDERS

1. OpenAI
2. Anthropic
3. Google
4. Mistral
5. DeepSeek
6. Groq

PRICING DISCLAIMER

Model prices are configured sample rates and are not live-verified provider prices. Actual API costs may vary.

TECHNOLOGIES USED

Frontend: HTML5, CSS3, JavaScript

Backend: Node.js, Express.js

Database: SQLite

Libraries: jsPDF, dotenv, cors

Runtime: Node.js 24

PROJECT STRUCTURE

index.html

style.css

script.js

server.js

database.js

report.html

README.md

package.json

package-lock.json

.gitignore

INSTALLATION AND SETUP

Step 1: Clone the repository.

git clone https://github.com/pragatitripathi0008-art/meterline-llm-cost-optimizer.git

Step 2: Open the project directory.

cd meterline-llm-cost-optimizer

Step 3: Install dependencies.

npm install

Step 4: Start the application.

npm start

Step 5: Open the application in your browser.

http://localhost:3000

API ENDPOINTS

GET /api/health - Check backend status

GET /api/test - Test API

POST /api/validate-workload - Validate workload

POST /api/workloads - Save workload

GET /api/workloads - Retrieve workload history

POST /api/leads - Save lead information

POST /api/reports - Create shareable report

GET /api/reports/:publicId - Retrieve shared report

DATABASE

Meterline uses SQLite to store workload information, lead information, and shareable report data.

The database is managed through the Node.js backend.

DEPLOYMENT

Platform: Render

Live URL: https://meterline-llm-cost-optimizer.onrender.com/

Build Command: npm install

Start Command: npm start

KEY TECHNICAL DECISIONS

1. Vanilla JavaScript was selected to keep the frontend lightweight.
2. Node.js and Express.js were used for backend API development.
3. SQLite was selected for lightweight database storage.
4. Cost calculations use configured pricing data and deterministic logic.
5. PDF reports make analysis results easier to share.

KNOWN LIMITATIONS

1. Provider prices are configured sample rates.
2. Live provider pricing synchronization is not implemented.
3. Optimization estimates depend on configured assumptions.
4. AI-powered natural-language workload intake is not implemented.

FUTURE ENHANCEMENTS

1. Live AI provider pricing integration
2. Advanced optimization recommendations
3. Additional AI model support
4. User authentication
5. Detailed analytics dashboard
6. Automated pricing updates

SCREENSHOTS

Add three actual application screenshots covering the dashboard, analysis results, and generated report.

DEMO VIDEO

Add the actual project demonstration video link here.

AUTHOR

Pragati Tripathi

Developed as an AI-focused software development project.

LICENSE

This project is developed for educational and demonstration purposes.