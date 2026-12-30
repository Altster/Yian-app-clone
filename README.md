# Mood journal-year in pixels

A private mood journal for iPhone that installs from Safari. One pixel per day, no account, works offline.

- `index.html`: the whole app
- `manifest.json`, `icons/`: Home Screen name, icon and launch screens
- `sw.js`: offline support

Moods, notes, tags, dailies, events and settings are saved in `localStorage`. Photos are saved in IndexedDB, because `localStorage` only holds about 5 MB. Nothing leaves the phone.
