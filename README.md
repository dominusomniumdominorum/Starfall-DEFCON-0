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
You are the Director of a joint strategic analysis center, **1947 to 1991**. Enter a name to start a career. It autosaves in your browser (localStorage) and keeps advancing while you are away, up to 3 years of in-game time per visit. Time stops when priority traffic arrives, and it waits until you open it.

- **Crises:** 12 historical Cold War crises (Berlin Blockade to Afghanistan) plus the fictional Starfall thread from 1983. Routine directives from the five agencies arrive between them. Each has a 40-second window.
- **Orders:** every directive names one action. Obeying builds standing with that agency, refusing damages it. Agencies recommend actions too and remember whether you listened.
- **Consequences:** standing is shown as Allied, Supportive, Wary, Hostile or Breaking. Wary and hostile agencies act against you over the following months (data withheld, budget cut, allies cooled, leaks). Allied agencies help you. Resentment fades slowly over time.
- **Programs:** spend your monthly budget on early-warning, HUMINT, diplomacy and public affairs. Each level gives small, steady gains.
- **Endings:** 11, from After the Light to Winter Without Morning. Finished careers are recorded in a career record.
- Use the TIME button to run the clock at ×1, ×4 or ×12.

## Real vs. fictional
Real: neutron stars, gravitational waves, inspiral, mergers, kilonovae, heavy-element formation; the Manhattan Project, Trinity, Hiroshima/Nagasaki, DEFCON, the Cuban Missile Crisis, Able Archer 83, the Berlin Wall, and the dissolution of the USSR. Fictional: the 1983 observatory, the warning-system fault, the agencies' dialogue, all decisions and endings. **A neutron-star merger cannot cause a nuclear war.** DEFCON is a readiness scale, not a countdown.

## Changes in v4
Persistent career mode, idle time, agency simulation, budget and programs, 12 historical crises, restrained classification styling.
