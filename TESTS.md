TESTING DOCUMENTATION – METERLINE

PURPOSE

This document describes the testing approach and current testing status of the Meterline LLM Cost Optimizer.

CURRENT TESTING STATUS

The application has been manually checked for its main user workflows.

The following checks have been reported as working:

1. Application loads successfully.
2. Backend health endpoint responds successfully.
3. Workload analysis runs.
4. PDF report download works.
5. Share report functionality works.

MANUAL TEST CASES

Test 1: Application Loading

Expected result: The application homepage loads without a server error.

Test 2: Backend Health

Endpoint: /api/health

Expected result: The backend returns a successful health response.

Test 3: Workload Analysis

Expected result: Valid workload information is accepted and cost analysis is displayed.

Test 4: PDF Report

Expected result: The user can download a PDF report after analysis.

Test 5: Share Report

Expected result: The application generates a shareable report link.

Test 6: Invalid Input

Expected result: Invalid or missing workload values should be rejected with a clear error message.

Test 7: Zero Requests

Expected result: A workload with zero monthly requests should not produce a misleading cost estimate.

Test 8: Cost Calculation

Expected result: Input-token cost and output-token cost should be calculated separately and added together.

IMPORTANT AUTOMATED TESTING NOTE

The checks listed above are a manual test plan and reported manual checks. They are not a claim that eight automated tests have been implemented.

Automated unit tests, integration tests, and CI execution remain future work.

FUTURE TEST COVERAGE

1. Input and output token cost calculation.
2. Zero-request