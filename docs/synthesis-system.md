# Project Daemon SPINFO — Synthesis System
## Game Design Document

**Version:** 1.0  
**Status:** Core mechanics defined; numerical values are initial playtest defaults.

## 1. Overview

Synthesis is a post-manufacturing progression system. Players use a compatible ship as a donor to improve the growth rates of a recipient. It improves future level-up gains, not attributes already gained.

Design pillars:
- **Optimization:** compare donor growth profiles and select desired attributes.
- **Risk:** broader or more ambitious improvements increase failure probability.
- **Resource management:** donors, durability, Credits, Repair Materials, and Essence matter.

## 2. Terminology

| Term | Definition |
|---|---|
| Recipient | Ship receiving growth improvements. |
| Donor | Ship used in a Synthesis attempt. |
| Growth Rate | Rate at which an attribute increases on future level-ups. |
| Growth Ceiling | Recipient's original manufacturing-derived maximum growth value. |
| Essence | Currency spent to attempt Synthesis. |
| Durability | Donor condition and Synthesis eligibility measure. |

## 3. Eligibility and Compatibility

### Donor
A donor must:
- Be Level 1.
- Match the recipient's ship model and ship rarity.
- Have at least 10% durability.
- Not be locked by another active operation.

Upgraded and ascended ships cannot be donors. A previously synthesized Level 1 ship may be a donor; its **current** growth rates determine its contribution.

### Recipient
Recipients may be upgraded or ascended. There is no additional recipient-level compatibility requirement. Higher-level recipients have fewer future level-ups to benefit from improved growth.

Only one donor is used per operation. Players may compare multiple eligible donors before choosing one.

## 4. Eligible Growth Attributes

Players may select any of the following:
1. Attack
2. HP
3. Defense
4. Fire Rate
5. Accuracy
6. Speed
7. Evasion

Multiple attributes may be selected in one operation. More selected attributes increase the combined operation risk.

## 5. Growth Improvement

Synthesis modifies the recipient's existing growth rates; it does not replace the profile.

`New Growth = Current Growth + Growth Improvement`

The improvement depends on:
- Donor's current growth rate for each selected attribute.
- Recipient's remaining potential.
- Diminishing returns near the recipient's growth ceiling.
- A randomized result within the previewed improvement range.

`Remaining Potential = Growth Ceiling - Current Growth`

The original manufacturing-derived growth ceiling never changes, including after upgrades or ascension. An attribute at its ceiling may still be selected, but cannot improve.

Improvements apply only to future level-ups. Previously gained attributes are never recalculated.

### Weighted improvement distribution

Each selected attribute receives an independent weighted roll. Moderate improvements are favored; near-minimum and near-maximum outcomes are less common.

Initial playtest distribution:

| Portion of previewed improvement range | Probability |
|---:|---:|
| 10% | 10% |
| 30% | 20% |
| 50% | 40% |
| 70% | 20% |
| 90% | 10% |
| **Total** | **100%** |

The preview shows the possible improvement range for each selected attribute.

## 6. Synthesis Risk

One operation has one shared success/failure outcome. Risk is calculated across all selected attributes; individual attributes do not resolve separate success outcomes.

Risk factors:
1. Growth gap and ambition of the intended improvement.
2. Number of selected attributes.
3. Donor growth potential.

A stronger donor reduces risk. Selecting more attributes increases risk.

### Initial playtest model

`Overall Risk = Base Risk + Growth Ambition Risk + Attribute Count Risk - Donor Strength Reduction`

Clamp overall risk between 5% and 65%.

Suggested coefficients:
- Base risk: 5%.
- Growth ambition contribution: up to 20%.
- Each selected attribute after the first: +5% risk.
- Donor strength reduction: up to 10%.

`Success Probability = 100% - Overall Risk`

These coefficients are provisional and require playtesting.

| Classification | Failure probability |
|---|---:|
| Low | 5–10% |
| Moderate | 11–25% |
| High | 26–45% |
| Extreme | 46–65% |

### All-or-nothing result

**Success:** all selected attributes receive their independently rolled improvements; the donor is permanently consumed.

**Failure:** no selected attribute improves; the recipient remains unchanged; the donor survives but loses durability.

There are no partial-success outcomes.

## 7. Donor Durability

| Durability | Status |
|---|---|
| 100% to 10% | Eligible |
| Exactly 10% | Eligible and repairable |
| Below 10% | Irreparable and ineligible |

Durability is checked before every attempt.

### Failure damage

Durability loss is calculated separately from success probability.

Initial playtest formula:

`Durability Loss (%) = Min(25%, 5% + (Overall Risk × 0.30))`

| Overall risk | Durability lost on failure |
|---:|---:|
| 5% | 6.5% |
| 15% | 9.5% |
| 30% | 14% |
| 45% | 18.5% |
| 65% | 24.5% |

The same calculated risk always produces the same durability loss. Previous attempts, repairs, and repair history do not change the loss calculation.

Successful Synthesis consumes the donor. Failed Synthesis preserves it with reduced durability.

## 8. Synthesis Economy

### Essence

Essence is the dedicated Synthesis currency. It is earned by salvaging eligible non-premium ships and inventory items, including:
- Ships.
- Equipment and attachments.
- Manufacturing materials.
- Other non-premium inventory items.

Premium products and premium-currency purchases are excluded.

Salvage yield is based on item rarity, category, and item value or quantity. Exact salvage rewards remain deferred.

### Essence cost

Essence is paid before an attempt, regardless of outcome.

`Essence Cost = Base Cost × Rarity Multiplier × Selected Attribute Count`

Initial playtest values:

| Recipient rarity | Multiplier |
|---|---:|
| Common | 1.00× |
| Rare | 1.25× |
| Epic | 1.50× |
| Legendary | 2.00× |
| Mythic | 2.50× |
| Beyond | 3.00× |

Use 10 Essence as the base cost per selected attribute. Cost scales with recipient rarity and selected attribute count.

There is no cooldown or fixed attempt limit. Attempts are limited by available Essence and eligible ships.

## 9. Donor Repairs

Failed donors can be repaired if they remain at or above the 10% eligibility threshold.

Repairs:
- Cost Credits and general-purpose Repair Materials.
- Are instant.
- Support partial repair and full repair to 100%.
- Use fixed pricing; repair cost does not increase with repair count.

Recommended pricing model:

`Repair Cost = Durability Restored × Fixed Repair Rate`

Credits and Repair Materials are calculated from durability restored. Exact rates remain balancing values.

Repair history does not affect Synthesis success probability or durability loss.

## 10. Synthesis Preview

Before confirmation, display:

**Recipient**
- Current growth rates.
- Original growth ceilings.
- Remaining growth potential.

**Donor**
- Current growth rates.
- Contribution to each selected attribute.
- Current durability and eligibility.

**Operation**
- Selected attributes.
- Expected improvement range per attribute.
- Exact success probability and risk classification.
- Essence cost.
- Durability loss on failure.
- Predicted donor durability after failure.

Recalculate the preview immediately when the donor or selected attributes change. Require explicit final confirmation before deducting Essence or beginning the attempt.

## 11. Results

### Success
Show recipient growth rates before and after, actual improvement for every selected attribute, donor consumption, and Essence spent. Apply the new growth profile immediately.

### Failure
Show the failure, confirmation that the recipient is unchanged, donor durability before and after, durability lost, and Essence spent. The player keeps the donor if it remains eligible for future use or repair.

## 12. Ship Lifecycle and History

Every ship has an individual, permanent lifecycle record. This supports auditing, asset integrity, and anti-cheat validation.

### Manufacturing history
Record:
- Blueprint.
- Required and supplementary materials.
- Material quantities and rarities.
- Manufacturing result and rarity roll.
- Base attributes.
- Original growth ranges and generated growth rates.
- Initial bonus stats.

### Growth history
Record:
- Level progression.
- Growth-rate changes.
- Relevant attribute changes.
- Upgrade and ascension operations.

### Synthesis history
Record:
- Donor and recipient identities.
- Selected attributes.
- Outcome and calculated success probability.
- Risk calculation.
- Essence spent.
- Growth improvements.
- Donor durability changes and consumption.

Both ships record their respective participation. The recipient records received Synthesis and growth changes. The donor records attempts, failures, durability loss, repairs, and eventual consumption.

### Repair history
Record:
- Durability before repair.
- Durability restored.
- Credits and Repair Materials spent.
- Repair operation.

### Integrity rules
- Important ship modifications are validated server-side.
- Historical records are append-only and immutable.
- Current state changes only through validated operations.
- Current stats and durability can be audited against lifecycle history.
- Inconsistent or unauthorized changes can be flagged.

## 13. Initial Playtest Parameters

| Parameter | Initial value |
|---|---:|
| Minimum donor durability | 10% |
| Minimum overall risk | 5% |
| Maximum overall risk | 65% |
| Maximum durability loss | 25% |
| Base Essence cost | 10 per selected attribute |
| Improvement distribution | Weighted; midpoint favored |
| Donors per operation | 1 |
| Cooldown | None |
| Attempt limit | Unlimited, resource-dependent |

Track during testing:
- Average Essence spent per successful improvement.
- Attempts per donor.
- Donor survival rate.
- Frequency of high-risk operations.
- Average improvement per attribute.
- Time and resources needed to optimize a ship.
- Frequency of attributes reaching their ceilings.

## 14. Deferred Design Items

These remain intentionally open:
1. Exact salvage Essence rewards by category and rarity.
2. Final repair Credit and Repair Material rates.
3. Final risk coefficients.
4. Final growth improvement coefficients.
5. Final Essence economy balance.
6. Future tuning of the weighted distribution.

These values should be calibrated through playtesting.

## 15. Design Summary

Synthesis is a risk-based ship optimization system. Players use compatible Level 1 ships as donors to improve a recipient's future growth rates. They choose the attributes to influence and evaluate whether the potential improvement justifies the combined risk.

Multiple attributes can be selected, but doing so increases the operation's overall risk. Each attribute receives an independent weighted improvement roll, while the operation has one shared success or failure outcome.

Success improves all selected attributes and consumes the donor. Failure leaves the recipient unchanged and damages the donor.

The recipient's original manufacturing-derived growth ceilings remain in place. Permanent ship lifecycle records make every important operation traceable and verifiable.
