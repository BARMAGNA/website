# Website redesign, December 2026

Status: approved by Mohamed on 2026-12-24 as the base code. The design rules in use are in `../DESIGN.md`, section 0.1.

## What was weak

- The home page repeated one template six times: ghost word, small label, two-tone heading, paragraph on the right.
- Every section had the same dark green mood, so nothing stood out.
- Effects came from many libraries and had no shared idea: globe, lasers, threads, electric border, lanyards, wheel, terminal.
- All five projects used the same laptop and phone mockup, with figures that look real but are not.
- Large areas were empty until an animation ran, mainly on Services and the project pages.
- The three.js, GSAP, Motion and UI packages made every page load about 390 KB of JavaScript.

## References

Reviewed for principles. Nothing was copied. Pinterest was only seen up to its sign-in wall. Notion search returned no page about BARMAGNA, so facts come from this repository and the brand board.

| Reference                                                                   | Why it works                                                             | Used here as                                                  |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------- |
| [AREA 17](https://area17.com)                                               | A sentence carries the client list, so words do the work of a logo wall. | The team is written as one sentence with portraits inside it. |
| [Antinomy](https://antinomy.studio)                                         | Few elements, each at full scale.                                        | One idea per screen; no filler panels.                        |
| [Basement](https://basement.studio)                                         | Strong type and hard edges give a technical studio character.            | Square geometry and no soft cards.                            |
| [Build in Amsterdam](https://buildinamsterdam.com)                          | Work fills the frame before any explanation.                             | The strip shows work in the first screen.                     |
| [Darkroom](https://darkroom.engineering)                                    | One typeface used at one confident size.                                 | A single family across the site.                              |
| [DEPT](https://deptagency.com)                                              | Plain list rows reveal an image on intent.                               | Project names as bands that open.                             |
| [Exo Ape](https://exoape.com)                                               | Images step down the page instead of sitting in a grid.                  | Web and mobile services step down in three panels.            |
| [14islands](https://14islands.com)                                          | Playful detail with a restrained layout.                                 | The play lives inside the sketches only.                      |
| [Koto](https://koto.studio)                                                 | Text stays while the work changes beside it.                             | Project text holds while the sheet unfolds.                   |
| [Locomotive](https://locomotive.ca)                                         | Very large names act as navigation.                                      | Names are the main interface on Projects and Team.            |
| [MetaLab](https://metalab.com)                                              | Products are explained by showing them working.                          | Working sketches instead of device mockups.                   |
| [Monopo London](https://monopo.london)                                      | One memorable opening moment, then calm.                                 | One entrance on the hero; quiet afterwards.                   |
| [Obys](https://obys.agency)                                                 | Tall image strips set a rhythm.                                          | The folding strip and the team screen.                        |
| [Ragged Edge](https://raggededge.com)                                       | Stretched type becomes the identity.                                     | The width axis carries the idea of fit.                       |
| [Unseen](https://unseen.co)                                                 | Transitions keep one object in view.                                     | A project panel travels to its own page.                      |
| [Webflow, Made in Webflow (seen on 21st.dev)](https://webflow.com)          | Skewed panels read as one continuous object.                             | Panels share edges and depth.                                 |
| [MotionSites, Opaque card stack](https://motionsites.ai/?prompt=card-stack) | A card becomes the page it opens.                                        | Shared panel transition.                                      |
| [MotionSites, Fiverooms box set](https://motionsites.ai/?prompt=box-set)    | One object travels through the page, without pinning on phones.          | The fold returns in every page, never pinned.                 |

Lusion, Instrument, Resn, Cuberto, Hello Monday, Immersive Garden and Phantom were tried too, but did not load well enough to judge.

## Three directions

|             | A. Fit, the folded strip                         | B. Working parts                 | C. Kinetic Arabic and Latin   |
| ----------- | ------------------------------------------------ | -------------------------------- | ----------------------------- |
| Personality | Precise, physical, warm                          | Curious, hands-on                | Editorial, loud               |
| Type        | One family that changes width                    | Neutral grotesque, small sizes   | Arabic and Latin display pair |
| Composition | Panels sharing hinges, full bleed                | Each project as a live miniature | Poster-sized words            |
| Colour      | Graphite and ivory, whole sage or amber surfaces | One ground per project           | Two colours at a time         |
| Motion      | Folding, stretching                              | Driven by the visitor            | Words assembling              |
| Imagery     | Ribbon geometry and renders                      | Drawn working models             | Type only                     |
| Structure   | A different fold on every page                   | Project after project            | One statement per screen      |
| Cost        | Very low, CSS only                               | Low, SVG and buttons             | Low, two display fonts        |

**Chosen: A**, because it comes from the approved symbol and from the headline itself. It takes the working models of B as project imagery, and the name story of C as the Who we are section.

## Pages

| Page       | Idea                                                                               |
| ---------- | ---------------------------------------------------------------------------------- |
| Home       | See the third round below                                                          |
| Projects   | Names as bands; one opens at a time                                                |
| Project    | Its sketch at full width, then the story, people and next project                  |
| Services   | Four areas with four arrangements, each service starting from the client's problem |
| Who we are | The wordmark explained letter by letter, the verb, a four-part process             |
| Team       | A folding screen of portraits, then who built what                                 |
| Member     | Large portrait and name, skills as running text, their projects                    |
| Contact    | A letter that folds once the draft is ready                                        |

## Second round: scroll movement

Asked for after the first review: keep the direction, make the large type move with the scroll. Everything is CSS scroll timelines on native scrolling, with no new package.

| Place          | Movement                                                                                                    |
| -------------- | ----------------------------------------------------------------------------------------------------------- |
| Home hero      | The two lines part and the folded strip runs on                                                             |
| Home, the name | برمجنا crosses the screen at three times its size, then shrinks to fit                                      |
| Home, projects | On screens from 1024 px the sheet is drawn sideways; panels unfold and names widen as they reach the middle |
| Home, services | Two rows of service names run in opposite directions, then shutters close from above and below              |
| Home, team     | Names arrive line by line from alternate sides                                                              |
| Services       | One movement per area: panels rising, halves joining, problem and picture meeting, frames opening           |
| Project        | The description lights up word by word; highlights alternate sides                                          |
| Who we are     | Columns drop under their letters, the two AI halves slide together                                          |
| Projects, Team | Names cross in from alternate sides; credits meet in the middle                                             |

Principles taken from: the [21st.dev](https://21st.dev) library, by component number: Scroll Velocity Text 49426 (opposing rows), Text Convergence 26050 (text travelling sideways) and Scroll Word Reveal 52696 (words filling as they are read), [Exo Ape](https://www.exoape.com) (two words parting around a frame) and [Lenis](https://lenis.dev) (line-by-line reveals). No code was copied. MotionSites designs and the Codrops articles could not be opened, so they are not references.

Keyboard focus inside the sideways section brings its panel into view (`src/components/home/reel.tsx`). Phones, reduced motion and browsers without scroll timelines get the projects one under another.

Measured after this round, same script: phone LCP is 1.03 s on home, 1.50 s on services, 0.83 s on Who we are and 0.82 s on a project page. Phone blocking is 291 ms on home and 200 ms on services. Worst CLS 0.011, worst interaction 40 ms. Scrolling home, services and Who we are from top to bottom on the development computer had no frame longer than 11 ms.

## Third round: the planet returns

Mohamed liked the direction but missed the planet, the old hero and the components he had already built. This round joins them to the Fit idea instead of adding them back as they were.

**One story.** The planet opens the page on the horizon, with routes leaving Cairo. Scrolling lifts it to the centre while برمجنا passes behind it. It then shrinks and lands as the dot of the nun. It comes back at the end, behind "Let’s build what’s next."

| Earlier component             | Where it is now                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| Globe                         | Rewritten without three.js. One canvas for the whole home page, 43 KB of map data    |
| Ghost fibres and laser        | Behind the hero title, on wide screens only                                          |
| Technology cloud              | A quiet row under the planet that changes group                                      |
| Works wheel                   | Services on the home page. The page scroll turns it; it no longer captures the wheel |
| Team lanyards                 | Hanging in front of a full-width "Meet the team"                                     |
| Threads and glass core        | Who we are, over the three kinds of product                                          |
| Terminal and workflow diagram | Who we are, "Inside the studio"                                                      |
| AI tools strip                | Who we are, above the two AI halves                                                  |
| World map                     | Contact, with the Egypt point lit                                                    |
| Project banners               | The sideways project sheet on the home page                                          |

**Navigation and opening.** After his review the bar stays on screen: it settles into a smaller glass pill while reading, as it did before the redesign. The brand film plays on every entry to the home page, then the planet rises, the title opens to its full width and the bar arrives.

Left out: the electric logo, because it needs another package, and the scroll stack, because it repeats the project sheet. The folded strip, the shutters and the team sentence of round two were removed; they are in `backups/website-round-two-2026-12-24`.

Without WebGL a green glow takes the planet's place. With reduced motion the planet is a still picture, and the name and text sit below it.

No package was added. Measured on this computer with the same script as before:

|                               | Round two | Round three |
| ----------------------------- | --------- | ----------- |
| Home, phone LCP               | 1.03 s    | 1.17 s      |
| Who we are, phone LCP         | 0.83 s    | 1.01 s      |
| Home, phone blocking          | 291 ms    | 426 ms      |
| Who we are, phone blocking    | 191 ms    | 322 ms      |
| JavaScript, desktop home      | 195 KB    | 255 KB      |
| Worst CLS                     | 0.011     | 0.074       |
| Worst interaction in the test | 40 ms     | 48 ms       |

The planet and the restored components cost speed, but LCP, CLS and interaction stay inside the targets. In a fast scroll through the home page on a fresh browser, 95% of frames took 8.4 ms, with about ten single hitches of 40 to 170 ms the first time each section was drawn. A second pass had none.

Not tested: Safari, Firefox and real phones. The figures inside the project banners are example data from the mockups.

## Results after the first round

Measured locally on production builds with the same script. Phone figures use a 4x slower processor and a 1.6 Mbps connection. They are lab figures, not data from real visitors.

|                                      | Before         | After         |
| ------------------------------------ | -------------- | ------------- |
| JavaScript, desktop                  | about 392 KB   | about 194 KB  |
| JavaScript, phone                    | about 385 KB   | 151 to 184 KB |
| Home, phone LCP                      | 1.25 to 1.36 s | 0.91 s        |
| Projects, phone LCP                  | 2.66 s         | 0.76 s        |
| Services, phone LCP                  | 1.71 to 1.73 s | 1.48 s        |
| Services, desktop LCP                | 0.78 s         | 0.12 s        |
| Contact, desktop LCP                 | 1.01 s         | 0.10 s        |
| Worst CLS                            | 0.011          | 0.010         |
| Worst interaction in the test        | 64 ms          | 40 ms         |
| Phone main-thread blocking, home     | 82 to 210 ms   | 256 ms        |
| Phone main-thread blocking, services | 74 to 82 ms    | 198 ms        |

Main-thread blocking at start-up on phones is the one figure that got worse. Most of it is the first layout and the framework starting up.

Page widths of 320, 375, 430, 768, 1024, 1440 and 1920 px were checked for overflow and console errors.

## Dependencies

None added. Seventeen removed: `@base-ui/react`, `@gsap/react`, `@hugeicons/core-free-icons`, `@hugeicons/react`, `@react-three/drei`, `@react-three/fiber`, `@types/three`, `class-variance-authority`, `gsap`, `motion`, `next-cloudinary`, `ogl`, `react-hook-form`, `shadcn`, `three`, `three-globe`, `tw-animate-css`.

## Still needed from the team

- Real screenshots and results for projects, and permission to show more of the private ones.
- Photos in one style, and pictures and bios for Mostafa Tamer and Dana Madney.
- The final domain, for canonical links and a sitemap.
- Confirmation of the wording used to explain the Arabic name.

## Fourth round (2026-12-25)

Asked for: a centred navigation that behaves like the Dynamic Island, the animated buttons of the first version, a clear order for the entrance that the whole site follows, a better footer, more scroll ideas on the inner pages, and an intro that fills a phone.

What was studied, and what was taken from it. No code was copied.

- 21st.dev: Morphing Island Navbar, Elevate Navbar and Cult UI Dynamic Island for a compact bar that opens from its middle. Vertical Cut Reveal for letters that rise from a cut, Text Blur Reveal for sentences that come into focus. Dithered Footer and Rally Wordmark for a wordmark that does something.
- MotionSites: Kinestra and Onair for large type arriving in steps, Orsa for a name assembled at the end of the page.
- The first version of this site: its Induction and Tactile button shaders, redrawn without a library. The liquid now rests above the label so the text stays readable.

Tried and changed after looking at it: the footer name first filled two thirds of the width and made the footer taller than the screen, which was the original complaint. It now sits beside the links and the footer is about 560 px tall.

The upright intro was rendered from the film's own source, with the service tiles above and below the centre and the symbol over the name. Its source is in `backups/intro-portrait-2026-12-25`.

After review: the member page got its original `ProfileCard` back (React Bits, without its icon package), all of the member's data on the first screen, and the original project banners. The current link has a sliding light, and page changes became a rising sheet. The drawn sketches on the Projects pages were replaced with the original banners; their code is kept in `src/components/sketches` and `src/styles/sketches.css` in case they are wanted back.

Not tested: Safari, Firefox and real phones.
