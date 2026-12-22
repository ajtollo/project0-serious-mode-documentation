# Design gaps

> Status: Open list, updated as decisions are made

Conflicts between the design docs and the game, and inside the docs themselves. First compared 2026-12-22: docs `main` (`24520e1`) and `docs/letter-grade-enhancement` (`5b17bbe`) against game `feature/idle-ui-shell` (`c5342c7`).

When one is settled, fill in **Decision** with the date.

## New design vs. the game as built

| # | Topic | Game today | Design docs | Decision |
|---|---|---|---|---|
| G1 | What a ship is | 4 fixed classes, one ship each, upgraded per class | Many individual ships: own rarity, base stats, growth rates and history; duplicates allowed | Open |
| G2 | Getting ships | Unlock a class with Drives | Manufactured from blueprints and materials (no manufacturing doc yet) | Open |
| G3 | Upgrades | ATK, HP, DEF and fire rate bought separately, no cap | Offense / Defense / Agility tracks that raise several stats at once, with a level ceiling | Open |
| G4 | Stats | 4 per class | 7 primary and 7 secondary | Open |
| G5 | Currency | Coins and Drives only | Credits, Essence, Repair Materials, enhancement materials, Protection Items. Is Credits the new name for Coins? | Open |
| G6 | Campaign size | 10 stages, 1-1 to 1-10 | Ascension key items come from 3-10 and 10-10, so at least 10 chapters | Open |
| G7 | Server | Offline game, local save files | Upgrades, synthesis and ascension validated server-side with permanent history | Open |
| G8 | Paid content | No ads or in-app purchases | Optional paid cosmetics; premium currency mentioned in Synthesis | Open |

G1 and G7 come first: they decide the save format and the architecture that everything else sits on.

## Contradictions inside the docs

| # | Topic | Conflict | Decision |
|---|---|---|---|
| D1 | Second Ascension level | [Ship Ascension](feature/ship-ascension.md): a new tier where the ship reaches 99 **again**. [Ship Ascension System](ship-ascension-system.md): level is never reset and both ascensions need 99, so a ship that did the first already qualifies for the second | Open |
| D2 | Level ceiling | [Ship Leveling](feature/ship-leveling.md) stops at 99; [Ship Leveling & Upgrading](ship-leveling-upgrading.md) has ceilings of 100, 200 and 300 | Open |
| D3 | Limit Break | On `main` it exists; the unmerged `docs/letter-grade-enhancement` branch removes it. That branch is newer | Open: merge the branch? |

## No design yet

- **Manufacturing**: leveling, synthesis and ascension all depend on it.
- **Rerolls and Bonus Stats**: mentioned in the ascension doc only.
- **Pilots**: only the unlock point is known.
- **Attachment basics**: slots, sources and equip rules. Only enhancement is detailed.
- **Ship classes and collection**: the doc has no confirmed rules.
- **From the game's own open items**: skill upgrades, leader mode, 5th squad slot, Hangar tab.
