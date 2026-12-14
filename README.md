# STARFALL // CRITICAL ORBIT (v2)

A browser-based educational Cold War / neutron-star crisis simulator styled as a classified 1983 command center. No build step, no server, no dependencies: it is plain HTML, CSS and JavaScript.

## Files (keep all four at the TOP LEVEL of the repo)
`index.html` · `style.css` · `starfall.js` (the whole game) · `README.md`

## Publish on GitHub Pages
1. Sign in at github.com and click **New repository**. Name it (for example `starfall`), make it **Public**, and click **Create repository**.
2. On the new repo page click **uploading an existing file**. Unzip this project and drag **the files inside the folder** (index.html, style.css, game.js, extras.js, README.md) into the page. `index.html` must be at the top level, not inside a subfolder.
3. Click **Commit changes**.
4. Go to **Settings → Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Wait 1–2 minutes. Your game will be live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

*Replacing an existing site:* open your current repo, click **Add file → Upload files**, drop in these files (overwriting the old ones, and add the new `extras.js`), and commit. Pages redeploys automatically. If you still see the old version, hard-refresh (Ctrl/Cmd+Shift+R).

## How to play
10 incidents plus up to 3 ripple incidents triggered by your behavior (White House confrontation, launch detection, treaty signing). Each has a 40-second window. A **directive** arrives from an agency naming one specific action. **Obeying** raises that agency's loyalty; **defying** lowers it (White House at zero = you are fired, Pentagon at zero = the generals take over). Agencies also advise: following advice gives +8 loyalty, ignoring it −5. Every action shows its trade-offs on four meters (war risk, Soviet trust, readiness, public confidence). Mid-timer intercepts scroll across the screen and can change an action's risk, so read them. High war risk drains public confidence every turn.

**11 endings:** After the Light, The Thaw, The Cold Peace, The Armed Peace, The Long Alert, The Good Soldier, The Lone Arbiter, Winter Without Morning, Relieved of Command, The Generals' Hour, The Panic.

## Real vs. fictional
Real: neutron stars, gravitational waves, inspiral, mergers, kilonovae, heavy-element formation; the Manhattan Project, Trinity, Hiroshima/Nagasaki, DEFCON, the Cuban Missile Crisis, Able Archer 83, the Berlin Wall, and the dissolution of the USSR. Fictional: the 1983 observatory, the warning-system fault, the agencies' dialogue, all decisions and endings. **A neutron-star merger cannot cause a nuclear war.** DEFCON is a readiness scale, not a countdown.

## Changes in v3
Rebuilt around obey-or-defy dilemmas with visible trade-offs, agency loyalty, scrolling intercept banners and a news ticker, ripple events and 11 endings.
