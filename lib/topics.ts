export type TopicGroup = "foundations" | "supervised" | "unsupervised" | "integrated";

export interface Topic {
  n: number;
  slug: string;
  title: string;
  summary: string;
  group: TopicGroup;
  /** Build phase in which the full page is delivered. */
  phase: number;
}

export const GROUP_LABEL: Record<TopicGroup, string> = {
  foundations: "Foundations",
  supervised: "Supervised learning",
  unsupervised: "Unsupervised learning",
  integrated: "Integrated pipeline",
};

export const TOPICS: Topic[] = [
  { n: 1, slug: "intro-ml", title: "Introduction to machine learning", summary: "Terminology, types of learning, loss functions, bias–variance.", group: "foundations", phase: 3 },
  { n: 2, slug: "math-foundations", title: "Mathematical foundations", summary: "Linear algebra, calculus, probability and gradient descent.", group: "foundations", phase: 3 },
  { n: 3, slug: "data-representation", title: "Data representation", summary: "Feature matrices, one-hot, bag-of-words, TF-IDF, pixel arrays.", group: "foundations", phase: 3 },
  { n: 4, slug: "scikit-learn", title: "Scikit-learn", summary: "The estimator API: fit, predict, transform, pipelines.", group: "foundations", phase: 3 },
  { n: 5, slug: "data-acquisition", title: "Data acquisition & web scraping", summary: "Ethics, robots.txt, licensing, and a safe in-browser HTML parser.", group: "foundations", phase: 3 },
  { n: 6, slug: "wrangling-preprocessing", title: "Data wrangling & preprocessing", summary: "Missing values, outliers, scaling, encoding, imputation.", group: "foundations", phase: 3 },
  { n: 7, slug: "feature-engineering", title: "Feature engineering", summary: "Polynomial, interaction and binned features, with live accuracy effects.", group: "foundations", phase: 3 },
  { n: 8, slug: "training-validation", title: "Model training & validation", summary: "Splits, k-fold CV, learning curves, ROC/PR, over- and underfitting.", group: "foundations", phase: 3 },
  { n: 9, slug: "knn", title: "k-Nearest Neighbours", summary: "Distance-based voting and decision regions.", group: "supervised", phase: 4 },
  { n: 10, slug: "naive-bayes", title: "Naive Bayes", summary: "Gaussian and multinomial likelihoods; posterior surfaces.", group: "supervised", phase: 4 },
  { n: 11, slug: "linear-regression", title: "Linear regression", summary: "Normal equation, gradient descent and regression planes.", group: "supervised", phase: 4 },
  { n: 12, slug: "logistic-regression", title: "Logistic regression", summary: "Sigmoid, log-loss, thresholds and regularisation.", group: "supervised", phase: 4 },
  { n: 13, slug: "svm", title: "Support vector machines", summary: "Margins, kernels and feature lifting.", group: "supervised", phase: 4 },
  { n: 14, slug: "decision-trees", title: "Decision trees", summary: "Recursive splitting with Gini or entropy.", group: "supervised", phase: 4 },
  { n: 15, slug: "random-forests", title: "Random forests", summary: "Bagging, random feature subsets and out-of-bag error.", group: "supervised", phase: 4 },
  { n: 16, slug: "pca", title: "Principal component analysis", summary: "Eigen-directions, projections and reconstruction error.", group: "unsupervised", phase: 5 },
  { n: 17, slug: "manifold-learning", title: "Manifold learning", summary: "MDS, Isomap and LLE on the Swiss roll.", group: "unsupervised", phase: 5 },
  { n: 18, slug: "k-means", title: "k-Means clustering", summary: "Assign/update steps, k-means++ and the elbow method.", group: "unsupervised", phase: 5 },
  { n: 19, slug: "face-detection", title: "Face detection pipeline", summary: "Integral image, Haar features, cascades and NMS.", group: "integrated", phase: 6 },
];

export const topicBySlug = (slug: string) => TOPICS.find((t) => t.slug === slug);
export const topicsByGroup = (g: TopicGroup) => TOPICS.filter((t) => t.group === g);
