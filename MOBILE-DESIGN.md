# Design rules

A private daily mood journal for one person, used one-handed on an iPhone. Plain HTML, CSS and JavaScript in `index.html`; no build step. The React Native code in the skills does not apply here, the design rules do.

- **Scope:** a day is a rating, one picture and a short brief, and can be starred. No habits, tags, places, events, streaks or reminders. Every day is expected to have a brief, so having one is never marked.
- **One place each:** nothing is shown twice. Home is today and this month; the year tab is the overview; Memories brings good days back (one from Pip, the starred wall, and search); Stats is for averages. Extra Home widgets are off until chosen in Settings.
- **Star:** the one mark a day can carry. It appears on that day everywhere: month, year, pictures, Memories and the full picture.
- **Check-in:** a popup with the dial, the picture and the brief appears whenever the app opens and today is not rated. It saves only on Save.
- **Earlier days are view-only:** tapping one shows it, never an editor. In the Home month it opens under the calendar; elsewhere it is a sheet. Edit works on a copy, and saving, starring or deleting on any day but today asks first.
- **Pip:** the companion, always the color of a 4, whatever the rating. It asks about today in the check-in popup and on Home, reacts to the rating, and says thank you once. It never nags, shows guilt or brings up a low day, and is always happy to see the person, whatever the rating. A low day changes the words, the sound and the confetti, never Pip's smile.
- **Sound:** short synthesized notes, no files. Ratings play a rising scale. Moving around the app makes only a small, quieter cue (`CUES`), never on launch. Always optional in Settings, and never stops music already playing.
- **Navigation:** Home, the year (named after the current year, 2027 at the earliest), Memories and Stats, around a central Add button, because adding an entry is the core action. Settings sits behind the header icon. Days open as sheets with a visible Done.
- **Calendar tab:** two views. Moods shows a whole year of pixels; Pictures shows one month per page, swiped sideways, because a year of pictures on one screen is too cluttered.
- **Signature:** the pixel. Mood is always a rounded square in the mood palette, or an arc of them on the day sheet.
- **Mood of the app:** a cottage room, not a dashboard. Home opens on Pip on a windowsill; the window shows the local time of day (sun and moon in their real place) and, if turned on, the local weather. Never the mood. Drawn in flat SVG shapes in `room()`.
- **Color:** one theme at a time from `LOOKS`. The default, Cottage, is painted sage walls, deep green and wood, with lamplight amber as the dark-mode accent. Near-black text, and the accent as a solid fill on whatever is selected. Past days without a rating are filled; days to come are hollow. No gradients, no blur.
- **Surfaces:** content sits straight on the page, grouped by space and hairlines. Never a stack of rounded cards. Only the Stats headline and grouped rows in sheets have a surface. Pictures look like prints, with a pale border.
- **Shape:** radii 8, 12 and 18; sheets 28.
- **Type:** Young Serif (`fonts/`, OFL) for titles, big numbers and Pip. The system font for everything read or tapped at small sizes.
- **Motion:** presses scale to 0.96; the segmented thumb, checkmarks and sheets move on springs or strong ease-out; a newly rated day pops once in the calendar. Only Pip and the room move on their own: steam, clouds, birds, leaves, smoke and rain, all slow, and in step after a redraw. Reduced motion turns it all off.
- **Icons:** one line-icon set in `ICON`; filled means on. The Home Screen icon is the grid of mood pixels, never Pip.
- **Offline:** always. No network requests beyond the app's own files.
