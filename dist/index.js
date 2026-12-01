"use strict";
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const node_server_1 = require("@hono/node-server");
const hono_1 = require("hono");
exports.app = new hono_1.Hono();
exports.app.get('/', (c) => c.html(`<!doctype html>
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
</html>`));
if (require.main === module) {
    const port = Number((_a = process.env.PORT) !== null && _a !== void 0 ? _a : 3000);
    (0, node_server_1.serve)({
        fetch: exports.app.fetch,
        port,
    });
    console.log(`AgentClinic listening on http://localhost:${port}`);
}
