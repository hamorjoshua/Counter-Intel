# Spyish

Spyish is a mobile idle strategy game set in the fictional Meridian Isles. Reports arrive as the islands change. Read what each source saw, decide which cases are worth a second look, and put a limited number of field teams where they can do the most good.

## Play locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Run `npm test` for the simulation checks. Build a production copy with `npm run build` and serve `dist/` over HTTPS or localhost. Use `npm run preview` to test that copy on your machine.

The production build works offline after its first full load. On a supported phone, install it from the browser or add it to your home screen. Your network saves on the current device.

## Run the network

- **Network** shows the districts and their latest reports. Select a district to see what its teams have learned, or choose **Watch the network** to follow reports as they arrive.
- **Assessments** bring evidence, deadlines, and response costs together. **Coordinate quietly** limits the cost and reach of your response. **Issue broad advisory** can do more, with a higher cost if the reports turn out to be wrong. **Close without advisory** uses no budget. Leave an assessment open if you want teams to keep checking it.
- **Teams** lets you move field teams between districts or recruit a permanent team. More reporting in one district means fewer teams are available elsewhere. Recruitment draws from the same budget as your responses.
- **Archive** records reports, decisions, and the outcomes that later shifts reveal.

The opening assessment starts with conflicting reports about a possible service cancellation in Breakwater. You can respond immediately or reassign a team from another district to gather more evidence before the assessment expires.

Choose **1×**, **4×**, or **10×** to run live shifts, pause at any speed, or advance one shift at a time. A shift takes 18 seconds at 1×. Watch mode includes a 4× shortcut.

**Away work** runs independently of the live clock, even when live shifts are paused. It prepares one **archive brief** per five minutes away, up to eight briefs in storage and eight hours per absence. Partial progress carries over. When you return, one available brief can strengthen a field report per live shift. Shifts, assessments, deadlines, and responses wait for you to return. New games start with Away work on. Previously paused saves start with it off.

Run `npm run balance` to compare 200 shifts from the same opening. Two strategies ignore or dismiss every case. Two others issue a broad advisory at 85% confidence when affordable, and split four teams across the opening cases. One keeps that deployment for the full run. The other moves the teams as cases open and close. The report tracks trust, budget, cases, distinct incident titles and advisories.
