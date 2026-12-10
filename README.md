# Huntsville City Schools District Curriculum (DCP)

Bilingual (English/Spanish), scaffolded ELA units for Huntsville City Schools, grades 9 to 12. This repository holds the prototype website.

## What's here

- `index.html`: the library home page (search, filters, shelves by type).
- `catalog.js`: the list of units shown on the home page. Add a unit here to make it appear.
- `how.html`: How These Units Work, the site-wide explanation of the model.
- `assets/`: shared by every unit page. `unit.css` (the look and the print layout), `unit.js` (header, tabs, packets, lesson plans, Build my week, Canvas cards, printing, error reports), the two logos, and ExcelJS 4.4.0 for Build my week. A change here changes every unit.
- `units/<unit-name>/index.html`: that unit's Overview, Teacher Guide, and Families letter, as plain HTML.
- `units/<unit-name>/data.js`: that unit's vocabulary, packet pages, creative project, lesson plans, and Canvas assignments.

See `docs/building-a-unit.md` for how to add a unit.

## Units

| Unit | Status |
|---|---|
| "The Tell-Tale Heart," Edgar Allan Poe | Prototype |
| "The Feather Pillow," Horacio Quiroga | In progress |

## Reporting errors

Each unit page has a "Report an error" button that opens a new issue here, filled in with the unit and the tab.

## Data

The site stores no grades and no student information. Grades and student records belong in Canvas and PowerSchool.

## License

To be decided by Huntsville City Schools. The proposed license is Creative Commons BY-NC-SA 4.0: free to share and adapt with credit, no commercial use, and adaptations shared under the same terms.
