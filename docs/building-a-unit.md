# Building a unit

Every unit page uses the same template. A unit supplies only its own words; the shared files in `assets/` build everything else. "The Tell-Tale Heart" (`units/tell-tale-heart/`) is the reference: copy its two files and replace the content.

## What the template gives you for free

From `assets/unit.js` and `assets/unit.css`, with nothing to write:

- Header: both logos (linking home), the unit title, "How these units work," "Request a unit."
- Tabs, with arrow-key navigation. A tab appears only if the unit has content for it.
- Toolbar: Print (asks "Print for: Spanish speakers / Other home languages" on packet, creative, and Families tabs), the home-language switch, Report an error (prefilled with the unit and tab).
- Packet A and Packet B, built from one list of pages, with the running header ("Packet A ● / Paquete A") on every page.
- Lesson Plans: Build my week (.xlsx in the HCS template) and copy-one-field.
- Canvas cards with Copy title / Copy instructions / Copy rubric criteria.
- Creative Project tab with the A/B version switch.
- Print layout, the "Other home languages" mode, `lang="es"` on Spanish for screen readers.

## Files

```
units/<slug>/index.html   Overview, Teacher Guide, Families letter (plain HTML)
units/<slug>/data.js      window.UNIT = { ... }  (everything else)
```

Then add the unit to `catalog.js` with `status: "ready"` and `href: "units/<slug>/"`.

For a concept module (not a story), set `quote: false` in data.js so the title shows without quotation marks, and set `subtitle: "Concept module: <topic>"` (for example, "Concept module: point of view"). The subtitle shows under the title where a story shows its author. In catalog.js, give the entry `type: "Concept module"`, the same `subtitle`, and no author or year; leave out `lang` if there's no original-language text.

If the unit has a social and emotional learning (SEL) focus, add `sel: true` to its catalog entry. The bar: the unit's central question or main task is itself about social and emotional learning, not just one discussion question. Not every unit gets it. Say in one line in the Teacher Guide where the SEL work lives. The home page "Focus: Social and emotional learning (SEL)" filter picks it up automatically.

### index.html

Copy `units/tell-tale-heart/index.html`. Keep the head, the two script tags, and the three templates; replace what is inside each template:

- `<template id="t-overview">`: one or more `<div class="sheet">` blocks.
- `<template id="t-guide">`: the teacher guide sheets.
- `<template id="t-families">`: the family letter, `<div class="sheet fam">`. Leave this template out and the Families tab disappears.

In these templates, Spanish goes in `<span class="es">` (its own line) or `<span class="esi">` (inline, after " · "). Text only for Spanish speakers goes in `class="only-es"`; text only for other languages in `class="only-other"`.

### data.js

```js
window.UNIT = {
  title: "The Feather Pillow",
  titleEs: "El almohadón de plumas",
  author: "Horacio Quiroga",
  grade: "10",
  vocab:   { id: {en, es, k, a, b}, ... },
  packet:  [ page, page, ... ],
  creative:[ page, page ],          // optional; leave out to hide the tab
  plans:   [ plan, ... ],           // optional; leave out to hide the tab
  canvas:  [ assignment, ... ]      // optional; leave out to hide the tab
};
```

**Text values.** Anywhere text goes, use one of:

- `"English only"` (a plain string; no Spanish shown)
- `["English", "Español"]`
- `{A: [...], B: [...]}` when Packet A and Packet B say different things

**vocab.** `k` is `"✓"` (cognate), `"⚠"` (false friend), or `"○"` (not a cognate). `a` is the simple meaning for Packet A, `b` is the in-story meaning for Packet B; both are `[en, es]`.

**pages.** A page is a list of blocks. One page prints as one sheet, so split a page when it overflows (the Tell-Tale packets print 11 pages each; check by printing to PDF).

| Block | Fields | Shows |
|---|---|---|
| `title` | `text` | Packet title (h2) |
| `nameline` | | Name / Date / Class line |
| `part` | `text` | Part label, e.g. "Part 1 · Before reading" |
| `h3` | `text` | Small heading |
| `p` | `text`, optional `num` ("1."), `label` (bold lead-in), `small` | Paragraph |
| `text` | `text` | Text with no paragraph around it (inside a box) |
| `lines` | `n` (or `{A,B}`) | Writing lines |
| `vocab` | `ids`, optional `hideMarks` | Word table (A: simple meaning, B: in the story) with the blank "My language" column |
| `key` | | The ✓ ⚠ ○ key (Spanish version only) |
| `scale` | `prompt`, `legend` | 1 to 5 rating with "because" lines |
| `box` | `title`, `body` (blocks), optional `inlineTitle` | Shaded box |
| `list` | `items`, optional `ordered`, `check` | Bullet, numbered, or checkbox list |
| `chart` | `cols`, `rows`, optional `models: {A:{row:[...]}, B:{...}}` | Fill-in table; models prefill cells |
| `planner` | `rows` | Two-column planning table |
| `space` | `h` (pixels) | Dashed drawing/planning space |
| `options` | `items` (`{title, text, start?}`) | Creative project options |
| `html` | `html` | Raw HTML, for anything else |

Any block can also take `only: "A"` or `only: "B"` (appears in one packet) and `lang: "es"` or `lang: "other"` (appears only in that print mode). A whole page can be limited to one packet by making it `{only: "A", blocks: [...]}`.

If a unit needs something these blocks can't show (for example, The Feather Pillow's theory box), first try `box` or `html`. If several units would use it, add a block type to `assets/unit.js` so every unit gets it.

**plans.** Each plan: `t` (title, e.g. "Section 1 · Meet the narrator"), `acc` (indexes 0 to 8 of the checked accommodations; "Other" is always checked), `other` (text for "Other (please list)"), and `f` with the ten HCS fields: State Standard(s)/ACT Standard(s) for 9-12, Learning Target(s), Pre-Planned Questions (Consider DOK Levels.), Bellringer, Before (Strategy/Description), During (Strategy/Description), After (Strategy/Description), Assessment (Formative/Summative), Extension, Notes.

**canvas.** Each assignment: `sec`, `title`, `sub` (submission type), `en`, `es`, optional `rubric: [[criterion, description], ...]`.

## Checking a new unit

1. Open each tab. Nothing should say "Unknown block" or "Missing word."
2. Print Packet A and Packet B both ways (Spanish speakers, Other home languages) to PDF. Every page should end where you meant it to.
3. Build my week: download and open the .xlsx.
4. Report an error: the issue title should name the unit and tab.

## Rules that carry over

No reproduced text and no page numbers: stops and evidence point to events. Same thinking and same tasks in A and B. Final argument paragraph in English; creative work in any language. No em-dashes. No invented specifics; leave a marked gap. Neutral Latin American Spanish, pending review by a fluent speaker.
