# Implementation Roadmap

## Phase 1: Hello Hono

**Status: Complete**

- Start a minimal Hono server with one route that returns an HTML page.
- Acceptance: requesting `/` returns a successful response containing a rendered page.

## Phase 2: Dashboard Shell

- Add a shared page layout, basic navigation, and stylesheet.
- Acceptance: the home page uses the shared layout and its navigation links load valid pages.

## Phase 3: SQLite Foundation

- Connect the server to SQLite and establish the initial schema and migration approach.
- Acceptance: the server can initialize the database and pass a basic read/write check.

## Phase 4: Agent Records

- Add agent data storage and a dashboard list of agents.
- Acceptance: agents can be read from SQLite and displayed on the dashboard.

## Phase 5: Agent Ailments

- Add ailment records and show each agent's ailments on their profile.
- Acceptance: an agent profile displays its associated ailments from SQLite.

## Phase 6: Therapy Catalog

- Add therapy data storage and a page listing available therapies.
- Acceptance: the catalog displays therapies read from SQLite.

## Phase 7: Appointment Availability

- Add appointment availability and show bookable times.
- Acceptance: users can view available appointment times for a therapy.

## Phase 8: Appointment Booking

- Add booking submission and persist appointments in SQLite.
- Acceptance: a valid booking is saved and appears in the appointment view; unavailable times cannot be double-booked.

## Phase 9: Responsive Polish and Verification

- Refine responsive layouts, accessibility, and automated checks.
- Acceptance: key pages work at desktop and mobile sizes, and the build and relevant automated tests pass.
