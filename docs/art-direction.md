# Art direction

> Status: Partly decided (2026-12-22). Only the items under **Confirmed** are decisions.
> Scope: Drawn art for Project Daemon: ships, pilots, enemies, the OS core, backgrounds, icons and item pictures

This page is the source. A copy is on the Figma page [★ Game Assets](https://www.figma.com/design/mrEVizcVyqHC2gJnxx2QOc/CTRL-ZED-Redesign?node-id=418-25320), so update both.

"In use" describes what is on the approved Figma screens and in the game today. "Proposed" is a suggestion that still needs a decision.

## Confirmed (2026-12-22)

- Every current picture and icon is a placeholder and will be redrawn.
- The style is a bright, clean cartoon: thick dark navy outlines, flat bright colours, and dark blue space behind.
- Battle characters are free-standing pictures, without the round badge.
- A ship's own paint always shows its class. Rarity appears only on the card's band and label, always with the rarity's name.
- Beyond rarity is white.
- Light comes from the top left, all ships point the same way, and enemies never use white panels.
- File sizes are the ones under [Files](#files).

## The look in one line

A bright, clean cartoon with thick dark outlines, set in deep blue cyberspace (confirmed 2026-12-22). **Proposed:** the squad looks like polished hardware; malware looks like living creatures.

## Principles (proposed)

1. **Readable first.** Battles are watched, not steered, so a ship or enemy must be recognisable by its outline alone at battle size.
2. **Friend or foe at a glance.** Ships are hard-edged, white-panelled machines. Enemies are round or toothy creatures with angry eyes.
3. **Every enemy is a visual joke about its threat.** The Trojan is a horse, ransomware is a padlock, spyware is an eye. New enemies need an idea that is just as clear.
4. **Bright on dark.** Backgrounds stay dark and quiet so characters stand out.

## Shared rules

| Topic | In use | Proposed rule |
|---|---|---|
| Outline | Thick dark navy around characters | Ink `#121735`, thicker outside than inside. No pure black |
| Shading | Flat colour with a few hard-edged tones | One base, one shadow and one highlight per material. Soft blends only for glow |
| Light | Mostly from above | Always from the top left (confirmed) |
| Glow | Engines, visors, the OS core | Only on things that give off energy, never on the whole character |
| Detail | Medium | Leave out any detail that disappears at 64 px |
| Texture | None | No grain, brush marks, photos or pixel art |

## Colour

These are the colours in the Figma file and in the game's interface.

| Use | Colours |
|---|---|
| Space and backgrounds | `#080C26` `#11173F` `#1C2360` `#2A3380` |
| Outline | `#121735` |
| Light panels | `#EEF3FF` `#DCE5FA` `#B7C3E6` |
| Accents | Cyan `#2EE6F0`, magenta `#FF4FA3`, lime `#A6F04A`, amber `#FFC23D`, violet `#8A5CFF`, red `#FF5A5F` |

**Class colours (in use)**

| Class | Colour | Ship shape today |
|---|---|---|
| Hacker | Cyan and white | Slim jet with swept wings |
| Defender | Green and white | Wide, heavy and armoured |
| Enforcer | Magenta and white | Twin-hulled, guns forward |
| Analyst | Amber and white | Rounded body with a dish and a long sensor |

**Rarity colours (in use on cards):** Common `#B7C3E6`, Rare cyan, Epic violet, Legendary amber, Mythic magenta. Beyond is white (confirmed), not on a card yet.

Three rarities share a colour with a class: Rare with Hacker, Legendary with Analyst, Mythic with Enforcer. That is why paint shows class and only the card shows rarity (confirmed).

## By type of art

### Ships

- In use: three-quarter view from above, white panels with the class colour, glowing engines.
- Confirmed: all ships point the same way. The placeholders don't: the Hacker and Defender point up, and the Enforcer and Analyst point down-left.
- Proposed: models of one class share its shape and colour, and differ in wings, weapons and engines.
- How ascension shows on the ship is undecided and has its own ticket, [ajtollo/CTRL-ZED#105](https://github.com/ajtollo/CTRL-ZED/issues/105).

### Pilots

- In use: anime-style bust, face turned slightly, confident expression, outfit in the class colour, one piece of tech such as a visor or headset.
- Proposed: same crop and eye height for every pilot, so portraits line up in cards.
- Pilots unlock after Ascension II, which is outside the second playtest. New ones can wait.

### Enemies and bosses

| Family | Idea in use | Colour |
|---|---|---|
| Spyware | Eye with a camera and spider legs | Pink |
| Malware | Trojan horse made of slime and circuits | Green |
| Ransomware | Padlock with teeth and claws | Orange |
| Botnet | Swarm of linked robots | Violet |

- Proposed: bosses keep their family's idea and colour, with a new outline and more eyes, limbs or parts. A bigger copy is not enough.
- Pink, green and orange are close to the Enforcer, Defender and Analyst colours. Confirmed: enemies never use white panels, so shape and material separate the sides.

### OS core

- In use: a cyan crystal in a dark metal base, inside a shield dome with rings.
- Proposed: it is the calmest and brightest object on screen, with a damaged version for low HP.

### Backgrounds

- In use: deep blue space, a planet, and a glowing grid floor.
- Proposed: keep the middle, where the fighting happens, dark and low in detail. Put landmarks at the edges and top.
- Proposed: each chapter changes the landmark and one accent colour, and keeps the dark blue base. Chapter themes are undecided, see Q7 in [Design gaps](design-gaps.md).

### Icons

- In use: one simple object, thick ink outline, two or three accent colours, small highlight.
- Proposed: draw at 256 px and check at 24 px. One idea per icon, no text, no background shape.
- Proposed: stat, currency and button icons share one line thickness.

### Item pictures

- Cards, materials and blueprints reuse interface icons and ship art for now.
- Proposed: one object, centred, tilted slightly, on a transparent background. The card adds the backdrop and rarity colour.

## What needs an artist

Marked **HAND-DRAWN** in pink on the Figma page [★ Game Assets](https://www.figma.com/design/mrEVizcVyqHC2gJnxx2QOc/CTRL-ZED-Redesign?node-id=418-15426). Panels, buttons, bars, the logbook and card frames are made in Figma and stay on the page ★ Components.

| Art | Placeholders to redraw | Not drawn at all |
|---|---|---|
| Ships | 4, one per class | More models, number undecided |
| Pilots | 4 | None for the second playtest |
| Enemies | 4 families, plus a second Spyware creature with the same name | Later chapters, and bosses |
| OS core | 1 | Damaged version (proposed) |
| Backgrounds | 1 | Chapters 2 to 10 |
| Icons | 18 | Core Skill and Core AP, Essence (proposed) |
| Attachment cards, materials, blueprints | None | All of them, lists undecided |

## Files

The sizes are confirmed. The rest of this section is proposed, except leaving out the badge.

| Art | Size to draw | Background |
|---|---|---|
| Icons | 256 × 256 px, plus SVG if drawn as vectors | Transparent |
| Ships, enemies, OS core, items | 1024 × 1024 px | Transparent |
| Bosses | 2048 × 2048 px | Transparent |
| Pilots | 1024 × 1024 px | Transparent |
| Backgrounds | 3840 × 2160 px | Full picture |

- Deliver a PNG and the layered source file.
- Keep engines, weapons, limbs and glow on separate layers so they can be animated.
- Do not draw the round badge frame into the picture. The battle images in the game have it baked in today, which hides the outline and prevents reuse.
- Name files by type, name and version, such as `Ship_Hacker_01.png` or `Enemy_Spyware_Boss.png`.

## Avoid

- Pixel art and realistic pictures. The game repository still has older art in both styles, and it does not match the current screens.
- Real logos, brands or existing characters.
- Text inside a picture.
- Gore or horror. Malware is mischievous, not disturbing.

## Check before accepting a picture (proposed)

- [ ] Recognisable as a solid black shape
- [ ] Clear at 64 px on the dark battle background (icons: 24 px)
- [ ] Class or enemy family obvious without a label
- [ ] Outline, light and shading match the shared rules
- [ ] Looks right beside the finished art of its type

## Related

- [Ship Collection & Classes](feature/ship-collection-and-classes.md)
- [Ship Cosmetics](feature/ship-cosmetics.md)
- [Core Defense](core-defense-system.md)
- [Inventory](inventory.md)
- Tickets: [ajtollo/CTRL-ZED#100](https://github.com/ajtollo/CTRL-ZED/issues/100) for this page, [ajtollo/CTRL-ZED#103](https://github.com/ajtollo/CTRL-ZED/issues/103) for the redraw
