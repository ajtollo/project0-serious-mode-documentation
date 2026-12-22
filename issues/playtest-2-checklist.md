# Second playtest checklist

> Status: Proposed scope, except the items under **Confirmed** (2026-12-22)

**Goal (proposed):** find out if getting, upgrading and swapping individual ships makes players want one more run. This build is also the trial run for the demo.

**Confirmed:**

- Ship level is continuous, with Ascension I at 99 and a peak of 199. Level 200 starts with Ascension II, which unlocks Pilots, so it is not in this playtest.
- The campaign runs from 1-1 to 10-10 and supports level 199. Pilots come after that.
- Extra content: time trials, tickets and key items. Their rules are not decided yet.
- The logbook is included, with its Inventory page. It replaces the Hangar tab and its side panel.
- Core Skills are included, with Core AP (added 2026-12-22). Their open rules are in [Core Defense](../docs/core-defense-system.md).

**Also included (proposed):** patrol and Endless.

**Target levels (proposed):** the levels at 3-10 and 10-10 follow from the ascension design; the rest spread the climb evenly.

| Chapter cleared | Ship level | Reward |
|---|---:|---|
| 1 | 33 | |
| 2 | 66 | |
| 3 | 99 | Ascension I key |
| 4 | 113 | |
| 5 | 128 | |
| 6 | 142 | |
| 7 | 156 | |
| 8 | 170 | |
| 9 | 185 | |
| 10 | 199 | Ascension II key, kept for the full game |

A ticked box means the game's own docs say it is built; retest it before the playtest. **Decide** items block the work under them. Codes such as G1 refer to [Design gaps](../docs/design-gaps.md).

## 1. Ships

- [x] **Decide:** many individual ships, or one per class (G1). Decided 2026-12-22: many individual ships, and several of the same model are allowed, each with its own rarity, base stats and growth rates
- [ ] **Decide:** starting ships, and what replaces Drive class unlocks (G2)
- [ ] Ship data: class, model, rarity, base stats, growth rates
- [ ] Accuracy, Speed and Evasion added to the current 4 stats (G4)
- [ ] Store owned ships, with a capacity limit
- [ ] Filter, sort and lock ships

## 2. Inventory

Ships are not inventory items (confirmed 2026-12-22). See [Inventory](../docs/inventory.md).

- [ ] **Decide:** the item groups (proposed: Attachments, Materials, Consumables, Key Items)
- [ ] Logbook Inventory page: Cards, Mats, Items and Keys (drawn in Figma, not approved)
- [ ] Store materials and blueprints
- [ ] Attachment cards: 6 slots, equip, swap, sort
- [ ] Key items: own section, never used up, show where a missing one is found
- [ ] Tickets: count, limit and next refill
- [ ] **Decide:** slot names, where cards come from, and their starting grade

## 3. Manufacturing

- [ ] **Decide:** recipes, rarity odds, and where materials and blueprints drop
- [ ] Build a ship: spend materials, roll rarity and growth

## 4. Squad

- [x] Leader, stance and target orders
- [ ] **Decide:** any class mix, or one per class (F8)
- [ ] **Decide:** keep stance and target orders (F6)
- [ ] Add, swap, move and remove ships in 4 slots

## 5. Progression

- [x] Commander level, ranks and 32 achievements
- [x] OS upgrades and perks
- [ ] Offense, Defense and Agility tracks (G3)
- [ ] Level cap of 99, rising to 199 after Ascension I
- [ ] Ascension I: requirements, cost, bonus, unlock
- [ ] Respec
- [ ] New Power formula
- [ ] Achievements updated for the new ship rules

## 6. Attachment enhancement

- [ ] **Decide:** stat gain per grade
- [ ] Grades F to SSS+, success odds, Enhancement Chance, Protection Items
- [ ] Enhancement materials and where they drop

## 7. Combat

- [x] Auto-battle, waves, bosses, skills, speed, retreat
- [ ] Battle uses individual ships and the new stats
- [ ] Attachment and ascension bonuses apply in battle
- [ ] Track damage, defense, support and kills per ship
- [ ] **Decide:** which missions have a Core Skill, what the skills do, AP values, and what happens in an idle run (G9)
- [ ] Core AP and the mission's Core Skill

## 8. Campaign and modes

- [x] Stages 1-1 to 1-10, patrol, Endless
- [ ] Stages 2-1 to 10-10, with chapter unlocks
- [ ] New difficulty and coin curves. Today's growth per stage is made for 10 stages and gets far too large by 100
- [ ] Recommended Power follows the target levels above
- [ ] Ascension I key from 3-10, Ascension II key from 10-10
- [ ] **Decide:** what makes each chapter different: enemies, bosses, background
- [ ] **Decide:** when Endless unlocks, now after 1-10
- [ ] Material, blueprint and card rewards on stages
- [x] Par timer and best times on first clears
- [ ] Time trials: replay a stage against the clock, with rewards by time
- [ ] **Decide:** time trial stages, ranks, rewards, and whether power is fixed or the player's own
- [ ] **Decide (deferred 2026-12-22):** which modes use tickets besides time trials (more than one use is confirmed). Proposed: boss rematch, material mission, card mission
- [ ] **Decide (deferred 2026-12-22):** one shared ticket or one type per mode, how they are earned, and their limit
- [ ] Build the ticket modes that are chosen

## 9. Economy

- [x] Coins, Drives, offline earnings
- [ ] Costs for tracks, respec, manufacturing, ascension and enhancement
- [ ] **Decide:** what Drives are for if class unlocks go away
- [ ] Pacing: a normal first session reaches Ascension I, with 199 as the long-term goal (proposed)
- [ ] Ticket refill and time trial rewards
- [ ] Balance pass from a fresh save to 10-10

## 10. UI

- [x] Hub, OS, Campaign, results, profile, achievements
- [ ] **Decide:** approve the in-progress Squad, logbook (with Inventory) and Run designs in Figma
- [ ] Figma: MK-II continues at Lv 100 instead of restarting at Lv 1
- [ ] Tabs: Squad, OS, Campaign
- [ ] Squad: level tracks, swap and compare, slot menu, remove, respec
- [ ] Attachments, Enhance, Ascension and Ascension complete
- [ ] Campaign tab for 10 chapters of 10 stages
- [ ] Time trials: stage choice, timer, result and best times
- [ ] A screen to choose a ticket mode, showing cost and rewards
- [ ] Tickets and key items: shown on the logbook Inventory page (proposed)
- [ ] Logbook view (confirmed 2026-12-22); Figma still lacks some of its screens (F2)
- [ ] Logbook button in the top bar, opens at Fleet (drawn in Figma, not approved)
- [ ] Logbook pages: Fleet and Build
- [ ] New ship result
- [ ] Run panel with live squad and leaderboards
- [ ] Run screen: Core AP gauge and Core Skill button
- [ ] Results screens point to Squad
- [ ] "Peak reached" teaser at Lv 199

## 11. Onboarding

- [x] First tour and tab tips
- [ ] Rewrite both for Squad and the logbook
- [ ] Tips for ascension and attachments when they unlock

## 12. Settings

- [x] Sound and Display
- [ ] Gameplay page
- [ ] Controls page with key rebinding
- [ ] Account page: export and import save, rename, delete

## 13. Save

- [x] 3 slots, auto-save, backup file
- [ ] **Decide:** offline or server; offline is proposed (G7)
- [ ] Save ships, squad slots, materials, blueprints, cards, tickets, key items and time trial records
- [ ] Convert old saves to the new ship system

## 14. Audio and art

- [x] Music and sound effects
- [ ] Backgrounds, enemies and bosses for chapters 2 to 10
- [ ] Art for new ship models, materials, blueprints and cards
- [ ] Sounds for building, rarity reveal, enhancing, ascending and swapping

## 15. Playtest and release

- [ ] Logic tests for every new system
- [ ] Test saves at Lv 1, 95 and 190, with the campaign progress to match
- [ ] Windows build works on another PC
- [ ] Version label and "Report a bug" button
- [ ] Testers, feedback questions, and what counts as a pass

## Not in this playtest (proposed)

Ascension II, pilots, synthesis, salvage, co-op, cosmetics, and stages after 10-10.

## Build order (proposed)

1. Ships and Save
2. Inventory and Squad
3. Progression and Combat
4. Manufacturing
5. Campaign to 10-10, key items
6. Ascension I, attachments and enhancement
7. Time trials and tickets
8. Balance, then playtest

Build each system's UI along with it.
