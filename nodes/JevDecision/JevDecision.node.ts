import type { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class JevDecision implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'JevModel Decision',
    name: 'jevDecision',
    icon: 'fa:code-branch',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["model"]}} · System One Decision',
    description: 'Run fast calibrated choice, score, and yes/no (noul) decisions via JevModel POST /v1/systemone',
    defaults: {
      name: 'JevModel Decision',
    },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [
      {
        name: 'jevModelApi',
        required: true,
      },
    ],
    requestDefaults: {
      baseURL: '={{$credentials.baseUrl}}',
      method: 'POST',
      url: '/v1/systemone',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    },
    properties: [
      {
        displayName: 'Model',
        name: 'model',
        type: 'options',
        default: 'jev-latest',
        options: [
          { name: 'Jev 1.14 (jev-latest · 1x · Free & Paid)', value: 'jev-latest' },
          { name: 'Jev 1.13 (1x · Free & Paid)', value: 'jev-1.13.0' },
          { name: 'Perplexity Decider v1.2 (1x · Paid)', value: 'perplexity/pplx-decider-v1.2' },
          { name: 'Drex Max (1.8x · Paid)', value: 'nace-ai/drex-max' },
          { name: 'Cloudflare Clef 2 (4x · Paid)', value: 'cloudflare/clef-2' },
          { name: 'Jev 1.16 LTSafe (jev-1.16.0 · 1x · Paid)', value: 'jev-1.16.0' },
          { name: 'Microsoft-Decision-1.1 (1.2x · Paid)', value: 'microsoft/microsoft-decision-1.1' },
          { name: 'Liquid d1.3-ultra (1.2x · Paid)', value: 'liquid/d1.3-ultra' },
          { name: 'Google Gemini Decision 2 (2x · Paid)', value: 'google/gemini-decision-2' },
          { name: 'Google Gemini Decision 1 (2x · Paid)', value: 'google/gemini-decision-1' },
          { name: 'OpenAI GPT-6 Luna Decisions (2x · Paid)', value: 'openai/gpt-6-luna-decisions' },
        ],
        routing: {
          send: { type: 'body', property: 'model' },
        },
      },
      {
        displayName: 'State (Input Context)',
        name: 'state',
        type: 'string',
        typeOptions: { rows: 5 },
        default: '',
        required: true,
        description: 'The ticket, message, lead, or payload to evaluate.',
        routing: {
          send: { type: 'body', property: 'state' },
        },
      },
      {
        displayName: 'Questions JSON',
        name: 'questions',
        type: 'json',
        default: '{\n  "route": {\n    "type": "choice",\n    "instructions": "Select the target queue.",\n    "criteria": {\n      "billing": "Payments, invoices, or refunds.",\n      "technical": "Bugs, API errors, or outages.",\n      "sales": "Pricing or demos."\n    }\n  },\n  "escalate": {\n    "type": "noul",\n    "instructions": "Does this require urgent human escalation?"\n  }\n}',
        required: true,
        description: '1 to 8 typed System One questions (choice, score, noul, or box).',
        routing: {
          send: { type: 'body', property: 'questions', value: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}' },
        },
      },
      {
        displayName: 'Idempotency Key',
        name: 'idempotencyKey',
        type: 'string',
        // Scope new defaults by workflow and model. Explicit keys in saved workflows pass through unchanged.
        default: '={{$workflow.id}}-{{$execution.id}}-{{$itemIndex}}-{{$parameter.model}}',
        description: 'Reuse the same key and input for a 24-hour replay. Use a different key for each distinct request.',
        routing: {
          request: { headers: { 'Idempotency-Key': '={{$value}}' } },
        },
      },
    ],
  };
}
