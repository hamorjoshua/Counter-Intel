# Counterintel

Veyr, November 1951. As head of station in a divided city, you have six agents and a desk full of accounts that sometimes contradict each other. One agent reports to the Lesovian Directorate. You decide what to believe and what headquarters hears.

[Operations manual](OPERATIONS.md)

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

The repository tests open the game in headless Chromium. They use `/usr/bin/chromium`, a browser specified by `CHROMIUM_PATH`, or the browser installed by `npx playwright-core install chromium`.

```sh
npm test
npm run simulate
npm run build
npm run preview
```

The production build in `dist/` can be served from a static host. On HTTPS or localhost the service worker caches the station for offline play after the first successful load.

## Install on iPhone

Open the deployed game in Safari over HTTPS. Tap **Share**, choose **Add to Home Screen**, leave **Open as Web App** enabled if offered, then tap **Add**. Launch Counterintel from its compass icon while online the first time so the station can download its files. After that, you can open the game, advance days and file reports offline.

When an update finishes downloading, **Load update** reopens your current view with your saved posting. You can also keep playing and use the update the next time you open the app.

## Reviewing the prose

With the Vite development server running, run `python scripts/repetition.py` from the repository root. It uses Python Playwright and Chromium. Supply `--url` for another local server, `--chromium` for another browser executable, or `--seeds 1 2 3` to choose postings. The audit plays 120 days per seed, opens the station and its registers, visits sector and personnel files, and reads reports before and after filing. It counts a sentence once per distinct file or page. Use `--json` for the full counts and settled samples.

## Project history

Counterintel starts from [Spyish](https://github.com/hamorjoshua/Spyish) at commit [47276a3](https://github.com/hamorjoshua/Spyish/commit/47276a39445529d3e5f7d0e2c5b7763962d440e8). The second milestone follows the consequences of the station’s decisions across successive reports. A campaign reckoning belongs to a later milestone.
