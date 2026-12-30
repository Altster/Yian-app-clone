# Design rules

A private daily mood journal for one person, used one-handed on an iPhone. Plain HTML, CSS and JavaScript in `index.html`; no build step. The React Native code in the skills does not apply here, the design rules do.

- **Scope:** a day is a rating, one picture and a short brief of what happened, nothing else. No habits, tags or places. Statistics come from ratings only, and stay hidden until there are enough days to mean something.
- **Check-in:** a popup with the dial, the picture and the brief appears whenever the app opens and today is not rated. It saves only on Save.
- **Navigation:** Home, the year (named after the current year, 2027 at the earliest), Timeline and Stats, around a central Add button, because adding an entry is the core action. Settings sits behind the header icon. Days, events and editors open as sheets, each with a visible Done or Cancel.
- **Calendar tab:** three views. Pixels and Months show a whole year; Pictures shows one month per page, swiped sideways, because a year of pictures on one screen is too cluttered.
- **Signature:** the pixel. Mood is always a rounded square in the mood palette, or an arc of them on the day sheet.
- **Color:** one theme at a time from `LOOKS` (page, tint, inner, text on tint, accent, empty). The tint marks the main card on a screen; everything else stays plain. No gradients, no blur.
- **Shape:** radii 8, 12 and 18. The year card is 22.
- **Type:** the system font. Titles 26, card titles 19, body 17, captions 14.
- **Motion:** presses scale to 0.96; the segmented thumb, checkmarks and sheets move on springs or strong ease-out; a newly rated day pops once in the calendar. Nothing animates on page load. Reduced motion turns it all off.
- **Icons:** one line-icon set in `ICON`. Emoji appear only where the person typed them.
- **Offline:** always. No network requests beyond the app's own files, except registering for the reminder.
