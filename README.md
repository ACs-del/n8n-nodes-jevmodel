# n8n-nodes-jevmodel

[![npm version](https://img.shields.io/npm/v/n8n-nodes-jevmodel)](https://www.npmjs.com/package/n8n-nodes-jevmodel)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://www.npmjs.com/package/n8n-nodes-jevmodel)

Declarative **n8n community node** for [JevModel](https://jevmodel.org/jev-n8n/) (`POST https://jevmodel.org/v1/systemone`), published on npm as [`n8n-nodes-jevmodel`](https://www.npmjs.com/package/n8n-nodes-jevmodel) — run calibrated System One decisions (`choice`, `score`, `noul`) across 11 hosted decision models with **$0 output token billing**.

## Install in n8n
1. Open **Settings → Community Nodes** in n8n.
2. Click **Install** and enter `n8n-nodes-jevmodel`.
3. Create a **JevModel API** credential with an API key from [jevmodel.org/dashboard](https://jevmodel.org/dashboard/) (includes 100,000 free input tokens).

## Supported Operations
- **Decide (`POST /v1/systemone`)**: Evaluate 1–8 typed questions (`choice`, `score`, `noul`) against a shared `state` using `jev-latest` (Jev 1.14), `jev-1.16.0` (LTSafe), `google/gemini-decision-2`, `google/gemini-decision-1`, `openai/gpt-6-luna-decisions`, `microsoft/microsoft-decision-1.1`, and more.
- The default `Idempotency-Key` includes the workflow ID, execution ID, item index and model. If several n8n instances share a credential, or if several nodes use the same model in one run, give each a distinct key prefix. For retries across different executions, set a stable key per distinct request. Repeating an identical request with the same key within 24 hours replays the stored result.

## Upgrading from 1.0.0

Update the package in **Settings → Community Nodes** and restart self-hosted n8n. Existing workflows keep their model, credential, explicit idempotency key and node type version 1. Decision 1 stays available. To try Decision 2, select it explicitly in the Model field.

Both Gemini versions require a paid JevModel plan or token pack and use 2 account tokens per input token. Free API users can choose `jev-latest` or `jev-1.13.0`. The Gemini nodes support `choice`, `score` and `noul`. Questions JSON accepts a JSON string or an expression returning an object.

For example, set State to `I was charged twice and need a refund.` and Questions JSON to

```json
{
  "queue": {
    "type": "choice",
    "instructions": "Which team should handle this request?",
    "criteria": { "billing": "Charges and refunds", "support": "Technical issues" }
  }
}
```

Read the selected queue from `{{ $json.answers.queue.choice }}`.

## Docs & Templates
- n8n Guide: https://jevmodel.org/jev-n8n/
- Importable Triage Workflow: https://jevmodel.org/templates/n8n-jev-triage-workflow.json
- Remote MCP Endpoint: `https://jevmodel.org/mcp`
