# Carolina Vasconcelos · Portfolio

Personal portfolio of Carolina Vasconcelos — digital product strategist, product builder and creative technologist.

Live: [carolinavasconceloscastro.github.io](https://carolinavasconceloscastro.github.io) · Welcome page: [/welcometocarolina](https://carolinavasconceloscastro.github.io/welcometocarolina/)

## What's here

A single showcase told in six chapters. Every page ends with a panel that leads to the next one, a chapter rail under the header shows where you are, and **Carolina OS** (press ⌘K, Ctrl+K or `/`) jumps anywhere.

| Chapter | Page | What it shows |
| --- | --- | --- |
| 0 · Prologue | `index.html` | Structuring board, Q4 2026 figures, the story in five chapters, two featured cases |
| 1 · Profile | `about.html` | Career path, skills as a system, side initiatives |
| 2 · Method | `method.html` | Product brain layers, discovery-to-delivery loop, principles |
| 3 · Work | `work/index.html`, `work/alarm-center.html`, `work/mobility-platform.html`, `work/prototypes.html` | Anonymised cases with working prototypes, Q4 2026 impact figures and a shelf of eight more projects with screen galleries |
| 4 · Lab | `lab.html` | Scope slicer and guided demo |
| 5 · Next | `contact.html` | What I'm looking for and how to reach me |

The welcome page lives in the `welcometocarolina` repo and is the front door to these chapters.

Shared pieces: `assets/css/site.css` (tokens, components, transitions), `assets/js/site.js` (chapter rail, Carolina OS, reveals), `assets/fonts/` (Schibsted Grotesk, SIL OFL), `assets/work/` (visuals rendered from the rebuilt prototypes; `shelf/` holds anonymised screens of real prototypes, demos and presentations, with names, places and figures replaced), `docs/` (audit and creative direction, in Spanish).

Page transitions use the cross-document View Transitions API where the browser supports it, and every animation is switched off under `prefers-reduced-motion`.

## Design system in one paragraph

Cobalt (`#2340c9`) is the field colour, a nod to Portuguese azulejo blue. White paper carries the reading. Magenta (`#e5007d`) is the single signal colour, used for what matters and nothing else. One typeface, Schibsted Grotesk, from 400 to 900. Light and dark themes follow the visitor's system setting.

## Confidentiality

Some cases come from confidential corporate work. Company and client names are omitted, and visuals are recreated with fictional data. No original interfaces, client data or internal documents are shown.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Contact

- Email: [cavacaaz@gmail.com](mailto:cavacaaz@gmail.com)
- LinkedIn: [linkedin.com/in/carolinavasconceloscastro](https://www.linkedin.com/in/carolinavasconceloscastro/)
