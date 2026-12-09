// All site content lives here. Edit this file to update the portfolio;
// the pages only handle layout.

export const profile = {
  name: "Huzaifa Hassan",
  headline: "Bioinformatician",
  tagline: "I build pipelines that turn sequencing data into answers.",
  location: "Kansas City, MO",
  employer: "Stowers Institute for Medical Research",
  employerUrl: "https://www.stowers.org",
  bio: [
    "I'm a bioinformatician at the Stowers Institute for Medical Research in Kansas City, where I've worked in the Institute's Computational Biology core since 2018. I turn next-generation sequencing data into biological insight for research in developmental and evolutionary biology.",
    "My work spans bulk, single-cell and spatial transcriptomics, chromatin profiling, genome assembly and long-read sequencing, and CRISPR technologies, from guide RNA design and off-target analysis to amplicon sequencing. I lead development of the Institute's automated sequencing-analysis pipelines, built in Nextflow.",
  ],
  exploring: ["Element Cytos data analysis (multiomic CRISPR screening)", "T2T assembly curation with verkko-fillet"],
  links: [
    { label: "GitHub", href: "https://github.com/hzuzu" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/huzaifahassan/" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=YE66VYkAAAAJ&hl=en" },
    { label: "ORCID", href: "https://orcid.org/0000-0003-0624-0198" },
  ],
};

export const projects = [
  {
    title: "gRNADesign",
    kind: "Open source",
    description:
      "Guide RNA design and off-target scoring for RNA-targeting CRISPR-Cas13d, written for the Bazzini Lab. Ranks guides by RNA accessibility using the lab's folding score, then aligns each guide against the transcriptome to flag potential off-targets, the off-target analysis I developed for the 2020 Cas13d embryo study. Open source since 2024 and since used in a published Cas13d screening study (EMBO Journal, 2025).",
    tags: ["Python", "CRISPR-Cas13d", "Off-target analysis", "MIT license"],
    links: [
      { label: "GitHub", href: "https://github.com/hzuzu/gRNADesign" },
      { label: "Paper (2020)", href: "https://doi.org/10.1016/j.devcel.2020.07.013" },
      { label: "EMBO J 2025", href: "https://doi.org/10.1038/s44318-025-00617-8" },
    ],
  },
  {
    title: "Automated sequencing pipelines",
    kind: "Production · Stowers Institute",
    description:
      "Nextflow pipelines that process sequencing data for research groups across the Institute: demultiplexing, alignment and QC, then bulk RNA-seq and 10x Genomics single-cell RNA-seq, single-cell ATAC-seq and Multiome analysis with automatically generated reports. Optimization cut analysis turnaround time by 40%.",
    tags: ["Nextflow", "SLURM / HPC", "Python", "Bash"],
    links: [],
  },
  {
    title: "CRISPR amplicon sequencing",
    kind: "Production · Stowers Institute",
    description:
      "Pipeline that aligns targeted deep-sequencing reads to reference amplicons, summarizes editing outcomes and quantifies indels for genome-engineering experiments.",
    tags: ["Nextflow", "Amplicon-seq", "Indel quantification"],
    links: [],
  },
  {
    title: "Single-cell map of the mouse placenta",
    kind: "Analysis · Development (2023)",
    description:
      "Single-cell RNA-seq of nearly 40,000 placental cells to map cell types and compare polyploid with diploid cells, plus bulk RNA-seq showing that Myc drives the DNA-replication program behind polyploidy.",
    tags: ["scRNA-seq", "Bulk RNA-seq", "Cell-type mapping"],
    links: [{ label: "Paper", href: "https://doi.org/10.1242/dev.201581" }],
  },
  {
    title: "Splicing defects in a craniofacial disorder",
    kind: "Analysis · Journal of Dental Research (2025)",
    description:
      "RNA-seq splicing analysis of <i>sf3b2</i> mutant zebrafish in a multi-center study across four countries. It revealed widespread mRNA splicing defects, part of the study's evidence that splicing defects and cell death cause <i>SF3B2</i>-linked craniofacial microsomia.",
    tags: ["Alternative splicing", "RNA-seq", "Zebrafish"],
    links: [{ label: "Paper", href: "https://doi.org/10.1177/00220345251325818" }],
  },
  {
    title: "Muscle transcriptomics in cavefish",
    kind: "Analysis · PNAS (2023)",
    description:
      "Transcriptome analysis showing a strong reduction of fast-muscle genes in blind Mexican cavefish, in wild-caught as well as lab-raised fish.",
    tags: ["Transcriptomics", "Evolution", "Differential expression"],
    links: [{ label: "Paper", href: "https://doi.org/10.1073/pnas.2204427120" }],
  },
];

export const experience = [
  {
    role: "Bioinformatics Specialist III",
    org: "Stowers Institute for Medical Research",
    period: "2024 – present",
    detail:
      "Lead development of the Institute's automated sequencing-analysis pipelines (Nextflow); optimization cut analysis turnaround time by 40%. Computational analysis for 25+ research projects each year, across 10+ labs. Mentor in the Stowers Computational Biology Scholars Program (2025–2026): I was the primary mentor for one scholar during their six months in the Computational Biology core and continued to advise them during their six-month lab placement. The scholar ran the SCENIC+ gene-regulatory-network analysis for a published <i>Drosophila</i> visual-system study (PNAS, 2026), on which I am a co-author.",
  },
  {
    role: "Programmer Analyst III",
    org: "Stowers Institute for Medical Research",
    period: "2022 – 2024",
    detail: "NGS analysis and pipeline development: bulk and single-cell RNA-seq, splicing, CRISPR amplicon sequencing.",
  },
  {
    role: "Programmer Analyst II",
    org: "Stowers Institute for Medical Research",
    period: "2018 – 2022",
    detail: "Maintained and optimized primary and secondary NGS analysis pipelines. Bioinformatics support for research projects.",
  },
  {
    role: "Graduate Research Assistant",
    org: "Janga Lab, Indiana University–Purdue University Indianapolis",
    period: "2016 – 2018",
    detail:
      "Prediction and evolutionary analysis of RNA-binding proteins across eukaryotic genomes. Lab manager (2017–2018) and graduate teaching assistant.",
  },
  { role: "Research Associate", org: "Manthan Services, Bengaluru", period: "2014 – 2015", detail: "" },
  { role: "Project Trainee", org: "G7 Synergon, Bengaluru", period: "2013", detail: "" },
];

export const education = [
  { degree: "M.S., Bioinformatics", school: "Indiana University–Purdue University Indianapolis", period: "2016 – 2018" },
  {
    degree: "Graduate Certificate, Omics Technologies and Precision Medicine",
    school: "Indiana University–Purdue University Indianapolis",
    period: "2017 – 2018",
  },
  { degree: "B.E., Biotechnology", school: "CMR Institute of Technology (VTU)", period: "2009 – 2013" },
];

export const stack = [
  { group: "Programming", items: ["Python", "R / Bioconductor", "Bash", "HTML & CSS"] },
  {
    group: "Sequencing platforms",
    items: ["Illumina (short-read)", "Singular Genomics G4 (short-read)", "Element AVITI (short-read)", "Oxford Nanopore (long-read)", "PacBio (long-read)"],
  },
  { group: "Workflows & infrastructure", items: ["Nextflow", "Snakemake", "HPC (SLURM)", "Git", "Conda / Mamba", "Quarto"] },
  {
    group: "Transcriptomics",
    items: ["Bulk RNA-seq", "Small RNA-seq (miRNA)", "Single-cell RNA-seq", "Spatial transcriptomics", "Full-length isoform analysis (long-read)", "Alternative splicing analysis"],
  },
  {
    group: "Epigenomics",
    items: ["ATAC-seq", "Single-cell multiome (RNA + ATAC)", "ChIP-seq", "CUT&RUN (incl. Nanopore long-read)"],
  },
  {
    group: "Genomics",
    items: ["Genome assembly (long-read + short-read Hi-C scaffolding)", "Variant calling (short-read)", "Structural-variant calling (long-read)"],
  },
  {
    group: "CRISPR",
    items: ["Guide RNA design (Cas9, Cas13d)", "Off-target analysis", "Amplicon sequencing", "Indel quantification"],
  },
  {
    group: "Analysis",
    items: [
      "Differential expression & functional enrichment",
      "Single-cell clustering & cell-type annotation",
      "Trajectory inference",
      "GRN inference (CellOracle, SCENIC+)",
    ],
  },
];

// Author lists: "Hassan H" is highlighted automatically. Titles may use <i> for gene/species names.
export const publications = [
  { year: 2026, authors: "Treese M, …, Hassan H, …, Özel MN", title: "Regulatory logic of neuronal differentiation in the <i>Drosophila</i> visual system", venue: "PNAS", doi: "10.1073/pnas.2614314123" },
  { year: 2026, authors: "Suganuma T, Hassan H, Swanson SK, Laxman S, Workman JL", title: "Altered transposon element-derived genes distort oxygen-free radical scavenger systems in FXD", venue: "NAR Molecular Medicine", doi: "10.1093/narmme/ugag010" },
  { year: 2025, authors: "Rao S, Watt KEN, …, Hassan H, …, Trainor PA, Cox TC", title: "Splicing defects and cell death cause <i>SF3B2</i>-linked craniofacial microsomia", venue: "Journal of Dental Research", doi: "10.1177/00220345251325818", featured: true },
  { year: 2025, authors: "Biswas T, Hassan H, Rohner N", title: "Differentially expressed miRNAs offer new perspective into cave adaptation of <i>Astyanax mexicanus</i>", venue: "Annals of the New York Academy of Sciences", doi: "10.1111/nyas.15300" },
  { year: 2025, authors: "Deng L, He XC, …, Hassan H, …, Li L", title: "Frizzled5 controls murine intestinal epithelial cell plasticity through organization of chromatin accessibility", venue: "Developmental Cell", doi: "10.1016/j.devcel.2024.10.021" },
  { year: 2024, authors: "Suganuma T, Hassan H, Gogol M, Workman JL", title: "CG composition in transposon-derived genes is increased in FXD with perturbed immune system", venue: "NAR Molecular Medicine", doi: "10.1093/narmme/ugae015" },
  { year: 2024, authors: "Biswas T, Rajendran N, Hassan H, Li H, Zhao C, Rohner N", title: "3D spheroid culturing of <i>Astyanax mexicanus</i> liver-derived cell lines recapitulates distinct transcriptomic and metabolic states of in vivo tissue environment", venue: "Journal of Experimental Zoology Part B", doi: "10.1002/jez.b.23236" },
  { year: 2023, authors: "Singh VP, Hassan H, Deng F, Tsuchiya D, McKinney S, Ferro K, Gerton JL", title: "<i>Myc</i> promotes polyploidy in murine trophoblast cells and suppresses senescence", venue: "Development", doi: "10.1242/dev.201581", featured: true },
  { year: 2023, authors: "Olsen L, Levy M, Medley JK, Hassan H, …, Rohner N", title: "Metabolic reprogramming underlies cavefish muscular endurance despite loss of muscle mass and contractility", venue: "PNAS", doi: "10.1073/pnas.2204427120", featured: true },
  { year: 2023, authors: "Olsen L, Krishnan J, Banks C, Hassan H, Rohner N", title: "Circadian rhythm disruption linked to skeletal muscle dysfunction in the Mexican cavefish", venue: "Current Biology", doi: "10.1016/j.cub.2023.02.036" },
  { year: 2023, authors: "Olsen L, Hassan H, Xia F, Keaton S, Rohner N", title: "Cavefish mount a rapid and sustained regenerative response following skeletal muscle injury", venue: "Zoological Research", doi: "10.24272/j.issn.2095-8137.2022.486" },
  { year: 2022, authors: "Krishnan J, Wang Y, Kenzior O, Hassan H, Olsen L, Tsuchiya D, …, Rohner N", title: "Liver-derived cell lines from cavefish <i>Astyanax mexicanus</i> as an in vitro model for studying metabolic adaptation", venue: "Scientific Reports", doi: "10.1038/s41598-022-14507-0" },
  { year: 2020, authors: "Kushawah G, Hernandez-Huertas L, …, Hassan H, …, Bazzini AA, Moreno-Mateos MA", title: "CRISPR-Cas13d induces efficient mRNA knockdown in animal embryos", venue: "Developmental Cell", doi: "10.1016/j.devcel.2020.07.013", featured: true },
  { year: 2020, authors: "Krishnan J, Persons JL, Peuß R, Hassan H, Kenzior A, Xiong S, Olsen L, …, Rohner N", title: "Comparative transcriptome analysis of wild and lab populations of <i>Astyanax mexicanus</i> uncovers differential effects of environment and morphotype on gene expression", venue: "Journal of Experimental Zoology Part B", doi: "10.1002/jez.b.22933" },
];

export const preprints = [
  { year: 2026, authors: "Kushawah G, Aldas Bulos VD, Baia Amaral D, Hassan H, Nowotarski SH, Bazzini AA", title: "Spatio-temporally regulated maternal RNA decay factor essential for zebrafish development", venue: "bioRxiv", doi: "10.64898/2026.08.20.745964" },
  { year: 2024, authors: "Kushawah G, Amaral DB, Hassan H, Gogol M, Nowotarski SH, Bazzini AA", title: "Critical role of spatio-temporally regulated maternal RNAs in zebrafish embryogenesis", venue: "bioRxiv", doi: "10.1101/2024.11.07.622483" },
  { year: 2022, authors: "Wu Y, Ma L, …, Hassan H, …, Yu CR", title: "Molecular control of circuit plasticity and the permanence of imprinted odor memory", venue: "bioRxiv", doi: "10.1101/2022.03.29.486284" },
];

export const abstracts = [
  { year: 2020, authors: "Hall K, Gogol M, Hassan H, et al.", title: "Location, Location, Location! An evaluation of spatial transcriptomics methods using embryonic chick tissue", venue: "Journal of Biomolecular Techniques 31(Suppl):S14", doi: "" },
];

export const life = [
  {
    title: "Maker projects",
    text: "My hobbies come together in maker projects that combine 3D printing, electronics and AI-assisted coding. One example is an automatic plant-watering system with soil-moisture sensing, built from 3D-printed parts in Fusion 360, a Raspberry Pi and ESP32 boards. I also print toys, home-improvement parts and Islamic geometric decorations, and build small apps like TinyKeyboardSmash, an Android TV app that opens the tinyfingers.net keyboard-smash page full-screen.",
    link: { label: "TinyKeyboardSmash on GitHub", href: "https://github.com/hzuzu/tinyKeyboardSmash" },
  },
  {
    title: "Reading",
    text: "I read Middle Eastern history, biographies and thrillers, plus self-help and psychology for personal growth and well-being.",
  },
  {
    title: "Nature walks",
    text: "I love walking tree-lined trails, especially around lakes and ponds. It's my favourite way to slow down and recharge.",
  },
];

// Defined after `publications` so the paper count can be computed from the list.
export const stats = [
  { value: "2018", label: "joined the Stowers Institute" },
  { value: String(publications.length), label: "peer-reviewed publications" },
  { value: "40%", label: "faster analysis turnaround from pipeline optimization" },
  { value: "25+", label: "research projects supported each year, across 10+ labs" },
];
