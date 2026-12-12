
import { Award, Education, Experience, NewsItem, Publication } from './types';

export const personalInfo = {
  name: "Haiyi Li",
  title: "Incoming Master of Computational Science and Engineering Student (Fall 2027)",
  institution: "Harvard University",
  email: "gatsbyli@g.harvard.edu",
  phone: import.meta.env.VITE_PHONE_NUMBER ?? "",
  location: "Adelaide City, SA, Australia",
  github: "https://github.com/Gatsby0916",
  linkedin: "https://www.linkedin.com/in/haiyi-li-8a1ab835a/",
  googleScholar: "https://scholar.google.com/citations?user=ygecZooAAAAJ&hl=en",
  orcid: "https://orcid.org/0009-0004-6914-8457",
  huggingface: "https://huggingface.co/Gatsby0916",
  programIntro: "I’m joining Harvard’s Master of Science program in Computational Science and Engineering (CSE).",
  about: `My interests include 3D Gaussian Splatting, applied mathematics, and human–AI interaction.`
};

// OpenAlex cited_by_count, checked 2026-12-12. One record per work,
// including both the publisher and arXiv versions when merged.
const papers: Publication[] = [
  {
    id: "momentum-first-exit-2026",
    citationCount: 0, // https://openalex.org/W7223023757
    title: "Sampling and Curvature in First-Exit Comparisons for Momentum SGD",
    authors: ["Haiyi Li"],
    venue: "arXiv preprint · arXiv:2610.25191",
    status: "Preprint",
    year: "2026",
    description: "Examines how sampling history and sampled curvature shape momentum-SGD exits, with a conditional one-dimensional mean-exit comparison and finite-window exit brackets. Neural mean-exit bounds remain loose, and original-radius ViT mean guarantees remain unresolved.",
    tags: ["Stochastic Optimization", "First-Exit Times", "Machine Learning Theory"],
    showArxiv: true,
    links: { arxiv: "https://arxiv.org/abs/2610.25191", pdf: "https://arxiv.org/pdf/2610.25191" }
  },
  {
    id: "ougs-2026",
    citationCount: 15, // https://openalex.org/W7160121345
    title: "OUGS: Active View Selection via Object-aware Uncertainty Estimation in 3DGS",
    authors: ["Haiyi Li", "Qi Chen", "Denis Kalkofen", "Hsiang-Ting Chen"],
    venue: "Eurographics 2026 · Computer Graphics Forum",
    status: "Accepted",
    year: "2026",
    description: "Introduces OUGS, an object-aware uncertainty framework for 3D Gaussian Splatting that derives uncertainty from Gaussian primitive parameters and propagates covariances through the rendering Jacobian. Integrating segmentation masks enables targeted uncertainty scoring and more efficient active view selection for improved object fidelity.",
    tags: ["Computer Graphics", "3D Gaussian Splatting", "Uncertainty Estimation"],
    showArxiv: false,
    links: { doi: "https://onlinelibrary.wiley.com/doi/abs/10.1111/cgf.70363", arxiv: "https://arxiv.org/abs/2511.09397", code: "https://github.com/Gatsby0916/OUGS" }
  },
  {
    id: "chi-2026-whofails",
    citationCount: 3, // https://openalex.org/W7153792188
    title: "Who Fails Where? LLM and Human Error Patterns in Endometriosis Ultrasound Report Extraction",
    authors: ["Haiyi Li", "Yutong Li", "Yiheng Chi", "Alison Deslandes", "Mathew Leonardi", "Shay Freger", "Yuan Zhang", "Jodie Avery", "M. Louise Hull", "Hsiang-Ting Chen"],
    venue: "CHI 2026 Extended Abstracts",
    status: "Accepted",
    year: "2026",
    description: "Evaluates on-premise LLMs for converting endometriosis transvaginal ultrasound reports into structured data, comparing multiple model scales against expert extraction across 49 reports. Finds complementary LLM–human error profiles and motivates a human-in-the-loop workflow.",
    tags: ["LLMs", "Medical Imaging", "HCI"],
    showArxiv: false,
    links: { doi: "https://dl.acm.org/doi/abs/10.1145/3772363.3798872", arxiv: "https://arxiv.org/abs/2601.09053" }
  },
  {
    id: "endoextract-2026",
    citationCount: 3, // https://openalex.org/W7167049940
    title: "EndoExtract: Co-Designing Structured Text Extraction from Endometriosis Ultrasound Reports",
    authors: ["Haiyi Li", "Yiyang Zhao", "Yutong Li", "Alison Deslandes", "Jodie Avery", "Mathew Leonardi", "M. Louise Hull", "Hsiang-Ting Chen"],
    venue: "ACM Interactive Health 2026",
    status: "Accepted",
    year: "2026",
    description: "Presents EndoExtract, an on-premise LLM system for extracting structured fields from free-text endometriosis ultrasound reports and surfacing interpretive fields for mandatory human review. Grounded in contextual inquiry and formative evaluation.",
    tags: ["LLMs", "Medical Imaging", "HCI", "Co-design"],
    showArxiv: true,
    links: { arxiv: "https://arxiv.org/abs/2601.18154" }
  },
  {
    id: "sensed-not-told-2026",
    citationCount: 0, // https://openalex.org/W7225655840
    title: "Sensed but Not Told: Hidden Physiological Adaptation Shapes LLM Persuasion",
    authors: ["Xiaoyan Wei", "Yutong Qu", "Yutong Li", "Haiyi Li", "Wei Emma Zhang", "Hsiang-Ting Chen"],
    venue: "arXiv preprint · arXiv:2611.09394",
    status: "Preprint",
    year: "2026",
    description: "Tests whether undisclosed heart-rate and pupil-diameter signals change LLM chatbot persuasion in a 2×2 within-subjects study (N=24). Hidden sensing raised perceived persuasiveness before disclosure and was associated with greater opinion shift toward the chatbot, motivating inspectable biosignal-driven adaptation and a genuinely non-sensed mode.",
    tags: ["LLMs", "HCI", "Physiological Sensing"],
    showArxiv: true,
    links: { arxiv: "https://arxiv.org/abs/2611.09394", pdf: "https://arxiv.org/pdf/2611.09394" }
  }
];

// Stable sort preserves editorial order on ties. Unchecked papers come last.
export const publications = [...papers].sort(
  (a, b) => (b.citationCount ?? -1) - (a.citationCount ?? -1)
);

export const education: Education[] = [
  {
    id: "harvard",
    degree: "Master of Computational Science and Engineering",
    institution: "Harvard University",
    period: "Fall 2027 →",
    courses: ["Computational Science", "Scientific Computing", "Applied Mathematics", "Machine Learning"]
  },
  {
    id: "adelaide",
    degree: "Honours Degree of Bachelor of Mathematical Sciences",
    institution: "University of Adelaide",
    period: "July 2024 - Present",
    ranking: "Top 1% of cohort",
    courses: ["Modelling with ODE", "Random Processes", "PDEs and Waves", "Applied Probability"]
  },
  {
    id: "ocean",
    degree: "Mathematics and Applied Mathematics",
    institution: "Ocean University of China",
    period: "Aug 2022 - July 2024",
    ranking: "Top 1% of cohort",
    courses: ["Optimisation", "Numerical Methods", "Algorithm & Data Structure", "Real Analysis"]
  }
];

export const experience: Experience[] = [
  {
    id: "aiml",
    role: "Research Assistant",
    institution: "Australian Institute for Machine Learning (AIML), University of Adelaide",
    location: "Lot Fourteen, Adelaide, South Australia",
    period: "Nov 2024 – Present",
    description: [
      "Research assistant in AIML's computer graphics and 3D vision research context, focusing on 3D Gaussian Splatting and scene reconstruction.",
      "Work across machine learning, 3D vision, and deep learning workflows for geometry-aware visual computing."
    ]
  },
  {
    id: "csiro",
    role: "Industrial Trainee",
    institution: "CSIRO",
    location: "Advisor: Dr Matthew Rees",
    period: "Aug 2025 – Present",
    description: [
      "Investigated how initial class structure influences outbreak trajectories in population models.",
      "Bridged industry data and dynamical systems analysis."
    ]
  },
  {
    id: "robinson",
    role: "Research Assistant",
    institution: "IMAGENDO Project, Robinson Research Institute",
    location: "",
    period: "Mar 2025 – Nov 2025",
    description: [
      "AI-assisted gynecological ultrasound: built preprocessing/data tooling and lesion-detection prototypes."
    ]
  }
];

export const awards: Award[] = [
  {
    id: "national-scholarship",
    title: "National Scholarship of China",
    issuer: "Ministry of Education of the P.R.C",
    year: "2024",
    selectivity: "< 1%"
  },
  {
    id: "hurd-prize",
    title: "Mark Edwin Hurd Memorial Prize",
    issuer: "University of Adelaide",
    year: "2024",
    selectivity: "Awarded to 1 student/year"
  },
  {
    id: "eg-widening",
    title: "EG Widening Participation Scholarship",
    issuer: "Eurographics Association",
    year: "2026",
    selectivity: "Competitive international award"
  },
  {
    id: "icm",
    title: "Interdisciplinary Contest in Modeling (ICM) Finalist",
    issuer: "COMAP",
    year: "2024",
    selectivity: "< 2%"
  },
  {
    id: "summer-research",
    title: "Summer Research Scholarship",
    issuer: "University of Adelaide",
    year: "2024",
    selectivity: "< 5%"
  },
  {
    id: "global-citizen",
    title: "Global Citizen Scholarship",
    issuer: "University of Adelaide",
    year: "2024",
    selectivity: "< 10%"
  },
  {
    id: "mathorcup-2024",
    title: "China Mathorcup Mathematical Modeling Challenge - Second Prize",
    issuer: "Chinese Society of Optimization",
    year: "2024",
    selectivity: "< 10%"
  },
  {
    id: "mathorcup-bigdata",
    title: "Mathorcup Big Data Challenge - Second Prize",
    issuer: "Chinese Society of Optimization",
    year: "2023",
    selectivity: "< 10%"
  }
];

export const news: NewsItem[] = [
  {
    id: "sensed-not-told-preprint",
    date: "2026-11",
    type: "paper",
    title: "New co-authored arXiv preprint: Sensed but Not Told: Hidden Physiological Adaptation Shapes LLM Persuasion",
    url: "https://arxiv.org/abs/2611.09394"
  },
  {
    id: "momentum-first-exit-preprint",
    date: "2026-10",
    type: "paper",
    title: "New arXiv preprint: Sampling and Curvature in First-Exit Comparisons for Momentum SGD",
    url: "https://arxiv.org/abs/2610.25191",
    highlight: true
  },
  {
    id: "ih-porto",
    date: "2026-07",
    type: "paper",
    title: "EndoExtract appears at ACM Interactive Health 2026",
    place: "Porto, Portugal"
  },
  {
    id: "eg-aachen",
    date: "2026-05",
    type: "talk",
    title: "Oral presentation of OUGS at Eurographics 2026, and received the EG Widening Participation Scholarship",
    place: "Aachen, Germany",
    highlight: true
  },
  {
    id: "cmu-offer",
    date: "2026-04",
    type: "admission",
    title: "Admitted to Carnegie Mellon University"
  },
  {
    id: "chi-accept",
    date: "2026-02",
    type: "paper",
    title: "Who Fails Where? accepted to CHI 2026 Extended Abstracts"
  },
  {
    id: "harvard-offer",
    date: "2026-02",
    type: "admission",
    title: "Admitted to Harvard University, M.S. in Computational Science and Engineering",
    highlight: true
  },
  {
    id: "ougs-accept",
    date: "2025-12",
    type: "paper",
    title: "OUGS, my first-author paper from research at AIML, accepted to Eurographics 2026 (Computer Graphics Forum)",
    highlight: true
  },
  {
    id: "aiml-join",
    date: "2024-11",
    type: "research",
    title: "Joined the Australian Institute for Machine Learning (AIML) as a Research Assistant on 3D Gaussian Splatting",
    place: "Adelaide, Australia"
  }
];

export const skills = {
  programming: ["Python", "MATLAB", "R", "SQL"],
  stack: ["PyTorch", "OpenCV", "3DGS", "NeRF", "SfM", "CUDA", "Docker"],
  viz: ["Matplotlib", "Gephi", "Seaborn"],
  languages: ["English (TOEFL)", "GRE", "Mandarin (Native)"]
};

