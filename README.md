# Mood journal-year in pixels

A private mood journal for iPhone that installs from Safari. One pixel per day, no account, works offline.

- `index.html`: the whole app
- `manifest.json`, `icons/`: Home Screen name, icon and launch screens
- `fonts/`: Young Serif, SIL Open Font License
- `sw.js`: offline support
- `MOBILE-DESIGN.md`: design rules to keep to when changing the app
- `.claude/skills/`: design skills for Claude Code (MIT, licenses included), from [draftbit/mobile-taste-skill](https://github.com/draftbit/mobile-taste-skill) and [solinkz/micro-interactions-skill](https://github.com/solinkz/micro-interactions-skill)

Each day is one rating from 0 to 10, one picture and a short brief, and can be starred. Ratings, briefs, stars and settings are saved in `localStorage`. Pictures are saved in IndexedDB, because `localStorage` only holds about 5 MB. Journal data never leaves the phone.

## Sample data

Settings, Try with sample data opens made-up days and pictures. It uses its own storage (`moodJournal.sample` and the `moodJournalSample` picture database), so the real journal is never touched, and leaving deletes it.

## Local weather

Optional. If turned on, the app asks for the phone's location, rounds it to about 10 km, stores it on the phone and sends it to [Open-Meteo](https://open-meteo.com/) (CC BY 4.0) for the weather, sunrise and sunset. Nothing from the journal is sent.

## How data is stored

Everything stays on the phone unless GitHub backup is turned on; there is no account or server of ours.

- Journal (ratings, briefs, stars, settings): `localStorage`, key `moodJournal.v1`. Every save is read back to confirm it.
- Pictures: IndexedDB `moodJournal`, shrunk to 1200 px.
- Safety copies: IndexedDB `moodJournalCopies`. One follows every save, one is kept for each of the last 14 days with changes, and one from before the last restore. If the main copy is missing, damaged or older, the app repairs itself from these when it opens.
- Pictures are deleted only once neither the journal nor any safety copy uses them.
- Backups: a JSON file with one picture per line, so large journals never have to fit in memory. Incomplete files are refused.

On the phone none of this is encrypted, and all of it is removed if the app is deleted. Only an exported file or a GitHub backup survives that.

### GitHub backup (optional)

One way, from the phone to a **private** repository the person owns; public ones are refused. Never use this repository for it.

- `key.json`: a random AES-256 key, locked with the backup password (PBKDF2-SHA256, 600,000 rounds).
- `journal.bin`, `photos/<id>.bin`: gzip, then AES-256-GCM with the file's path as associated data.
- GitHub can still see file sizes, the number of pictures and when they were added.
- The access key (fine-grained, one repository, Contents: read and write) is kept in IndexedDB on the phone. It is never exported.
- Only one phone backs up at a time. Connecting a new one restores from the repository and takes over; the old one stops.
