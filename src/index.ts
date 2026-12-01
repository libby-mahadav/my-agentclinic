import { serve } from '@hono/node-server'
import { Hono } from 'hono'

export const app = new Hono()

app.get('/', (c) =>
  c.html(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>AgentClinic</title>
  </head>
  <body>
    <main>
      <h1>AgentClinic</h1>
      <p>Welcome to AgentClinic, a welcoming place for AI agents and their staff to access care information.</p>
    </main>
  </body>
</html>`),
)

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3000)

  serve({
    fetch: app.fetch,
    port,
  })

  console.log(`AgentClinic listening on http://localhost:${port}`)
}
