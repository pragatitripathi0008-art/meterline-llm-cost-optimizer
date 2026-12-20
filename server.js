
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const path = require("path");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json({ limit: "20kb" }));
app.use(express.static(__dirname));



const providers = [
  "OpenAI",
  "Anthropic",
  "Google",
  "Mistral",
  "DeepSeek",
  "Groq"
];

const taskTypes = [
  "chat",
  "coding",
  "summarization",
  "classification",
  "extraction"
];

const qualities = ["high", "balanced", "basic"];


const requestCounts = new Map();

function rateLimit(maxRequests, windowMs = 60 * 1000) {
  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress;
    const now = Date.now();

    let record = requestCounts.get(ip);

    if (!record || now - record.startTime >= windowMs) {
      record = {
        count: 0,
        startTime: now
      };
    }

    record.count++;
    requestCounts.set(ip, record);

    if (record.count > maxRequests) {
      return res.status(429).json({
        success: false,
        message: "Too many requests. Please try again later."
      });
    }

    next();
  };
}


function validateWorkload(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }

  const {
    workloadName,
    provider,
    requests,
    inputTokens,
    outputTokens,
    taskType,
    quality,
    cacheShare,
    batchShare
  } = data;

  return (
    typeof workloadName === "string" &&
    workloadName.trim().length > 0 &&
    workloadName.length <= 100 &&
    providers.includes(provider) &&
    Number.isSafeInteger(requests) &&
    Number.isSafeInteger(inputTokens) &&
    Number.isSafeInteger(outputTokens) &&
    requests > 0 &&
    inputTokens > 0 &&
    outputTokens > 0 &&
    taskTypes.includes(taskType) &&
    qualities.includes(quality) &&
    Number.isFinite(cacheShare) &&
    Number.isFinite(batchShare) &&
    cacheShare >= 0 &&
    cacheShare <= 100 &&
    batchShare >= 0 &&
    batchShare <= 100
  );
}



app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Meterline backend is running!"
  });
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Test route working!"
  });
});


app.post("/api/validate-workload", (req, res) => {
  if (!validateWorkload(req.body)) {
    return res.status(400).json({
      success: false,
      message: "Invalid workload details."
    });
  }

  res.json({
    success: true,
    message: "Workload validated successfully.",
    workload: {
      ...req.body,
      workloadName: req.body.workloadName.trim()
    }
  });
});


app.post("/api/workloads", (req, res) => {
  if (!validateWorkload(req.body)) {
    return res.status(400).json({
      success: false,
      message: "Invalid workload details."
    });
  }

  try {
    const {
      workloadName,
      provider,
      requests,
      inputTokens,
      outputTokens,
      taskType,
      quality,
      cacheShare,
      batchShare
    } = req.body;

    const statement = db.prepare(`
      INSERT INTO workloads (
        workloadName,
        provider,
        requests,
        inputTokens,
        outputTokens,
        taskType,
        quality,
        cacheShare,
        batchShare
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = statement.run(
      workloadName.trim(),
      provider,
      requests,
      inputTokens,
      outputTokens,
      taskType,
      quality,
      cacheShare,
      batchShare
    );

    res.status(201).json({
      success: true,
      message: "Workload saved successfully!",
      workloadId: Number(result.lastInsertRowid)
    });

  } catch (error) {
    console.error("Save workload error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to save workload."
    });
  }
});

app.get("/api/workloads", (req, res) => {
  try {
    const workloads = db.prepare(`
      SELECT * FROM workloads
      ORDER BY id DESC
    `).all();

    res.json({
      success: true,
      count: workloads.length,
      workloads
    });

  } catch (error) {
    console.error("Fetch workload error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch workload history."
    });
  }
});

app.post("/api/leads", rateLimit(5), (req, res) => {
  try {
    const {
      email,
      company = "",
      role = "",
      spendBand = ""
    } = req.body || {};

    if (
      typeof email !== "string" ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    const optionalFields = [company, role, spendBand];

    if (
      optionalFields.some(
        value => typeof value !== "string" || value.length > 100
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead details."
      });
    }

    const statement = db.prepare(`
      INSERT INTO leads (email, company, role, spendBand)
      VALUES (?, ?, ?, ?)
    `);

    const result = statement.run(
      email.trim(),
      company.trim(),
      role.trim(),
      spendBand.trim()
    );

    res.status(201).json({
      success: true,
      message: "Thank you! Your details have been saved.",
      leadId: Number(result.lastInsertRowid)
    });

  } catch (error) {
    console.error("Lead save error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to save your details."
    });
  }
});

app.post("/api/reports", rateLimit(10), (req, res) => {
  try {
    const reportData = req.body?.reportData;

    if (
      !reportData ||
      typeof reportData !== "object" ||
      Array.isArray(reportData)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid report data."
      });
    }

    const allowedFields = [
      "workloadName",
      "provider",
      "requests",
      "inputTokens",
      "outputTokens",
      "taskType",
      "quality",
      "modelName",
      "originalMonthlyCost",
      "optimizedMonthlyCost",
      "monthlySavings",
      "annualSavings"
    ];

    const safeReport = {};

    for (const field of allowedFields) {
      const value = reportData[field];

      if (
        typeof value === "string" &&
        value.length <= 200
      ) {
        safeReport[field] = value;
      } else if (
        typeof value === "number" &&
        Number.isFinite(value)
      ) {
        safeReport[field] = value;
      }
    }

    if (Object.keys(safeReport).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid report details were provided."
      });
    }

    const publicId = crypto.randomUUID();

    db.prepare(`
      INSERT INTO shared_reports (publicId, reportData)
      VALUES (?, ?)
    `).run(
      publicId,
      JSON.stringify(safeReport)
    );

    res.status(201).json({
      success: true,
      message: "Report created successfully!",
      publicId,
      shareUrl: `/report.html?id=${publicId}`
    });

  } catch (error) {
    console.error("Report creation error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to create report."
    });
  }
});


app.get("/api/reports/:publicId", (req, res) => {
  try {
    const publicId = req.params.publicId;

    const report = db.prepare(`
      SELECT reportData, createdAt
      FROM shared_reports
      WHERE publicId = ?
    `).get(publicId);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found."
      });
    }

    res.json({
      success: true,
      report: JSON.parse(report.reportData),
      createdAt: report.createdAt
    });

  } catch (error) {
    console.error("Report fetch error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch report."
    });
  }
});

app.use((err, req, res, next) => {
  console.error("Server error:", err.message);

  res.status(500).json({
    success: false,
    message: "Internal server error."
  });
});
app.listen(PORT, () => {
  console.log("----------------------------------");
  console.log("Meterline LLM Cost Optimizer");
  console.log(`Server running at http://localhost:${PORT}`);
  console.log("----------------------------------");
});
