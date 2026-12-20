METERLINE – SYSTEM ARCHITECTURE

1. PROJECT OVERVIEW

Meterline is a web-based LLM Cost Optimizer designed to analyze workload costs and explore potential cost-saving opportunities.

The application follows a client-server architecture using HTML, CSS, JavaScript, Node.js, Express.js, and SQLite.

2. SYSTEM ARCHITECTURE

The application consists of three main layers.

Frontend Layer:
HTML, CSS, and JavaScript handle the user interface and user interactions.

Backend Layer:
Node.js and Express.js handle API requests, workload validation, cost processing, and database communication.

Database Layer:
SQLite stores workload information, lead information, and shareable report data.

3. SYSTEM FLOW

The application follows this sequence:

1. User enters workload details.
2. Frontend collects and validates the input.
3. Frontend sends an API request to the Express.js backend.
4. Backend processes the workload information.
5. Cost calculation logic estimates workload expenses.
6. Backend communicates with the SQLite database when data needs to be stored or retrieved.
7. Backend sends the response to the frontend.
8. Frontend displays the analysis results.
9. User can generate a PDF report or create a shareable report.

4. TECHNOLOGY SELECTION

HTML, CSS, and JavaScript:
Used to build the responsive frontend without requiring a frontend framework.

Node.js:
Used to execute JavaScript on the server.

Express.js:
Used to create REST API endpoints and handle HTTP requests.

SQLite:
Used for lightweight relational database storage.

JavaScript was selected instead of TypeScript to keep the implementation simple and suitable for the project's current scope.

5. COST CALCULATION APPROACH

The application uses configured sample model prices and workload token estimates.

Cost calculations use deterministic application logic rather than AI-generated calculations.

Caching and batch optimization estimates use configured assumptions.

All displayed savings are estimates, not guaranteed production savings.

6. COST AND LATENCY CONSIDERATIONS

Cost:
The application uses a lightweight Node.js backend and SQLite database.

Actual hosting costs depend on traffic, resource usage, and the hosting plan.

Latency:
Response time depends on server availability, database operations, and network conditions.

Formal production latency benchmarks have not been completed.

7. SCALABILITY: 10,000 REPORTS PER DAY

For handling 10,000 reports per day, the following improvements would be considered:

1. Migrate from local SQLite to a managed database such as PostgreSQL.
2. Introduce background jobs for report generation.
3. Use object storage for generated PDF files.
4. Add caching for frequently accessed information.
5. Implement API rate limiting.
6. Optimize database queries.
7. Scale backend instances horizontally.
8. Add monitoring and error tracking.

These are proposed future improvements, not currently implemented features.

8. SECURITY CONSIDERATIONS

1. Validate user inputs on the backend.
2. Store sensitive configuration in environment variables.
3. Avoid committing database files and secrets to GitHub.
4. Apply rate limiting to public endpoints.
5. Avoid exposing private information in public reports.

9. CURRENT LIMITATIONS

1. Model pricing uses configured sample rates.
2. Live provider pricing synchronization is not implemented.
3. AI-powered natural-language workload intake is not implemented.
4. Production-scale load testing has not been completed.

10. CONCLUSION

Meterline provides a foundation for analyzing estimated LLM workload costs through a simple and modular architecture.

Future improvements can introduce live pricing integrations, advanced optimization, and scalable infrastructure.