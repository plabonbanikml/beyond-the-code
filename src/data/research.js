export const RESEARCH_STATUS_META = {
  'Research Interest': {
    badge: 'Research Interest',
    tone: 'text-amber-200 border-amber-400/35 bg-amber-500/10',
  },
  'Proposed Research': {
    badge: 'Proposed Research',
    tone: 'text-orange-200 border-orange-400/35 bg-orange-500/10',
  },
  'Work in Progress': {
    badge: 'Work in Progress',
    tone: 'text-yellow-200 border-yellow-400/35 bg-yellow-500/10',
  },
  'Completed Experiment': {
    badge: 'Completed Experiment',
    tone: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
  },
  Preprint: {
    badge: 'Preprint',
    tone: 'text-stone-200 border-stone-400/30 bg-stone-500/10',
  },
  'Peer-Reviewed Publication': {
    badge: 'Peer-Reviewed Publication',
    tone: 'text-amber-100 border-amber-300/40 bg-amber-400/15',
  },
};

export const RESEARCH_STATIONS = [
  {
    id: 'uncertainty-conformal',
    code: 'LAB-01',
    title: 'Uncertainty Quantification & Conformal Prediction',
    status: 'Research Interest',
    question:
      'How can predictive models provide finite-sample, distribution-free coverage guarantees when deployed on imperfect real-world data?',
    methodology:
      'Studying split and adaptive conformal prediction frameworks, calibration diagnostics, and selective abstention under distribution shift.',
    directions: ['Uncertainty Quantification', 'Reliable AI', 'Robust Machine Learning'],
    datasets: ['Benchmark tabular & imbalanced classification suites (exploratory)'],
    notes:
      'Focused on understanding when confidence intervals remain valid and where exchangeability assumptions break down.',
    repoUrl: 'https://github.com/plabonbanikml',
  },
  {
    id: 'imbalanced-label-noise',
    code: 'LAB-02',
    title: 'Imbalanced Learning Under Label Noise',
    status: 'Research Interest',
    question:
      'How do resampling, cost-sensitive objectives, and synthetic data generation behave when minority classes also suffer from noisy labels?',
    methodology:
      'Investigating the interaction between minority-class sparsity, synthetic oversampling artifacts, and noise-robust loss functions.',
    directions: ['Imbalanced Learning', 'Sparse Data', 'Synthetic Data'],
    datasets: ['Public imbalanced tabular & text classification benchmarks'],
    notes:
      'Motivated by real-world anomaly detection and medical/environmental settings where rare events matter most.',
    repoUrl: 'https://github.com/plabonbanikml',
  },
  {
    id: 'concept-drift-adaptive',
    code: 'LAB-03',
    title: 'Concept Drift & Adaptive Machine Learning',
    status: 'Research Interest',
    question:
      'How can deployed models detect gradual or sudden shifts in underlying data distributions and adapt without catastrophic forgetting?',
    methodology:
      'Reviewing drift detection statistics, sliding-window adaptation, and uncertainty-triggered retraining strategies.',
    directions: ['Concept Drift', 'Adaptive Machine Learning', 'Anomaly Detection'],
    datasets: ['Streaming & temporal environmental benchmarks'],
    notes:
      'Exploring intersections between drift detection and online conformal calibration.',
    repoUrl: 'https://github.com/plabonbanikml',
  },
  {
    id: 'explainable-robust-ai',
    code: 'LAB-04',
    title: 'Explainable & Robust Machine Learning',
    status: 'Research Interest',
    question:
      'When do post-hoc explanations remain faithful and stable under minor input perturbations or sparse feature regimes?',
    methodology:
      'Examining feature attribution stability, interpretable-by-design models, and human-centered reliability diagnostics.',
    directions: ['Explainable AI', 'Robust Machine Learning', 'Reliable AI'],
    datasets: ['Structured tabular & NLP classification tasks'],
    notes:
      'Aiming to align model interpretability with actionable engineering diagnostics.',
    repoUrl: 'https://github.com/plabonbanikml',
  },
];

// Expandable arrays for verified future entries — empty categories are handled honestly in UI.
export const PREPRINTS = [];
export const PUBLICATIONS = [];
