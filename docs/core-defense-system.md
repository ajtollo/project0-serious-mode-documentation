# Project Daemon — Core Defense System

**Document status:** Initial system design  
**Design status:** Core rules established; detailed balance and implementation values deferred  
**Scope:** Mission objective mechanic for Campaign and Multiplayer/Co-op missions

---

## 1. Overview

Core Defense is a mission objective mechanic in which players protect a Core from enemy attacks.

**The Core is the Operating System (OS)**, not a second objective (confirmed 2026-12-22). The player's OS upgrades (HP, regen) and perks apply in Core Defense missions (confirmed 2026-12-22).

The Core is a mission-critical objective. Enemies can attack it, and its condition or HP is relevant to mission success. If the Core is destroyed, the mission may fail, depending on the mission's rules.

Core Defense is not a separate game mode by itself. It is a mechanic that can be used by Campaign missions and other mission types that require players to defend a Core.

## 2. Core Skills

Some Core Defense missions provide a **Core Skill**: a mission-level ability associated with the protected Core.

- A mission provides its Core Skill in advance.
- Each mission has only one Core Skill.
- Players do not select, equip, or configure the skill.
- The skill is available from the beginning of the mission.
- The skill requires sufficient Core AP before it can be activated.
- Activation is manual.
- Any party member may activate the shared skill in a co-op mission.

Core Skills are mission tools, not another player progression system. They do not have player-managed levels or enhancement.

A Core Skill may produce an instant effect or a temporary effect, depending on the skill provided by the mission. The exact effect is mission-specific.

## 3. Core AP

Core AP is the resource used to activate the mission's Core Skill.

### 3.1 Resource rules

| Property | Rule |
|---|---|
| AP maximum | 100 |
| Starting AP | 0 |
| Resource ownership | Shared by the co-op party |
| Resource purpose | Activating the mission's Core Skill |
| Mission availability | Campaign and Multiplayer/Co-op |
| Patrol | Core AP is not used |
| Carryover | None |

Core AP is separate from Pilot AP. The two resources must not be combined or share a progression system.

Core AP is mission-bound. It resets to 0 at the beginning of every new Campaign stage or Multiplayer/Co-op mission. It does not carry over between stages, missions, or sessions.

### 3.2 AP generation

Core AP is generated through two sources:

1. **Passive regeneration** — Core AP slowly regenerates over time.
2. **Enemy kills** — Every eligible enemy kill grants a small amount of Core AP.

Enemy classification determines the base AP reward for a kill. Mission calibration can modify the reward to suit the mission's difficulty and pacing.

Objectives do not grant Core AP. Core AP functions like a mana resource for the mission ability, rather than an objective-completion currency.

Exact regeneration rates, kill rewards, enemy classifications, and mission modifiers remain undecided.

## 4. Shared Co-op Usage

In Multiplayer/Co-op, Core AP is a shared party resource.

- All party members contribute to and benefit from the same AP gauge.
- Any party member can activate the mission's Core Skill.
- The skill is not owned by or assigned to an individual player.
- The party has one shared AP maximum of 100.

The server should validate activation against the current shared AP value. If multiple activation requests occur at nearly the same time, the recommended behavior is to process the first valid request and reject later requests if the remaining AP is insufficient. This is an implementation recommendation, not a finalized interaction specification.

## 5. Core Skill Scaling

Core Skills use mission-defined values.

- Each skill has an internally defined base effect.
- Mission-level calibration adjusts the skill's effectiveness to suit the mission.
- Players do not level up or enhance Core Skills.
- Enemy defenses still apply when a Core Skill deals damage.

Mission calibration may also adjust AP generation, including enemy-kill rewards.

The exact scaling formulas and calibration values are deferred.

## 6. Starter Skill Concept: Core Shockwave

**Status:** Provisional starter concept

Core Shockwave is an instant, wide-area damage ability provided by a Core Defense mission.

### Concept

The Core releases a powerful energy pulse that expands across a wide area of the battlefield and damages eligible enemies within its effective radius.

### Current design direction

- Manually activated by any party member.
- Uses the party's shared Core AP.
- Produces an instant area-of-effect damage event.
- Damage is applied to eligible enemies within its effective radius.
- Enemy defenses reduce the final damage received.
- Damage scales according to mission calibration.
- The proposed damage distribution is consistent: all eligible enemies within the radius receive the same base damage, without distance-based falloff.

### Experimental placeholder

| Property | Current concept |
|---|---|
| AP cost | 50 AP — experimental |
| Effect | Instant area damage |
| Coverage | Wide battlefield area |
| Damage distribution | Equal base damage to eligible enemies within radius |
| Damage value | To be determined |
| Effective radius | To be determined |
| Mission scaling | Scales with mission calibration |

The 50 AP cost, damage value, and radius are not final balance values. The equal-damage distribution is the current design direction and can be revisited during testing.

## 7. Mission Integration

Core Defense may be used in Campaign or Multiplayer/Co-op missions that include a Core objective.

A mission using this mechanic defines:
- The Core objective and its condition/HP rules.
- The mission's Core Skill, if one is provided.
- The AP generation calibration.
- The Core Skill's AP cost and effect values.
- The mission conditions for success and failure.

Core Defense is not mandatory in every mission. Patrol does not use Core AP.

## 8. Deferred Decisions

The following details are intentionally left open for later design and playtesting:

### Core objective
- Core HP values and scaling, including how a mission adjusts difficulty on top of the player's OS upgrades.
- Whose OS upgrades and perks apply in a co-op mission.
- Enemy targeting and Core damage rules.
- Whether all Core Defense missions use the same failure conditions.
- Repair, recovery, or other Core interaction rules, if needed.

### Core AP
- Passive AP regeneration rate.
- AP rewards by enemy classification.
- Mission-specific AP modifiers.
- Exact handling of simultaneous activation requests in the final implementation.

### Core Skills
- Whether every Core Defense mission must provide a skill.
- Skill-specific AP costs.
- Skill effect values and durations.
- Targeting and area-selection behavior for skills that need it.
- Additional Core Skill concepts beyond Core Shockwave.

### Core Shockwave
- Final AP cost.
- Damage value and scaling formula.
- Effective radius and battlefield coverage.
- Eligible enemy rules and any exceptions.
- Final confirmation of equal damage versus distance-based falloff.

These items are not assumed to be finalized by this document.

## 9. Design Principles

1. **Mission-specific utility:** Core Skills support the mission objective and are not required in every mission.
2. **Shared cooperation:** Co-op players work with one shared Core AP resource.
3. **No extra player progression:** Core Skills are provided and calibrated by the mission, not upgraded by players.
4. **Clear resource purpose:** Core AP is spent on Core Skills, not objective rewards or Pilot abilities.
5. **Expandable design:** Different missions can provide different Core Skills and tune them to their own pacing and difficulty.
