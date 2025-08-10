# Music App (Deezer API) — spec.md

## Project overview
A single-page web app that lets users search for songs, preview tracks, view artist/album details, and save simple playlists (in localStorage). Uses the Deezer public API for search, metadata, and 30s previews.

## Core features
- Search songs, artists, albums by keyword
- Display list of results with: track title, artist, album art, album name, duration
- Play 30s preview for each track
- View artist and album detail pages (top tracks, album tracks)
- Save and load a simple local playlist (localStorage)
- Responsive UI (desktop + mobile)

## Non-functional requirements
- Static front-end deployable to GitHub Pages
- Fast and minimal dependencies (vanilla JS or React option)
- Accessible controls (keyboard play/pause, visible focus states)
- Graceful error handling for API/CORS failures

## API & integration
- Primary API: Deezer public API endpoints (search, track, artist, album)
- Considerations: Deezer may require a proxy or Deezer JS SDK to avoid CORS; provide fallback messaging if calls fail.

## Deliverables
- Source code in GitHub repo
- README.md with install/run/deploy instructions
- Deployed app URL via GitHub Pages


