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
  etAl?: boolean;
  bibtexKey?: string;
  links?: Links;
};
export const publications: Publication[] = [
  {
    title: "Training text shapes DNA dependence in BioReason-style models",
    year: 2026,
    venue: "Preprint",
    authors: [{ name: "A. Ramamurthy" }, { name: "L. Shen" }],
    doi: "10.64898/2026.12.01.770548",
  },
  {
    title:
      "Deconvolution-derived cell-type expression targets for personal genome sequence-to-expression prediction",
    year: 2026,
    venue: "Preprint",
    authors: [{ name: "S. Sim" }, { name: "L. Shen" }],
    doi: "10.64898/2026.07.20.739672",
  },
  {
    title:
      "Cross-Device Adaptation of Mirai for Mammography-Based Breast Cancer Risk Prediction",
    year: 2026,
    venue: "Preprint",
    authors: [{ name: "A. Sistig" }],
    etAl: true,
    doi: "10.64898/2026.06.15.26355696",
  },
  {
    title:
      "AlphaGenome Enhances Personal Gene Expression Prediction but Retains Key Limitations",
    year: 2026,
    venue: "bioRxiv · Preprint",
    authors: [
      { name: "S. Kashyap" },
      { name: "A. Ramakrishnan" },
      { name: "L. Shen" },
    ],
    doi: "10.1101/2025.08.05.668750",
  },
  {
    title:
      "Personalized gene expression prediction in the era of deep learning: a review",
    year: 2026,
    venue: "Briefings in Bioinformatics · 27, bbag022",
    authors: [{ name: "V. Dubey" }, { name: "L. Shen" }],
    doi: "10.1093/bib/bbag022",
  },
  {
    title:
      "Cell-type aware transcriptome-wide association study of mammographic density phenotypes",
    year: 2025,
    venue: "Preprint",
    authors: [{ name: "A. Sistig" }],
    etAl: true,
    doi: "10.1101/2025.11.25.25341027",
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
    venue: "Bioinformatics Advances · 4, vbae007",
    authors: [
      { name: "A. Ramakrishnan" },
      { name: "G. Wangensteen" },
      { name: "S. Kim" },
      { name: "E. J. Nestler" },
      { name: "L. Shen" },
    ],
    doi: "10.1093/bioadv/vbae007",
  },
  {
    title:
      "Siamese Networks with Soft Labels for Unsupervised Lesion Detection and Patch Pretraining on Screening Mammograms",
    year: 2024,
    venue: "arXiv · Preprint",
    authors: [{ name: "K. Van Vorst" }, { name: "L. Shen" }],
    doi: "10.48550/arXiv.2401.05570",
  },
  {
    title:
      "Histopathologic brain age estimation via multiple instance learning",
    year: 2023,
    venue: "Acta Neuropathologica · 146, 785–802",
    authors: [{ name: "G. A. Marx" }],
    etAl: true,
  },
  {
    title:
      "Comparison of Mammography AI Algorithms with a Clinical Risk Model for 5-year Breast Cancer Risk Prediction: An Observational Study",
    year: 2023,
    venue: "Radiology · 307, e222733",
    authors: [{ name: "V. A. Arasu" }],
    etAl: true,
  },
  {
    title:
      "Self-Supervised Deep Learning to Enhance Breast Cancer Detection on Screening Mammography",
    year: 2022,
    venue: "arXiv · Preprint",
    authors: [{ name: "J. D. Miller" }],
    etAl: true,
    doi: "10.48550/arXiv.2203.08812",
  },
  {
    title:
      "Evaluation of Combined Artificial Intelligence and Radiologist Assessment to Interpret Screening Mammograms",
    year: 2020,
    venue: "JAMA Network Open · 3, e200265",
    authors: [{ name: "T. Schaffter" }],
    etAl: true,
  },
  {
    title:
      "Deep Learning to Improve Breast Cancer Detection on Screening Mammography",
    year: 2019,
    venue: "Scientific Reports · 9, 1–12",
    authors: [{ name: "L. Shen" }],
    etAl: true,
  },
  {
    title:
      "End-to-end Training for Whole Image Breast Cancer Diagnosis using An All Convolutional Design",
    year: 2017,
    venue: "NIPS · Long Beach, CA",
    authors: [{ name: "L. Shen" }],
  },
  {
    title:
      "Bioinformatic Analysis for Profiling Drug-induced Chromatin Modification Landscapes in Mouse Brain Using ChlP-seq Data",
    year: 2017,
    venue: "Bio-protocol · 7, e2123",
    authors: [
      { name: "Y.-H. E. Loh" },
      { name: "J. Feng" },
      { name: "E. Nestler" },
      { name: "L. Shen" },
    ],
    links: { Paper: "https://pubmed.ncbi.nlm.nih.gov/28516124/" },
  },
  {
    title:
      "Analysis and Visualization of ChIP-Seq and RNA-Seq Sequence Alignments Using ngs.plot",
    year: 2016,
    venue:
      "Data Mining Techniques for the Life Sciences (eds. O. Carugo & F. Eisenhaber) · Springer, New York, 371–383",
    authors: [{ name: "Y.-H. E. Loh" }, { name: "L. Shen" }],
    links: { Paper: "https://pubmed.ncbi.nlm.nih.gov/27115642/" },
  },
  {
    title: "GeneOverlap: Test and visualize gene overlaps",
    year: 2016,
    venue: "Bioconductor package",
    authors: [{ name: "L. Shen" }],
    links: {
      Website: "https://bioconductor.org/packages/release/bioc/html/GeneOverlap.html",
    },
  },
  {
    title: "Automatic genome segmentation with HMM-ANN hybrid models",
    year: 2015,
    venue: "NIPS · Montreal, Canada",
    authors: [{ name: "L. Shen" }],
  },
  {
    title:
      "β-catenin mediates stress resilience through Dicer1/microRNA regulation",
    year: 2014,
    venue: "Nature · 516, 51–55",
    authors: [{ name: "C. Dias" }],
    etAl: true,
  },
  {
    title:
      "Analytical tools and current challenges in the modern era of neuroepigenomics",
    year: 2014,
    venue: "Nature Neuroscience · 17, 1476–1490",
    authors: [{ name: "I. Maze" }],
    etAl: true,
    doi: "10.1038/nn.3816",
  },
  {
    title:
      "Chronic cocaine-regulated epigenomic changes in mouse nucleus accumbens",
    year: 2014,
    venue: "Genome Biology · 15, R65",
    authors: [{ name: "J. Feng" }],
    etAl: true,
    doi: "10.1186/gb-2014-15-4-r65",
  },
  {
    title:
      "ngs.plot: Quick mining and visualization of next-generation sequencing data by integrating genomic databases",
    year: 2014,
    venue: "BMC Genomics · 15, 284",
    authors: [
      { name: "L. Shen" },
      { name: "N. Shao" },
      { name: "X. Liu" },
      { name: "E. Nestler" },
    ],
  },
  {
    title:
      "STAR: an integrated solution to management and visualization of sequencing data",
    year: 2013,
    venue: "Bioinformatics · 29, 3204–3210",
    authors: [{ name: "T. Wang" }],
    etAl: true,
  },
  {
    title:
      "diffReps: Detecting Differential Chromatin Modification Sites from ChIP-seq Data with Biological Replicates",
    year: 2013,
    venue: "PLoS ONE · 8, e65598",
    authors: [{ name: "L. Shen" }],
    etAl: true,
  },
  {
    title:
      "Dimension Reduction-Based Penalized Logistic Regression for Cancer Classification Using Microarray Data",
    year: 2005,
    venue:
      "IEEE/ACM Transactions on Computational Biology and Bioinformatics · 2, 166–175",
    authors: [{ name: "L. Shen" }, { name: "E. C. Tan" }],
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
