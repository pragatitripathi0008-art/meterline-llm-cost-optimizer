
"use strict";

const form = document.getElementById("workloadForm");
const workloadList = document.getElementById("workloadList");
const addWorkloadButton = document.getElementById("addWorkload");
const resultContainer = document.getElementById("result");
const historyContainer = document.getElementById("historyContainer");
const refreshHistoryButton = document.getElementById("refreshHistory");
const downloadPDFButton = document.getElementById("downloadPDF");
const shareReportButton = document.getElementById("shareReport");
const statusMessage = document.getElementById("statusMessage");
const shareMessage = document.getElementById("shareMessage");
const analyzeButton = document.getElementById("analyzeButton");

const models = [
  { name: "GPT-4o", provider: "OpenAI", inputPrice: 2.50, outputPrice: 10, quality: "high" },
  { name: "GPT-4o mini", provider: "OpenAI", inputPrice: 0.15, outputPrice: 0.60, quality: "basic" },
  { name: "Claude 3.5 Sonnet", provider: "Anthropic", inputPrice: 3, outputPrice: 15, quality: "high" },
  { name: "Claude 3 Haiku", provider: "Anthropic", inputPrice: 0.25, outputPrice: 1.25, quality: "basic" },
  { name: "Gemini 1.5 Pro", provider: "Google", inputPrice: 1.25, outputPrice: 5, quality: "high" },
  { name: "Gemini 1.5 Flash", provider: "Google", inputPrice: 0.075, outputPrice: 0.30, quality: "basic" },
  { name: "Mistral Large", provider: "Mistral", inputPrice: 2, outputPrice: 6, quality: "high" },
  { name: "Mistral Small", provider: "Mistral", inputPrice: 0.20, outputPrice: 0.60, quality: "basic" },
  { name: "DeepSeek Chat", provider: "DeepSeek", inputPrice: 0.27, outputPrice: 1.10, quality: "balanced" },
  { name: "Llama 3.3 70B", provider: "Groq", inputPrice: 0.59, outputPrice: 0.79, quality: "balanced" }
];

let latestResults = [];

function money(value) {
  return "$" + Number(value).toFixed(4);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
}

function getWorkloadData(card) {
  const read = field => card.querySelector(`[data-field="${field}"]`).value;

  return {
    workloadName: read("workloadName").trim(),
    provider: read("provider"),
    requests: Number(read("requests")),
    inputTokens: Number(read("inputTokens")),
    outputTokens: Number(read("outputTokens")),
    taskType: read("taskType"),
    quality: read("quality"),
    cacheShare: Number(read("cacheShare")),
    batchShare: Number(read("batchShare"))
  };
}

function validateLocally(data) {
  if (!data.workloadName || data.workloadName.length > 100) {
    throw new Error("Enter a valid workload name.");
  }

  if (!data.provider || !data.taskType || !data.quality) {
    throw new Error("Please select provider, task type and quality.");
  }

  for (const field of ["requests", "inputTokens", "outputTokens"]) {
    if (!Number.isSafeInteger(data[field]) || data[field] <= 0) {
      throw new Error("Requests and token values must be positive whole numbers.");
    }
  }

  if (
    !Number.isFinite(data.cacheShare) ||
    !Number.isFinite(data.batchShare) ||
    data.cacheShare < 0 ||
    data.cacheShare > 100 ||
    data.batchShare < 0 ||
    data.batchShare > 100
  ) {
    throw new Error("Cache and batch shares must be between 0 and 100.");
  }
}

function estimateCost(workload, model) {
  const totalInputTokens = workload.requests * workload.inputTokens;
  const totalOutputTokens = workload.requests * workload.outputTokens;

  const inputCost = totalInputTokens / 1000000 * model.inputPrice;
  const outputCost = totalOutputTokens / 1000000 * model.outputPrice;

  const originalCost = inputCost + outputCost;
  const cacheDiscount = inputCost * (workload.cacheShare / 100) * 0.5;
  const batchDiscount = (originalCost - cacheDiscount) *
    (workload.batchShare / 100) * 0.5;

  const optimizedCost = Math.max(0, originalCost - cacheDiscount - batchDiscount);

  return {
    originalCost,
    optimizedCost,
    savings: originalCost - optimizedCost
  };
}

function getModelResults(workload) {
  let availableModels = models.filter(model => {
    if (workload.quality === "high") return model.quality === "high";
    if (workload.quality === "balanced") return model.quality !== "basic";
    return true;
  });

  if (!availableModels.length) availableModels = models;

  return availableModels.map(model => ({
    ...model,
    ...estimateCost(workload, model)
  })).sort((a, b) => a.optimizedCost - b.optimizedCost);
}

function renderWorkloadResult(item, index) {
  const best = item.models[0];
  const baseline = item.models.find(model => model.provider === item.workload.provider) || item.models[item.models.length - 1];
  const savings = baseline.optimizedCost - best.optimizedCost;
  const percentage = baseline.optimizedCost > 0
    ? Math.max(0, savings / baseline.optimizedCost * 100)
    : 0;

  return `
    <article class="result-card">
      <div class="result-heading">
        <div>
          <p class="eyebrow">WORKLOAD ${index + 1}</p>
          <h3>${escapeHTML(item.workload.workloadName)}</h3>
          <p>${escapeHTML(item.workload.taskType)} · ${escapeHTML(item.workload.quality)} quality</p>
        </div>
        <span class="result-tag">Analyzed</span>
      </div>

      <div class="metrics-grid">
        <div class="metric">
          <span>Best Model</span>
          <strong>${escapeHTML(best.name)}</strong>
          <small>${escapeHTML(best.provider)}</small>
        </div>
        <div class="metric">
          <span>Estimated Monthly Cost</span>
          <strong>${money(best.optimizedCost)}</strong>
        </div>
        <div class="metric">
          <span>Potential Monthly Savings</span>
          <strong>${money(savings)}</strong>
        </div>
        <div class="metric">
          <span>Potential Savings</span>
          <strong>${percentage.toFixed(2)}%</strong>
        </div>
      </div>

      <h4>Model Cost Comparison</h4>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Model</th>
              <th>Provider</th>
              <th>Monthly Cost</th>
              <th>Estimated Savings</th>
            </tr>
          </thead>
          <tbody>
            ${item.models.map(model => `
              <tr class="${model.name === best.name ? "best-row" : ""}">
                <td>${escapeHTML(model.name)}</td>
                <td>${escapeHTML(model.provider)}</td>
                <td>${money(model.optimizedCost)}</td>
                <td>${money(baseline.optimizedCost - model.optimizedCost)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </article>
  `;
}

function renderAllResults() {
  if (!latestResults.length) {
    resultContainer.innerHTML = '<p class="empty-state">No analysis available yet.</p>';
    return;
  }

  const totalBestCost = latestResults.reduce((sum, item) => sum + item.models[0].optimizedCost, 0);
  const totalBaselineCost = latestResults.reduce((sum, item) => {
    const baseline = item.models.find(model => model.provider === item.workload.provider) ||
      item.models[item.models.length - 1];
    return sum + baseline.optimizedCost;
  }, 0);

  const totalSavings = Math.max(0, totalBaselineCost - totalBestCost);

  resultContainer.innerHTML = `
    <div class="summary-card">
      <div>
        <span>Total Workloads</span>
        <strong>${latestResults.length}</strong>
      </div>
      <div>
        <span>Optimized Monthly Cost</span>
        <strong>${money(totalBestCost)}</strong>
      </div>
      <div>
        <span>Estimated Monthly Savings</span>
        <strong>${money(totalSavings)}</strong>
      </div>
      <div>
        <span>Estimated Annual Savings</span>
        <strong>${money(totalSavings * 12)}</strong>
      </div>
    </div>
    ${latestResults.map(renderWorkloadResult).join("")}
    <p class="disclaimer">Estimates are based on configured sample model rates and assumed cache and batch discounts. Verify provider pricing before making purchasing decisions.</p>
  `;
}

function updateWorkloadNumbers() {
  const cards = [...workloadList.querySelectorAll("[data-workload]")];

  cards.forEach((card, index) => {
    card.querySelector("h3").textContent = `Workload ${index + 1}`;
    card.querySelector(".workload-number").textContent =
      String(index + 1).padStart(2, "0");
    card.querySelector(".remove-workload").hidden = cards.length === 1;
  });
}

function addWorkload() {
  const firstCard = workloadList.querySelector("[data-workload]");
  const newCard = firstCard.cloneNode(true);

  newCard.querySelectorAll("input").forEach(input => {
    input.value = input.dataset.field === "cacheShare" ? "20" :
      input.dataset.field === "batchShare" ? "10" : "";
  });

  newCard.querySelectorAll("select").forEach(select => {
    select.selectedIndex = 0;
  });

  newCard.querySelector(".remove-workload").hidden = false;
  workloadList.appendChild(newCard);
  updateWorkloadNumbers();
  newCard.scrollIntoView({ behavior: "smooth", block: "center" });
}

addWorkloadButton.addEventListener("click", addWorkload);

workloadList.addEventListener("click", event => {
  if (event.target.classList.contains("remove-workload")) {
    event.target.closest("[data-workload]").remove();
    updateWorkloadNumbers();
  }
});

async function saveWorkload(workload) {
  const validationResponse = await fetch("/api/validate-workload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(workload)
  });

  const validation = await validationResponse.json();

  if (!validationResponse.ok || !validation.success) {
    throw new Error(validation.message || "Workload validation failed.");
  }

  const saveResponse = await fetch("/api/workloads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(validation.workload)
  });

  const saved = await saveResponse.json();

  if (!saveResponse.ok || !saved.success) {
    throw new Error(saved.message || "Unable to save workload.");
  }

  return saved;
}

form.addEventListener("submit", async event => {
  event.preventDefault();

  const cards = [...workloadList.querySelectorAll("[data-workload]")];

  if (!cards.length) {
    showStatus("Please add at least one workload.", true);
    return;
  }

  analyzeButton.disabled = true;
  analyzeButton.textContent = "Analyzing...";
  showStatus("Analyzing and saving workloads...");
  shareMessage.textContent = "";

  try {
    const workloads = cards.map(getWorkloadData);
    workloads.forEach(validateLocally);

    const newResults = [];

    for (const workload of workloads) {
      const modelsForWorkload = getModelResults(workload);
      await saveWorkload(workload);

      newResults.push({
        workload,
        models: modelsForWorkload
      });
    }

    latestResults = newResults;
    renderAllResults();
    await loadWorkloadHistory();

    showStatus("All workloads analyzed and saved successfully.");
    document.getElementById("results").scrollIntoView({
      behavior: "smooth"
    });

  } catch (error) {
    showStatus(error.message || "Something went wrong.", true);
  } finally {
    analyzeButton.disabled = false;
    analyzeButton.textContent = "Analyze & Optimize";
  }
});

async function loadWorkloadHistory() {
  try {
    const response = await fetch("/api/workloads");
    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Unable to load history.");
    }

    if (!data.workloads.length) {
      historyContainer.innerHTML = '<p class="empty-state">No saved workloads yet.</p>';
      return;
    }

    historyContainer.innerHTML = `
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Provider</th>
              <th>Requests</th>
              <th>Task</th>
              <th>Quality</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            ${data.workloads.map(workload => `
              <tr>
                <td>${escapeHTML(workload.workloadName)}</td>
                <td>${escapeHTML(workload.provider)}</td>
                <td>${Number(workload.requests).toLocaleString()}</td>
                <td>${escapeHTML(workload.taskType)}</td>
                <td>${escapeHTML(workload.quality)}</td>
                <td>${escapeHTML(workload.createdAt || "")}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <p class="history-count">Total saved workloads: ${data.count}</p>
    `;

  } catch (error) {
    historyContainer.innerHTML =
      `<p class="error-text">${escapeHTML(error.message)}</p>`;
  }
}

refreshHistoryButton.addEventListener("click", loadWorkloadHistory);

downloadPDFButton.addEventListener("click", () => {
  if (!latestResults.length) {
    alert("Please analyze a workload before downloading the report.");
    return;
  }

  if (!window.jspdf || !window.jspdf.jsPDF) {
    alert("PDF library could not be loaded. Check your server and refresh the page.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();

  let y = 20;

  pdf.setFontSize(20);
  pdf.text("Meterline - LLM Cost Optimizer", 14, y);
  y += 12;

  pdf.setFontSize(10);
  pdf.text(`Generated: ${new Date().toLocaleString()}`, 14, y);
  y += 12;

  const totalCost = latestResults.reduce(
    (sum, item) => sum + item.models[0].optimizedCost, 0
  );

  const totalBaseline = latestResults.reduce((sum, item) => {
    const baseline = item.models.find(model =>
      model.provider === item.workload.provider
    ) || item.models[item.models.length - 1];

    return sum + baseline.optimizedCost;
  }, 0);

  pdf.text(`Number of workloads: ${latestResults.length}`, 14, y);
  y += 7;
  pdf.text(`Optimized monthly cost: ${money(totalCost)}`, 14, y);
  y += 7;
  pdf.text(`Estimated monthly savings: ${money(Math.max(0, totalBaseline - totalCost))}`, 14, y);
  y += 14;

  latestResults.forEach((item, index) => {
    if (y > 255) {
      pdf.addPage();
      y = 20;
    }

    const best = item.models[0];

    pdf.setFontSize(13);
    pdf.text(`${index + 1}. ${item.workload.workloadName}`, 14, y);
    y += 8;

    pdf.setFontSize(10);
    pdf.text(`Selected provider: ${item.workload.provider}`, 18, y);
    y += 6;
    pdf.text(`Recommended model: ${best.name} (${best.provider})`, 18, y);
    y += 6;
    pdf.text(`Estimated monthly cost: ${money(best.optimizedCost)}`, 18, y);
    y += 6;

    pdf.text("Model comparison:", 18, y);
    y += 6;

    item.models.slice(0, 5).forEach(model => {
      if (y > 275) {
        pdf.addPage();
        y = 20;
      }

      pdf.text(`${model.name} - ${money(model.optimizedCost)} per month`, 22, y);
      y += 6;
    });

    y += 8;
  });

  pdf.setFontSize(8);
  pdf.text(
    "Estimates use configured sample prices and assumptions. Verify current provider pricing.",
    14,
    285
  );

  pdf.save("meterline-cost-report.pdf");
});

shareReportButton.addEventListener("click", async () => {
  if (!latestResults.length) {
    shareMessage.textContent = "Analyze a workload before sharing a report.";
    return;
  }

  shareReportButton.disabled = true;
  shareMessage.textContent = "Creating shareable report...";

  try {
    const first = latestResults[0];
    const best = first.models[0];

    const reportData = {
      workloadName: latestResults.length === 1
        ? first.workload.workloadName
        : `${latestResults.length} Workload Summary`,
      provider: best.provider,
      requests: latestResults.reduce((sum, item) => sum + item.workload.requests, 0),
      inputTokens: latestResults.reduce((sum, item) => sum + item.workload.inputTokens, 0),
      outputTokens: latestResults.reduce((sum, item) => sum + item.workload.outputTokens, 0),
      taskType: first.workload.taskType,
      quality: first.workload.quality,
      modelName: best.name,
      originalMonthlyCost: latestResults.reduce((sum, item) => {
        const baseline = item.models.find(model =>
          model.provider === item.workload.provider
        ) || item.models[item.models.length - 1];
        return sum + baseline.optimizedCost;
      }, 0),
      optimizedMonthlyCost: latestResults.reduce(
        (sum, item) => sum + item.models[0].optimizedCost, 0
      ),
      monthlySavings: latestResults.reduce((sum, item) => {
        const baseline = item.models.find(model =>
          model.provider === item.workload.provider
        ) || item.models[item.models.length - 1];
        return sum + Math.max(0, baseline.optimizedCost - item.models[0].optimizedCost);
      }, 0)
    };

    reportData.annualSavings = reportData.monthlySavings * 12;

    const response = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reportData })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Could not create report.");
    }

    const shareURL = new URL(data.shareUrl, window.location.origin).href;

    await navigator.clipboard.writeText(shareURL).catch(() => {});

    shareMessage.innerHTML =
      `Shareable report created: <a href="${escapeHTML(shareURL)}" target="_blank" rel="noopener">Open report</a>`;

  } catch (error) {
    shareMessage.textContent = error.message;
  } finally {
    shareReportButton.disabled = false;
  }
});

updateWorkloadNumbers();
loadWorkloadHistory();
