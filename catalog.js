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
    titleEs: "La lotería",
    author: "Shirley Jackson",
    year: 1948,
    type: "Short story",
    grade: 11,
    length: "One block",
    lang: "English",
    question: "Is Tessie Hutchinson a victim or a hypocrite?",
    status: "ready",
    href: "units/the-lottery/"
  },
  {
    title: "And of Clay Are We Created",
    titleEs: "De barro estamos hechos",
    author: "Isabel Allende",
    sel: true, // social and emotional learning (SEL) focus: the central question or main task is itself social-emotional
    year: 1989,
    type: "Short story",
    grade: 12,
    length: "Two blocks",
    lang: "Spanish",
    question: "When the whole country is watching, who is responsible for saving Azucena?",
    status: "ready",
    href: "units/and-of-clay/"
  },
  {
    title: "Who’s Telling the Story?",
    titleEs: "¿Quién cuenta la historia?",
    subtitle: "Concept module: point of view",
    type: "Concept module",
    grade: 9,
    length: "One section (45 min)",
    question: "Who is telling this story, and what are they leaving out?",
    status: "ready",
    href: "units/point-of-view/"
  },
  {
    title: "Why We Tell Stories",
    titleEs: "Por qué contamos historias",
    subtitle: "Concept module: storytelling",
    type: "Concept module",
    grade: 9,
    length: "One block",
    question: "Why do people tell stories?",
    status: "ready",
    href: "units/why-we-tell-stories/"
  }
];
