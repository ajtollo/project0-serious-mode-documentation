# CTRL ZED Spinfo — Attachment Card Enhancement System

**Status:** Initial design / provisional  
**Design reference:** Black Desert Online-style enhancement risk, with RPG-style enhancement grades.  
**Revision (2026-12-21):** Enhancement is measured by letter grade only. Numeric enhancement levels (for example "LV 33 / 40") and the numeric level-cap table are removed, because two parallel scales were confusing.

> This document records the current direction. Confirmed decisions are distinguished from recommended starting points. Remaining numerical values and unresolved mechanics are provisional and should be explored through implementation and playtesting.

## 1. Overview

Attachment Cards use a risk-based enhancement system. Players farm dedicated enhancement materials and spend those materials plus Credits to attempt to improve a card.

This replaces the previously discussed EXP-feeding system. Attachment Cards are **not** leveled by feeding EXP items.

The system has two separate progression mechanics:

- **Limit Break:** Duplicate copies of the exact same card raise its maximum enhancement grade.
- **Enhancement:** Farmable materials and Credits are spent on attempts to raise the card's enhancement grade.

There are no numeric enhancement levels. The letter grade is the only measure of a card's enhancement progress, its ceiling, and what a failed attempt can cost.

## 2. Card identity

Each card retains its existing identity and configuration while being enhanced:

- Card rarity
- Component type / compatible slot
- Affiliation
- Primary attribute
- Randomized secondary attributes

Enhancement does not reroll or replace these properties. A failed high-risk attempt may reduce only the enhancement grade, subject to the failure rules below.

## 3. Enhancement grades

Enhancement progress is shown only as a letter grade. The grade ladder:

1. F
2. E
3. D
4. D+
5. C
6. C+
7. B
8. B+
9. A
10. A+
11. S
12. S+
13. SS
14. SS+
15. SSS
16. SSS+

**Recommended initial maximum display grade: `SSS+`.** The `SSSR` label is not included in the initial ladder; it reads more like a rarity/gacha label than a progression grade. This is a presentation recommendation and can be revisited.

Each grade is one enhancement step: a successful attempt raises the card to the next grade on the ladder (for example, `B` → `B+`). There are no hidden or sub-grade levels between grades.

> **Open question:** Which grade each card starts at, and the maximum grade each rarity can reach at each Limit Break stage, are not yet defined (see section 4).

## 4. Limit Break

Limit Break is separate from enhancement.

- A card starts with one original copy.
- Four additional copies of the exact same card are required to reach maximum Limit Break.
- There are four Limit Break stages: LB1, LB2, LB3, and MLB (LB4).
- Each Limit Break raises the card's maximum enhancement grade.
- Limit Break does not automatically enhance the card.
- Limit Break does not change the card's rarity, affiliation, component type, or randomized attributes.

### Grade ceilings by rarity and Limit Break

The earlier numeric level-cap table (for example Common 10 → 50, Beyond 20 → 120) is retired. Limit Break ceilings are now expressed as letter grades.

> **Open question:** Which maximum grade each rarity reaches at base and at LB1, LB2, LB3 and MLB has not been decided. Options include a fixed number of grades per Limit Break stage, or a ceiling table per rarity. No grade ceilings are assumed in this document until this is decided.

## 5. Enhancement materials and cost

- Enhancement materials are universal across all Attachment Cards.
- Materials are not separated by Offense, Defense, Agility, or Precision.
- Materials are not separated by component type.
- Higher enhancement progression requires progressively higher-tier materials.
- Each enhancement attempt also costs Credits.
- Materials and Credits are consumed when an attempt is made, including failed attempts.

### Recommended material tiers

| Material tier | Intended progression |
|---|---|
| Common | Early enhancement |
| Rare | Early to mid enhancement |
| Epic | Mid to high enhancement |
| Legendary | High enhancement |

These are universal enhancement materials, not EXP materials. Exact material names, quantities, Credit costs, and drop sources remain to be explored.

## 6. Enhancement attempts and risk

Enhancement attempts can succeed or fail. Success rates become more challenging as the card advances.

### Recommended failure progression

| Progression zone | Failure consequence |
|---|---|
| Early | Materials and Credits are consumed; the grade stays the same. |
| Mid | Materials and Credits are consumed; the grade stays the same; Enhancement Chance increases. |
| High | Materials and Credits are consumed; Enhancement Chance increases; the card can drop one grade. |

Recommended initial zones, measured against the grades up to the card's current maximum grade:

- **Early:** First 40% of those grades
- **Mid:** Next 30%
- **High:** Final 30%

> **Open question:** These shares are provisional. Which exact grades fall in each zone (and how a share rounds to whole grades) is not yet decided. A fixed grade-to-zone table may be simpler to read than percentages.

## 7. Enhancement Chance (Failstack)

Recommended starting rules:

- Each failed attempt increases the card's Enhancement Chance.
- Higher Enhancement Chance improves the success probability of the next attempt.
- A successful enhancement resets that card's Enhancement Chance to zero.
- Each Attachment Card maintains its own Enhancement Chance.
- Enhancement Chance persists between play sessions.
- If a high-zone failure downgrades the card, accumulated Enhancement Chance is retained.

The amount gained per failure, maximum accumulation, and success-rate scaling remain to be balanced.

## 8. High-risk failure and degradation

In the high-risk zone, a failed attempt can reduce the card by **one grade** (for example, `S+` → `S`).

A downgrade:

- Changes only the enhancement grade.
- Does not change card rarity.
- Does not reduce or remove Limit Break progress.
- Does not reroll or change the card's attributes.
- Retains the card's accumulated Enhancement Chance.

The exact probability of downgrade and any grade-specific exceptions remain open for exploration.

> **Open question:** Before this revision a high-zone failure cost one numeric level, a small step inside a grade. With levels removed, the smallest possible loss is a whole grade. Confirm whether a one-grade drop is the intended severity.

## 9. Protection Item

Recommended starting design: a rare farmable Protection Item can be used for an enhancement attempt.

- Prevents the grade from dropping if that attempt fails.
- Does not guarantee enhancement success.
- Does not prevent the attempt's materials or Credit costs from being consumed.
- Is consumed when used in an enhancement attempt.
- Is obtained through gameplay as a rare reward.

The item's name, exact drop source, and availability remain to be explored.

## 10. Enhancement interface and preview

Recommended interface information before confirming an attempt:

- Selected Attachment Card and its current enhancement grade.
- Next target grade.
- The card's maximum grade at its current Limit Break stage.
- Current success probability.
- Required enhancement materials and quantities.
- Credit cost.
- Current Enhancement Chance.
- Possible failure result for the card's current risk zone (for example, "can drop 1 grade").
- Whether a Protection Item is selected and what it protects against.

No numeric level is shown anywhere in this interface. The player confirms before resources are consumed.

Recommended result feedback:

- **Success:** Show the new grade and reset Enhancement Chance.
- **Failure without downgrade:** Show that the grade is unchanged and Enhancement Chance increased.
- **Failure with downgrade:** Show the one-grade drop and retained Enhancement Chance.
- **Protected failure:** Show that the grade did not drop; consume the Protection Item and retain Enhancement Chance.

## 11. Current decisions and recommended defaults

### Established direction

- Attachment Cards use risk-based enhancement inspired by Black Desert Online.
- EXP feeding is removed from the design.
- Enhancement attempts use Credits and dedicated farmable materials.
- Enhancement materials are universal across all cards and affiliations.
- Higher progression uses higher-tier materials.
- Failure consequences become more severe as progression advances.
- Early failure consumes resources but does not downgrade the card.
- Mid failure increases Enhancement Chance without downgrading the card.
- Enhancement is measured by letter grade only; there are no numeric enhancement levels.
- Each successful attempt raises the card one grade.
- High failure can downgrade the card by one grade.
- Each card has its own Enhancement Chance.
- Enhancement Chance improves future success probability and resets on success.
- Enhancement Chance is retained after a downgrade.
- A Protection Item can prevent downgrade on a failed attempt, but does not guarantee success or refund costs.
- Four duplicate copies are required for four Limit Breaks.
- Limit Break raises the maximum grade; it does not automatically enhance the card.
- Card rarity and randomized attributes are not changed by enhancement.

### Recommended starting points accepted for now

- Use the F → E → D → D+ → C → C+ → B → B+ → A → A+ → S → S+ → SS → SS+ → SSS → SSS+ grade presentation.
- Use `SSS+` as the initial top display grade; leave `SSSR` out for now.
- Use Common, Rare, Epic, and Legendary universal enhancement material tiers.
- Use the Early / Mid / High failure zones at 40% / 30% / 30% of the grades up to the card's current maximum grade.
- Use per-card Enhancement Chance, retained after downgrade and reset on success.
- Use a rare farmable Protection Item with the behavior described above.
- Show attempt costs, odds, risk, and protection in a pre-attempt preview.

These are initial recommendations, not final balance values.

## 12. Items to explore and balance later

1. Starting grade for a new card, and the maximum grade per rarity at base, LB1, LB2, LB3 and MLB (replaces the retired numeric level-cap table).
2. Exact success-rate curve by grade.
3. Enhancement Chance gain per failure, maximum value, and its effect on success probability.
4. Whether high-zone downgrade is guaranteed on failure or has a separate probability.
5. Exact material names, quantities, and drop sources.
6. Credit cost per attempt.
7. Exact grade boundaries for Early, Mid, and High risk zones.
8. Whether a one-grade drop on high-zone failure is the intended severity now that levels are gone.
9. Protection Item name, drop source, and acquisition rate.
10. Whether all card rarities share the same grade ladder while reaching different maximum grades.
11. Whether any additional protection or enhancement support mechanics are needed after playtesting.

---

*This is an initial system document. Recommended defaults are included so development can proceed, but numerical balance and unresolved mechanics remain open to iteration.*
