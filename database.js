
const { DatabaseSync } = require("node:sqlite");
const path = require("path");

const db = new DatabaseSync(
  path.join(__dirname, "workloads.db")
);
db.exec(`
  CREATE TABLE IF NOT EXISTS workloads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workloadName TEXT NOT NULL,
    provider TEXT NOT NULL,
    requests INTEGER NOT NULL,
    inputTokens INTEGER NOT NULL,
    outputTokens INTEGER NOT NULL,
    taskType TEXT NOT NULL,
    quality TEXT NOT NULL,
    cacheShare REAL NOT NULL,
    batchShare REAL NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);
db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    company TEXT,
    role TEXT,
    spendBand TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);
db.exec(`
  CREATE TABLE IF NOT EXISTS shared_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    publicId TEXT NOT NULL UNIQUE,
    reportData TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log("Database connected successfully!");
console.log("Workloads, leads and reports tables are ready!");

module.exports = db;
