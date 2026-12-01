"use strict";
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const jsx_runtime_1 = require("hono/jsx/jsx-runtime");
const node_server_1 = require("@hono/node-server");
const hono_1 = require("hono");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const layout_1 = require("./layout");
exports.app = new hono_1.Hono();
exports.app.get('/styles.css', (c) => {
    const stylesheet = (0, node_fs_1.readFileSync)((0, node_path_1.join)(process.cwd(), 'public', 'styles.css'), 'utf8');
    return c.text(stylesheet, 200, { 'Content-Type': 'text/css; charset=UTF-8' });
});
exports.app.get('/', (c) => c.html((0, jsx_runtime_1.jsx)(layout_1.Layout, {})));
if (require.main === module) {
    const port = Number((_a = process.env.PORT) !== null && _a !== void 0 ? _a : 3000);
    (0, node_server_1.serve)({
        fetch: exports.app.fetch,
        port,
    });
    console.log(`AgentClinic listening on http://localhost:${port}`);
}
