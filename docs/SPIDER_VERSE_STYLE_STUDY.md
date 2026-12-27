# Spider-Verse Style Foundation (comic panels and website)

**This is the base visual reference for besrabasant.com.** Both the comic panels and the website design follow it. If another file disagrees with it on style, this one wins.

**Status (2026-12-27):** the relit version of the strip (deep shadows, a little gloss) follows three test panels Basant approved, and he approved publishing it. The wider website has not been restyled yet.

Based on published crew interviews and on close viewing of 11 official frames (10 from *Into*, 1 from *Across*). "Observed" marks our own reading of the frames, not a crew statement.

## The core idea
The films are not flat 2D pop art. They are **cinematically lit, dimensional characters and places, finished with print techniques**. Art director Patrick O'Keefe names three pillars: the printed comic, graphic simplification, and live-action cinematography.

## Rules
| Topic | What the films do | Source |
| --- | --- | --- |
| Form | Sculpted, volumetric faces and clothes with real light direction | Observed |
| Outlines | No heavy black contour around characters. Lines are for form (chin, ear) and for emotion (brow), often slightly detached | Observed; line types: Dimian [2] |
| Faces | Kept clean: too much hatching or bold line "started competing with the emotional content" | Dimian [3] |
| Shading | Stepped values instead of smooth gradients, broken up by halftone | Dimian [1] |
| Dots and lines | Light and reflections are dots; shadows are lines, thick to thin | Basantani [4] |
| Dot size | Fine: felt at full view, clearly visible only up close | Observed |
| Glow | "We were against glow." Glows are built from tapering dots | Basantani [4] |
| Focus | No lens blur. Out-of-focus areas split into offset colour plates; the subject stays sharp | Dimian [1], O'Keefe [5] |
| Motion | No motion blur; every frame is "solid, sharp" | Dimian [1] |
| Colour | One dominant scheme per scene, not the same palette everywhere. Red/blue is reserved for pivotal moments | Observed; Thompson [6] |
| Detail | Selective shapes and values for a "really clean read"; needless detail removed | O'Keefe [5] |
| Camera | Live-action framing and lenses | O'Keefe [5] |
| Graphic accents | Occasional and small in number: wiggles, burst lines, flat shards | Observed |
| Imperfection | "The hand of the artist is in there" | Dimian [2] |

## Shot study: *Into the Spider-Verse* official trailer
Basant supplied the trailer as the main reference (local file in the repo root, ignored by git). All 86 detected shots were viewed or measured. Everything here is our own observation.

### Measured
- 86 shots in 160 seconds; median shot 1.4s.
- **Two hues per shot:** the two strongest hue ranges carry about 73% of a typical shot's colour.
- **Mostly restrained:** median saturation 33%, median brightness 24%, and about a third of the frame near black. Full saturation is kept for title cards, alarm moments and portals.
- **On twos:** in locked-camera dialogue shots roughly 40-50% of frames barely change from the one before. The title animation also holds many drawings for two frames.

### Picture
- **Scale:** wide shots with small figures against huge architecture, from very low, very high or upside down. Close-ups are the contrast.
- **Backlight:** the subject is often in cool shade with a bright, warm, hazy background behind. Yellow light against lilac shadow is a repeated pairing.
- **Framing layers:** big dark foreground shapes (car, shoulder, door) push the eye to the middle.
- **Empty space:** some shots place the figure on one flat sky colour with nothing else.
- **Air:** distant buildings fade to pale haze; painted, blocky brush shapes simplify with distance.
- **Gloss in the film:** wet streets, cars and glass carry it; skin and clothes are satin or matte. Our panels use only a little of this (see the light and finish rule below).
- **Acting:** understated. Worry, tiredness and thought far more than grins.
- **Captions:** small yellow boxes, black border, slanted black capitals, placed beside the head like an object in the scene.
- **Alarm moment:** the scene's natural colours drain into pure red and blue in about a quarter of a second, with a few small wiggles and short lines from the frame edge.
- **Pure comic frames:** two or three flat bright colours, black shapes, radiating lines and one sound word. Very rare.

### Lettering and motion
The title starts as one word printed several times in pink, white and periwinkle blue, slipped far apart. The copies jump closer in steps, halftone fills one end of the word, the background snaps between magenta, purple and red, thin horizontal glitch bars flash, and everything locks into solid black letters with a thin light edge. Letters are tall heavy capitals on a curve, each at its own angle. Supporting text is small, plain, wide-spaced sans on flat blue.

### Sampled scene colours
| Scene | Colours, most used first |
| --- | --- |
| Rainy night street | `#2D1B23` `#4F1F2A` `#574359` `#BF3C3B` `#8B6E94` `#BBAABC` |
| Hazy morning street | `#1B252B` `#344048` `#595C61` `#C2C2A0` `#BDA470` `#7B7979` |
| Yellow and lilac street | `#2B262B` `#55434D` `#DCD3B3` `#CCB7AC` `#A17F84` `#9C635B` |
| Golden hour | `#252529` `#333946` `#AA8667` `#5B565C` `#463D43` `#C7C0A5` |
| Orange dusk | `#DEA668` `#9A8669` `#3C2D34` `#A46352` `#C0A2A1` `#F1C175` |
| Autumn wood | `#3B251E` `#592F25` `#B44F38` `#A75E54` `#D18B62` `#D1A59B` |
| Red and blue alarm | `#13288C` `#0E1566` `#1A073D` `#C20142` `#4F0D85` |
| Upside-down city | `#2B334C` `#1C202D` `#364764` `#29355C` `#494D6A` `#576C9B` |
| Dusk window | `#212029` `#E3C8B4` `#6A4F5E` `#4F3648` `#B67385` `#98596D` |
| Title card | `#650219` `#9C0128` `#200710` `#B10541` `#402D5B` `#745FAF` |

### What this means for the website
- Give each page one scene palette (two hues plus dark) instead of cyan, magenta and yellow everywhere.
- Headlines: one entrance of about half a second where pink, white and blue copies step together and lock into solid ink. Then still. Skip it for reduced motion.
- Small plain text beside very large lettering; plenty of flat, empty colour.
- Save the full comic burst for one moment, such as the 404 page or a single key click.
- Captions stay small, yellow and slanted, attached to a subject.

### What this means for the nine panels
| Panel | Shot | Light |
| --- | --- | --- |
| Where it started | Wide bedroom, small figure at desk | Late night, one warm lamp |
| Both sides | Cutaway machine, tiny figure for scale | Teal against orange |
| Fast & calm | High wide view of a sorting hall | Pale morning haze |
| Cloud & AI | Medium, over a robot's shoulder | Cool server blue, warm lamp |
| A decade in | Extreme low angle up a long staircase | Yellow sun, lilac shade |
| Kitchen lab | Close-up, quiet concentration | Warm stove, violet window |
| Soundtrack | Figure on one flat colour, lots of space | Red and blue |
| Two wheels | Low road-level wide in rain | Wet neon night |
| Today & beyond | Small figure above a vast city | Peach and lilac dawn |

## Applying it to the comic panels
**Work in the films' order:** make the lit 3D character and scene first, then add print effects on top. Asking an image model for "comic style" in one step gives flat pop art.

1. **References:** attach the 3D character sheet and both style frames in `scripts/comic/`. `public/comic/character-hero.jpg` is a flat drawing and pulls results back to 2D.
2. **Clean scene:** vary shot size and time of day across the strip, with understated acting and simple painted backgrounds that fade with distance. Use simplified sculpted planes, expressive eyes and hands, a warm or cool key light with a contrasting second light, near-black shadows, wide lens, everything in focus.
3. **Light and finish:** one strong key light and deep cool shadow over at least a third of the frame, but keep faces and key objects readable at 350px wide. Surfaces are mostly matte, with a little crisp gloss only on metal, glass and wet surfaces. Skin, hair, clothes, walls and wood stay matte.
4. **Print pass:** dots only in the bright parts of the background, never on skin; fine hatching where light turns to shadow; red/cyan offset only at background edges, so white light stays white.
5. **Graphic accents:** one or two at most.

**Pipeline (`scripts/comic/draw-panel.sh`):** image model renders a clean 3D scene from the 3D character sheet; image model makes a white-on-black matte of the subject; `printpass.py` adds the print effects in code (red/cyan ghosts 6px either side on the background only, faint 5px dots in the bright background only, hatching only at shadow edges). Working files are kept locally, not in git, in `public/_references/panels-relit/`.

**Basant's decisions so far**
- Neon art looked too AI-generated; beige newsprint and flat magenta/cyan art did not feel like Spider-Verse.
- One consistent look for the whole strip. A Mumbattan-style test panel looked out of place.
- A neon magenta kitchen close-up with a big grin also looked out of place beside the calmer trailer-based panels. Draw new panels with approved ones attached as style references (`scripts/comic/style-ref-*.jpg`), so they all look like one film.
- Gloss went back and forth: full gloss was too much and fully matte was too flat. **Approved balance: deep shadows with a small amount of gloss on metal, glass and wet surfaces only.**
- Homepage: he prefers the existing comic-card hero (bright accents, stickers, framed picture). A full-width sunrise hero in indigo and orange was tried and rejected. Do not restyle the homepage this way again. He also prefers the original intro text ("crafting fast, resilient web systems") over a plainer rewrite.
- No panel numbers in captions.
- No Spider-Man characters, masks, webs or phrasing in the art. Dialogue stays in HTML, never in the image.

## Applying it to the website
These are our design decisions, translated from the rules above.

| Film rule | On the site |
| --- | --- |
| Printed finish over solid form | Solid surfaces first; dots and hatching as a fine finish, never behind body text |
| Dots for light, lines for shadow | Halftone on highlights and lit areas; hatching on shadows, offsets and pressed states |
| Offset colour instead of blur | Cyan/magenta/red offset for depth, hover and emphasis. No `blur()` for depth |
| "Against glow" | Build glows from dots that shrink outwards, not soft radial gradients or blurred shadows |
| Stepped motion | `steps()` easing (12 poses a second is "on twos"), no motion blur, always honour `prefers-reduced-motion` |
| Smears last one or two frames | Glitch and impact effects are brief and never loop in the background |
| One colour scheme per scene | Each page or section gets one dominant accent; the others support it |
| Clean read | One focal point per view; few stickers and sound effects; article pages stay calm |
| Frames within frames | Panel layouts, ink borders and caption boxes for structure |

**Already in place:** ink borders with hard offset shadows, stepped card and button transitions, offset cyan/magenta headline text, dot textures, caption boxes, reduced-motion handling.

**Known gaps in the current code (not yet changed)**
- `src/components/Header.astro` and `DimensionWatermark.astro` use backdrop blur.
- The homepage portal halo uses `blur-2xl` with a soft radial gradient (`src/pages/index.astro`, `src/styles/global.css`).
- `global.css` has several soft radial-gradient colour washes behind the hero and sections.
- Some motion is smooth instead of stepped (`SpiderVerseScrollAnimations.astro`, `SpiderVerseInteractions.astro`).
- Cyan, magenta and yellow are used at equal strength on most pages.

## Worlds in *Across the Spider-Verse*
- **Gwen (Earth-65):** loose, subjective paint, from Jason Latour's comics [7].
- **Mumbattan (Earth-50101):** 1970s Indrajal Comics; backgrounds simplify into outlines [7]; pulpy paper, misaligned print, simplified palette, sketchy ink that runs past the edges [8].
- **Nueva York (Earth-928):** Syd Mead marker rendering, layered transparent strokes [7]; red, black and blue overall [9].
- **Spider-Punk:** collage, tape, staples, Xerox [7]; jacket on 4s, body sometimes on 3s [9].

## Where our earlier panels drifted
1. Neon set: soft glow and light ribbons, which the films avoid.
2. Beige newsprint set: vintage print, with no cinematic light or colour.
3. Flat magenta/cyan set (currently on the site): thick outlines, large dots and hatching everywhere, no volume, and one palette for all nine scenes.

## Sources
1. [VFX Voice](https://vfxvoice.com/imageworks-artists-break-the-mold-to-create-an-alternate-spider-verse/)
2. [Cartoon Brew](https://www.cartoonbrew.com/feature-film/if-its-not-broke-break-it-sony-imageworks-renegade-approach-to-spider-man-into-the-spider-verse-167321.html)
3. [Nerdist](https://nerdist.com/article/into-the-spider-verse-animation-vfx-fixing-whats-broken/)
4. [CG Spectrum](https://www.cgspectrum.com/blog/spider-man-into-the-spider-verse-how-they-got-that-mind-blowing-look)
5. [Patrick O'Keefe interview (repost of Polygon)](https://gameup24.wordpress.com/2018/12/11/we-ended-up-making-five-movies-an-exclusive-look-at-into-the-spiderverses-art-style/)
6. [Creative Bloq](https://www.creativebloq.com/advice/7-hidden-design-secrets-from-into-the-spider-verse)
7. [The Credits: Bret St. Clair](https://www.motionpictures.org/2023/08/spider-man-across-the-spider-verse-look-of-picture-supervisor-bret-st-clair-on-spider-punk-mumbattan-more-2/)
8. [Foundry](https://www.foundry.com/insights/film-tv/across-the-spider-verse-nuke-mari-katana)
9. [The Credits: visual team](https://www.motionpictures.org/2023/06/how-the-spider-man-across-the-spider-verse-visual-team-created-a-mesmerizing-multiverse/)

Not readable (blocked): AWN, IndieWire, Variety and DiscussingFilm articles.
