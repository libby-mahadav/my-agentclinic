# Technology Stack

## Primary Stack

- TypeScript
- Hono
- Server-side HTML templates
- CSS
- Node.js
- SQLite

Hono is the recommended framework because it provides lightweight server-side routing, TypeScript-first APIs, and broad runtime support while keeping the dashboard implementation fast and straightforward.

An alternative is Next.js. It would provide a fuller React-based application framework and mature ecosystem, but it adds more framework conventions and complexity than this server-rendered prototype needs.

## Runtime and Data

- Support modern evergreen browsers
- Render pages server-side in TypeScript
- Use SQLite for persistent application data, including agents, ailments, therapies, and appointments
- Keep the implementation suitable for a reliable Hono dashboard

## Quality

- Use lightweight automated tests
- Keep route handlers and application state typed
- Test server responses and booking behavior
- Preserve responsive behavior and accessible labels
