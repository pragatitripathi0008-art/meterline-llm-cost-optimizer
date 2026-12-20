MODEL TIERS – METERLINE

Purpose

This document explains how Meterline currently groups language models into quality tiers for basic cost comparison.

These tiers are application-level heuristic labels. They are not verified benchmark rankings or guarantees of model performance.

HIGH QUALITY TIER

The following models are currently marked as high quality in the application:

1. GPT-4o – OpenAI
2. Claude 3.5 Sonnet – Anthropic
3. Gemini 1.5 Pro – Google
4. Mistral Large – Mistral

BALANCED QUALITY TIER

The following models are currently marked as balanced:

1. DeepSeek Chat – DeepSeek
2. Llama 3.3 70B – Groq

BASIC QUALITY TIER

The following models are currently marked as basic:

1. GPT-4o mini – OpenAI
2. Claude 3 Haiku – Anthropic
3. Gemini 1.5 Flash – Google
4. Mistral Small – Mistral

CURRENT APPLICATION LOGIC

Meterline uses the quality field configured in its JavaScript model list.

The application applies these basic rules:

1. High quality requirement: only models marked high are considered.
2. Balanced quality requirement: models marked basic are excluded.
3. Other quality requirements: all configured models may be considered.

CURRENT LIMITATIONS

1. Model tiers are manually configured and are not generated using live benchmarks.
2. Model recommendations are not yet task-specific.
3. The application currently includes ten model entries.
4. Not every provider has three model tiers.
5. Model availability and pricing can change over time.
6. The current labels should be treated as rough comparison guidance, not a guarantee of equivalent output quality.

FUTURE IMPROVEMENTS

1. Add at least three model tiers for every supported provider.
2. Add task-specific recommendations for chat, summarization, classification, coding, RAG, and agentic workloads.
3. Include independently sourced benchmark references.
4. Allow model tier and pricing data to be updated without changing frontend code.
5. Validate recommendations against real workload quality and latency.

DECISION NOTE

Meterline currently prioritizes transparent cost estimation over claiming unverified model quality. Quality labels are intentionally presented as simple heuristics until reliable benchmark data is integrated.