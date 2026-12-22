# Wild Fire Engineers — FLL team website (WCDC, Hartsdale)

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

The fifteen views follow the eight parts of the tree-themed script (December 21, 2026): Roots, Trunk, Branches, Code, Code walk,
Rings, Fire scar and New growth. The look matches the team's tree poster: brown and ember backgrounds, cream cards.
The forest theme is the last block in `assets/style.css`. The code walk and tree rings are in `assets/forest.js`.

## Updating the evidence

- `assets/runs.js` holds every logged run as [minute of day, group, heading error of the first drive of 100 mm or more].
  Groups: 1 = missions 4 + 5, 2 = missions 8 + 9, 3 = Mission 3, 0 = other. null = no such drive.
  Session counts: 156, 130, 75, 101, 132, 194 and 92, for 880 (October 31 to December 19). 705 up to 1°, 35 up to 2.5°, 34 above, 106 null.
  When adding a Saturday, update the counts in index.html too (hero, stats, social description, key, headings).
- Nov 14 repeatability plot: first 600 mm drive of each of the 75 missions 4 + 5 logs, in time order. The array is in assets/story.js.
  65 green, 7 yellow, 3 red. The median absolute error is 0.36°.
- Run 53 (11:38:25) ended 4.89° off but turned only 0.38° during the drive, so it was already turned before it moved. The cause is unknown.
- Slow turn: median 45° turn on missions 8 + 9, 6.62 s (16 turns) before the December 12 change, 0.64 s (127 turns) after.
- Mission 3: 19 of the 34 big misses. On December 19 the wheel readings turned right while the gyro turned left on all 13. The cause is not proven.
- The logs do not say which robot ran, so the site makes no robot comparison.
- The code walk lines come from Run_D.py, and the setup lines from team_setup.py. Check them again if the robot code changes.
- The five animated diagrams are inline in index.html. Field positions follow the BIOGLOW rulebook, pages 6 and 8. Routes are sketches.
- Update the cache query versions in index.html after editing CSS or JS. Fonts are self-hosted under assets/fonts with their OFL licenses.

## Photos in use (2026-12-14)

From the Drive folder "WCDC Lego Robotics/Wildfire Engineers" (IMG_1503–1657, Dec 2026), cropped to 1600×1200 (hero 1200×1500):
hero-team-robot = IMG_1529 · robot-base-top = 1514 · attachments-table = 1503 · attachment-check = 1518 ·
run-setup-field = 1580 · launch-attachment = 1609 · robot-ready = 1625 · launch-lineup = 1645 · showing-attachment = 1538.
hub-gyro-code = 1513 (hub only; caption changed, no code shown) · field-red-blue = 1577 (field only; caption changed).

The annotated robot uses the uncropped IMG_1513 in drive-base.webp. The gallery includes two more close-ups,
gear-detail.webp from IMG_1519 and frame-detail.webp from IMG_1656. Neither is labeled as a specific attachment version.
Add new photos directly to the gallery in index.html and use descriptive alt text for the enlarged caption.

Added December 21: hero-tree.webp (painted tree from the poster with the base robot), the five attachment close-ups and four action photos,
all cropped from the same folder's December pictures used on the mechanical poster.

Added December 22: 3D models beside the real photos. `img/*-3d.webp`, `img/*-on-robot.webp` and `img/robot-3d*.webp` are used in the Branches
view (Real photos / 3D on the robot switch) and the Builds section. Made with AI help from the team's photos with LDraw parts;
arm angles, some connectors and undersides are estimated. The page says so under the Builds pictures. Keep that credit line.
