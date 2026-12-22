# Design gaps

> Status: Open list, updated as decisions are made

Conflicts between the design docs and the game, and inside the docs themselves. First compared 2026-12-22: docs `main` (`24520e1`) and `docs/letter-grade-enhancement` (`5b17bbe`) against game `feature/idle-ui-shell` (`c5342c7`). G9-G13 were added the same day with the Core Defense doc, and F1-F8 from a comparison with the Figma file.

When one is settled, fill in **Decision** with the date.

## New design vs. the game as built

| # | Topic | Game today | Design docs | Decision |
|---|---|---|---|---|
| G1 | What a ship is | 4 fixed classes, one ship each, upgraded per class | Many individual ships: own rarity, base stats, growth rates and history; duplicates allowed | **2026-12-22:** many individual ships, each with its own rarity, base stats and growth rates. A player can own several ships of the same model; they share the model, not the rolled values |
| G2 | Getting ships | Unlock a class with Drives | Manufactured from blueprints and materials (no manufacturing doc yet) | Open |
| G3 | Upgrades | ATK, HP, DEF and fire rate bought separately, no cap | Offense / Defense / Agility tracks that raise several stats at once, with a level ceiling | Open |
| G4 | Stats | 4 per class | 7 primary and 7 secondary | Open |
| G5 | Currency | Coins and Drives only | Credits, Essence, Repair Materials, enhancement materials, Protection Items. Is Credits the new name for Coins? | Open. **2026-12-22:** materials are [inventory](inventory.md) items, not currencies. Proposed: Protection Items are too, and Credits and Essence stay currencies |
| G6 | Campaign size | 10 stages, 1-1 to 1-10 | Ascension key items come from 3-10 and 10-10, so at least 10 chapters | **2026-12-22:** 10 chapters, 1-1 to 10-10, for the second playtest. Pilots come after 10-10 |
| G7 | Server | Offline game, local save files | Upgrades, synthesis and ascension validated server-side with permanent history | Open |
| G8 | Paid content | No ads or in-app purchases | Optional paid cosmetics; premium currency mentioned in Synthesis | Open |
| G9 | Player input in battle | During a run the player can only change speed, squad orders, or retreat; ship skills cast themselves | [Core Defense](core-defense-system.md): Core Skill is activated manually. What happens if nobody activates it, as in an idle run? | Open |
| G10 | Core vs. OS | Every run defends the OS, with HP, regen and perks bought by the player | Core Defense: a Core that only some missions have, with HP rules set by the mission. Is the Core the OS, or a second thing to defend? | **2026-12-22:** the Core is the OS. See also G13 |
| G11 | Co-op | Single-player and offline | Core Defense: Multiplayer/Co-op missions with shared Core AP, checked by a server. No co-op design yet; depends on G7 | Open |
| G12 | Endless | Unlocked after 1-10 | Core Defense covers Campaign, Co-op and Patrol, not Endless. Does Endless use Core AP? | Open |
| G13 | OS upgrades in Core Defense | OS HP, regen and perks bought by the player apply to every run | Core Defense: each mission defines the Core's HP rules. Do the player's OS upgrades and perks still apply? | **2026-12-22:** yes, they apply. Whose apply in co-op is open, with G11 |

G1 and G7 come first: they decide the save format and the architecture that everything else sits on.

## Contradictions inside the docs

| # | Topic | Conflict | Decision |
|---|---|---|---|
| D1 | Second Ascension level | [Ship Ascension](feature/ship-ascension.md): a new tier where the ship reaches 99 **again**. [Ship Ascension System](ship-ascension-system.md): level is never reset and both ascensions need 99, so a ship that did the first already qualifies for the second. Figma in-progress shows MK-II restarting at Lv 1 and marks it as an open question | **2026-12-22:** one continuous level that never resets. Ascension I at 99 opens level 100; Ascension II at 199 opens level 200 and Pilots. Figma in progress still needs updating |
| D2 | Level ceiling | [Ship Leveling](feature/ship-leveling.md) stops at 99; [Ship Leveling & Upgrading](ship-leveling-upgrading.md) has ceilings of 100, 200 and 300 | **2026-12-22:** 99 for MK-I and 199 for MK-II. The MK-III ceiling is not defined |
| D3 | Limit Break | On `main` it exists; the unmerged `docs/letter-grade-enhancement` branch removes it. That branch is newer | **2026-12-22:** removed. The branch was merged into `main`. Figma Master still shows it, see F1 |

## Figma vs. the docs and the game

From the Figma file `CTRL-ZED Redesign`, compared 2026-12-22. **Master** is the page `★ Master · Hi-fi`, the approved design. **In progress** is `DEV · In progress` (UI v4), which replaces Master screens once reviewed and approved. The level restart after ascension is under D1.

| # | Topic | Conflict or gap | Decision |
|---|---|---|---|
| F1 | Outdated Master screens | Attachments and Enhance show numeric levels, Limit Break and 3 slots; in progress has letter grades and 6 slots. Hangar screens still show the old 5-tab layout behind them, and Controls still lists Upgrades | Open |
| F2 | Missing logbook screens | In progress moves the Hangar into a logbook. Fleet, Build, Synthesis (HYb) and Salvage (HSb) are drawn, not approved yet. Full ship detail and new ship result have no logbook version | Open. **2026-12-22:** the logbook replaces the Hangar tab and its side panel, from the second playtest. A logbook button in the top bar opens it at Fleet. **2026-12-22:** the logbook uses the compact look (Figma H1m-A): a two-page book as a centred pop-up, with the hub visible around it and the section tabs in its header. Fleet, Build, Synth and Salvage are drawn in it in lo-fi; the pages are not approved and the hi-fi still shows the large book. The missing screens still need drawing |
| F3 | Settings | The in-progress logbook has no Gameplay section, which Master has. Voice volume is in both, but the game's handoff notes say it was dropped | Open |
| F4 | Shared keys | In progress: Q/E switches ship and also turns logbook pages; 1-4 picks a side panel tab and also a logbook section. Is it clear which applies while the logbook is open? | Open |
| F5 | Profile and achievements | In progress shows 120 achievements with tiers and a Friends tab. The game has 32 achievements without tiers and is offline. Friends depends on G7 | Open |
| F6 | Built but not designed | Stance and target orders, choosing a patrol stage, and the par timer are in the game but in neither design. Keep them? | Open |
| F7 | Designed but not drawn | Core Skill and Core AP, donor repair, and where the player sees materials, Essence and ascension keys have no screen | Open. **2026-12-22:** the inventory will be a logbook page. It is drawn in Figma in progress (I1-I4, and I1s-I4s in the compact look, lo-fi) but not approved. It covers materials and, as proposed, ascension keys. Essence, Core Skill, Core AP and donor repair still have no screen. See [Inventory](inventory.md) |
| F8 | Squad mix | Master allows one ship per class, like the game. In progress allows any class mix. G1 is settled, so this can be decided | Open |

## No design yet

- **Time trials**: wanted for the second playtest. Stages, ranks, rewards and fixed or own power are undecided. The game removed timed replays of cleared stages, so this brings them back.
- **Tickets**: wanted for the second playtest, for time trials and other uses (2026-12-22). The other uses, ticket types, sources, limit and refill are undecided.
- **Manufacturing**: leveling, synthesis and ascension all depend on it.
- **Rerolls and Bonus Stats**: mentioned in the ascension doc only.
- **Pilots**: only the unlock point is known. Core Defense also mentions a Pilot AP resource that no doc defines.
- **Multiplayer/Co-op**: party size, missions, networking and rewards. Core Defense depends on it.
- **Core Defense values**: listed under [Deferred Decisions](core-defense-system.md#8-deferred-decisions).
- **Attachment basics**: slots, sources and equip rules. Only enhancement is detailed.
- **Ship classes and collection**: the doc has no confirmed rules.
- **From the game's own open items**: skill upgrades, leader mode, 5th squad slot, Hangar tab (now replaced by the logbook, see F2).
