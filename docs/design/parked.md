# Parked

Decisions held back for later. Pick these up before calling the related screen finished.

## Descriptive line under the header plaques

The sector and agent pages open on an enamel plaque. Each page used to carry a descriptive line as well:

- **Sector:** its description, e.g. "The Quadripartite Court sits in the old law school. Petitioners wait in the cloakroom." (`SECTORS[].description` in `src/content.js`)
- **Agent:** their access, e.g. "Quadripartite Court typing pool" (`agent.access`)

Both were set in serif beneath the plaque, then removed provisionally. The `.plaque-caption` style is still in `src/station/station.css`, and comments in `src/app.js` (`sectorPage`, `agentPage`) mark where the lines went. Decide whether they return, and where. The agent's access line also appears on the Rolodex card and Form P 1.

## Header plaques need a fuller pass

The enamel plaques on the sector and agent pages were shortened and their portraits given room. They work for now, but they still need a proper design pass: proportions, how large the art is at wider widths, and how they sit with the keys and forms below them.
