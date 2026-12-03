// Group members, in the order they are listed on the members page (Lancelot, 1 Dec): the most
// involved first, then senior people, then PhD, MSc and BSc students (A-Z); alumni likewise. `role` (Lancelot, 1 Dec 2026): "Researcher" for
// everyone except Lancelot ("Founder") and Bernhard ("Advisor", ATOM-wide adviser since 3 Dec 2026), project advisors included; internal roles stay internal.
export type Member = {
  id: string;
  name: string;
  role: string;
  affiliation: string;
  bio: string;
  photo: string; // URL or imported image
  aliases?: string[]; // other spellings used in author lists ("Tim Z. Xiao")
  links: {
    website?: string;
    scholar?: string;
    twitter?: string;
    github?: string;
    email?: string;
  };
  group: "faculty" | "members" | "alumni";
};

const placeholder = (seed: string) =>
  `https://api.dicebear.com/9.x/glass/svg?seed=${encodeURIComponent(seed)}`;

const membersRaw: Member[] = [
  {
    id: "ldc",
    name: "Lancelot Da Costa",
    role: "Founder and lead",
    affiliation: "Postdoc, Empirical Inference, MPI-IS",
    bio: "Probabilistic machine learning, world models, and active inference.",
    photo: placeholder("ldc"),
    links: {
      website: "https://www.lancelotdacosta.com/home",
      scholar: "https://scholar.google.com/citations?user=PCHqHCsAAAAJ&hl=en",
      twitter: "https://x.com/lancelotdacosta",
      github: "https://github.com/lancelotdacosta",
    },
    group: "members",
  },
  {
    id: "bschoelkopf",
    name: "Bernhard Schölkopf",
    role: "Advisor",
    affiliation: "Director, Empirical Inference, MPI-IS · ELLIS Institute Tübingen",
    bio: "Causality, world models, and machine learning for science.",
    photo: placeholder("bschoelkopf"),
    links: {
      website: "https://is.mpg.de/person/bs",
      scholar: "https://scholar.google.com/citations?user=DZ-fHPgAAAAJ&hl=en",
    },
    group: "members",
  },
  {
    id: "dhyland",
    name: "David Hyland",
    role: "Researcher",
    affiliation: "Postdoc, University of Oxford",
    bio: "Game theory, Bounded rationality, collective intelligence, and models of human cognition",
    photo: placeholder("dhyland"),
    links: {
      website: "https://www.cs.ox.ac.uk/people/david.hyland/",
      scholar: "https://scholar.google.com/citations?user=izVwRKkAAAAJ&hl=en",
    },
    group: "members",
  },
  {
    id: "tsalvatori",
    name: "Tommaso Salvatori",
    role: "Researcher",
    affiliation: "Co-founder, Relational Intelligence",
    bio: "Predictive coding, active inference, and structure learning",
    photo: placeholder("tsalvatori"),
    links: {
      scholar: "https://scholar.google.com/citations?user=fG9vZC4AAAAJ",
      github: "https://github.com/salvatomm",
    },
    group: "members",
  },
  {
    id: "apashea",
    name: "Andrew Pashea",
    role: "Researcher",
    affiliation: "Research engineer, Active Inference Institute",
    bio: "Hierarchical world models and active inference.",
    photo: placeholder("apashea"),
    links: {
      website: "https://apashea.github.io/",
      github: "https://github.com/apashea",
    },
    group: "members",
  },
  {
    id: "vsix",
    name: "Valentin Six",
    role: "Researcher",
    affiliation: "PhD student, University of Virginia",
    bio: "Large Language Models and World Models",
    photo: placeholder("vsix"),
    links: {
      website: "https://valentinsix.github.io/",
      scholar: "https://scholar.google.com/citations?user=bDJt-yIAAAAJ",
      github: "https://github.com/valentinsix",
    },
    group: "members",
  },
  {
    id: "mfajeau",
    name: "Mathis Fajeau",
    role: "Researcher",
    affiliation: "PhD student, Inria Bordeaux",
    bio: "World Models, Custom Cuda Kernels and High Performance Computing",
    photo: placeholder("mfajeau"),
    links: {
      website: "https://mtsfj.github.io/",
      github: "https://github.com/mtsfj",
    },
    group: "members",
  },
  {
    id: "msharma",
    name: "Mridul Sharma",
    role: "Researcher",
    affiliation: "AI engineer, Lamida",
    bio: "Language Models, World Models and Reinforcement Learning",
    photo: placeholder("msharma"),
    links: {
      website: "https://mridul3301.github.io/",
      scholar: "https://scholar.google.com/citations?user=TSC8VqkAAAAJ&hl=en",
    },
    group: "members",
  },
  {
    id: "msamiei",
    name: "Manoosh Samiei",
    role: "Researcher",
    affiliation: "PhD student, McGill and Mila",
    bio: "Hierarchical reinforcement learning and continual learning",
    photo: placeholder("msamiei"),
    links: {
      website: "https://manooshsamiei.github.io/",
    },
    group: "members",
  },
  {
    id: "apawar",
    name: "Aman Pawar",
    role: "Researcher",
    affiliation: "PhD researcher, MPI Magdeburg",
    bio: "Scientific machine learning and principled hierarchies",
    photo: placeholder("apawar"),
    links: {
      website: "https://amanpawar9.github.io/",
      github: "https://github.com/AmanPawar9",
    },
    group: "members",
  },
  {
    id: "tgavenciak",
    name: "Tomáš Gavenčiak",
    role: "Researcher",
    affiliation: "Researcher, ACS Research · Charles University",
    bio: "AI alignment, game theory, and LLM agent interactions",
    photo: placeholder("tgavenciak"),
    links: {
      website: "https://gavento.cz/",
      scholar: "https://scholar.google.com/citations?user=WeCJARQAAAAJ",
      github: "https://github.com/gavento",
    },
    group: "members",
  },
  {
    id: "dfriedman",
    name: "Daniel Ari Friedman",
    role: "Researcher",
    affiliation: "President, Active Inference Institute",
    bio: "Collective behavior, active inference, and cognitive security",
    photo: placeholder("dfriedman"),
    links: {
      website: "https://danielarifriedman.com/",
      scholar: "https://scholar.google.com/citations?user=DXjPFtYAAAAJ",
      github: "https://github.com/docxology",
    },
    group: "members",
  },
  {
    id: "snamjoshi",
    name: "Sanjeev Namjoshi",
    role: "Researcher",
    affiliation: "Machine learning engineer, Noumenal Labs",
    bio: "Active inference, Bayesian mechanics, and engineering",
    photo: placeholder("snamjoshi"),
    links: {
      website: "https://sanjeevnamjoshi.com/",
      github: "https://github.com/snamjoshi",
    },
    group: "members",
  },
  {
    id: "wnuijten",
    name: "Wouter Nuijten",
    role: "Researcher",
    affiliation: "PhD candidate, TU Eindhoven · Lazy Dynamics",
    bio: "Probabilistic programming, message passing, and active inference",
    photo: placeholder("wnuijten"),
    links: {
      website: "https://wouterwln.github.io/",
    },
    group: "members",
  },
  {
    id: "agholamzadeh",
    name: "Ali Gholamzadeh",
    role: "Researcher",
    affiliation: "PhD student, MPI for Biological Cybernetics",
    bio: "Hierarchical reinforcement learning",
    photo: placeholder("agholamzadeh"),
    links: {
      website: "https://agholamzade.github.io/",
    },
    group: "members",
  },
  {
    id: "bwaldeck",
    name: "Ben Waldeck",
    aliases: ["Benedikt Waldeck"],
    role: "Researcher",
    affiliation: "PhD student, University of Modena and Reggio Emilia",
    bio: "Active inference, message passing, and hierarchical Bayesian models",
    photo: placeholder("bwaldeck"),
    links: {
      website: "https://skoghoern.github.io/profile/",
      scholar: "https://scholar.google.com/citations?user=oU6X40cAAAAJ",
      github: "https://github.com/skoghoern",
    },
    group: "members",
  },
  {
    id: "fpaterson",
    name: "Fraser Paterson",
    role: "Researcher",
    affiliation: "PhD student, University of Glasgow",
    bio: "Compositional active inference",
    photo: placeholder("fpaterson"),
    links: {},
    group: "members",
  },
  {
    id: "mpritsch",
    name: "Marc Pritsch",
    role: "Researcher",
    affiliation: "PhD student, Heidelberg University",
    bio: "Model-based reinforcement learning, Bayesian methods and probabilistic machine learning",
    photo: placeholder("mpritsch"),
    links: {},
    group: "members",
  },
  {
    id: "utazawa",
    name: "Ukyo (Toby) Tazawa",
    aliases: ["Ukyo Tazawa"],
    role: "Researcher",
    affiliation: "PhD student, Kyoto University · RIKEN CBS",
    bio: "Theoretical neuroscience.",
    photo: placeholder("utazawa"),
    links: {
      website: "https://uttazawa.github.io/",
    },
    group: "members",
  },
  {
    id: "jlee",
    name: "Althea Lee",
    aliases: ["Jeongjun Lee"],
    role: "Researcher",
    affiliation: "BSc student, GIST",
    bio: "Theoretical AI and how intelligence can emerge",
    photo: placeholder("jlee"),
    links: {
      website: "https://sweetautumnfox.github.io/",
      github: "https://github.com/sweetautumnfox",
    },
    group: "members",
  },
  {
    id: "abelfatmi",
    name: "Ayoub Belfatmi",
    role: "Researcher",
    affiliation: "MSc student, École Polytechnique",
    bio: "LLM state-space discovery",
    photo: placeholder("abelfatmi"),
    links: {},
    group: "members",
  },
  {
    id: "mteymourian",
    name: "Mazdak Teymourian",
    role: "Researcher",
    affiliation: "Research assistant, Sharif University of Technology",
    bio: "Multiagent systems, reinforcement learning, and trustworthy ML",
    photo: placeholder("mteymourian"),
    links: {
      website: "https://mazmaztey.github.io/",
      scholar: "https://scholar.google.com/citations?user=oDRYjcEAAAAJ",
      github: "https://github.com/MazMazTey",
    },
    group: "members",
  },
  {
    id: "mbagherian",
    name: "Mobin Bagherian",
    role: "Researcher",
    affiliation: "BSc student, Sharif University of Technology",
    bio: "Collective behavior and mechanistic interpretability",
    photo: placeholder("mbagherian"),
    links: {
      scholar: "https://scholar.google.com/citations?user=0zOzh2QAAAAJ",
      github: "https://github.com/mobinnbagheriann",
    },
    group: "members",
  },
  {
    id: "mlbath",
    name: "Mounir Lbath",
    role: "Researcher",
    affiliation: "MSc student, École Polytechnique",
    bio: "LLM state-space discovery",
    photo: placeholder("mlbath"),
    links: {
      website: "https://mounirlbath.github.io/",
      github: "https://github.com/mounirLbath",
    },
    group: "members",
  },
  {
    id: "zvonneudegg",
    name: "Zander von Neudegg",
    role: "Researcher",
    affiliation: "",
    bio: "LLM capabilities and engineering",
    photo: placeholder("zvonneudegg"),
    links: {
      github: "https://github.com/zandervonn",
    },
    group: "members",
  },
  {
    id: "aamayuelas",
    name: "Alfonso Amayuelas",
    role: "Researcher",
    affiliation: "PhD candidate, UC Santa Barbara",
    bio: "LLM Capabilities, Agent Based Systems, and Application of LLMs",
    photo: placeholder("aamayelas"),
    links: {
      website: "https://www.amayuelas.me/",
      scholar: "https://scholar.google.com/citations?user=QGQ2G28AAAAJ&hl=en",
    },
    group: "alumni",
  },
  {
    id: "txiao",
    name: "Tim Xiao",
    aliases: ["Tim Z. Xiao"],
    role: "Researcher",
    affiliation: "PhD candidate, University of Tübingen · MPI-IS",
    bio: "Causality, Large Language Models, and World Models",
    photo: placeholder("txiao"),
    links: {
      website: "http://timx.me",
      scholar: "https://scholar.google.com/citations?user=4I7boHIAAAAJ&hl=en",
    },
    group: "alumni",
  },
  {
    id: "fpanse",
    name: "Frederik Panse",
    role: "Researcher",
    affiliation: "Research intern, University of Tübingen · MPI-IS",
    bio: "Bayesian ML, Cognitive Modeling, and Causality",
    photo: placeholder("fpanse"),
    links: {
      website: "https://www.linkedin.com/in/frederik-panse-199a42262/",
      github: "https://github.com/frederikpanse",
    },
    group: "alumni",
  },
  {
    id: "kzaghw",
    name: "Karim Zaghw",
    role: "Researcher",
    affiliation: "MSc student, University of Tübingen",
    bio: "Renormalising generative models and active inference",
    photo: placeholder("kzaghw"),
    links: {
      website: "https://kzaghw.github.io/kzaghw/",
      scholar: "https://scholar.google.com/citations?user=mdIKIOIAAAAJ",
      github: "https://github.com/KZaghw",
    },
    group: "alumni",
  },
  {
    id: "maansari",
    name: "Mohammed Abbas Ansari",
    role: "Researcher",
    affiliation: "MSc student, University of Tübingen",
    bio: "Computational neuroscience and natural building blocks for world models",
    photo: placeholder("maansari"),
    links: {
      website: "https://m-abbas-ansari.github.io/",
    },
    group: "alumni",
  },
  // In their one-month probation (joined about 23 Nov 2026): listed from about 23 Dec, if still active.
  //   {
  //     id: "afarajidizaji",
  //     name: "Asma Farajidizaji",
  //     role: "Research Collaborator",
  //     affiliation: "",
  //     bio: "Benchmarking ATOM agents",
  //     photo: placeholder("afarajidizaji"),
  //     links: {},
  //     group: "members",
  //   },
  //   {
  //     id: "lmorlok",
  //     name: "Luca Morlok",
  //     role: "Research Collaborator",
  //     affiliation: "",
  //     bio: "LLM structure learning",
  //     photo: placeholder("lmorlok"),
  //     links: {},
  //     group: "members",
  //   },
];

// Portraits live in `src/assets/members`, named after the member id
// (`ldc.webp`, `vsix.jpg`, ...). They are shown at 80 to 192 px, so a square
// image of about 400 px is plenty: larger files only slow the page down.
const images = import.meta.glob("../assets/members/*.{webp,avif,png,jpg,jpeg,svg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const imageMap = Object.fromEntries(
  Object.entries(images).map(([path, url]) => {
    const file = path.split("/").pop()!;
    return [file.substring(0, file.lastIndexOf(".")), url];
  }),
);

// Without a photo of their own, a member gets a colourful generated avatar
// (`placeholder` above: DiceBear "glass", seeded by their id).
export const hasOwnPhoto = (m: Member) => m.id in imageMap;

export const members: Member[] = membersRaw.map((m) => ({
  ...m,
  photo: imageMap[m.id] ?? placeholder(m.id),
}));

export const getMember = (id: string) => members.find((m) => m.id === id);

/** The member an author name refers to, if any. */
export const memberByName = (name: string) =>
  members.find((m) => m.name === name || m.aliases?.includes(name));
