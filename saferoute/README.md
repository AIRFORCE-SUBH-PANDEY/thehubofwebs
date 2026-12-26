# SafeRoute Emergency Ops

SafeRoute is a standalone browser-based emergency-operations prototype migrated into the Web of Gits repository. It provides an interface for recording and coordinating incidents, viewing shared operational data, sharing device location and planning routes.

## Files

- `../saferoute.html` — complete application entry point, with its HTML, CSS and JavaScript embedded.
- `../firestore.rules` — Firestore rules for the shared SafeRoute document and the Smart Campus reports collection.
- `../assets/saferoute-preview.svg` — static artwork used for the SafeRoute project card in Web of Gits.

## Open the application

- GitHub Pages: https://airforce-subh-pandey.github.io/thehubofwebs/saferoute.html
- Source: https://github.com/AIRFORCE-SUBH-PANDEY/thehubofwebs/blob/main/saferoute.html

The page is self-contained for its local markup, styles and application logic. It loads external services at runtime:

- Leaflet 1.9.4 for map interaction.
- Firebase 10.14.1 compat SDK for authentication and Firestore access.
- Google Fonts for typography.
- OpenStreetMap map tiles.
- The public OSRM routing service.

GPS access requires HTTPS, browser permission and a device/browser that provides location services. External map, routing, font and Firebase services may have their own availability limits and terms.

## Firebase configuration

The client uses the existing Firebase project `newsignalover` and stores shared operational state in the Firestore document:

```text
saferoute/shared
```

Before using shared sync:

1. Enable **Anonymous** sign-in under Firebase Authentication → Sign-in method.
2. Publish the SafeRoute rule from the repository's `firestore.rules` to the correct Firebase project's Firestore rules.
3. Confirm the client Firebase configuration in `saferoute.html` still points to the intended project.
4. Test sign-in and shared updates in more than one browser session.

### Security warning

The current rule permits any authenticated user to read and write the document whose ID is `shared` in the `saferoute` collection. Because anonymous sign-in is enabled, this means visitors can obtain an authenticated session without proving membership in a trusted response team.

This is suitable only for a demonstration/prototype. It is **not** a secure production access-control model. Do not store sensitive personal details, medical information, exact private locations or real emergency-service information in the shared document. A production deployment needs verified user identities, role-based authorization, server-side validation, audit logging and appropriate data-retention controls.

## Migration notes

The application was copied from the former OverClocked.exe project into this repository. Its main page keeps the original embedded application code; there are no separate local SafeRoute JavaScript or CSS bundles to install. The Web of Gits card uses a repository-local SVG preview image rather than relying on an external screenshot generator.
