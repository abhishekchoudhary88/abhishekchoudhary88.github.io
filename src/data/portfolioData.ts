export interface ProfileInfo {
  name: string;
  monogram: string;
  titles: string[];
  headline: string;
  location: string;
  coordinates: string;
  email: string;
  secondaryEmail?: string;
  phone?: string;
  github: string;
  linkedin: string;
  instagram: string;
  resumeUrl: string;
  photoUrl: string;
  web3formsKey: string;
  availability: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: {
    name: string;
    level: number;
    tag: string;
  }[];
}

export type ProjectCategory =
  | 'All'
  | 'Gen AI & LLMs'
  | 'Machine Learning'
  | 'Deep Learning & CV'
  | 'Data Analytics & BI';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
  visualTheme: 'cyan' | 'purple' | 'blue' | 'emerald' | 'amber' | 'rose';
  metricBadge: string;
  architectureNote: string;
  featured?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: 'AI & ML' | 'Data & Analytics' | 'SQL & Python' | 'Training';
  image: string;
  date?: string;
  credentialNote?: string;
  verifyUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
  period: string;
  location: string;
  details: string[];
}

export const PROFILE: ProfileInfo = {
  name: 'Abhishek Choudhary',
  monogram: 'AC',
  titles: [
    'AI Engineer',
    'Data Scientist',
    'Generative AI Developer',
    'LLM & RAG Developer',
  ],
  headline:
    'Architecting production-grade Machine Learning models, Retrieval-Augmented Generation pipelines, and autonomous Agentic AI systems.',
  location: 'Jaipur, Rajasthan, India',
  coordinates: '26.9124° N, 75.7873° E',
  email: 'abhic9666@gmail.com',
  secondaryEmail: 'abhisekchoudhary88@gmail.com',
  phone: '+91 8890319524',
  github: 'https://github.com/abhishekchoudhary88',
  linkedin: 'https://www.linkedin.com/in/abhishek-choudhary-65012a303/',
  instagram: 'https://www.instagram.com/__abhiichoudhary?igsh=ZzF5dTh1cHkyZHgy',
  resumeUrl: './Abhishek_Choudhary_Resume.pdf',
  photoUrl: './abhishek_profile.jpg',
  web3formsKey: 'f49bd05b-db5f-4409-a09c-aa940bcb2572',
  availability: 'Available for AI Engineer & Data Science Roles',
};

export const HERO_METRICS = [
  { label: 'AI & ML Projects', value: '13' },
  { label: 'Verified Certifications', value: '15' },
  { label: 'Core GenAI Stack', value: 'RAG • Agents' },
  { label: 'Degree (BCA • MUJ)', value: 'Completed' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'vaani-ai',
    role: 'AI Engineer — Voice Agents & Generative AI',
    organization: 'Vaani AI (Tech Brain Bucks Infosoft Private Limited)',
    period: 'January 2026 – Present',
    location: 'Jaipur, Rajasthan',
    type: 'Full-Time • AI Voice Agents',
    summary:
      'Running live AI voice-agent product demos for business clients and designing conversational agent prompts, call flows, and structured knowledge bases.',
    highlights: [
      'Deliver live interactive demos of Vaani AI voice agents for business clients, demonstrating real-time call handling across domain use cases.',
      'Design and refine voice agent call flows, system prompts, and structured knowledge bases—including automated order-taking and hiring-screening agents.',
      'Prepare technical follow-up proposals after client demos, aligning voice-agent capabilities with client business workflows.',
      'Build and maintain supporting Generative AI and LLM applications, including RAG pipelines and streaming AI workspaces.',
    ],
    tech: ['AI Voice Agents', 'Prompt Engineering', 'Knowledge Bases', 'LLMs & RAG', 'Gemini API', 'Python'],
  },
  {
    id: 'tech-brain-bucks-dev',
    role: 'Data Science & AI Developer',
    organization: 'Tech Brain Bucks Infosoft Private Limited',
    period: 'June 2025 – December 2025',
    location: 'Jaipur, Rajasthan',
    type: 'Full-Time • Applied AI & Data Science',
    summary:
      'Engineered end-to-end AI, Machine Learning, Deep Learning, and Generative AI solutions spanning RAG chatbots, predictive modeling, and Power BI dashboards, while mentoring students in Data Science & AI.',
    highlights: [
      'Developed AI and Machine Learning solutions using Python, SQL, NLP, Deep Learning, and Generative AI technologies.',
      'Engineered LLM-powered applications and Retrieval-Augmented Generation (RAG) systems using FAISS vector indexing and LangChain.',
      'Built data processing pipelines, predictive models, EDA workflows, and Power BI dashboards to support business decision-making.',
      'Mentored and trained students in Data Science and AI starting June 2025 (following Data Science training at TIPS-G Institute, April 2023 – April 2025).',
    ],
    tech: ['Python', 'SQL', 'Scikit-learn', 'LLMs & RAG', 'Docker', 'Power BI'],
  },
  {
    id: 'tech-brain-bucks-intern',
    role: 'Data Science & AI Intern',
    organization: 'Tech Brain Bucks Infosoft Private Limited',
    period: 'February 2025 – May 2025',
    location: 'Jaipur, Rajasthan',
    type: '3-Month Internship',
    summary:
      'Completed a 3-month applied Data Science internship focused on data cleaning, exploratory analysis, statistical reasoning, and supervised Machine Learning prototypes.',
    highlights: [
      'Performed data wrangling, feature engineering, and Exploratory Data Analysis (EDA) using Python (NumPy, Pandas, Matplotlib, Seaborn) and SQL.',
      'Built and evaluated supervised regression and classification models with Scikit-learn across structured business datasets.',
      'Started the 3-month internship alongside the final phase of Data Science training at TIPS-G Institute (April 2023 – April 2025).',
    ],
    tech: ['Python', 'Pandas & NumPy', 'SQL', 'EDA', 'Scikit-learn', 'Power BI'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'generative-ai',
    title: 'Generative AI & LLMs',
    subtitle: 'Agentic orchestration, grounded retrieval & multimodal inference',
    accent: 'from-cyan-400 to-blue-500',
    skills: [
      { name: 'LLMs', level: 94, tag: 'Foundation Models' },
      { name: 'Transformers', level: 90, tag: 'Architecture' },
      { name: 'RAG', level: 95, tag: 'FAISS / Retrieval' },
      { name: 'LangChain', level: 92, tag: 'Orchestration' },
      { name: 'LangGraph', level: 88, tag: 'Stateful Agents' },
      { name: 'Hugging Face', level: 89, tag: 'Model Hub' },
      { name: 'Gemini API', level: 93, tag: 'Multimodal LLM' },
      { name: 'OpenAI API', level: 92, tag: 'Inference' },
      { name: 'Prompt Engineering', level: 95, tag: 'Optimization' },
      { name: 'Fine-Tuning', level: 88, tag: 'LLM Adaptation' },
      { name: 'AI Agents', level: 90, tag: 'Tool Use' },
      { name: 'Agentic AI', level: 88, tag: 'Multi-Step' },
      { name: 'Vector Databases', level: 91, tag: 'FAISS / Chroma' },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    subtitle: 'Predictive modeling, feature engineering & ensemble pipelines',
    accent: 'from-blue-500 to-indigo-500',
    skills: [
      { name: 'Scikit-learn', level: 94, tag: 'Core ML' },
      { name: 'Regression', level: 93, tag: 'Pricing / Forecast' },
      { name: 'Classification', level: 92, tag: 'Risk & Health' },
      { name: 'Clustering', level: 87, tag: 'Segmentation' },
    ],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    subtitle: 'Sequential forecasting, vision & neural architectures',
    accent: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'TensorFlow', level: 89, tag: 'DL Framework' },
      { name: 'Neural Networks', level: 90, tag: 'MLP / Keras' },
      { name: 'CNN', level: 86, tag: 'Computer Vision' },
      { name: 'RNN', level: 88, tag: 'LSTM / Sequences' },
      { name: 'OpenCV', level: 88, tag: 'Real-Time CV' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    subtitle: 'Statistical rigor, exploratory analysis & data transformation',
    accent: 'from-emerald-400 to-cyan-500',
    skills: [
      { name: 'NumPy', level: 94, tag: 'Vectorized Math' },
      { name: 'Pandas', level: 96, tag: 'DataFrames' },
      { name: 'Matplotlib', level: 90, tag: 'Plotting' },
      { name: 'Seaborn', level: 91, tag: 'Statistical Viz' },
      { name: 'Statistics', level: 90, tag: 'Inference' },
      { name: 'EDA', level: 95, tag: 'Pattern Discovery' },
      { name: 'Regex & Scraping', level: 89, tag: 'Extraction' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Production scripting & relational data engineering',
    accent: 'from-sky-400 to-blue-600',
    skills: [
      { name: 'Python', level: 96, tag: 'Primary Language' },
      { name: 'SQL', level: 93, tag: 'Advanced Queries' },
      { name: 'PostgreSQL', level: 88, tag: 'Relational DB' },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Full-stack AI serving, APIs & interactive web interfaces',
    accent: 'from-violet-500 to-purple-500',
    skills: [
      { name: 'FastAPI', level: 88, tag: 'Async APIs' },
      { name: 'Flask', level: 87, tag: 'Microservices' },
      { name: 'Streamlit', level: 95, tag: 'ML Web Apps' },
      { name: 'Docker', level: 86, tag: 'Containers' },
      { name: 'HTML', level: 90, tag: 'Semantic Web' },
      { name: 'CSS', level: 88, tag: 'Modern UI' },
      { name: 'JavaScript', level: 84, tag: 'Interactive UX' },
    ],
  },
  {
    id: 'visualization',
    title: 'Visualization',
    subtitle: 'Executive BI dashboards & KPI storytelling',
    accent: 'from-amber-400 to-orange-500',
    skills: [
      { name: 'Power BI', level: 92, tag: 'DAX & Models' },
      { name: 'Tableau', level: 86, tag: 'Visual Analytics' },
    ],
  },
];

export interface GenAIArchitecture {
  id: string;
  title: string;
  badge: string;
  description: string;
  demoUrl?: string;
  githubUrl?: string;
  nodes: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export const GENAI_ARCHITECTURES: GenAIArchitecture[] = [
  {
    id: 'rag',
    title: 'Live News RAG Engine',
    badge: 'FAISS + Sentence Embeddings + Gemini',
    description:
      'Production retrieval-augmented pipeline demonstrated in news-summarizer-rag: ingests live RSS feeds (BBC, NDTV, Google News), computes dense vector embeddings, ranks semantic matches with confidence scoring, and routes to grounded generation or transparent general fallback.',
    demoUrl: 'https://news-summarizer-rag-by-abhishekchoudhary.streamlit.app/',
    githubUrl: 'https://github.com/abhishekchoudhary88/news-summarizer-rag',
    nodes: [
      { step: '01', title: 'Live Ingestion', detail: 'Multi-source RSS feed parser & deduplication' },
      { step: '02', title: 'Dense Embedding', detail: 'Sentence-Transformers chunk vectorization' },
      { step: '03', title: 'FAISS Vector Store', detail: 'Sub-millisecond cosine similarity search + confidence score' },
      { step: '04', title: 'Grounded LLM', detail: 'Memory-aware prompt assembly & cited Gemini output' },
    ],
  },
  {
    id: 'agentic',
    title: 'Agentic AI Workflows',
    badge: 'LangChain + LangGraph + Tool Calling',
    description:
      'Stateful multi-step agent architectures capable of planning, querying structured SQL/vector stores, verifying outputs against guardrails, and looping until confidence thresholds are satisfied.',
    nodes: [
      { step: '01', title: 'Intent Router', detail: 'Classifies query into SQL, RAG, or Reasoning path' },
      { step: '02', title: 'LangGraph State', detail: 'Deterministic graph nodes with persistent memory' },
      { step: '03', title: 'Tool Execution', detail: 'Python sandboxes, APIs, & vector retrievers' },
      { step: '04', title: 'Self-Critique', detail: 'Hallucination check & structured final response' },
    ],
  },
  {
    id: 'multimodal',
    title: 'AbhiX AI — Multimodal Workspace',
    badge: 'Multi-Provider Architecture + Gemini + Vision',
    description:
      'Full-stack AI workspace deployed on Render with server-side API key isolation: features streaming chat in English, Hindi, and Hinglish, Vision Studio with a built-in sample image, visitor-private saved outputs, and one-click TXT/PDF exports powered by a multi-provider architecture.',
    demoUrl: 'https://abhix-ai.onrender.com/',
    githubUrl: 'https://github.com/abhishekchoudhary88/AbhiX_Ai',
    nodes: [
      { step: '01', title: 'Multimodal Input', detail: 'Streaming chat (EN/HI/Hinglish) & Vision Studio with sample image' },
      { step: '02', title: 'Server-Side Proxy', detail: 'Server-isolated API keys & multi-provider routing architecture' },
      { step: '03', title: 'Gemini Inference', detail: 'Real-time SSE markdown streaming & visual analysis (OCR/UI)' },
      { step: '04', title: 'Private Export', detail: 'Browser-private saved outputs with one-click TXT and PDF export' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'abhix-ai-studio',
    title: 'AbhiX AI — Multimodal Workspace',
    category: 'Gen AI & LLMs',
    featured: true,
    shortDescription:
      'Streaming AI chat (English, Hindi, Hinglish) and Vision Studio with sample image, browser-private saved outputs, and TXT/PDF export, deployed on Render.',
    fullDescription:
      'Full-stack Flask and vanilla JS AI workspace deployed on Render with server-side-only API keys. Supports real-time streaming chat in English, Hindi, and Hinglish, a Vision Studio with a built-in sample image for OCR and visual review, saved outputs private to the visitor’s browser session, one-click TXT/PDF export, and a multi-provider backend architecture.',
    highlights: [
      'Streaming AI chat supporting English, Hindi, and Hinglish with server-side API key isolation',
      'Vision Studio with built-in sample image for visual analysis, plus one-click TXT and PDF export',
      'Saved outputs kept private to each visitor’s browser session on a multi-provider architecture (Render)',
    ],
    techStack: ['Python', 'Flask', 'Gemini API', 'Multi-Provider Architecture', 'Vision Studio', 'Render'],
    githubUrl: 'https://github.com/abhishekchoudhary88/AbhiX_Ai',
    demoUrl: 'https://abhix-ai.onrender.com/',
    image: './projects/kimi-ai-chatbot.jpg',
    visualTheme: 'cyan',
    metricBadge: 'Live App • GenAI',
    architectureNote: 'Browser Session -> Flask Server (Isolated Keys) -> Multi-Provider Architecture -> Streaming + TXT/PDF Export',
  },
  {
    id: 'news-summarizer-rag',
    title: 'News Intelligence RAG Chatbot',
    category: 'Gen AI & LLMs',
    featured: true,
    shortDescription:
      'Real-time Retrieval-Augmented Generation chatbot fetching live RSS news, indexing in FAISS, and generating grounded answers.',
    fullDescription:
      'End-to-end RAG application that eliminates LLM knowledge cutoffs by fetching live RSS articles, embedding them with sentence-transformers, indexing in FAISS with confidence-scored retrieval, conversation memory, authentication, and Docker support.',
    highlights: [
      'Live RSS news ingestion across multiple outlets',
      'FAISS vector similarity search with confidence scoring',
      'Conversation memory, auth layer & Dockerized deployment',
    ],
    techStack: ['Python', 'FAISS', 'LangChain', 'Sentence Transformers', 'Gemini API', 'Docker', 'Streamlit'],
    githubUrl: 'https://github.com/abhishekchoudhary88/news-summarizer-rag',
    demoUrl: 'https://news-summarizer-rag-by-abhishekchoudhary.streamlit.app/',
    image: './projects/news-summarizer-rag.jpg',
    visualTheme: 'purple',
    metricBadge: 'Live App • RAG',
    architectureNote: 'RSS Feeds -> Embeddings -> FAISS -> Confidence Filter -> Grounded LLM',
  },
  {
    id: 'laptop-price-prediction',
    title: 'Laptop Price Prediction',
    category: 'Machine Learning',
    featured: true,
    shortDescription:
      'End-to-end regression pipeline predicting laptop market valuations from hardware specs with a live Streamlit web app.',
    fullDescription:
      'Trained an optimized machine learning regression model on hardware specifications including CPU tier, GPU, RAM, SSD/HDD storage, PPI screen density, and brand. Deployed for real-time interactive predictions on Streamlit Cloud.',
    highlights: [
      'Feature engineering on display PPI, CPU/GPU tiers & storage splits',
      'Log-transformed target regression for tighter price variance',
      'Live deployed Streamlit inference interface',
    ],
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit'],
    githubUrl: 'https://github.com/abhishekchoudhary88/Laptop-Price-prediction',
    demoUrl: 'https://laptop-price-prediction-by-abhishek.streamlit.app/',
    image: './projects/laptop-price-prediction.jpg',
    visualTheme: 'blue',
    metricBadge: 'Live App',
    architectureNote: 'Spec Parser -> ColumnTransformer -> Regression Pipeline -> Streamlit UI',
  },
  {
    id: 'cars24-car-price-prediction',
    title: 'Cars24 Car Price Prediction',
    category: 'Machine Learning',
    featured: true,
    shortDescription:
      'Used-car valuation engine trained on cleaned Cars24 data predicting resale prices across brand, year, mileage, and fuel type.',
    fullDescription:
      'Complete data cleaning, outlier removal, and ML regression workflow using Cars24 vehicle listings. Persisted serialized Joblib pipeline powers an instant interactive Streamlit prediction app.',
    highlights: [
      'Cleaned & engineered features from Cars24 market dataset',
      'Serialized Joblib ML pipeline for sub-second inference',
      'Live production demo deployed on Streamlit Cloud',
    ],
    techStack: ['Python', 'Scikit-learn', 'Joblib', 'Pandas', 'Streamlit'],
    githubUrl: 'https://github.com/abhishekchoudhary88/Car-Price-Prediction',
    demoUrl: 'https://car-price-prediction-app-by-abhishek.streamlit.app/',
    image: './projects/cars24-car-price-prediction.jpg',
    visualTheme: 'emerald',
    metricBadge: 'Live App',
    architectureNote: 'Cars24 Dataset -> Feature Encoding -> Joblib Model -> Streamlit Inference',
  },
  {
    id: 'stock-market-lstm',
    title: 'Stock Market Forecasting using LSTM',
    category: 'Deep Learning & CV',
    featured: true,
    shortDescription:
      'Deep Learning time-series forecaster utilizing Long Short-Term Memory (LSTM) networks to predict stock closing trends.',
    fullDescription:
      'Analyzes historical equity time-series windows with sliding-window scaling and multi-layer LSTM neural networks built in TensorFlow/Keras, complete with saved model weights and interactive trend visualization.',
    highlights: [
      'Sliding-window sequence modeling with MinMax scaling',
      'Trained TensorFlow/Keras LSTM weights (.h5)',
      'Interactive historical vs. predicted price dashboard',
    ],
    techStack: ['Python', 'TensorFlow', 'Keras', 'LSTM / RNN', 'Pandas', 'Streamlit'],
    githubUrl: 'https://github.com/abhishekchoudhary88/Stock_Price_Forecasting',
    image: './projects/stock-market-lstm.jpg',
    visualTheme: 'cyan',
    metricBadge: 'Deep Learning',
    architectureNote: 'OHLCV Series -> Windowing -> Stacked LSTM -> Forecast Visualization',
  },
  {
    id: 'movie-recommendation',
    title: 'Movie Recommendation System',
    category: 'Machine Learning',
    shortDescription:
      'Content-based NLP recommendation engine matching user tastes using vectorization and cosine similarity.',
    fullDescription:
      'Processes movie metadata, genres, keywords, and cast tags into unified semantic feature vectors, computing cosine similarity scores to surface highly relevant personalized film recommendations.',
    highlights: [
      'Cleaned & parsed complex nested metadata columns',
      'Vectorized tag corpus with cosine similarity matrix',
      'Interactive Streamlit recommender web app',
    ],
    techStack: ['Python', 'NLP', 'Cosine Similarity', 'Pandas', 'Scikit-learn', 'Streamlit'],
    githubUrl: 'https://github.com/abhishekchoudhary88/Movie_Recommendation_app',
    image: './projects/movie-recommendation.jpg',
    visualTheme: 'purple',
    metricBadge: 'NLP Recommender',
    architectureNote: 'Metadata Corpus -> Vectorizer -> Cosine Similarity -> Top-K Movies',
  },
  {
    id: 'face-recognition-attendance',
    title: 'Real-Time Face Recognition Attendance System',
    category: 'Deep Learning & CV',
    shortDescription:
      'Computer vision biometric system detecting & recognizing faces in live webcam feeds with timestamped logging and voice alerts.',
    fullDescription:
      'Real-time OpenCV and Face Recognition pipeline that encodes facial embeddings from live camera streams, automatically records authenticated attendance with date/time stamps, and triggers voice-based authentication success or failure alerts.',
    highlights: [
      'Real-time webcam face detection & encoding matching',
      'Automated CSV/database attendance timestamp logging',
      'Voice-based authentication feedback alerts',
    ],
    techStack: ['Python', 'OpenCV', 'Face Recognition', 'Computer Vision', 'NumPy'],
    image: './projects/face-recognition-attendance.jpg',
    visualTheme: 'blue',
    metricBadge: 'Computer Vision',
    architectureNote: 'Webcam Stream -> OpenCV Frame -> Face Embeddings -> Attendance + Voice Alert',
  },
  {
    id: 'loan-approval-prediction',
    title: 'Loan Approval Prediction',
    category: 'Machine Learning',
    shortDescription:
      'Supervised classification system evaluating creditworthiness across Logistic Regression, Decision Trees, and Random Forest.',
    fullDescription:
      'Evaluates applicant income, credit history, loan amount, and demographic attributes through comparative classification algorithms with preprocessing pipelines and a Streamlit decision UI.',
    highlights: [
      'Comparative evaluation: Logistic Regression, Decision Tree, Random Forest',
      'Imbalanced data handling & feature scaling pipeline',
      'Real-time applicant risk scoring via Streamlit',
    ],
    techStack: ['Python', 'Scikit-learn', 'Random Forest', 'Classification', 'Streamlit'],
    image: './projects/loan-approval-prediction.jpg',
    visualTheme: 'amber',
    metricBadge: 'FinTech ML',
    architectureNote: 'Applicant Features -> Scaler & Encoder -> Ensemble Classifier -> Approval Probability',
  },
  {
    id: 'banking-fraud-detection',
    title: 'Banking Fraud Detection',
    category: 'Machine Learning',
    shortDescription:
      'Anomaly & classification pipeline engineered to flag fraudulent financial transactions with high precision-recall balance.',
    fullDescription:
      'Designed around highly skewed banking transaction distributions using feature scaling, class-imbalance handling (SMOTE/class weights), and ensemble tree classifiers evaluated via ROC-AUC and Precision-Recall curves.',
    highlights: [
      'Class-imbalance mitigation for rare fraud events',
      'Precision-Recall & ROC-AUC threshold tuning',
      'Interpretable risk signals for transaction auditing',
    ],
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'Classification', 'Statistics'],
    image: './projects/banking-fraud-detection.jpg',
    visualTheme: 'rose',
    metricBadge: 'Risk & Anomaly',
    architectureNote: 'Transactions -> Imbalance Resampling -> Classifier -> Fraud Risk Score',
  },
  {
    id: 'heart-disease-prediction',
    title: 'Heart Disease Prediction',
    category: 'Machine Learning',
    shortDescription:
      'Clinical predictive model and exploratory healthcare analysis identifying cardiovascular risk factors.',
    fullDescription:
      'Analyzes clinical parameters such as cholesterol, resting ECG, max heart rate, and chest pain indicators through comprehensive EDA and supervised classification modeling.',
    highlights: [
      'Detailed clinical EDA & correlation profiling',
      'Multi-feature classification pipeline in Scikit-learn',
      'Clear interpretability of key medical risk indicators',
    ],
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'Seaborn', 'EDA'],
    githubUrl: 'https://github.com/abhishekchoudhary88/Heart-Disease-Prediction',
    image: './projects/heart-disease-prediction.jpg',
    visualTheme: 'rose',
    metricBadge: 'Healthcare AI',
    architectureNote: 'Clinical Dataset -> EDA -> Feature Scaling -> Binary Classifier',
  },
  {
    id: 'language-detection-nlp',
    title: 'Language Detection using NLP',
    category: 'Machine Learning',
    shortDescription:
      'Multilingual NLP text classifier utilizing TF-IDF character/word vectorization to identify input languages automatically.',
    fullDescription:
      'Tokenizes and cleans multilingual text samples, extracting TF-IDF n-gram representations to train a high-accuracy supervised language identification model.',
    highlights: [
      'Text normalization & regex noise filtering',
      'TF-IDF vectorization across multiple world languages',
      'Fast probabilistic language inference',
    ],
    techStack: ['Python', 'NLP', 'TF-IDF', 'Scikit-learn', 'Regex'],
    githubUrl: 'https://github.com/abhishekchoudhary88/Language-Detection',
    image: './projects/language-detection-nlp.jpg',
    visualTheme: 'emerald',
    metricBadge: 'NLP Classifier',
    architectureNote: 'Raw Text -> Regex Clean -> TF-IDF Vectorizer -> Multinomial Classifier',
  },
  {
    id: 'powerbi-sales-dashboards',
    title: 'Power BI Sales & Auto Analytics',
    category: 'Data Analytics & BI',
    shortDescription:
      'Interactive Power BI executive dashboards featuring DAX KPIs for e-commerce sales performance and automotive market insights.',
    fullDescription:
      'Combines two production Power BI workbooks: E-Commerce Sales Analytics and Car Details Market Analysis, leveraging Power Query transformations, star-schema modeling, and dynamic DAX measures.',
    highlights: [
      'Custom DAX measures for revenue, margin & YoY trends',
      'Interactive slicers across brand, category & geography',
      'Clean Power Query ETL transformation pipelines',
    ],
    techStack: ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'KPI Design'],
    githubUrl: 'https://github.com/abhishekchoudhary88/Ecomerce-Sales-',
    image: './projects/powerbi-sales-dashboards.jpg',
    visualTheme: 'amber',
    metricBadge: 'Business Intel',
    architectureNote: 'Raw CSV/SQL -> Power Query ETL -> Star Schema -> Interactive DAX Report',
  },
  {
    id: 'netflix-zomato-analytics',
    title: 'Netflix & Zomato Data Analytics',
    category: 'Data Analytics & BI',
    shortDescription:
      'Deep-dive Exploratory Data Analysis extracting content, rating, cuisine, and pricing insights from Netflix & Zomato datasets.',
    fullDescription:
      'Comprehensive Python EDA projects uncovering release-year content shifts, genre popularity on Netflix, and city-wise restaurant pricing, cuisine distribution, and rating drivers across Zomato.',
    highlights: [
      'End-to-end missing value imputation & string normalization',
      'Statistical aggregations & multi-dimensional visual storytelling',
      'Actionable business takeaways documented in Jupyter Notebooks',
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'EDA'],
    githubUrl: 'https://github.com/abhishekchoudhary88/movie-data-anlaysis-netflix',
    image: './projects/netflix-zomato-analytics.jpg',
    visualTheme: 'cyan',
    metricBadge: 'EDA & Insights',
    architectureNote: 'Netflix & Zomato Datasets -> Pandas Wrangling -> Seaborn Visuals',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'stanford-supervised-ml',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford Online',
    category: 'AI & ML',
    image: './Coursera_DeepLearningAI_Supervised_ML.pdf',
    date: 'July 2026',
    credentialNote: 'Taught by Andrew Ng • Coursera Certificate',
    verifyUrl: 'https://coursera.org/verify/KF2ED9YGOOJZ',
  },
  {
    id: 'stanford-advanced-algorithms',
    title: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI & Stanford Online',
    category: 'AI & ML',
    image: './Coursera_DeepLearningAI_Advanced_Algorithms.pdf',
    date: 'July 2026',
    credentialNote: 'Neural Networks, Decision Trees & Ensembles • Taught by Andrew Ng',
    verifyUrl: 'https://coursera.org/verify/3C04MCETDNFC',
  },
  {
    id: 'meta-data-analytics',
    title: 'Introduction to Data Analytics',
    issuer: 'Meta • Coursera',
    category: 'Data & Analytics',
    image: './Coursera_Meta_Data_Analytics.pdf',
    date: 'July 2026',
    credentialNote: 'Authorized by Meta via Coursera',
    verifyUrl: 'https://coursera.org/verify/68KX84H126EA',
  },
  {
    id: 'rns-training-cert',
    title: 'Data Science Internship Completion',
    issuer: 'Tech Brain Bucks Infosoft Private Limited (Cert: WE RNS)',
    category: 'Training',
    image: './rns_internship.png',
    date: 'June 2026',
    credentialNote: '3-Month Data Science Internship Completion Certificate',
  },
  {
    id: 'tipsg-cert',
    title: 'Data Science Training Completion',
    issuer: 'TIPS-G Institute',
    category: 'Training',
    image: './tipsg_course.png',
    date: 'June 2026',
    credentialNote: 'Verify ID: RNS-TIPSG-202407196 (erp.tipsg.in/verify)',
  },
  {
    id: 'ibm-ai',
    title: 'Artificial Intelligence',
    issuer: 'IBM • Coursera',
    category: 'AI & ML',
    image: './Coursera_AI(Certificate).png',
    date: 'January 2026',
    credentialNote: 'Introduction to Artificial Intelligence (AI)',
    verifyUrl: 'https://coursera.org/verify/2UCRHM5ZT3RC',
  },
  {
    id: 'ibm-ml',
    title: 'Machine Learning with Python',
    issuer: 'IBM • Coursera',
    category: 'AI & ML',
    image: './Coursera_ML_With_Python_(Certificate).png',
    date: 'January 2026',
    credentialNote: 'Supervised & Unsupervised ML Pipelines',
    verifyUrl: 'https://coursera.org/verify/HLI34XAYZGW0',
  },
  {
    id: 'ibm-eda',
    title: 'Exploratory Data Analysis for ML',
    issuer: 'IBM • Coursera',
    category: 'Data & Analytics',
    image: './Abhi(eda).png',
    date: 'January 2026',
    credentialNote: 'Statistical Analysis, Feature Engineering & Visualization',
    verifyUrl: 'https://coursera.org/verify/DUB64Q9G9L53',
  },
  {
    id: 'google-analytics',
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google • Coursera',
    category: 'Data & Analytics',
    image: './Coursera_google_(Data Analytics).png',
    date: 'January 2026',
    credentialNote: 'Google Data Analytics Career Certificate Foundation',
    verifyUrl: 'https://coursera.org/verify/8ZNDBYFG0IBB',
  },
  {
    id: 'ba-forage',
    title: 'Data Science Job Simulation',
    issuer: 'British Airways • Forage',
    category: 'AI & ML',
    image: './Data_scinece_certificate_(deloit).png',
    date: 'January 2026',
    credentialNote: 'Customer buying behavior prediction & Heathrow modeling',
  },
  {
    id: 'deloitte-analytics',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte • Forage',
    category: 'Data & Analytics',
    image: './Deloite_(Data Analytics).png',
    date: 'July 2025',
    credentialNote: 'Data analysis & forensic technology simulation',
  },
  {
    id: 'hackerrank-python',
    title: 'Python (Basic)',
    issuer: 'HackerRank',
    category: 'SQL & Python',
    image: './python_basic_certificate.png',
    date: 'July 2025',
  },
  {
    id: 'hackerrank-sql-basic',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    category: 'SQL & Python',
    image: './sql_basic_certificate.png',
    date: 'July 2025',
  },
  {
    id: 'hackerrank-sql-inter',
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    category: 'SQL & Python',
    image: './SQL(Intermediate).png',
    date: 'July 2025',
  },
  {
    id: 'hackerrank-sql-adv',
    title: 'SQL (Advanced)',
    issuer: 'HackerRank',
    category: 'SQL & Python',
    image: './sql_advanced_certificate.png',
    date: 'August 2025',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca-muj',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Manipal University Jaipur',
    status: 'Completed',
    period: 'April 2023 – June 2026',
    location: 'Jaipur, Rajasthan, India',
    details: [
      'Core computer science curriculum covering Algorithms, Data Structures, Database Management Systems (SQL/PostgreSQL), Python, and Software Engineering.',
      'Applied capstone projects across Machine Learning, Neural Networks, NLP, and Generative AI.',
    ],
  },
  {
    id: 'mca-muj',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Manipal University Jaipur',
    status: 'Pursuing',
    period: 'June 2026 – Present',
    location: 'Jaipur, Rajasthan, India',
    details: [
      'Advancing graduate computer science depth alongside production AI engineering and LLM systems work.',
      'Bridging enterprise software architecture with scalable Machine Learning and Data Science pipelines.',
    ],
  },
  {
    id: 'tipsg-training',
    degree: 'Applied Data Science & AI Training',
    institution: 'TIPS-G Institute',
    status: 'Certified',
    period: 'April 2023 – April 2025',
    location: 'Jaipur, Rajasthan, India',
    details: [
      'Intensive practical training spanning Python, Statistics, Exploratory Data Analysis, Power BI, Machine Learning, and Deep Learning.',
      'Transitioned into an applied Data Science internship and mentored students in Data Science and AI starting June 2025.',
    ],
  },
];
