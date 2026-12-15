import { TOPICS, topicsByGroup } from "./topics";

export interface NavItem { title: string; href: string; hint?: string }
export interface NavGroup { label: string; columns: { heading: string; items: NavItem[] }[] }

const t = (slug: string): NavItem => {
  const topic = TOPICS.find((x) => x.slug === slug)!;
  return { title: topic.title, href: `/topics/${topic.slug}`, hint: topic.summary };
};

export const NAV: NavGroup[] = [
  {
    label: "Discover",
    columns: [
      { heading: "Foundations", items: topicsByGroup("foundations").slice(0, 4).map((x) => t(x.slug)) },
      { heading: "Data Laboratory", items: topicsByGroup("foundations").slice(4).map((x) => t(x.slug)) },
    ],
  },
  {
    label: "Explore",
    columns: [
      { heading: "Supervised", items: topicsByGroup("supervised").map((x) => t(x.slug)) },
      { heading: "Unsupervised", items: [...topicsByGroup("unsupervised"), ...topicsByGroup("integrated")].map((x) => t(x.slug)) },
    ],
  },
  {
    label: "Labs",
    columns: [
      { heading: "Explore", items: [
        { title: "Visualization Gallery", href: "/gallery" },
        { title: "Animation Laboratory", href: "/animations" },
        { title: "Simulation Laboratory", href: "/simulations" },
      ]},
      { heading: "Experiment", items: [
        { title: "What-If Playground", href: "/what-if" },
        { title: "Comparison Workbench", href: "/compare" },
        { title: "Python / Scikit-learn Lab", href: "/python" },
      ]},
    ],
  },
  {
    label: "Create",
    columns: [
      { heading: "Make", items: [
        { title: "Digital Artifacts", href: "/artifacts" },
        { title: "Applied Project Studio", href: "/project" },
      ]},
      { heading: "Resources", items: [
        { title: "Dataset Repository", href: "/datasets" },
        { title: "Real-World Applications", href: "/applications" },
        { title: "Knowledge Checks", href: "/assessment" },
      ]},
    ],
  },
  {
    label: "Platform",
    columns: [
      { heading: "Project", items: [
        { title: "About ML Atlas", href: "/about" },
        { title: "Platform Status", href: "/coverage" },
      ]},
    ],
  },
];
