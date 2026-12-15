export interface Section {
  slug: string;
  href: string;
  title: string;
  summary: string;
  phase: number;
}

/** Top-level site sections that are not individual topics. */
export const SECTIONS: Section[] = [
  { slug: "foundations", href: "/foundations", title: "ML & mathematical foundations", summary: "Topics 1–4 with interactive mini-demos.", phase: 3 },
  { slug: "data-lab", href: "/data-lab", title: "Data Laboratory", summary: "Acquisition, wrangling, preprocessing, features and validation.", phase: 3 },
  { slug: "supervised", href: "/supervised", title: "Supervised learning", summary: "kNN, Naive Bayes, regression, SVM, trees, forests.", phase: 4 },
  { slug: "unsupervised", href: "/unsupervised", title: "Unsupervised learning", summary: "PCA, manifold learning and k-means.", phase: 5 },
  { slug: "gallery", href: "/gallery", title: "Visualization Gallery", summary: "Filterable 2D and 3D interactive plots.", phase: 7 },
  { slug: "animations", href: "/animations", title: "Animation Laboratory", summary: "Step through algorithms with play, pause, back and reset.", phase: 7 },
  { slug: "simulations", href: "/simulations", title: "Simulation Laboratory", summary: "Generate data and watch models retrain live.", phase: 7 },
  { slug: "what-if", href: "/what-if", title: "What-If Playground", summary: "Change an assumption and read why the result moved.", phase: 7 },
  { slug: "compare", href: "/compare", title: "Algorithm Comparison Workbench", summary: "Same split, same seed, every model.", phase: 7 },
  { slug: "applications", href: "/applications", title: "Real-World Applications", summary: "Use cases and limits across industries.", phase: 9 },
  { slug: "artifacts", href: "/artifacts", title: "Digital Artifact Gallery", summary: "Working tools built on the algorithms.", phase: 8 },
  { slug: "python", href: "/python", title: "Python / Scikit-learn Lab", summary: "Run real scikit-learn in your browser.", phase: 9 },
  { slug: "datasets", href: "/datasets", title: "Dataset Repository", summary: "Sources, licences and one-click lab loading.", phase: 9 },
  { slug: "assessment", href: "/assessment", title: "Knowledge Checks", summary: "Quizzes with instant feedback and score tracking.", phase: 9 },
  { slug: "project", href: "/project", title: "Applied Project Studio", summary: "An end-to-end machine-learning workflow on a public dataset.", phase: 8 },
  { slug: "about", href: "/about", title: "About the Platform", summary: "The learning philosophy, structure and development principles behind ML Atlas.", phase: 10 },
  { slug: "coverage", href: "/coverage", title: "Platform Status", summary: "A transparent overview of implemented learning features and tools.", phase: 10 },
  { slug: "checklist", href: "/checklist", title: "Development Overview", summary: "A live view of learning features, visualizations, labs and tests.", phase: 10 },
];
export const sectionBySlug = (s: string) => SECTIONS.find((x) => x.slug === s);
