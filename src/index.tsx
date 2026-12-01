import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { Layout } from './layout'

export const app = new Hono()

app.get('/styles.css', (c) => {
  const stylesheet = readFileSync(join(process.cwd(), 'public', 'styles.css'), 'utf8')
  return c.text(stylesheet, 200, { 'Content-Type': 'text/css; charset=UTF-8' })
})

app.get('/', (c) => c.html(<Layout />))

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3000)

  serve({
    fetch: app.fetch,
    port,
  })

  console.log(`AgentClinic listening on http://localhost:${port}`)
}
