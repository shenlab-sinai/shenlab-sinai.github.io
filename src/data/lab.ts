export const site = {
  name: "Shen Lab",
  tagline: "Building Genome AI at Scale.",
  institution: "Icahn School of Medicine at Mount Sinai",
  github: "https://github.com/shenlab-sinai",
  email: "li.shen@mssm.edu",
  lab: "https://labs.neuroscience.mssm.edu/project/shen-lab/",
  scholar: "https://scholar.google.com/citations?hl=en&user=3QhdnTYAAAAJ",
  office: "Icahn 10-20D",
  phone: "212-659-8622",
  intro:
    "We develop foundation models, efficient machine learning algorithms, and computational infrastructure to decode the functional complexity of the human genome.",
};
export const directions = [
  {
    name: "Genome Foundation Models",
    question: "How does a sequence change affect gene regulation?",
    text: "We develop sequence-to-function models that can generalize across genomic regions and help interpret genetic variation.",
  },
  {
    name: "Efficient AI Systems",
    question:
      "How can models connect regulatory elements across millions of bases?",
    text: "We design sparse attention algorithms and data systems to make long sequences practical to process and learn from.",
  },
  {
    name: "Trustworthy Genome AI",
    question: "When does a model actually use DNA evidence?",
    text: "We investigate shortcut learning and test whether predictions generalize when sequence evidence or contextual clues change.",
  },
];
export type Links = Partial<
  Record<"Website" | "GitHub" | "Paper" | "DOI" | "Preprint" | "Code", string>
>;
type Project = {
  name: string;
  category: string;
  text: string;
  status?: string;
  links?: Links;
};
export const projects: Project[] = [
  {
    name: "OmniGenome",
    category: "Foundation models",
    text: "Open foundation models for genome sequence-to-function prediction and variant interpretation at megabase scale.",
  },
  {
    name: "ATLAS",
    category: "Efficient AI",
    text: "Biologically informed sparse attention for efficient, long-context genome modeling.",
  },
  {
    name: "GenomeForge",
    category: "Data infrastructure",
    text: "Scalable data infrastructure for constructing high-quality, multimodal genomic training datasets.",
  },
  {
    name: "BioReason DNA Dependence",
    category: "Model evaluation",
    text: "Do genome reasoning models rely on DNA sequences, and does their reasoning reflect biological evidence?",
    links: { GitHub: site.github + "/bioreason-dna-dependence" },
  },
];
type Publication = {
  title: string;
  year: number;
  venue: string;
  authors: { name: string; orcid?: string }[];
  doi?: string;
  bibtexKey?: string;
  links?: Links;
};
export const publications: Publication[] = [
  {
    title:
      "Personalized gene expression prediction in the era of deep learning: a review",
    year: 2026,
    doi: "10.1093/bib/bbag022",
    venue: "Briefings in Bioinformatics · 27, bbag022",
    authors: [{ name: "V. Dubey" }, { name: "L. Shen" }],
  },
  {
    title:
      "AlphaGenome Enhances Personal Gene Expression Prediction but Retains Key Limitations",
    year: 2025,
    venue: "bioRxiv · Preprint",
    authors: [{ name: "L. Shen" }],
    doi: "10.1101/2025.08.05.668750",
  },
  {
    title:
      "Predicting 3D Chromatin Interactions Using Transformer-Enhanced Deep Learning Models",
    year: 2025,
    venue: "bioRxiv · Preprint",
    authors: [{ name: "K. Xu" }, { name: "L. Shen" }],
    doi: "10.1101/2025.04.10.647995",
  },
  {
    title: "DeepRegFinder: deep learning-based regulatory elements finder",
    year: 2024,
    venue: "Bioinformatics Advances",
    authors: [
      "A. Ramakrishnan",
      "G. Wangensteen",
      "S. Kim",
      "E. J. Nestler",
      "L. Shen",
    ].map((name) => ({ name })),
    doi: "10.1093/bioadv/vbae007",
  },
];
export const software = [
  {
    name: "ngs.plot",
    text: "Visualize sequencing read coverage across genomic features.",
    url: site.github + "/ngsplot",
  },
  {
    name: "diffReps",
    text: "Compare ChIP-seq signals across conditions using biological replicates.",
    url: site.github + "/diffreps",
  },
  {
    name: "NGS-Data-Charmer",
    text: "Preprocess sequencing data on workstations and computing clusters.",
    url: site.github + "/NGS-Data-Charmer",
  },
];
export const bio =
  "Li Shen joined Mount Sinai in 2009. He holds appointments in Neuroscience and Artificial Intelligence and Human Health. He earned his bachelor’s degree at Fudan University and his PhD in computer science at Nanyang Technological University, then completed postdoctoral training at UC San Diego.";
type Person = { name: string; role: string; url?: string };
export const pi: Person = {
  name: "Li Shen, PhD",
  url: "https://profiles.mountsinai.org/li-shen",
  role: "Professor of Bioinformatics",
};
export const members: Member[] = [
  { name: "Andrea Cardiel", role: "Master’s student" },
  { name: "Adarsh Ramamurthy", role: "Research intern" },
  { name: "Akhilesh Nair", role: "Research intern" },
  { name: "Melvin Huang", role: "Research intern" },
  { name: "Sana Kashyap", role: "Research intern" },
  { name: "Wongee Hong", role: "Research intern" },
  { name: "Berk Tural", role: "Master’s student" },
  { name: "Aarthi Ramakrishnan", role: "Bioinformatician" },
  { name: "Molly Estill", role: "Bioinformatician" },
];
const roleGroups = {
  "Postdoctoral researcher": "Postdoctoral Researchers",
  "PhD student": "PhD Students",
  Bioinformatician: "Bioinformaticians & Data Scientists",
  "Data Scientist": "Bioinformaticians & Data Scientists",
  "Master’s student": "Master’s Students",
  "Research intern": "Research Interns",
} as const;

type Member = Person & {
  role: keyof typeof roleGroups;
  surname?: string;
};

type Alum = Member & { subsequentPosition?: string };
export const alumni: Alum[] = [
  {
    name: "Joshua Rubin",
    role: "Research intern",
    subsequentPosition: "Undergraduate, Middlebury College",
  },
  {
    name: "Xiaoke Zou",
    role: "Research intern",
    subsequentPosition: "Continued master’s studies at Columbia University",
  },
  {
    name: "Ishaan Shah",
    role: "Research intern",
    subsequentPosition: "Continued undergraduate studies at Brown University",
  },
  {
    name: "Sarah Kim",
    role: "Research intern",
    subsequentPosition: "Computational Biologist, Broad Institute",
  },
  {
    name: "Yun Yan",
    role: "Research intern",
    subsequentPosition: "PhD student, MD Anderson Cancer Center",
  },
  {
    name: "George Wangensteen",
    role: "Research intern",
    subsequentPosition: "Software Engineer, MongoDB",
  },
  {
    name: "Spencer Kitts",
    role: "Research intern",
    subsequentPosition: "Undergraduate, University of Maryland",
  },
  {
    name: "Elaine Jiang",
    role: "Research intern",
    subsequentPosition: "Undergraduate, MIT",
  },
  { name: "Stephen Sim", role: "Master’s student" },
  { name: "Alex Piao", role: "Master’s student" },
  {
    name: "Adriana Sistig",
    role: "PhD student",
    subsequentPosition: "Medical student, University of Kentucky",
  },
  { name: "Jeremy Lin", role: "Research intern" },
  { name: "Shruti Bora", role: "Master’s student" },
  { name: "Vinay Hariharan", role: "Master’s student" },
  { name: "Hrishi Mohan", role: "Master’s student" },
  { name: "Aaron Shen", role: "Research intern" },
  {
    name: "William Das",
    role: "Research intern",
    subsequentPosition: "Undergraduate, Columbia University",
  },
  { name: "Marcin Ogrodniczuk", role: "Master’s student" },
  {
    name: "Qingqing Wen",
    role: "PhD student",
    subsequentPosition: "Resident, Mount Sinai",
  },
  {
    name: "Adam Catto",
    role: "Data Scientist",
    subsequentPosition: "Senior Associate, AI/ML Engineering, BNY",
  },
  {
    name: "Ying Jin",
    role: "Postdoctoral researcher",
    subsequentPosition:
      "Computational Scientist, Cold Spring Harbor Laboratory",
  },
  {
    name: "Xiaochuan Liu",
    role: "Postdoctoral researcher",
    subsequentPosition: "Associate Director, AstraZeneca",
  },
  {
    name: "Ningyi Shao",
    role: "Postdoctoral researcher",
    subsequentPosition: "Assistant Professor, University of Macau",
  },
  {
    name: "Immanuel Purushothaman",
    role: "Bioinformatician",
    subsequentPosition: "AI/ML, Toast",
  },
  {
    name: "Yong Hwee Eddie Loh",
    role: "Bioinformatician",
    subsequentPosition: "Faculty, UCLA",
  },
  {
    name: "John Miller",
    role: "Master’s student",
    subsequentPosition: "Product, YipitData",
  },
  {
    name: "Kevin Van Vorst",
    surname: "Van Vorst",
    role: "Master’s student",
    subsequentPosition: "Data Engineer, Zwanger-Pesiri Radiology",
  },
  {
    name: "Kexin Xu",
    role: "Master’s student",
    subsequentPosition: "Machine Learning Engineer, Meituan",
  },
  {
    name: "Viksar Dubey",
    role: "Research intern",
    subsequentPosition: "Undergraduate, UC Berkeley",
  },
];
function surname(person: Member) {
  return person.surname ?? person.name.slice(person.name.lastIndexOf(" ") + 1);
}

function groupPeople<T extends Member>(
  people: T[],
  labels: Record<Member["role"], string>,
) {
  return [...new Set(Object.values(labels))]
    .map((title) => ({
      title,
      people: people
        .filter((p) => labels[p.role] === title)
        .sort(
          (a, b) =>
            surname(a).localeCompare(surname(b), "en") ||
            a.name.localeCompare(b.name, "en"),
        ),
    }))
    .filter((group) => group.people.length);
}
export const memberGroups = groupPeople(members, {
  ...roleGroups,
  Bioinformatician: "Bioinformaticians",
  "Data Scientist": "Data Scientists",
});
export const alumniGroups = groupPeople(alumni, roleGroups);

export const news: {
  date: string;
  category: string;
  title: string;
  url?: string;
}[] = [
  {
    date: "2026-01-07",
    category: "Review",
    title:
      "Viksar Dubey and Li Shen review how deep learning models predict gene expression across individuals",
    url: "https://doi.org/10.1093/bib/bbag022",
  },
];
