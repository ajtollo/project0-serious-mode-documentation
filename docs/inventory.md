# Inventory

> Status: Partly decided (2026-12-22). Only the items under **Confirmed** are decisions; everything marked proposed still needs approval. Nothing here is built yet.

What the player holds, and where they see it. The rules for each item stay in its own system doc, linked below.

## Confirmed (2026-12-22)

- Ships are like characters. They are **not** in the inventory.
- Attachments, materials and the other things the player holds **are** in the inventory.
- The inventory is viewed as a page in the logbook.
- A bag button in the top bar opens the logbook at the Inventory. Its key, B, is proposed.
- A logbook button beside it opens the logbook at Fleet. Its key, L, is proposed.
- The logbook, with this page, is part of the [second playtest](../issues/playtest-2-checklist.md). It replaces the Hangar tab and its side panel.
- The logbook uses the compact look: a two-page book as a centred pop-up, with the hub visible around it. It looks like a real book and has no logbook title. The section tabs are ribbons on its right edge.

## Groups (proposed)

| Group | Contents | Rules |
|---|---|---|
| Attachments | Attachment Cards | [Attachment Card System](feature/attachment-card-system.md), [Enhancement](attachment-card-enhancement-system.md) |
| Materials | Enhancement materials | [Enhancement](attachment-card-enhancement-system.md), section 6 |
| | Repair Materials | [Synthesis](synthesis-system.md), section 9 |
| | Manufacturing materials and blueprints | No manufacturing doc yet, see [Design gaps](design-gaps.md#no-design-yet) |
| Consumables | Protection Items | [Enhancement](attachment-card-enhancement-system.md), section 10 |
| | Tickets | No design yet, see [Design gaps](design-gaps.md#no-design-yet) |
| Key Items | Ascension I and Ascension II keys. Reusable, never used up | [Ship Ascension System](ship-ascension-system.md), section 2.3 |

## Outside the inventory

- **Ships** (confirmed).
- **Credits and Essence** (proposed): they are currencies, not items. Whether Credits is the new name for Coins is open, see G5 in [Design gaps](design-gaps.md).

## UI: logbook Inventory page (planned)

Drawn in the Figma file `CTRL-ZED Redesign`, page `DEV · In progress`, section `6 · Inventory (book view)`, each screen in lo-fi and hi-fi. Replaced by the approved version below.

Redrawn in lo-fi in the compact look with smaller items, 12 per page: screens I1s to I4s, section `6 · Inventory, smaller items (lo-fi)`. The content is the same. The hi-fi still shows the large book and items.

Redrawn again in lo-fi with the same book look as the Hangar pages: screens I1n to I4n, section `6 · Inventory, book look (lo-fi, proposal 22 Dec 2026)`. Approved 2026-12-22. The hi-fi, screens I1h to I4h, is drawn from it in section `6 · Inventory, book look (hi-fi, 22 Dec 2026)`. Approved 2026-12-22 and on the page `★ Master · Hi-fi`, section `7 · Inventory`. Not in the game yet. Items use the poster card (look A, picked 2026-12-22): large art, a colour band with the rarity or type, and a dark name plate.

- Confirmed: the inventory is a page in the logbook, and it does not list ships.
- Proposed: everything below, which describes the drawing.
- From the ascension design: a missing Ascension key should show where it is obtained. That rule is for the Ascension screen; repeating it on this page is proposed.

Layout: tabs in the header switch between the four sections (bookmarks on the right edge in I1 to I4). The left page is a grid, and the right page shows the selected item.

| Screen | Bookmark | Group | Top tabs | Right page |
|---|---|---|---|---|
| I1 | Cards (page title "Attachments") | Attachments | All, Equipped, Spare | Main stat, sub stats, next grade, equipped on. Buttons: Enhance, Go to ship |
| I2 | Mats | Materials, including blueprints | All, Enhance, Build, Repair | Used for, where to get it, salvage. Buttons: Go to enhance, Salvage |
| I3 | Items | Consumables | All, Protect, Tickets | Tickets show count, limit and next refill |
| I4 | Keys | Key Items | All, Owned, Missing | A missing key stays visible, with where to find it |

Item names, counts and ticket numbers in the drawing are placeholders. Drop sources and Essence amounts are marked TO DECIDE on screen.

## Open questions

- Whether the bag can be opened during a run.
- The four groups and their names. Figma shortens them to Cards, Mats, Items and Keys.
- Whether the "Side panel · F" button is dropped. The compact look leaves it out (proposed); the hi-fi still has it. No side panel version is drawn, and the logbook replaces the Hangar side panel.
- Names of the enhancement materials, the Protection Item and the two Ascension keys.
- Where attachments, materials, blueprints and Protection Items come from.
- Limits: is there a cap on slots or on how many of an item can be held?
- Tickets: types, uses, sources, limit and refill.
- What happens to duplicate Attachment Cards.
- Salvage covers "other non-premium inventory items". Does that include tickets, Protection Items and Key Items? See [Essence](synthesis-system.md#essence).
- Where the player sees Credits and Essence, if they stay outside the inventory.
