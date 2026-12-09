const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const ts = require('typescript')
const path = require('node:path')

function load(file, dependencies = {}, globals = {}) {
  const exports = {}
  const js = ts.transpileModule(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText
  vm.runInNewContext(js, { exports, require: name => dependencies[name], URL, AbortSignal, ...globals })
  return exports
}
const contact = load('src/lib/contact.ts')
function handler(env, fetch) {
  return load('src/app/api/contact/route.ts', {
    '@/lib/contact': contact,
    'next/server': { NextResponse: { json: (body, options) => Response.json(body, options) } },
  }, { process: { env }, fetch }).POST
}
const base = { status: 'other', wishes: ['experiment', 'questions'], email: 'test@example.org',
  message: 'Test', mode: 'static', experiment: 'hacking-connection', participation: 'couple' }
const request = data => new Request('https://example.org/api/contact', {
  method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data),
})
const config = { SUPABASE_URL: 'https://test.supabase.co', SUPABASE_SECRET_KEY: 'sb_secret_test' }

test('stores every field and both participation formats using the secret key', async () => {
  for (const participation of ['couple', 'solo']) {
    let saved
    const post = handler(config, async (url, options) => {
      assert.equal(String(url), 'https://test.supabase.co/rest/v1/contact_submissions')
      assert.equal(options.headers.apikey, 'sb_secret_test')
      assert.equal(options.headers.authorization, undefined)
      saved = JSON.parse(options.body)
      return new Response(null, { status: 201 })
    })
    assert.equal((await post(request({ ...base, participation }))).status, 200)
    assert.deepEqual(saved, { ...base, participation, source: 'SYSTEM SELF' })
  }
})
test('rejects invalid experiment, format, profile and wishes without storing', async () => {
  const post = handler(config, () => { throw new Error('Must not call storage') })
  for (const data of [{ ...base, experiment: '' }, { ...base, participation: '' },
    { ...base, participation: 'group' }, { ...base, status: 'organisation' },
    { ...base, wishes: ['experiment', 'experiment'] }, { ...base, mode: 'dynamic', message: '' }]) {
    assert.equal((await post(request(data))).status, 400)
  }
})
test('clears irrelevant experiment fields and supports legacy server keys', async () => {
  const post = handler({ SUPABASE_URL: config.SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY: 'legacy-jwt' }, async (_, options) => {
    const saved = JSON.parse(options.body)
    assert.equal(saved.experiment, null)
    assert.equal(saved.participation, null)
    assert.equal(options.headers.authorization, 'Bearer legacy-jwt')
    return new Response(null, { status: 201 })
  })
  assert.equal((await post(request({ ...base, wishes: ['membership'], message: '' }))).status, 200)
})
test('storage failures never fall back to webhook or return success', async () => {
  let calls = 0
  const post = handler({ ...config, CONTACT_WEBHOOK_URL: 'https://example.org/hook' }, async () => {
    calls++
    return new Response(null, { status: 500 })
  })
  assert.equal((await post(request(base))).status, 502)
  assert.equal(calls, 1)
  assert.equal((await handler({ SUPABASE_URL: config.SUPABASE_URL })(request(base))).status, 503)
})
