# Ship Ascension System
**Project:** Project Daemon Spinfo  
**Document type:** Game Design Document (GDD)  
**Status:** Core design decisions confirmed; numerical balancing values remain provisional.

---

## 1. Overview

Ship Ascension is a progression system that advances an individual ship through distinct Ascension stages. Ascension preserves the ship's existing progression and generated identity while granting universal stat bonuses and unlocking additional systems.

Ascension is performed on an individual ship instance. It does not affect other copies of the same ship model.

### Ascension stages

| Stage | Ship designation | Unlock |
|---|---|---|
| Initial | MK-I | Core ship progression |
| Ascension I | MK-II | Attachment Cards |
| Ascension II | MK-III | Pilots |

MK-III is the current maximum stage. Additional stages may be introduced in future expansions.

## 2. Ascension Eligibility and Requirements

Ship Level is one continuous number that never resets (confirmed 2026-12-22). Each Ascension requires the ship to reach its current level cap: **Level 99** for Ascension I and **Level 199** for Ascension II. Ascension I raises the cap from 99 to 199, so MK-II covers levels 100 to 199. Ascension II opens level 200, where MK-III and Pilots begin.

Ship Level is the combined total of investments in the three primary upgrade categories:

`Ship Level = 1 + Offense Investment + Defense Investment + Agility Investment`

Ascension does not reset or independently modify this level.

### 2.1 Ascension I: MK-I to MK-II

Requirements:
- Ship has reached Level 99.
- Player has enough Credits to pay the Ascension I cost.
- Player has obtained the Ascension I Key Item through Campaign 3-10.

Campaign 3-10 unlocks the Ascension feature and provides the first Ascension Key Item requirement.

### 2.2 Ascension II: MK-II to MK-III

Requirements:
- Ship has reached Level 199.
- Player has enough Credits to pay the Ascension II cost.
- Player has obtained the Ascension II Key Item through Campaign 10-10.

Campaign 10-10 provides a separate Key Item for the second Ascension.

### 2.3 Key Items

There are two distinct Ascension Key Items:

| Key Item | Obtained through | Used for |
|---|---|---|
| Ascension I Key Item | Campaign 3-10 | MK-I → MK-II |
| Ascension II Key Item | Campaign 10-10 | MK-II → MK-III |

Key Item rules:
- Each Key Item acts as an authorization pass.
- Key Items are reusable and are not consumed when used.
- Each Key Item can authorize Ascension for any number of eligible ship instances.
- The two Key Items are distinct; owning one does not satisfy the requirement for the other.
- The Ascension interface should explain where a missing Key Item is obtained.

No separate campaign progression gate for MK-II → MK-III has been established beyond obtaining the Ascension II Key Item from Campaign 10-10.

## 3. Credit Cost

Ascension requires Credits. The cost is determined by the ship's **current rarity** and the Ascension stage.

The cost is not affected by:
- Bonus Stat types or quality.
- Growth Rates.
- Material composition used during manufacturing.
- Ship model.

### 3.1 Cost model

A configurable formula is recommended:

`Ascension Cost = Base Cost × Rarity Multiplier × Ascension Stage Multiplier`

Where:
- `Base Cost` is the economy's baseline Ascension cost.
- `Rarity Multiplier` is selected using the ship's current rarity.
- `Ascension Stage Multiplier` makes the second Ascension more expensive than the first.

The exact Credit amounts and multipliers are **not finalized** and must be established during economy balancing.

### 3.2 Rarity order

The rarity hierarchy used for Ascension cost scaling is:

1. Common
2. Rare
3. Epic
4. Legendary
5. Mythic
6. Beyond

Higher rarity results in a higher Ascension Credit cost. Beyond has the highest cost.

## 4. Ascension Stat Bonuses

Ascension grants a universal stat bonus. The same bonus percentage applies to every ship, regardless of ship model or rarity.

The bonus applies to all 14 attributes.

### 4.1 Primary attributes

- Attack
- HP
- Defense
- Fire Rate
- Accuracy
- Speed
- Evasion

### 4.2 Secondary attributes

- Critical Rate
- Critical Damage
- Armor Penetration
- Damage Resistance
- Status Resistance
- Critical Resistance
- HP Regeneration

### 4.3 Bonus application

The recommended implementation is a percentage multiplier applied to the ship's current attribute values:

`Ascended Attribute = Current Attribute × (1 + Ascension Bonus)`

This is intended to preserve differences between ship builds while giving all ships the same percentage benefit.

### 4.4 Provisional bonus values

| Ascension stage | Proposed cumulative bonus |
|---|---:|
| MK-I | 0% |
| MK-II | +10% |
| MK-III | +20% |

These values are **provisional playtest recommendations**, not finalized balance values.

Implementation must avoid accidentally applying the MK-II bonus a second time when moving to MK-III. The MK-III value above is intended as the total Ascension bonus relative to the pre-Ascension baseline, unless a later balancing decision explicitly changes this rule.

## 5. What Ascension Preserves

Ascension is a continuation of the ship's progression, not a reset or rebuild.

The following are preserved:

### 5.1 Level and category investments
- Current Ship Level.
- Offense investment.
- Defense investment.
- Agility investment.
- All accumulated attribute gains from those investments.

Ship Level remains the sum of category investments plus its starting level offset. Ascension does not reset category tracks or alter the Ship Level.

### 5.2 Manufacturing identity
- Ship model and blueprint identity.
- Current ship rarity.
- Manufacturing-derived base attributes.
- Original manufacturing-derived Growth Rate ranges.
- Manufacturing material and outcome records.

Ascension does not reroll or replace manufacturing-derived attributes.

### 5.3 Growth Rates and Synthesis
- All seven current Growth Rates.
- Original manufacturing-derived Growth Rate ceilings.
- All Synthesis improvements.
- Existing Synthesis history, including donor and recipient records, outcomes, costs, and durability changes.

Ascension does not reroll or reset Growth Rates.

### 5.4 Bonus Stats
- Existing Bonus Stat types.
- Bonus Stat quality tiers.
- Bonus Stat values.
- Existing bonus slots.

Ascension does not reroll, replace, remove, or reset Bonus Stats.

### 5.5 Other ship records
The ship's permanent lifecycle history is retained, including:
- Manufacturing.
- Level progression and category investments.
- Reroll contracts and finalized reroll configurations.
- Synthesis attempts and outcomes.
- Durability and repair history.
- Previous Ascension records.
- Ownership changes, if trading is introduced.

## 6. What Ascension Changes

On successful Ascension, the system:
1. Advances the individual ship to the next Ascension stage.
2. Applies the appropriate universal Ascension stat bonus.
3. Unlocks the feature associated with the new stage.
4. Records the Ascension in the ship's permanent lifecycle history.

Feature unlocks:
- MK-II unlocks Attachment Cards.
- MK-III unlocks Pilots.

Ascension does not change the ship's manufacturing-derived identity or randomly generated attributes beyond the defined universal stat bonus.

Visual evolution is not specified in this GDD.

## 7. Individual Ship Instances

Ascension belongs to an individual ship instance, not to its ship model.

A player may own multiple copies of the same ship model. Each copy can independently have different:
- Rarity.
- Base attributes.
- Growth Rates.
- Bonus Stats.
- Ship Level and category investments.
- Synthesis and reroll history.
- Ascension stage.

Ascending one ship instance does not affect any other copy of that model.

## 8. Ascension Flow

Recommended player flow:

1. Player selects an eligible ship.
2. Ascension screen displays the ship's current stage and next stage.
3. The screen displays the level requirement (99 or 199).
4. The screen displays the required Key Item and where it is obtained.
5. The screen displays the Credit cost based on current ship rarity and Ascension stage.
6. The screen previews the universal stat bonus and feature unlock.
7. Player confirms Ascension.
8. Server validates eligibility, Key Item ownership, and Credit balance.
9. Credits are deducted and the ship's Ascension stage is advanced.
10. The universal bonus is applied and the ship's lifecycle history is updated.

Key Items are authorization passes and are not deducted.

## 9. Server Validation and Ship History

Ascension must be validated server-side.

The server should verify:
- The selected ship instance belongs to the player.
- The ship is at the correct Ascension stage.
- The ship has reached the required level: 99 for Ascension I, 199 for Ascension II.
- The required Key Item has been obtained.
- The player has sufficient Credits.
- The Ascension operation has not already been applied.

Each successful Ascension should append a permanent record containing:
- Ship instance identifier.
- Previous and new Ascension stage.
- Ship Level at the time of Ascension.
- Current rarity used for cost calculation.
- Credit cost paid.
- Key Item requirement validated.
- Stat bonus applied.
- Timestamp and operation identifier.

Historical records should be append-only. Current ship state may be updated only through validated server operations.

## 10. Confirmed Decisions vs. Open Balancing Work

### Confirmed design decisions

- Ascension progression is linear: MK-I → MK-II → MK-III.
- MK-III is the current maximum; later stages are reserved for future expansions.
- Ascension I requires Level 99 and Ascension II requires Level 199, on one continuous level.
- Ship Level is derived from the three category investment tracks.
- Ascension does not reset Ship Level or category investments.
- All existing stats and accumulated progression are preserved.
- Ascension provides a universal stat bonus for all ships.
- The bonus applies to all seven primary and all seven secondary attributes.
- Bonus Stats, Growth Rates, manufacturing identity, and Synthesis improvements are preserved.
- Ascension I unlocks Attachment Cards.
- Ascension II unlocks Pilots.
- Ascension I requires its own reusable Key Item from Campaign 3-10.
- Ascension II requires a separate reusable Key Item from Campaign 10-10.
- Key Items are reusable across unlimited eligible ship instances and are not consumed.
- Ascension costs Credits.
- Credit cost scales with current ship rarity and Ascension stage.
- Ascension is tracked per individual ship instance.

### Provisional recommendations

- Apply the universal bonus as a percentage multiplier to current attribute values.
- Initial proposed cumulative bonuses: +10% at MK-II and +20% at MK-III.
- Use a configurable cost formula based on base cost, rarity multiplier, and Ascension stage multiplier.

### Not yet finalized

- Exact Credit costs and rarity multipliers.
- Exact Ascension stage cost multipliers.
- Final stat bonus percentages and rounding rules.
- Whether the proposed +10% / +20% values should remain cumulative or be tuned.
- Visual evolution and presentation details.

---

**Design principle:** Ascension advances an individual ship without erasing its identity or accumulated investment. It grants a universal power increase and unlocks new systems while preserving the ship's existing progression and history.
