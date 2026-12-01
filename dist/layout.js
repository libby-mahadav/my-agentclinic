"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Layout = void 0;
const jsx_runtime_1 = require("hono/jsx/jsx-runtime");
const header_1 = require("./components/header");
const main_1 = require("./components/main");
const footer_1 = require("./components/footer");
const Layout = () => ((0, jsx_runtime_1.jsxs)("html", { lang: "en", children: [(0, jsx_runtime_1.jsxs)("head", { children: [(0, jsx_runtime_1.jsx)("meta", { charset: "utf-8" }), (0, jsx_runtime_1.jsx)("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }), (0, jsx_runtime_1.jsx)("title", { children: "AgentClinic" }), (0, jsx_runtime_1.jsx)("link", { rel: "stylesheet", href: "/styles.css" })] }), (0, jsx_runtime_1.jsxs)("body", { children: [(0, jsx_runtime_1.jsx)(header_1.Header, {}), (0, jsx_runtime_1.jsx)(main_1.Main, {}), (0, jsx_runtime_1.jsx)(footer_1.Footer, {})] })] }));
exports.Layout = Layout;
