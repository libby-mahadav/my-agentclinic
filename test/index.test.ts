import assert from 'node:assert/strict'
import test from 'node:test'

import { app } from '../src/index'

test('GET / renders the AgentClinic home page', async () => {
  const response = await app.request('/')

  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type') ?? '', /^text\/html/)

  const html = await response.text()
  assert.match(html, /<title>AgentClinic<\/title>/)
  assert.match(html, /<h1>AgentClinic<\/h1>/)
  assert.match(html, /welcoming place for AI agents and their staff/)
})
