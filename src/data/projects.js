export const PROJECTS = [
  {
    slug: 'familytree',
    title: 'FamilyTree',
    featured: true,
    category: 'Full-Stack Platform',
    status: 'In Development',
    tagline:
      'A family-oriented digital platform connecting interactive lineage, communication, events, care, and digital legacy.',
    description:
      'FamilyTree is designed as a unified, privacy-minded space for multi-generational families to visualize their lineage, coordinate important events, support family care, and preserve shared memories.',
    screenshot: '/images/projects/familytree.jpg',
    screenshotNote: 'Project visual showcase for FamilyTree',
    problem:
      'Family history, emergency contacts, shared events, and generational memories are typically fragmented across messaging apps, spreadsheets, and disconnected photo archives.',
    solution:
      'A structured family platform built around an interactive family tree graph, paired with modular spaces for communication, event coordination, emergency support, family care, and digital legacy preservation.',
    stack: ['JavaScript', 'React', 'Web Architecture', 'Relational Data Modeling'],
    implementedFeatures: [
      'Core interactive family tree visualization and relationship modeling',
      'Modular platform architecture for family profiles and shared spaces',
    ],
    plannedFeatures: [
      'Real-time family communication channels and shared event calendar',
      'Emergency support directory and family care reminders',
      'Structured digital legacy archive for generational memories',
    ],
    githubUrl: 'https://github.com/plabonbanikml',
    liveUrl: null,
    accent: '#007BFF',
  },
  {
    slug: 'airsense',
    title: 'AirSense',
    featured: true,
    category: 'Machine Learning',
    status: 'Active Project',
    tagline: 'An air-quality-related Machine Learning project for environmental data modeling and analysis.',
    description:
      'AirSense explores machine learning approaches to analyze and model air-quality measurements, focusing on data preprocessing, feature relationships, and reliable environmental prediction workflows.',
    screenshot: '/images/projects/airsense.jpg',
    screenshotNote: 'Project visual showcase for AirSense',
    problem:
      'Air-quality datasets often exhibit missing readings, sensor noise, temporal drift, and skewed pollution spikes that challenge naive predictive models.',
    solution:
      'A structured machine learning pipeline combining exploratory analysis, data cleaning, and comparative model evaluation to study air-quality patterns systematically.',
    stack: ['Python', 'Machine Learning', 'Data Science', 'Scikit-learn'],
    implementedFeatures: [
      'Air-quality data preprocessing and exploratory analysis pipeline',
      'Baseline machine learning modeling and evaluation workflow',
    ],
    plannedFeatures: [
      'Uncertainty-aware prediction intervals for air-quality forecasts',
      'Concept drift monitoring across seasonal shifts',
    ],
    githubUrl: 'https://github.com/plabonbanikml',
    liveUrl: null,
    accent: '#00D4FF',
  },
  {
    slug: 'bangla-sms-spam',
    title: 'Bangla SMS Spam Detection',
    featured: true,
    category: 'NLP & Machine Learning',
    status: 'Completed / Iterating',
    tagline: 'An NLP and Machine Learning text-classification project focused on Bangla SMS filtering.',
    description:
      'A natural language processing and machine learning project tackling spam classification in Bangla SMS messages, addressing low-resource text preprocessing and class imbalance considerations.',
    screenshot: '/images/projects/bangla-sms-spam.jpg',
    screenshotNote: 'Project visual showcase for Bangla SMS Spam Detection',
    problem:
      'Bangla SMS text poses distinct challenges including informal transliteration, limited standardized preprocessing tools, and imbalanced spam-to-ham distributions.',
    solution:
      'A dedicated text preprocessing, vectorization, and supervised classification pipeline tailored for Bangla SMS datasets, emphasizing precision-recall evaluation over raw accuracy.',
    stack: ['Python', 'NLP', 'Scikit-learn', 'Text Classification'],
    implementedFeatures: [
      'Bangla text cleaning, tokenization, and feature extraction workflow',
      'Supervised spam classification models with comparative evaluation',
    ],
    plannedFeatures: [
      'Error analysis on ambiguous and code-mixed Bangla-English messages',
      'Robustness testing under noisy and adversarial phrasing',
    ],
    githubUrl: 'https://github.com/plabonbanikml',
    liveUrl: null,
    accent: '#38BDF8',
  },
  {
    slug: 'personal-expense-analyser',
    title: 'Personal Expense Analyser',
    featured: false,
    category: 'Utility & Analytics',
    status: 'Project',
    tagline: 'Structured tracking and category-level analysis of personal spending patterns.',
    description:
      'A personal finance utility focused on organizing daily expenses, categorizing transactions, and surfacing clear spending summaries.',
    screenshot: null,
    screenshotNote: 'Add verified screenshot at public/images/projects/expense-analyser.png',
    problem:
      'Without structured categorization, personal spending habits remain opaque and difficult to review over time.',
    solution:
      'A clean expense entry and summary interface that breaks down spending by category and time period.',
    stack: ['JavaScript', 'HTML/CSS', 'Data Analysis'],
    implementedFeatures: [
      'Expense logging and category-based breakdown',
      'Summary views for tracking recurring spending patterns',
    ],
    plannedFeatures: [
      'CSV export and anomaly alerts for unusual monthly spending',
    ],
    githubUrl: 'https://github.com/plabonbanikml',
    liveUrl: null,
    accent: '#60A5FA',
  },
  {
    slug: 'product-cost-calculator',
    title: 'Product Cost Calculator',
    featured: false,
    category: 'Web Utility',
    status: 'Project',
    tagline: 'A practical calculator for estimating unit costs, margins, and pricing breakdowns.',
    description:
      'A focused calculation tool designed to help break down material, overhead, and unit pricing transparently.',
    screenshot: null,
    screenshotNote: 'Add verified screenshot at public/images/projects/cost-calculator.png',
    problem:
      'Manual spreadsheet calculations for product cost breakdowns are error-prone when testing multiple pricing scenarios.',
    solution:
      'An interactive calculator with structured cost inputs and instant unit-margin feedback.',
    stack: ['JavaScript', 'HTML/CSS', 'UI Engineering'],
    implementedFeatures: [
      'Multi-component cost breakdown and unit pricing calculation',
      'Instant recalculation for pricing scenarios',
    ],
    plannedFeatures: [
      'Saved presets and printable cost-sheet export',
    ],
    githubUrl: 'https://github.com/plabonbanikml',
    liveUrl: null,
    accent: '#3B82F6',
  },
  {
    slug: 'meal-manager',
    title: 'Meal Manager',
    featured: false,
    category: 'Web Application',
    status: 'Project',
    tagline: 'A shared meal tracking and cost-splitting application for student residences and groups.',
    description:
      'Designed for shared living environments where daily meal counts, grocery expenses, and monthly per-meal rates need transparent accounting.',
    screenshot: null,
    screenshotNote: 'Add verified screenshot at public/images/projects/meal-manager.png',
    problem:
      'Shared student messes and households frequently struggle with manual meal ledgers and end-of-month balance reconciliation.',
    solution:
      'A structured meal and expense management tool that tracks member meal counts, deposits, and per-meal cost calculations.',
    stack: ['JavaScript', 'Web Development', 'Data Modeling'],
    implementedFeatures: [
      'Member meal count tracking and shared grocery expense ledger',
      'Automated per-meal rate and balance calculation',
    ],
    plannedFeatures: [
      'Monthly archive summaries and member statement views',
    ],
    githubUrl: 'https://github.com/plabonbanikml',
    liveUrl: null,
    accent: '#00D4FF',
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}
