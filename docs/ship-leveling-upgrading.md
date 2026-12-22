# Project Daemon SPINFO
## Game Design Document — Ship Leveling & Upgrading

**Document type:** Gameplay Systems GDD  
**System:** Ship Leveling & Upgrading  
**Version:** 1.0  
**Status:** Core design confirmed; numerical and economic values are recommended playtest defaults.

---

# 1. System Overview

Ship Leveling & Upgrading is the primary progression system for improving a ship's primary attributes.

Players invest resources into three independent upgrade categories:

- **Offense**
- **Defense**
- **Agility**

Each category automatically improves every attribute assigned to it. Players do not select individual attributes for each upgrade investment.

Every ship has its own base attributes and manufacturing-generated growth profile. Consequently, the same category investment can produce different results on different ship models and individual ships.

The system is designed to support specialization without requiring players to distribute investment evenly.

# 2. Primary Upgrade Categories

## 2.1 Offense

Offense improves:

- Attack
- Fire Rate
- Accuracy

## 2.2 Defense

Defense improves:

- HP
- Defense

## 2.3 Agility

Agility improves:

- Speed
- Evasion

Each category is an independent investment track. Investing in one category does not require investment in another.

# 3. Ship Level and Category Investment

## 3.1 Category Investment Levels

Each category tracks its own accumulated investment level:

- Offense Level
- Defense Level
- Agility Level

There is no separate maximum level for an individual category. Category investment is constrained by the ship's overall progression ceiling.

Players may specialize heavily in one category or distribute investment across all three.

## 3.2 Overall Ship Level

Overall Ship Level is derived from the combined investment across the three categories.

Recommended initial formula:

`Ship Level = 1 + Offense Investment + Defense Investment + Agility Investment`

The starting level is 1, with no category investment.

The overall Ship Level is a progression indicator and does not grant an additional independent stat bonus. Attribute improvements come from the category investments themselves.

## 3.3 Progression Milestones

The planned progression milestones are:

| Progression stage | Overall Ship Level ceiling |
|---|---:|
| MK-I | 99 |
| MK-II, after Ascension I | 199 |
| MK-III, after Ascension II | Starts at 200; ceiling to be defined |
| Future expansions | To be defined |

The level is continuous and never resets (confirmed 2026-12-22). Level 199 is the peak for the second playtest and the demo, because level 200 belongs to Ascension II and Pilots.

The exact unlock conditions for each expansion are not yet defined.

# 4. Category Upgrade Behavior

When a player invests one level into a category, all attributes belonging to that category improve automatically.

Example:

An Offense investment improves Attack, Fire Rate, and Accuracy together.

The player does not choose one of those attributes individually.

This keeps category investment straightforward while allowing ship-specific growth profiles to create different outcomes.

# 5. Ship-Specific Attribute Growth

Each ship has:

1. Individual base attribute values.
2. Manufacturing-generated growth ranges.
3. Randomly generated growth rates within those ranges.
4. Current growth rates, which may be modified by Synthesis.

The materials used during manufacturing determine the base attributes and growth potential ranges. The actual growth rates are rolled within those ranges when the ship is created.

Growth rates are therefore not fixed solely by the ship model or rarity.

## 5.1 Recommended Upgrade Calculation

For each attribute, use its ship-specific growth rate to calculate the increase from category investment.

Recommended baseline:

`Attribute Gain = Base Upgrade Increment × (1 + Growth Rate)`

Where:

- **Base Upgrade Increment** is the standard contribution for that attribute per category investment.
- **Growth Rate** is the ship's current growth rate for that attribute.

For example, if the base increment is 10 and the growth rate is 20%:

`Attribute Gain = 10 × (1 + 0.20) = 12`

This formula is a recommended starting model. The base increment should be defined separately for each attribute so that values with different units and scales remain balanced.

## 5.2 Cumulative Attribute Values

Attribute values should be calculated from the ship's base attribute and the accumulated gains from its category investments.

Recommended model:

`Current Attribute = Base Attribute + Sum of All Applied Upgrade Gains`

The server should retain enough progression data to reproduce the current value from the ship's base attributes, growth rates, and investment history.

## 5.3 Synthesis Interaction

Synthesis modifies the recipient's growth rates, not its already-earned attribute values.

Therefore:

- Category investments made before Synthesis retain their previously earned gains.
- Future investments use the updated growth rates.
- No previous level-up or category investment is recalculated.
- Growth rates remain bounded by the ship's original manufacturing-derived growth ceilings.

This makes earlier Synthesis more valuable over a ship's remaining progression, while still allowing higher-level ships to benefit.

# 6. Upgrade Costs

Upgrade costs should scale with the ship's overall progression and the investment being made.

Recommended approach:

- Use a standard resource cost for each category investment.
- Increase the cost as the ship approaches its overall level ceiling.
- Keep category costs consistent at the same overall Ship Level unless later balancing identifies a reason to differentiate them.
- Display the full cost before the player confirms an investment.

## 6.1 Recommended Initial Cost Curve

Use a simple increasing curve for the initial playtest:

`Upgrade Cost = Base Cost × (1 + 0.02 × (Ship Level - 1))`

Round the result up to the nearest whole resource unit.

This produces a gradual increase rather than a steep exponential curve.

The base cost should be configured independently for each resource and may be tuned during economy testing.

The exact resource type and base cost are not specified in this document and should be aligned with the game's wider economy.

## 6.2 Cost Preview

Before confirming an upgrade, show:

- Selected category.
- Current category investment level.
- Resulting category investment level.
- Current overall Ship Level.
- Resulting overall Ship Level.
- Attribute changes.
- Required resources.
- Remaining resources after purchase.

The player must confirm before resources are deducted.

# 7. Overall Level Ceiling

The ship cannot receive another category investment if the resulting Overall Ship Level would exceed the currently unlocked progression ceiling.

For example, under the initial Level 99 ceiling, a ship at Level 99 cannot purchase another category investment.

The category tracks themselves do not have independent caps.

When a future progression expansion raises the overall ceiling, the ship can continue investing in any category.

# 8. Respecialization

Players can reset their category investment and redistribute it between Offense, Defense, and Agility.

Respecialization is a paid operation.

## 8.1 Recommended Respecialization Rules

- The player pays a respecialization fee.
- All three category investment levels are reset.
- The player receives the resources invested in those category upgrades back.
- The player can redistribute the returned investment across the three categories.
- The ship's resulting Overall Ship Level remains based on the total investment.
- Respecialization does not change the ship's base attributes, manufacturing history, growth ranges, or current growth rates.
- Respecialization does not undo Synthesis.

The recommended refund is 100% of resources spent on category investments. The respecialization fee is the cost of changing the allocation.

## 8.2 Respecialization Preview

Before confirming, show:

- Current category investment levels.
- Resources to be refunded.
- Respecialization fee.
- Available resources after the operation.
- The new category allocation.
- Resulting Overall Ship Level.
- Resulting attribute values.

Require explicit confirmation before applying the reset.

# 9. Ship Upgrade Interface

The upgrade interface should communicate the relationship between category investment and attribute growth.

## 9.1 Main Information

Display:

- Ship name and model.
- Ship rarity.
- Overall Ship Level.
- Current progression ceiling.
- Offense, Defense, and Agility investment levels.
- Current primary attributes.

## 9.2 Category Details

Each category should show:

- Category name.
- Current investment level.
- Attributes affected.
- Current attribute values.
- Projected attribute values after the next investment.
- Upgrade resource cost.

Growth rates should be visible in the ship information interface as percentages, consistent with the established ship-stat presentation.

## 9.3 Upgrade Confirmation

The confirmation view should clearly show the before-and-after values for all attributes affected by the selected category.

Do not hide secondary attribute changes or unrelated values inside the confirmation.

# 10. Server Validation and Ship Records

All upgrade and respecialization operations must be validated server-side.

The ship lifecycle record should include:

- Category investment before and after an operation.
- Overall Ship Level before and after.
- Resources spent or refunded.
- Respecialization fee.
- Attribute values before and after.
- Growth rates used for the calculation.
- Operation timestamp and unique transaction reference.

Historical records should be append-only and immutable.

The current ship state can be updated only through validated operations. The server should be able to reconstruct or audit the current progression from the ship's recorded history.

# 11. Initial Playtest Defaults

| Parameter | Recommended starting rule |
|---|---|
| Starting Overall Ship Level | 1 |
| Starting category investment | 0 in each category |
| Overall level formula | 1 + sum of category investments |
| Initial progression ceiling | Level 99 |
| Later progression ceilings | 199 after Ascension I; MK-III to be defined |
| Independent category cap | None |
| Category upgrade behavior | Automatically improves all attributes in that category |
| Attribute growth | Uses the ship's current growth rate |
| Growth rate source | Manufacturing roll, subsequently modifiable by Synthesis |
| Retroactive recalculation | None |
| Upgrade cost curve | Gradual linear increase |
| Respecialization | Paid |
| Respecialization resource refund | 100% of category investment resources |
| Respecialization fee | Separate fee; exact amount to be balanced |

# 12. Items Requiring Playtesting or Later Definition

The following details are intentionally treated as configurable values or future decisions:

1. Base upgrade increment for each primary attribute.
2. Base resource cost for each category investment.
3. Exact resource types used for upgrades.
4. Final upgrade cost scaling.
5. Exact respecialization fee.
6. Level ceiling for MK-III.
7. Attribute rounding and display precision.
8. Whether any future expansion introduces additional progression mechanics.

These should be balanced against manufacturing outcomes, Synthesis, combat pacing, and the wider resource economy.

# 13. Design Summary

Ship Leveling & Upgrading is built around three independent investment categories: Offense, Defense, and Agility.

Each category automatically improves all attributes assigned to it. Overall Ship Level is calculated from the combined investment across the categories and acts as the progression ceiling indicator rather than providing an additional stat bonus.

Individual ships have different base attributes and growth rates generated through manufacturing. Category investments use the ship's current growth rates, allowing two ships with the same model and investment allocation to develop differently.

Players can freely specialize their investment allocation and may pay to respecialize. Respecialization resets the category allocation, refunds the invested upgrade resources, and charges a separate fee.

Synthesis-modified growth rates affect future investments only. Previously earned attribute gains are never recalculated.

The system provides a clear foundation for ship progression while leaving exact costs and attribute increments configurable for playtesting.
