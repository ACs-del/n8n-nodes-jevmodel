# n8n-nodes-jevmodel

Declarative **n8n community node** for [JevModel](https://jevmodel.org/jev-n8n/) (`POST https://jevmodel.org/v1/systemone`) — run sub-second, calibrated System One decisions (`choice`, `score`, `noul`) across 10 hosted decision models with **$0 output token billing**.

## Install in n8n
1. Open **Settings → Community Nodes** in n8n.
2. Click **Install** and enter `n8n-nodes-jevmodel`.
3. Create a **JevModel API** credential with an API key from [jevmodel.org/dashboard](https://jevmodel.org/dashboard/) (includes 100,000 free input tokens).

## Supported Operations
- **Decide (`POST /v1/systemone`)**: Evaluate 1–8 typed questions (`choice`, `score`, `noul`) against a shared `state` using `jev-latest` (Jev 1.14), `jev-1.16.0` (LTSafe), `google/gemini-decision-1`, `openai/gpt-6-luna-decisions`, `microsoft/microsoft-decision-1.1`, and more.
- Automatic `Idempotency-Key` support so workflow retries never double-charge tokens.

## Docs & Templates
- n8n Guide: https://jevmodel.org/jev-n8n/
- Importable Triage Workflow: https://jevmodel.org/templates/n8n-jev-triage-workflow.json
- Remote MCP Endpoint: `https://jevmodel.org/mcp`
