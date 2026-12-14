# STARFALL // CRITICAL ORBIT (v2)

A browser-based educational Cold War / neutron-star crisis simulator styled as a classified 1983 command center. No build step, no server, no dependencies: it is plain HTML, CSS and JavaScript.

## Files (keep all five together in the same folder)
`index.html` · `style.css` · `game.js` (story engine and incidents) · `extras.js` (agencies, timed alerts, briefings) · `README.md`

## Publish on GitHub Pages
1. Sign in at github.com and click **New repository**. Name it (for example `starfall`), make it **Public**, and click **Create repository**.
2. On the new repo page click **uploading an existing file**. Unzip this project and drag **the files inside the folder** (index.html, style.css, game.js, extras.js, README.md) into the page. `index.html` must be at the top level, not inside a subfolder.
3. Click **Commit changes**.
4. Go to **Settings → Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Wait 1–2 minutes. Your game will be live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

*Replacing an existing site:* open your current repo, click **Add file → Upload files**, drop in these files (overwriting the old ones, and add the new `extras.js`), and commit. Pages redeploys automatically. If you still see the old version, hard-refresh (Ctrl/Cmd+Shift+R).

## How to play
Seven incidents, 45 seconds each. Read the briefing, weigh the five agencies' conflicting advice, then choose. Choices shift crisis pressure, DEFCON, hotline status and each agency's confidence in you. If the timer runs out an automated (escalating) hold is applied. Three endings: **After the Light**, **The Cold Peace**, **Winter Without Morning**. Sound alerts are off by default (button in the top bar).

## Real vs. fictional
Real: neutron stars, gravitational waves, inspiral, mergers, kilonovae, heavy-element formation; the Manhattan Project, Trinity, Hiroshima/Nagasaki, DEFCON, the Cuban Missile Crisis, Able Archer 83, the Berlin Wall, and the dissolution of the USSR. Fictional: the 1983 observatory, the warning-system fault, the agencies' dialogue, all decisions and endings. **A neutron-star merger cannot cause a nuclear war.** DEFCON is a readiness scale, not a countdown.

## Changes in v2
Agency war room with conflicting advice and confidence meters, timed FLASH emergency messages, DEFCON ladder, TOP SECRET stamp and redacted dossier panel with real science/history briefings and intercepts, shuffled option order, danger-state effects, debrief screen. Fixed an original bug where the hotline status was read from the wrong data column, which made the best ending unreachable.
