/* DCP catalog: one entry per unit or module. Add new units here.
   status: "ready" (linked), "progress" (being built), "planned" (chosen, not started)
   type: "Short story" | "Novel" | "Concept module" (more types can be added later)
   length: "One block" | "Several days"
   lang: original language of the text */
window.DCP_CATALOG = [
  {
    title: "The Tell-Tale Heart",
    titleEs: "El corazón delator",
    author: "Edgar Allan Poe",
    year: 1843,
    type: "Short story",
    grade: 9,
    length: "One block",
    lang: "English",
    question: "Can we trust the narrator?",
    status: "ready",
    href: "units/tell-tale-heart/"
  },
  {
    title: "The Feather Pillow",
    titleEs: "El almohadón de plumas",
    author: "Horacio Quiroga",
    year: 1907,
    type: "Short story",
    grade: 10,
    length: "One block",
    lang: "Spanish",
    question: "What killed Alicia?",
    status: "progress"
  },
  {
    title: "The Lottery",
    titleEs: "",
    author: "Shirley Jackson",
    year: 1948,
    type: "Short story",
    grade: 11,
    length: "One block",
    lang: "English",
    question: "",
    status: "planned"
  },
  {
    title: "And of Clay Are We Created",
    titleEs: "De barro estamos hechos",
    author: "Isabel Allende",
    sel: true, // social and emotional learning (SEL) focus: the central question or main task is itself social-emotional
    year: null,
    type: "Short story",
    grade: 12,
    length: "One block",
    lang: "Spanish",
    question: "",
    status: "planned"
  }
];
