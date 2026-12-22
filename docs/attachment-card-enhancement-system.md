# Project Daemon Spinfo — Attachment Card Enhancement System

**Status:** Initial design / provisional  
**Design reference:** Black Desert Online-style enhancement risk, with RPG-style enhancement grades.  
**Revision (2026-12-21):** Enhancement is measured by letter grade only; numeric enhancement levels (for example "LV 33 / 40") and the numeric level-cap table are removed, because two parallel scales were confusing. Limit Break is removed: every card, Common included, can be enhanced up to `SSS+`. Each grade gained raises the card's stats.

> This document records the current direction. Confirmed decisions are distinguished from recommended starting points. Remaining numerical values and unresolved mechanics are provisional and should be explored through implementation and playtesting.

## 1. Overview

Attachment Cards use a risk-based enhancement system. Players farm dedicated enhancement materials and spend those materials plus Credits to attempt to raise a card's enhancement grade.

This replaces the previously discussed EXP-feeding system. Attachment Cards are **not** leveled by feeding EXP items.

Enhancement is the only progression mechanic for a card:

- **Grades only:** There are no numeric enhancement levels. The letter grade is the only measure of a card's enhancement progress and of what a failed attempt can cost.
- **One ceiling for every card:** Every card, whatever its rarity, can reach the top grade, `SSS+`. There is no Limit Break and no rarity-based cap.
- **Stats rise with grade:** Each grade a card gains increases its stats.

## 2. Card identity

Each card retains its existing identity and configuration while being enhanced:

- Card rarity
- Component type / compatible slot
- Affiliation
- Primary attribute
- Randomized secondary attributes

Enhancement does not reroll or replace these properties. It raises the card's stat values as its grade rises (see section 4). A failed high-risk attempt may reduce only the enhancement grade, subject to the failure rules below.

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

**Top grade: `SSS+`, for every rarity.** The `SSSR` label is not included in the ladder; it reads more like a rarity/gacha label than a progression grade.

Each grade is one enhancement step: a successful attempt raises the card to the next grade on the ladder (for example, `B` → `B+`). There are no hidden or sub-grade levels between grades.

> **Open question:** Which grade a newly obtained card starts at is not yet defined (for example, every card starting at `F`).

### Rarity and the grade ceiling

All rarities share the same 16-grade ladder and the same top grade. A Common card can be enhanced to `SSS+` just like a Beyond card. Rarity still matters through the card's own stats and attributes, but it does not limit how far the card can be enhanced.

## 4. Stat gains per grade

Each successful enhancement raises the card's stats. The enhancement preview shows the gain for the next grade (for example, a stat changing from its current value to its value at the next grade).

When a card drops a grade on a failed attempt (section 9), its stats return to the values for the lower grade.

> **Open question:** The stat increase per grade has not been defined: how much each grade adds, whether the gain grows at higher grades, whether it scales with rarity, and whether it applies to the primary attribute only or to the secondary attributes as well.

## 5. Limit Break (removed)

Limit Break has been removed from the design. Duplicate copies of a card no longer raise its maximum grade, and there are no Limit Break stages (previously LB1, LB2, LB3 and MLB). The retired numeric level-cap table (for example Common 10 → 50, Beyond 20 → 120) is gone with it.

> **Open question:** With Limit Break gone, what happens to duplicate copies of the same card (kept as separate cards, salvaged, used as a material, or something else) is not yet defined.

## 6. Enhancement materials and cost

- Enhancement materials are universal across all Attachment Cards.
- Materials are not separated by Offense, Defense, Agility, or Precision.
- Materials are not separated by component type.
- Higher grades require progressively higher-tier materials.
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

## 7. Enhancement attempts and risk

Enhancement attempts can succeed or fail. Success rates become more challenging as the card advances. The risk zone is set by the card's current grade:

| Risk zone | Current grade | Failure consequence |
|---|---|---|
| Safe | `F` to `C+` | Materials and Credits are consumed; the grade stays the same. |
| Mid | `B` to `S` | Materials and Credits are consumed; the grade stays the same; Enhancement Chance increases. |
| High | `S+` and above | Materials and Credits are consumed; Enhancement Chance increases; the card drops one grade unless a Protection Item is used. |

These zones match the current Enhance UI draft.

## 8. Enhancement Chance (Failstack)

Recommended starting rules:

- Each failed attempt in the Mid and High zones increases the card's Enhancement Chance.
- Higher Enhancement Chance improves the success probability of the next attempt.
- A successful enhancement resets that card's Enhancement Chance to zero.
- Each Attachment Card maintains its own Enhancement Chance.
- Enhancement Chance persists between play sessions.
- If a high-zone failure downgrades the card, accumulated Enhancement Chance is retained.

The amount gained per failure, maximum accumulation, and success-rate scaling remain to be balanced.

## 9. High-risk failure and degradation

In the High zone (`S+` and above), a failed attempt drops the card by **one grade** (for example, `SS` → `S+`) unless a Protection Item is used.

A downgrade:

- Changes only the enhancement grade, and the stats tied to it.
- Does not change card rarity.
- Does not reroll or change the card's attributes.
- Retains the card's accumulated Enhancement Chance.

## 10. Protection Item

Recommended starting design: a rare farmable Protection Item can be used for an enhancement attempt.

- Prevents the grade from dropping if that attempt fails.
- Does not guarantee enhancement success.
- Does not prevent the attempt's materials or Credit costs from being consumed.
- Is consumed when used in an enhancement attempt.
- Is obtained through gameplay as a rare reward.

The item's name, exact drop source, and availability remain to be explored.

## 11. Enhancement interface and preview

Recommended interface information before confirming an attempt:

- Selected Attachment Card and its current enhancement grade.
- Next target grade.
- Stat gain at the next grade.
- Current success probability.
- Required enhancement materials and quantities.
- Credit cost.
- Current Enhancement Chance.
- The card's current risk zone (Safe, Mid or High) and its possible failure result (for example, "can drop 1 grade").
- Whether a Protection Item is selected and what it protects against.

No numeric level or Limit Break progress is shown anywhere in this interface. The player confirms before resources are consumed.

Recommended result feedback:

- **Success:** Show the new grade and its stat gain, and reset Enhancement Chance.
- **Failure without downgrade:** Show that the grade is unchanged and, in the Mid and High zones, that Enhancement Chance increased.
- **Failure with downgrade:** Show the one-grade drop and retained Enhancement Chance.
- **Protected failure:** Show that the grade did not drop; consume the Protection Item and retain Enhancement Chance.

## 12. Current decisions and recommended defaults

### Established direction

- Attachment Cards use risk-based enhancement inspired by Black Desert Online.
- EXP feeding is removed from the design.
- Enhancement is measured by letter grade only; there are no numeric enhancement levels.
- The grade ladder is F → E → D → D+ → C → C+ → B → B+ → A → A+ → S → S+ → SS → SS+ → SSS → SSS+.
- Each successful attempt raises the card one grade.
- Every rarity, Common included, can reach `SSS+`.
- Limit Break is removed; there are no rarity-based caps.
- Each grade gained increases the card's stats.
- Enhancement attempts use Credits and dedicated farmable materials.
- Enhancement materials are universal across all cards and affiliations.
- Higher grades use higher-tier materials.
- Risk zones: Safe (`F` to `C+`), Mid (`B` to `S`), High (`S+` and above).
- Safe failure consumes resources but does not change the grade.
- Mid failure keeps the grade and increases Enhancement Chance.
- High failure drops the card one grade unless a Protection Item is used.
- Each card has its own Enhancement Chance.
- Enhancement Chance improves future success probability and resets on success.
- Enhancement Chance is retained after a downgrade.
- A Protection Item can prevent a downgrade on a failed attempt, but does not guarantee success or refund costs.
- Card rarity and randomized attributes are not changed by enhancement.

### Recommended starting points accepted for now

- Leave `SSSR` out of the grade ladder.
- Use Common, Rare, Epic, and Legendary universal enhancement material tiers.
- Use per-card Enhancement Chance, retained after downgrade and reset on success.
- Use a rare farmable Protection Item with the behavior described above.
- Show attempt costs, odds, stat gain, risk, and protection in a pre-attempt preview.

These are initial recommendations, not final balance values.

## 13. Items to explore and balance later

1. Starting grade for a newly obtained card.
2. Stat increase per grade: amounts, scaling at higher grades, scaling by rarity, and which attributes it applies to.
3. What happens to duplicate copies of a card now that Limit Break is removed.
4. Exact success-rate curve by grade.
5. Enhancement Chance gain per failure, maximum value, and its effect on success probability.
6. Whether a High-zone failure always drops a grade or has a separate drop probability.
7. Exact material names, quantities, and drop sources, and which material tier each grade uses.
8. Credit cost per attempt.
9. Protection Item name, drop source, and acquisition rate.
10. Whether any additional protection or enhancement support mechanics are needed after playtesting.

---

*This is an initial system document. Recommended defaults are included so development can proceed, but numerical balance and unresolved mechanics remain open to iteration.*
