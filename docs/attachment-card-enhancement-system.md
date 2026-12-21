# CTRL ZED Spinfo — Attachment Card Enhancement System

**Status:** Initial design / provisional  
**Design reference:** Black Desert Online-style enhancement risk, with RPG-style enhancement grades.

> This document records the current direction. Confirmed decisions are distinguished from recommended starting points. Remaining numerical values and unresolved mechanics are provisional and should be explored through implementation and playtesting.

## 1. Overview

Attachment Cards use a risk-based enhancement system. Players farm dedicated enhancement materials and spend those materials plus Credits to attempt to improve a card.

This replaces the previously discussed EXP-feeding system. Attachment Cards are **not** leveled by feeding EXP items.

The system has two separate progression mechanics:

- **Limit Break:** Duplicate copies of the exact same card raise its maximum enhancement level.
- **Enhancement:** Farmable materials and Credits are spent on attempts to improve the card's enhancement grade/level.

## 2. Card identity

Each card retains its existing identity and configuration while being enhanced:

- Card rarity
- Component type / compatible slot
- Affiliation
- Primary attribute
- Randomized secondary attributes

Enhancement does not reroll or replace these properties. A failed high-level attempt may reduce only the enhancement level, subject to the failure rules below.

## 3. Enhancement grades

Proposed RPG-style grade ladder:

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

The grade ladder is the proposed presentation for enhancement progression. The exact number of enhancement steps assigned to each grade, and how grade ceilings interact with rarity and Limit Break, remain to be defined.

## 4. Limit Break

Limit Break is separate from enhancement.

- A card starts with one original copy.
- Four additional copies of the exact same card are required to reach maximum Limit Break.
- There are four Limit Break stages: LB1, LB2, LB3, and MLB (LB4).
- Each Limit Break raises the card's maximum permitted enhancement progression.
- Limit Break does not automatically enhance the card.
- Limit Break does not change the card's rarity, affiliation, component type, or randomized attributes.

### Rarity-based level-cap reference

The following five-rarity progression was supplied, then extended to the sixth rarity by continuing the same pattern:

| CTRL ZED rarity | Base cap | 1 LB | 2 LB | 3 LB | MLB (4 LB) |
|---|---:|---:|---:|---:|---:|
| Common (1★) | 10 | 20 | 30 | 40 | 50 |
| Rare (2★) | 15 | 25 | 35 | 45 | 55 |
| Epic (3★) | 20 | 30 | 40 | 50 | 60 |
| Legendary (4★) | 20 | 35 | 50 | 65 | 80 |
| Mythic (5★) | 20 | 40 | 60 | 80 | 100 |
| Beyond (6★) | 20 | 45 | 70 | 95 | 120 |

**Design item to reconcile:** This reference uses numeric level caps, while the proposed RPG-style enhancement grades use named ranks (F through SSS+). Decide whether numeric caps represent individual enhancement steps beneath the named grades, or whether the grade ladder replaces the numeric cap display. No conversion is assumed in this document.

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
| Early | Materials and Credits are consumed; enhancement level remains unchanged. |
| Mid | Materials and Credits are consumed; enhancement level remains unchanged; Enhancement Chance increases. |
| High | Materials and Credits are consumed; Enhancement Chance increases; the card can lose one enhancement level. |

Recommended initial zones, measured against the card's current enhancement cap:

- **Early:** First 40%
- **Mid:** Next 30%
- **High:** Final 30%

These percentages and their mapping to named grades are provisional starting points.

## 7. Enhancement Chance (Failstack)

Recommended starting rules:

- Each failed attempt increases the card's Enhancement Chance.
- Higher Enhancement Chance improves the success probability of the next attempt.
- A successful enhancement resets that card's Enhancement Chance to zero.
- Each Attachment Card maintains its own Enhancement Chance.
- Enhancement Chance persists between play sessions.
- If a high-zone failure downgrades the card, accumulated Enhancement Chance is retained.

The amount gained per failure, maximum accumulation, and success-rate scaling remain to be balanced.

## 8. High-level failure and degradation

In the high-risk zone, a failed attempt can reduce the card by **one enhancement level**.

A downgrade:

- Changes only the enhancement level.
- Does not change card rarity.
- Does not reduce or remove Limit Break progress.
- Does not reroll or change the card's attributes.
- Retains the card's accumulated Enhancement Chance.

The exact probability of downgrade and any grade-specific exceptions remain open for exploration.

## 9. Protection Item

Recommended starting design: a rare farmable Protection Item can be used for an enhancement attempt.

- Prevents enhancement-level degradation if that attempt fails.
- Does not guarantee enhancement success.
- Does not prevent the attempt's materials or Credit costs from being consumed.
- Is consumed when used in an enhancement attempt.
- Is obtained through gameplay as a rare reward.

The item's name, exact drop source, and availability remain to be explored.

## 10. Enhancement interface and preview

Recommended interface information before confirming an attempt:

- Selected Attachment Card and its current enhancement grade/level.
- Next target grade/level.
- Current success probability.
- Required enhancement materials and quantities.
- Credit cost.
- Current Enhancement Chance.
- Possible failure result for the card's current progression zone.
- Whether a Protection Item is selected and what it protects against.

The player confirms before resources are consumed.

Recommended result feedback:

- **Success:** Show the new enhancement grade/level and reset Enhancement Chance.
- **Failure without downgrade:** Show that the level is unchanged and Enhancement Chance increased.
- **Failure with downgrade:** Show the one-level reduction and retained Enhancement Chance.
- **Protected failure:** Show that the level did not degrade; consume the Protection Item and retain Enhancement Chance.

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
- High failure can downgrade the card by one level.
- Each card has its own Enhancement Chance.
- Enhancement Chance improves future success probability and resets on success.
- Enhancement Chance is retained after a downgrade.
- A Protection Item can prevent downgrade on a failed attempt, but does not guarantee success or refund costs.
- Four duplicate copies are required for four Limit Breaks.
- Limit Break raises the enhancement ceiling; it does not automatically enhance the card.
- Card rarity and randomized attributes are not changed by enhancement.

### Recommended starting points accepted for now

- Use the F → E → D → D+ → C → C+ → B → B+ → A → A+ → S → S+ → SS → SS+ → SSS → SSS+ grade presentation.
- Use `SSS+` as the initial top display grade; leave `SSSR` out for now.
- Use Common, Rare, Epic, and Legendary universal enhancement material tiers.
- Use the Early / Mid / High failure zones at 40% / 30% / 30% of the current cap.
- Use per-card Enhancement Chance, retained after downgrade and reset on success.
- Use a rare farmable Protection Item with the behavior described above.
- Show attempt costs, odds, risk, and protection in a pre-attempt preview.

These are initial recommendations, not final balance values.

## 12. Items to explore and balance later

1. How numeric level caps map to the named grade ladder.
2. Exact success-rate curve by enhancement level/grade.
3. Enhancement Chance gain per failure, maximum value, and its effect on success probability.
4. Whether high-zone downgrade is guaranteed on failure or has a separate probability.
5. Exact material names, quantities, and drop sources.
6. Credit cost per attempt.
7. Exact grade boundaries for Early, Mid, and High risk zones.
8. Protection Item name, drop source, and acquisition rate.
9. Whether all card rarities share the same grade presentation while retaining different maximum progression.
10. Whether any additional protection or enhancement support mechanics are needed after playtesting.

---

*This is an initial system document. Recommended defaults are included so development can proceed, but numerical balance and unresolved mechanics remain open to iteration.*
