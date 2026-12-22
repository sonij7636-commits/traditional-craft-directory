# Karigar — India's Craft Directory

A responsive, browser-based prototype for discovering Indian craft traditions, browsing artisan profiles, and managing profile submissions.

## Run locally

Open `index.html` in a modern browser. No build step or package installation is required. The optional imagery and typefaces load from Unsplash and Google Fonts.

## Pages

- **Home** — directory overview and craft highlights
- **Artisans** — search and filter by craft and region; only verified profiles are public
- **Crafts** — browse the craft catalog and open individual craft pages
- **Regions** — browse craft traditions by region
- **Our approach** — verification principles and source links
- **Admin** — create, edit, verify, unverify, and delete local profile records
- **Artisan profile** — public profile details and direct contact links for verified records

## Data integrity and prototype limits

The craft catalog is an illustrative, introductory overview, not an authoritative or exhaustive record; its descriptions have not been independently checked against craft-specific records. Links point to the Office of the Development Commissioner (Handicrafts), Ministry of Textiles, Government of India, as further reading—not as citations for each individual claim. Images are illustrative. No artisan profiles are preloaded: unverified or invented people and contact details are not suitable directory data.

Admin records are stored in this browser's `localStorage`. This is a front-end demonstration, not secure storage: there is no server, authentication, consent capture, audit log, or cross-device persistence. **Do not enter real personal or contact information.** Before production use, replace local storage with an authenticated backend, implement consent and privacy controls, and establish a documented manual verification process. The verification toggle is a prototype workflow and does not by itself establish that a real person has been verified.

This project does not handle payments, orders, delivery, or recommendations.
