export const pages = [
  {
    name: "Home",
    path: "/",
    title: "Shen Lab – Genome AI and Machine Learning at Mount Sinai",
    description: "The Shen Lab at the Icahn School of Medicine at Mount Sinai, led by Professor Li Shen, develops genome foundation models, genomic language models, and AI systems for understanding human genome function.",
  },
  {
    name: "Research",
    path: "/research/",
    title: "Genome AI Research – Shen Lab at Mount Sinai",
    description: "Explore how Shen Lab studies genome function with foundation models, AI agents for omics data, genomic language models, personalized expression prediction, and genome reasoners.",
  },
  {
    name: "Projects",
    path: "/projects/",
    title: "OmniGenome, ATLAS and GenomeForge – Shen Lab",
    description: "Explore Shen Lab projects in genome modeling, sparse attention, omics data infrastructure, DNA reasoning, and deep learning for mammography.",
  },
  {
    name: "Publications",
    path: "/publications/",
    title: "Genome AI and Bioinformatics Publications – Shen Lab",
    description: "Search selected papers, preprints, and software by Li Shen and collaborators in genome AI, bioinformatics, and biomedical machine learning.",
  },
  {
    name: "People",
    path: "/people/",
    title: "Li Shen, PhD and Lab Members – Mount Sinai",
    description: "Meet Professor Li Shen, current Shen Lab researchers and students at Mount Sinai, and alumni working across academia, medicine, and industry.",
  },
  {
    name: "News",
    path: "/news/",
    title: "Shen Lab News – Genome AI at Mount Sinai",
    description: "Read updates from Shen Lab at Mount Sinai on research publications, student milestones, PhD defenses, and awards.",
  },
  {
    name: "Join Us",
    path: "/join-us/",
    title: "Genome AI Research Opportunities – Shen Lab at Mount Sinai",
    description: "Learn about research opportunities in machine learning and computational genomics for students, interns, and postdoctoral researchers. Find out how to contact Shen Lab.",
  },
] as const;

export type Page = (typeof pages)[number];
