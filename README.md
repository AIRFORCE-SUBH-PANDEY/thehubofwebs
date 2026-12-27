# Web of Gits

A personal project hub and launcher for browser experiments, utilities, games and development projects. The site uses a small HTML entry page with its styling and application logic kept in separate files.

**Live site:** https://airforce-subh-pandey.github.io/thehubofwebs/

## Repository layout

```text
.
├── index.html                    # GitHub Pages root redirect to the hub
├── thewebofgits.html             # Main Web of Gits interface
├── assets/
│   ├── css/webofgits.css         # Hub styles
│   ├── js/webofgits.js           # Hub behaviour, project data and previews
│   ├── github-earth-horizon.svg  # Hub background artwork
│   ├── snake-server-preview.svg # Local project-card artwork
│   ├── taskflow-preview.svg     # TaskFlow card artwork
│   └── saferoute-preview.svg    # SignalZero card artwork
├── saferoute.html                # SignalZero application
├── saferoute/README.md           # SignalZero setup and security notes
├── smart-campus.html             # Smart Campus Lost & Found web interface
├── smart-campus/
│   └── lost_and_found.py         # Python/JSON Lost & Found implementation
├── campus-server/
│   ├── package.json              # Node.js dependencies and start command
│   └── server.js                 # Express + PostgreSQL API
├── firestore.rules               # Firestore security rules
├── render.yaml                   # Render web service and PostgreSQL blueprint
└── snap-lab.html                 # Cosmic Snap Lab interactive experiment
```

## Main hub

Open [Web of Gits](https://airforce-subh-pandey.github.io/thehubofwebs/) or go directly to [the hub page](https://airforce-subh-pandey.github.io/thehubofwebs/thewebofgits.html).

The hub includes project cards, featured/pinned projects, search and filtering, code inspection and live-preview functionality, and browser-side persistence for user-managed project data. Its source is split into:

- `thewebofgits.html` — page structure and external SDK loading.
- `assets/css/webofgits.css` — visual styling.
- `assets/js/webofgits.js` — rendering, project definitions, interactions and lazy-loaded card artwork.

The TaskFlow and SignalZero cards use SVG artwork stored in this repository. These local previews do not depend on a third-party website screenshot service.

## Projects and applications

| Project | Repository content / location | Purpose |
|---|---|---|
| SignalZero | [saferoute.html](saferoute.html) | Emergency operations interface with shared incident data, team coordination, GPS and route planning. See [SignalZero setup notes](saferoute/README.md). |
| Smart Campus – Lost & Found | [smart-campus.html](smart-campus.html) | Campus lost/found reporting and matching interface. |
| Smart Campus Python implementation | [lost_and_found.py](smart-campus/lost_and_found.py) | Command-line lost/found workflow with JSON-file persistence. |
| Smart Campus API | [campus-server](campus-server/) | Express API backed by PostgreSQL for report storage and owner-authorized status updates. |
| Cosmic Snap Lab | [snap-lab.html](snap-lab.html) | Interactive, themed browser experiment. |
| Indian Railways – Railway Desk | [railway-desk.html](railway-desk.html) | Standalone Indian Railways-inspired passenger demo with a 1,100-entry illustrative train directory, simulated coach classes, reservations and analytics (not live NTES data). |
| TaskFlow | [Separate repository](https://github.com/AIRFORCE-SUBH-PANDEY/taskflow.py) | Browser-based task and workflow manager. The project is linked from the hub; its source is maintained outside this repository. |
| Nostalgic Chess | [Ultimate Game Arcade repository](https://github.com/AIRFORCE-SUBH-PANDEY/ultimate-game-arcade) | 3D chess experience linked from the hub. |
| OmniMath Solver | [Separate repository](https://github.com/AIRFORCE-SUBH-PANDEY/omnimathsolver) | Browser-based symbolic mathematics workbench. |
| Neon Run, CGPA Calculator, Expenses and other experiments | Separate project repositories | Additional games and utilities surfaced in the hub's project catalogue. |

The project catalogue and card links are maintained in `assets/js/webofgits.js`. Update that file when adding or changing a permanent project card. The hub also supports browser-side project additions; those local additions are not automatically committed to GitHub.

## Deployment

### GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Set **Deploy from a branch**.
3. Select the branch you intend to publish and choose the repository root (`/`) as the folder.
4. Save and wait for the Pages deployment to complete.
5. Visit the repository's Pages URL. The root `index.html` redirects to `thewebofgits.html`.

The modular hub requires all three paths to be deployed together:

- `thewebofgits.html`
- `assets/css/webofgits.css`
- `assets/js/webofgits.js`

Keep the `assets` directory structure intact. If a page appears stale after deployment, check the latest Pages deployment in the Actions/Pages area and hard-refresh the browser.

### Smart Campus server (Render)

The Render blueprint in `render.yaml` defines a Node.js web service and PostgreSQL database. The service installs dependencies from `campus-server/package.json` and starts `campus-server/server.js`. It expects the `DATABASE_URL` environment variable supplied by the Render database.

### Firebase-backed features

`firestore.rules` contains rules for the Smart Campus `reports` collection and SignalZero's shared `saferoute/shared` document. Rules in this repository do not publish themselves: deploy them through the Firebase console or Firebase CLI to the Firebase project used by the client. SignalZero also requires Anonymous Authentication to be enabled. Read the [SignalZero README](saferoute/README.md) before enabling the shared document rule.

## Important security and operational notes

- SignalZero's current shared-document rule allows any authenticated user to read and write the shared document. It is a prototype collaboration model, not a production authorization boundary.
- Do not put sensitive personal, medical, location or emergency-response information into a public prototype.
- The Smart Campus API validates basic input and only permits the report owner token to update a report status. Treat this as application-level ownership, not a substitute for a complete production identity and abuse-prevention design.
- Map tiles, routing, fonts and Firebase SDKs are external services; their availability and terms are outside this repository.
- Static GitHub Pages hosting cannot run the Node.js server. Deploy the API separately using the included Render configuration.

## Development

For local static testing, serve the repository root with any simple HTTP server and open `/` or `thewebofgits.html`. For the Smart Campus API, install dependencies and run the server from the repository root:

```bash
npm install --prefix campus-server
node campus-server/server.js
```

A valid PostgreSQL `DATABASE_URL` must be configured before starting the API.
