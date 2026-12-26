# SafeRoute Emergency Ops

Standalone Emergency Operations web app migrated from the OverClocked.exe repository into Web of Gits.

## Entry point
- `../saferoute.html` (repository root)

## Runtime dependencies
The page is self-contained for its HTML, CSS and JavaScript. It loads these libraries from their public CDNs:
- Leaflet 1.9.4 (map UI)
- Firebase 10.14.1 compat SDK (anonymous authentication and Firestore)
- Google Fonts (typography)

It uses OpenStreetMap tiles and the public OSRM routing service. Device GPS requires HTTPS and browser permission.

## Firebase
The app connects to the existing Firebase project `newsignalover` and stores shared operational data at:
`saferoute/shared`

Anonymous Authentication must be enabled in Firebase Authentication. The repository's `firestore.rules` now includes a rule for the shared SafeRoute document while retaining the existing Smart Campus rules.

**Access note:** the shared-document rule permits any anonymously authenticated visitor to read and write the shared SafeRoute document. This preserves the app's current shared-team behaviour, but it is a prototype-level access model, not a production security boundary. Do not store sensitive personal or emergency-service data in it.

## Migration notes
- The original page is copied without changing its application logic.
- CSS and JavaScript are embedded in `saferoute.html`; there are no separate local SafeRoute asset files to migrate.
- External map, font and Firebase libraries are CDN-loaded.
