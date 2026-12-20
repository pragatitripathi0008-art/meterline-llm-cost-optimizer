METERLINE – PRICING SOURCES

DOCUMENT PURPOSE

This document records the model names, configured sample prices, and official provider pricing reference pages used by Meterline.

All prices below are taken from the application's current JavaScript configuration. They are sample rates and have not been verified as current provider prices.

PRICE UNIT

Currency: USD

Pricing unit: USD per 1 million tokens

Input price: Cost per 1 million input tokens

Output price: Cost per 1 million output tokens

CONFIGURED MODEL PRICES

1. OpenAI

Model: GPT-4o
Input Price: $2.50
Output Price: $10.00
Quality Tier: High

Model: GPT-4o mini
Input Price: $0.15
Output Price: $0.60
Quality Tier: Basic

Official Pricing Reference:
https://developers.openai.com/api/docs/pricing

2. Anthropic

Model: Claude 3.5 Sonnet
Input Price: $3.00
Output Price: $15.00
Quality Tier: High

Model: Claude 3 Haiku
Input Price: $0.25
Output Price: $1.25
Quality Tier: Basic

Official Pricing Reference:
https://platform.claude.com/docs/en/about-claude/pricing

3. Google

Model: Gemini 1.5 Pro
Input Price: $1.25
Output Price: $5.00
Quality Tier: High

Model: Gemini 1.5 Flash
Input Price: $0.075
Output Price: $0.30
Quality Tier: Basic

Official Pricing Reference:
https://ai.google.dev/gemini-api/docs/pricing

4. Mistral

Model: Mistral Large
Input Price: $2.00
Output Price: $6.00
Quality Tier: High

Model: Mistral Small
Input Price: $0.20
Output Price: $0.60
Quality Tier: Basic

Official Pricing Reference:
https://mistral.ai/pricing/

5. DeepSeek

Model: DeepSeek Chat
Input Price: $0.27
Output Price: $1.10
Quality Tier: Balanced

Official Pricing Reference:
https://api-docs.deepseek.com/quick_start/pricing

6. Groq

Model: Llama 3.3 70B
Input Price: $0.59
Output Price: $0.79
Quality Tier: Balanced

Official Pricing Reference:
https://groq.com/pricing/

PRICING VERIFICATION STATUS

The application currently uses hardcoded sample rates.

The official pricing pages above are provided as reference links. The configured values have not been independently verified against the providers' current pricing on the date of this document.

Some configured model names may refer to older model versions. Their current availability should be checked before production use.

COST CALCULATION

Meterline estimates input and output token costs using the following approach:

Input Cost = (Requests × Input Tokens per Request ÷ 1,000,000) × Input Price

Output Cost = (Requests × Output Tokens per Request ÷ 1,000,000) × Output Price

Original Cost = Input Cost + Output Cost

The application applies configurable cache and batch discount assumptions to estimate optimized costs.

OPTIMIZATION ASSUMPTIONS

Cache Discount: 50% of the eligible input cost.

Batch Discount: 50% of the remaining eligible cost.

These are simplified application assumptions, not verified provider-specific discounts.

LIMITATIONS

1. Prices are not fetched automatically from provider APIs.
2. Prices may differ from current official rates.
3. Provider-specific caching and batch pricing are not implemented.
4. Model availability may change over time.
5. Actual API bills may vary due to model versions, context length, regions, and additional pricing rules.

LAST DOCUMENT REVIEW

Date: 21 December 2026

This date records the preparation of this document, not independent verification of every listed price.

FUTURE IMPROVEMENTS

1. Integrate official provider pricing data.
2. Add automatic price updates.
3. Record the last verified date for each model.
4. Support provider-specific cached input and batch prices.
5. Remove deprecated or unavailable models from recommendations.