# Mood journal-year in pixels

A private mood journal for iPhone that installs from Safari. One pixel per day, no account, works offline.

- `index.html`: the whole app
- `manifest.json`, `icons/`: Home Screen name, icon and launch screens
- `sw.js`: offline support
- `MOBILE-DESIGN.md`: design rules to keep to when changing the app
- `.claude/skills/`: design skills for Claude Code (MIT, licenses included), from [draftbit/mobile-taste-skill](https://github.com/draftbit/mobile-taste-skill) and [solinkz/micro-interactions-skill](https://github.com/solinkz/micro-interactions-skill)

Each day is one rating from 0 to 10, one picture and a short brief. Ratings, briefs, events and settings are saved in `localStorage`. Pictures are saved in IndexedDB, because `localStorage` only holds about 5 MB. Journal data never leaves the phone.

## Daily reminder

`.github/workflows/reminder.yml` sends one notification a day between 5 and 8 pm in the phone's time zone. To set it up, open Settings, Daily reminder in the Home Screen app and add the setup key as a repository secret named `REMINDER`. Never commit the key: it can send notifications to the phone. The reminder carries no journal data.

## Sample data

Settings, Try with sample data opens made-up days, pictures and events. It uses its own storage (`moodJournal.sample` and the `moodJournalSample` picture database), so the real journal is never touched, and leaving deletes it.
