# Wildfire Engineers — FLL team website (WCDC, Hartsdale)

No AI Future name or links on the site (Giovanny, 2026-12-04).

Static site, no build step: open `index.html` in a browser. Styles in `assets/style.css`.
Open the site from the full folder to rehearse offline. Fonts, photos, diagrams and the run sample are local.
The source is the team's November 21 Robot Design rehearsal script, with measurements verified against WCDC run logs through December 12, 2026.

Parent OK for the website from Giovanny on December 4, 2026. First names only. Existing photos approved December 14, 2026.

## Presenting

Use **Start presentation** for the full sequence or **Present** in the header for the section in view.
Use the arrows, Page Up / Page Down, or Back / Next. The menu jumps to a cue. Escape exits fullscreen or closes the viewer.
With the data slider focused, arrows inspect runs. Tab to the Next button to resume advancing.
Photos open in their own viewer. There is no timed advance.

The ten views follow seven script sections. Driving splits into the mission examples and Milly’s sensor explanation.
Testing splits into two readings, the full set of comparable trials, and the season count.

## Updating the evidence

- Count one CSV per logged attempt, including tests and partial runs. The six session counts in order are 156, 130, 75, 105, 132 and 194.
  The total appears in the social description, stats and testing view. The chart uses a 200-run scale.
- For the Nov 14 Run D plot, sort the 75 logs by time and take the first drive in each. Each has a plan of 600 mm.
  The array in assets/story.js is the signed heading_err in degrees. The heading colors use the dashboard limits of 1° and 2.5° on absolute error.
  The median absolute error is 0.36°. The counts are 65 green, 7 yellow and 3 red.
- Examples 53 and 72 are the 11:38:25 and 12:14:05 drives. Their distances are encoder estimates.
  The comparison shows two attempts, with no claim that one specific code change caused the difference.
  The logs do not identify a competition robot. Keep robot-specific scores out until confirmed.
- The logger rounds to hundredths. The old rehearsal value of 0.002° cannot be checked against this export.
- The five animated diagrams are inline in index.html so pause, replay and reduced motion work offline.
  Original illustrations in img/diagrams are reference files. The field positions follow the BIOGLOW rulebook, pages 6 and 8.
  The Run D line illustrates the mission grouping, not recorded coordinates.
- The sensor excerpt shows two lines from team_setup.py. Update cache query versions in index.html after editing CSS or JS.
- The three font families are self-hosted under assets/fonts with their OFL licenses.

## Photos in use (2026-12-14)

From the Drive folder "WCDC Lego Robotics/Wildfire Engineers" (IMG_1503–1657, Dec 2026), cropped to 1600×1200 (hero 1200×1500):
hero-team-robot = IMG_1529 · robot-base-top = 1514 · attachments-table = 1503 · attachment-check = 1518 ·
run-setup-field = 1580 · launch-attachment = 1609 · robot-ready = 1625 · launch-lineup = 1645 · showing-attachment = 1538.
hub-gyro-code = 1513 (hub only; caption changed, no code shown) · field-red-blue = 1577 (field only; caption changed).

The annotated robot uses the uncropped IMG_1513 in drive-base.webp. The gallery includes two more close-ups,
gear-detail.webp from IMG_1519 and frame-detail.webp from IMG_1656. Neither is labeled as a specific attachment version.
Add new photos directly to the gallery in index.html and use descriptive alt text for the enlarged caption.
