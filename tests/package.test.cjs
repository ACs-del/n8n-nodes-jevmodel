const assert = require('node:assert/strict');
const test = require('node:test');
const manifest = require('../package.json');
const { JevDecision } = require('../' + manifest.n8n.nodes[0]);
const { JevModelApi } = require('../' + manifest.n8n.credentials[0]);
const node = new JevDecision().description;
const credential = new JevModelApi();
const fields = Object.fromEntries(node.properties.map(p => [p.name, p]));

test('workflows and credentials saved by 1.0.0 still resolve', () => {
  assert.equal(require('..').JevDecision, JevDecision);
  assert.equal(manifest.name + '.' + node.name, 'n8n-nodes-jevmodel.jevDecision');
  assert.equal(node.version, 1);
  assert.equal(credential.name, 'jevModelApi');
  assert.equal(node.credentials[0].name, credential.name);
  assert.deepEqual(credential.properties.map(p => p.name), ['apiKey', 'baseUrl']);
  assert.deepEqual(Object.keys(fields), ['model', 'state', 'questions', 'idempotencyKey']);
  assert.equal(fields.model.default, 'jev-latest');
  assert.equal(node.requestDefaults.url, '/v1/systemone');
  assert.equal(node.requestDefaults.method, 'POST');
  assert.equal(fields.idempotencyKey.routing.request.headers['Idempotency-Key'], '={{$value}}');
  assert.match(fields.idempotencyKey.default, /\$workflow\.id/);
  assert.match(fields.idempotencyKey.default, /\$parameter\.model/);
  assert.ok(JSON.parse(fields.questions.default).route);
});

test('all ten previous models remain selectable alongside Decision 2', () => {
  const ids = fields.model.options.map(option => option.value);
  assert.equal(ids.length, 11);
  assert.deepEqual(new Set(ids), new Set([
    'jev-latest', 'jev-1.13.0', 'jev-1.16.0', 'perplexity/pplx-decider-v1.2',
    'nace-ai/drex-max', 'cloudflare/clef-2', 'microsoft/microsoft-decision-1.1',
    'liquid/d1.3-ultra', 'google/gemini-decision-1', 'openai/gpt-6-luna-decisions',
    'google/gemini-decision-2',
  ]));
});
