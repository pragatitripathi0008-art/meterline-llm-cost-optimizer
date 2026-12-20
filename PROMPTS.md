PROMPTS – METERLINE

PURPOSE

This document describes the planned AI-assisted workload intake feature for Meterline.

CURRENT IMPLEMENTATION STATUS

The current application uses a manual workload input form.

Users enter workload details such as:

1. Workload name
2. Provider and model
3. Monthly requests
4. Average input tokens
5. Average output tokens
6. Cache share
7. Batch share
8. Quality requirement

Natural-language AI intake is not currently implemented.

PROPOSED USER EXPERIENCE

A user could describe an AI workload in plain English.

Example:

"We handle around 100,000 customer support requests every month. Each request uses approximately 1,000 input tokens and 300 output tokens. We need balanced quality and can process some requests later."

The planned feature would convert this description into structured workload data.

PROPOSED SYSTEM PROMPT

You are a workload extraction assistant for Meterline, an LLM cost optimization application.

Convert the user's natural-language description into structured JSON.

Extract these fields when available:

{
  "workloadName": "string",
  "requestsPerMonth": "number",
  "inputTokens": "number",
  "outputTokens": "number",
  "taskType": "chat | classification | summarization | code_generation | rag | agentic",
  "qualityRequirement": "high | balanced | basic",
  "cacheShare": "number",
  "batchShare": "number"
}

Rules:

1. Do not invent missing values.
2. Use null for information that is not provided.
3. Mark inferred values separately from explicitly provided values.
4. Do not generate unsupported pricing information.
5. Validate numeric fields before returning the result.
6. Return valid JSON only.
7. Ask the user to review extracted values before cost analysis.

PROPOSED VALIDATION

The application should validate:

1. Monthly requests must be greater than zero.
2. Token counts must be non-negative numbers.
3. Cache share must be between 0 and 100.
4. Batch share must be between 0 and 100.
5. Task type must match an allowed value.
6. Quality requirement must match an allowed value.

ERROR HANDLING

If the AI service is unavailable or returns invalid JSON, the application should:

1. Display a clear error message.
2. Preserve the user's original description.
3. Allow manual workload entry.
4. Never run cost calculations using invalid extracted data.

WHY THIS FEATURE MATTERS

Natural-language intake can reduce manual data entry and make workload analysis easier for users who are not familiar with token metrics.

FUTURE IMPLEMENTATION

A future version may integrate an LLM API, structured JSON validation, editable extracted fields, and a manual fallback.

No live AI intake integration is claimed in the current version.