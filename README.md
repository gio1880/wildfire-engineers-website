# Wildfire Engineers — FLL team website (WCDC, Hartsdale)

No AI Future name or links on the site (Giovanny, 2026-12-04).

Static site, no build step: open `index.html` in a browser. Styles in `assets/style.css`.
Content comes from the team's Robot Design script (Google Doc "Wildfire Engineers · Robot Design Presentation and
Rubric Review", 2026-11-21) and the run data in `Desktop\FLL Robot Code\WCDC Code\robot-data` (466 runs, Oct 31 – Nov 21).

Parent OK for the website: Giovanny, 2026-12-04. Names: **first names only**. Faces: **OK** (Giovanny, 2026-12-14).

## Diagrams

Animated SVG diagrams (plain SVG, no scripts) in `img/diagrams/`. Each one sits next to a part of the story:
`field-plan` (red/blue sides, trips), `aligner` (front aligner centering the robot), `lever` (motor arm vs passive lever),
`drift` (with/without gyro correction), `homing` (timed move vs home first), `accuracy-precision` (four targets).
They are drawings. `field-plan` traces the mission spots from the official BIOGLOW Robot Game Rulebook map (p. 8; left launch = red, right launch = blue, p. 6). Mission-to-run links come from the WCDC code comments: Run B = M1, Run A = M2, Run C = M3, Run D = M4 + M5.
After changing `assets/style.css`, bump `?v=` on its link in `index.html` so browsers load the new file.

## Adding photos (no code changes needed)

The hero photo shows a "coming soon" box until it exists. Every other photo slot is **hidden** until its file exists:
the dashboard screenshots appear in the data section, and the rest fill a "Photos" gallery that appears on its own.

Drop a file into `img/` with one of these exact names and it replaces the dashed placeholder automatically:

| File | What to shoot |
|---|---|
| `img/hero-team-robot.jpg` | Team with the robot (top of page) |
| `img/field-red-blue.jpg` | Field mat split into red and blue sides (photo or drawing) |
| `img/front-aligner.jpg` | Front aligner lining up on a mission model |
| `img/arm-v1-motor.jpg` | Version 1: the two-motor lifting arm |
| `img/arm-v2-lever.jpg` | Version 2: the passive hinged lever |
| `img/hub-gyro-code.jpg` | Hub + the Pybricks drive code line |
| `img/arm-homing.jpg` | An arm in its home position |
| `img/dashboard-before.png` | Dashboard screenshot: the 13° run |
| `img/dashboard-after.png` | Dashboard screenshot: a group of runs after tuning |

Resize to ~1600 px wide before adding (keeps the repo small). Landscape 4:3 fits best.

## Photos in use (2026-12-14)

From the Drive folder "WCDC Lego Robotics/Wildfire Engineers" (IMG_1503–1657, Dec 2026), cropped to 1600×1200 (hero 1200×1500):
hero-team-robot = IMG_1529 · robot-base-top = 1514 · attachments-table = 1503 · attachment-check = 1518 ·
run-setup-field = 1580 · launch-attachment = 1609 · robot-ready = 1625 · launch-lineup = 1645 · showing-attachment = 1538.
hub-gyro-code = 1513 (hub only; caption changed, no code shown) · field-red-blue = 1577 (field only; caption changed).
Still empty: front-aligner, arm-v1-motor, arm-v2-lever, arm-homing (need someone who knows which attachment is which).

## Still to confirm (from the script's own notes)

- ~~Last year's team name~~ confirmed **Tidal Engineers** (2026-12-04).
- **0.002°** is in degrees and is the same heading-error measure as the **13°** reading.
- Which dashboard score the red "below 75%" means.
- Which robot was picked for competition and what the comparison showed (page says it generally).
- Names for the Missions 4–5 and Mission 12 groups, and the team's FLL team number.
- ~~Spelling~~ confirmed **Milly** (2026-12-04).
