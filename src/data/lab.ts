import atlasLogo from "../assets/atlas.svg";
import bioReasonFigure from "../assets/bioreason.png";
import genomeForgeLogo from "../assets/genomeforge-logo-v1.png";
import omniGenomeLogo from "../assets/omnigenome.svg";

export const site = {
  name: "Shen Lab",
  tagline: "Building Genome AI at Scale.",
  institution: "Icahn School of Medicine at Mount Sinai",
  github: "https://github.com/shenlab-sinai",
  email: { user: "li.shen", domain: "mssm.edu" },
  lab: "https://labs.neuroscience.mssm.edu/project/shen-lab/",
  scholar: "https://scholar.google.com/citations?hl=en&user=3QhdnTYAAAAJ",
  office: "Icahn Medical Building, Room 10-20D",
  address: "1425 Madison Ave, New York, NY 10029",
  intro:
    "We develop foundation models, efficient machine learning algorithms, and computational infrastructure to decode the functional complexity of the human genome.",
};
export const researchGoal =
  `Led by Professor Li Shen at the ${site.institution}, we develop AI methods to understand genome function and the consequences of genetic variation.`;

export const directions = [
  {
    name: "Genome Foundation Models",
    question: "How can we make megabase-scale genome modeling more accessible?",
    detail: "We build sequence-to-function models such as OmniGenome from the ground up. We design them to predict genomic activity across millions of DNA bases while reducing the computing power and memory needed for training and inference. We will open-source our models for researchers in academia and industry and share what we learn about designing, training, and optimizing them.",
    text: "We aim to make megabase-scale sequence-to-function models widely accessible by reducing their computational and memory requirements and releasing them as open source.",
  },
  {
    name: "Agentic Data Infrastructure for Omics",
    question: "How can AI agents prepare omics data autonomously while keeping every step auditable?",
    detail: "We aim to build infrastructure where AI agents can organize raw omics data, check sample metadata, run quality controls, and assemble training datasets. Each data product would include a record of the source files, software versions, processing parameters, and decisions the agents made. Researchers could then trace a training example back to its source and reproduce the dataset.",
    text: "We aim to build infrastructure that lets AI agents autonomously turn raw omics data into machine learning–ready data products. Researchers should be able to audit every decision and reproduce each result.",
  },
  {
    name: "Genomic Language Modeling",
    question: "What can genome sequences alone teach us about gene regulation?",
    detail: "Many sequenced genomes lack matched measurements of gene expression or chromatin accessibility. Self-supervised learning lets us train genomic language models on these sequences using the DNA itself as the training signal. Our goal goes beyond identifying regulatory elements. For example, once a model recognizes an enhancer, can it predict whether a single DNA change will strengthen or weaken that enhancer’s activity and how this will affect expression of its target gene?",
    text: "We use self-supervised learning to train genomic language models on large collections of DNA sequences without requiring matched molecular phenotypes. Our goal is to identify regulatory elements and understand how genetic variants alter their function.",
  },
  {
    name: "Personalized Expression Prediction",
    question: "How accurately can DNA sequence predict differences in gene expression across individuals?",
    detail: "A model can predict which genes are active in the liver and still miss differences between people. To test how well genome foundation models and genomic language models capture individual variation, we compare predicted and measured expression across donors for the same gene in the same tissue. We also aim to predict how DNA sequence differences relate to variation in other molecular phenotypes, such as chromatin accessibility.",
    text: "We aim to use genome foundation models and genomic language models to predict how gene expression and other molecular phenotypes vary among individuals based on differences in their DNA sequences.",
  },
  {
    name: "Genome Reasoners",
    question: "How can we tell whether a genome reasoner’s conclusions follow from the evidence?",
    detail: "A variant may alter enhancer activity, but that finding alone does not establish pathogenicity. We aim to build reasoners that combine genomic annotations, published findings, and model predictions, calling genomics tools when additional analysis is needed. Each reasoning trace should link claims to sources and tool outputs so researchers can audit the evidence and identify gaps. To guard against data leakage and shortcut learning, we will screen inputs for information that reveals the answer and test whether predictions respond to changes in biological evidence or to incidental clues in the text.",
    text: "We aim to develop genome reasoners that automatically integrate evidence from multiple sources and use genomics tools as needed to assess the functional consequences and pathogenicity of genetic variants. Our goal is to produce auditable reasoning traces grounded in evidence and prevent data leakage and shortcut learning.",
  },
];
export type Links = Partial<
  Record<"Website" | "GitHub" | "Paper" | "DOI" | "Preprint" | "Code", string>
>;
type Project = {
  logo?: ImageMetadata;
  imageAlt?: string;
  name: string;
  category: string;
  text: string;
  status?: string;
  links?: Links;
};
export const projects: Project[] = [
  {
    name: "OmniGenome",
    logo: omniGenomeLogo,
    category: "Foundation models",
    text: "Open foundation models for genome sequence-to-function prediction and variant interpretation at megabase scale.",
  },
  {
    name: "ATLAS",
    logo: atlasLogo,
    category: "Efficient AI",
    text: "Biologically informed sparse attention for efficient, long-context genome modeling.",
  },
  {
    name: "GenomeForge",
    logo: genomeForgeLogo,
    category: "Data infrastructure",
    text: "GenomeForge uses AI agents to autonomously transform raw omics data into multimodal training datasets at scale. Researchers can audit how each dataset was built and reproduce it from the source data.",
  },
  {
    name: "BioReason DNA Dependence",
    logo: bioReasonFigure,
    imageAlt: "Gene names predict KEGG answers. DNA contributes to ClinVar predictions on unseen genes. More reliable training hints reduce DNA reliance. Answers follow supplied reasoning traces.",
    category: "Model evaluation",
    text: "Do genome reasoning models rely on DNA sequences, and does their reasoning reflect biological evidence?",
    links: { GitHub: site.github + "/bioreason-dna-dependence" },
  },
];
const publicationCategories = [
  "Genome AI",
  "Bioinformatics & Biomedical Machine Learning",
] as const;

type Publication = {
  schemaType?: "Chapter" | "SoftwareSourceCode";
  category: (typeof publicationCategories)[number];
  title: string;
  year: number;
  venue: string;
  authors: { name: string; orcid?: string }[];
  doi?: string;
  etAl?: boolean;
  bibtexKey?: string;
  links?: Links;
};
const mammographyPaper = {
  category: "Bioinformatics & Biomedical Machine Learning",
  title:
    "Deep Learning to Improve Breast Cancer Detection on Screening Mammography",
  year: 2019,
  venue: "Scientific Reports · 9, 1–12",
  authors: [{ name: "L. Shen" }],
  etAl: true,
  doi: "10.1038/s41598-019-48995-4",
} satisfies Publication;

export const imagingProject = {
  category: "Medical Imaging & Deep Learning",
  name: "Breast Cancer Detection on Screening Mammograms",
  text: "Can a model learn to detect breast cancer when only some mammograms have detailed lesion annotations? We trained a neural network to recognize lesions in small image patches, then trained it on whole mammograms using only the cancer status of each image.",
  paper: mammographyPaper,
  github: site.github + "/end2end-all-conv",
  topDownloads: "https://www.nature.com/collections/ceabbdbhhe",
  impact: { citations: 1552, stars: 393, asOf: "December 2026" },
};

const geneOverlapUrl =
  "https://bioconductor.org/packages/release/bioc/html/GeneOverlap.html";

export const publications: Publication[] = [
  {
    category: "Genome AI",
    title: "Training text shapes DNA dependence in BioReason-style models",
    year: 2026,
    venue: "Preprint",
    authors: [{ name: "A. Ramamurthy" }, { name: "L. Shen" }],
    doi: "10.64898/2026.12.01.770548",
  },
  {
    category: "Genome AI",
    title:
      "Deconvolution-derived cell-type expression targets for personal genome sequence-to-expression prediction",
    year: 2026,
    venue: "Preprint",
    authors: [{ name: "S. Sim" }, { name: "L. Shen" }],
    doi: "10.64898/2026.07.20.739672",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Characterization of the 3D Structure of Chromatin in D1 and D2 Medium Spiny Neurons of the Nucleus Accumbens",
    year: 2026,
    venue: "Journal of Neuroscience · 46, e0972262026",
    authors: [{ name: "M. Estill" }],
    etAl: true,
    doi: "10.1523/JNEUROSCI.0972-26.2026",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Cross-Device Adaptation of Mirai for Mammography-Based Breast Cancer Risk Prediction",
    year: 2026,
    venue: "Preprint",
    authors: [{ name: "A. Sistig" }],
    etAl: true,
    doi: "10.64898/2026.06.15.26355696",
  },
  {
    category: "Genome AI",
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
    category: "Genome AI",
    title:
      "Personalized gene expression prediction in the era of deep learning: a review",
    year: 2026,
    venue: "Briefings in Bioinformatics · 27, bbag022",
    authors: [{ name: "V. Dubey" }, { name: "L. Shen" }],
    doi: "10.1093/bib/bbag022",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Cell-type aware transcriptome-wide association study of mammographic density phenotypes",
    year: 2025,
    venue: "Preprint",
    authors: [{ name: "A. Sistig" }],
    etAl: true,
    doi: "10.1101/2025.11.25.25341027",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Glioblastoma shift from bulk to infiltrative growth is guided by plexin-B2-mediated microglia alignment in invasive niches",
    year: 2025,
    venue: "Nature Cancer · 6, 1505–1523",
    authors: [{ name: "S. Kang" }],
    etAl: true,
    doi: "10.1038/s43018-025-00985-4",
  },
  {
    category: "Genome AI",
    title:
      "Predicting 3D Chromatin Interactions Using Transformer-Enhanced Deep Learning Models",
    year: 2025,
    venue: "bioRxiv · Preprint",
    authors: [{ name: "K. Xu" }, { name: "L. Shen" }],
    doi: "10.1101/2025.04.10.647995",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Bidirectional histone monoaminylation dynamics regulate neural rhythmicity",
    year: 2025,
    venue: "Nature · 637, 974–982",
    authors: [{ name: "Q. Zheng" }],
    etAl: true,
    doi: "10.1038/s41586-024-08371-3",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Circulating myeloid-derived MMP8 in stress susceptibility and depression",
    year: 2024,
    venue: "Nature · 626, 1108–1115",
    authors: [{ name: "F. Cathomas" }],
    etAl: true,
    doi: "10.1038/s41586-023-07015-2",
  },
  {
    category: "Genome AI",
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
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Siamese Networks with Soft Labels for Unsupervised Lesion Detection and Patch Pretraining on Screening Mammograms",
    year: 2024,
    venue: "arXiv · Preprint",
    authors: [{ name: "K. Van Vorst" }, { name: "L. Shen" }],
    doi: "10.48550/arXiv.2401.05570",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Histopathologic brain age estimation via multiple instance learning",
    year: 2023,
    venue: "Acta Neuropathologica · 146, 785–802",
    authors: [{ name: "G. A. Marx" }],
    etAl: true,
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Comparison of Mammography AI Algorithms with a Clinical Risk Model for 5-year Breast Cancer Risk Prediction: An Observational Study",
    year: 2023,
    venue: "Radiology · 307, e222733",
    authors: [{ name: "V. A. Arasu" }],
    etAl: true,
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Self-Supervised Deep Learning to Enhance Breast Cancer Detection on Screening Mammography",
    year: 2022,
    venue: "arXiv · Preprint",
    authors: [{ name: "J. D. Miller" }],
    etAl: true,
    doi: "10.48550/arXiv.2203.08812",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Integration of evidence across human and model organism studies: A meeting report",
    year: 2021,
    venue: "Genes, Brain and Behavior · 20, e12738",
    authors: [{ name: "R. H. C. Palmer" }],
    etAl: true,
    doi: "10.1111/gbb.12738",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Dopaminylation of histone H3 in ventral tegmental area regulates cocaine seeking",
    year: 2020,
    venue: "Science · 368, 197–201",
    authors: [{ name: "A. E. Lepack" }],
    etAl: true,
    doi: "10.1126/science.abb3533",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Evaluation of Combined Artificial Intelligence and Radiologist Assessment to Interpret Screening Mammograms",
    year: 2020,
    venue: "JAMA Network Open · 3, e200265",
    authors: [{ name: "T. Schaffter" }],
    etAl: true,
  },
  mammographyPaper,
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "End-to-end Training for Whole Image Breast Cancer Diagnosis using An All Convolutional Design",
    year: 2017,
    venue: "NIPS · Long Beach, CA",
    authors: [{ name: "L. Shen" }],
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Sex-specific transcriptional signatures in human depression",
    year: 2017,
    venue: "Nature Medicine · 23, 1102–1111",
    authors: [{ name: "B. Labonté" }],
    etAl: true,
    doi: "10.1038/nm.4386",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "The methyltransferase SETDB1 regulates a large neuron-specific topological chromatin domain",
    year: 2017,
    venue: "Nature Genetics · 49, 1239–1250",
    authors: [{ name: "Y. Jiang" }],
    etAl: true,
    doi: "10.1038/ng.3906",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Early life stress confers lifelong stress susceptibility in mice via ventral tegmental area OTX2",
    year: 2017,
    venue: "Science · 356, 1185–1188",
    authors: [{ name: "C. J. Peña" }],
    etAl: true,
    doi: "10.1126/science.aan4491",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "ENL links histone acetylation to oncogenic gene expression in acute myeloid leukaemia",
    year: 2017,
    venue: "Nature · 543, 265–269",
    authors: [{ name: "L. Wan" }],
    etAl: true,
    doi: "10.1038/nature21687",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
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
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Analysis and Visualization of ChIP-Seq and RNA-Seq Sequence Alignments Using ngs.plot",
    year: 2016,
    schemaType: "Chapter",
    venue:
      "Data Mining Techniques for the Life Sciences (eds. O. Carugo & F. Eisenhaber) · Springer, New York, 371–383",
    authors: [{ name: "Y.-H. E. Loh" }, { name: "L. Shen" }],
    links: { Paper: "https://pubmed.ncbi.nlm.nih.gov/27115642/" },
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title: "GeneOverlap: Test and visualize gene overlaps",
    year: 2016,
    schemaType: "SoftwareSourceCode",
    venue: "Bioconductor package",
    authors: [{ name: "L. Shen" }],
    links: { Website: geneOverlapUrl },
  },
  {
    category: "Genome AI",
    title: "Automatic genome segmentation with HMM-ANN hybrid models",
    year: 2015,
    venue: "NIPS · Montreal, Canada",
    authors: [{ name: "L. Shen" }],
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "ACF chromatin-remodeling complex mediates stress-induced depressive-like behavior",
    year: 2015,
    venue: "Nature Medicine · 21, 1146–1153",
    authors: [{ name: "H. Sun" }],
    etAl: true,
    doi: "10.1038/nm.3939",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Integrative analysis of 111 reference human epigenomes",
    year: 2015,
    venue: "Nature · 518, 317–330",
    authors: [{ name: "Roadmap Epigenomics Consortium" }],
    etAl: true,
    doi: "10.1038/nature14248",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "β-catenin mediates stress resilience through Dicer1/microRNA regulation",
    year: 2014,
    venue: "Nature · 516, 51–55",
    authors: [{ name: "C. Dias" }],
    etAl: true,
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Analytical tools and current challenges in the modern era of neuroepigenomics",
    year: 2014,
    venue: "Nature Neuroscience · 17, 1476–1490",
    authors: [{ name: "I. Maze" }],
    etAl: true,
    doi: "10.1038/nn.3816",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Chronic cocaine-regulated epigenomic changes in mouse nucleus accumbens",
    year: 2014,
    venue: "Genome Biology · 15, R65",
    authors: [{ name: "J. Feng" }],
    etAl: true,
    doi: "10.1186/gb-2014-15-4-r65",
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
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
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "STAR: an integrated solution to management and visualization of sequencing data",
    year: 2013,
    venue: "Bioinformatics · 29, 3204–3210",
    authors: [{ name: "T. Wang" }],
    etAl: true,
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "diffReps: Detecting Differential Chromatin Modification Sites from ChIP-seq Data with Biological Replicates",
    year: 2013,
    venue: "PLoS ONE · 8, e65598",
    authors: [{ name: "L. Shen" }],
    etAl: true,
  },
  {
    category: "Bioinformatics & Biomedical Machine Learning",
    title:
      "Dimension Reduction-Based Penalized Logistic Regression for Cancer Classification Using Microarray Data",
    year: 2005,
    venue:
      "IEEE/ACM Transactions on Computational Biology and Bioinformatics · 2, 166–175",
    authors: [{ name: "L. Shen" }, { name: "E. C. Tan" }],
  },
];
export const publicationGroups = publicationCategories
  .map((category) => ({
    category,
    papers: publications
      .filter((paper) => paper.category === category)
      .sort((a, b) => b.year - a.year),
  }))
  .filter(({ papers }) => papers.length > 0);

export const software = [
  {
    name: "DeepRegFinder",
    text: "Use deep learning to identify regulatory elements in the genome.",
    url: site.github + "/DeepRegFinder",
  },
  {
    name: "GeneOverlap",
    text: "Visualize overlap between gene lists and test whether they share more genes than expected by chance.",
    url: geneOverlapUrl,
    impact: { citations: 297, asOf: "December 2026" },
  },
  {
    name: "ngs.plot",
    text: "Visualize sequencing read coverage across genomic features.",
    url: site.github + "/ngsplot",
    impact: { citations: 950, asOf: "December 2026" },
  },
  {
    name: "diffReps",
    text: "Compare ChIP-seq signals across conditions using biological replicates.",
    url: site.github + "/diffreps",
    impact: { citations: 470, asOf: "December 2026" },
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
export const pi: Person & { focus: string } = {
  name: "Li Shen, PhD",
  url: "https://profiles.mountsinai.org/li-shen",
  role: "Professor and Principal Investigator",
  focus: "Genome AI and Machine Learning",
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
  summary?: string;
  url?: string;
}[] = [
  {
    date: "2026-12",
    category: "Award",
    title: "Qingqing Wen receives tuition support for the Future Academic Clinician-Educators program",
    summary:
      "Mount Sinai’s Institute for Medical Education selected Qingqing Wen as one of two tuition award recipients among the 22 Mount Sinai residents and clinical fellows accepted into the program. The three-day program at Boston Children’s Hospital, affiliated with the Harvard Macy Institute, focused on teaching and scholarship in medical education.",
  },
  {
    date: "2026-12",
    category: "PhD defense",
    title: "Congratulations to Qingqing Wen on successfully defending her PhD dissertation!",
  },
  {
    date: "2026-06",
    category: "PhD defense",
    title: "Congratulations to Adriana Sistig on successfully defending her PhD dissertation!",
  },
  {
    date: "2026-01-07",
    category: "Review",
    title:
      "Viksar Dubey and Li Shen review how deep learning models predict gene expression across individuals",
    url: "https://doi.org/10.1093/bib/bbag022",
  },
];
