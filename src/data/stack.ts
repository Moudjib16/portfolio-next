/**
 * Tools I have actually used, from the CVs and the project repos.
 * `icon` is a key in src/lib/icons.tsx; add a new key there for a new tool.
 */
import type { StackGroup } from "./types";

export const stack: StackGroup[] = [
  {
    title: "security, networks & infrastructure",
    items: [
      { name: "pfSense", role: "Firewall and UTM I deployed on a university network", icon: "pfsense" },
      { name: "Suricata", role: "IDS on the LAN, IPS on the WAN", icon: "suricata" },
      { name: "nmap", role: "Checking each firewall rule actually held", icon: "nmap" },
      { name: "Nginx", role: "Reverse proxy in front of Odoo", icon: "nginx" },
      { name: "Let's Encrypt", role: "Automated TLS with renewal", icon: "letsencrypt" },
      { name: "Arch Linux", role: "My daily system", icon: "arch" },
      { name: "Ubuntu Server", role: "Hosting services in production", icon: "ubuntu" },
      { name: "Bash", role: "Glue scripts and CTF work", icon: "bash" },
      { name: "Docker", role: "Images for apps and models", icon: "docker" },
      { name: "GitHub Actions", role: "CI for Fi Tri9i, SupportPilot, clinic app and Sahl", icon: "githubactions" },
      { name: "Git", role: "Everything is in a repo", icon: "git" },
      { name: "Vercel", role: "Demo deployments and this site", icon: "vercel" },
    ],
  },
  {
    title: "languages",
    items: [
      { name: "Go", role: "BitTorrent v1 client", icon: "go" },
      { name: "Python", role: "Models, RL environments and CTF scripts", icon: "python" },
      { name: "TypeScript", role: "Every Next.js app I build", icon: "typescript" },
      { name: "JavaScript", role: "Node services and browser extensions", icon: "javascript" },
      { name: "Kotlin", role: "Sahl multi-module Android app", icon: "kotlin" },
      { name: "SQL", role: "PostgreSQL full-text search and reporting", icon: "sql" },
      { name: "C", role: "Systems coursework at ESTIN", icon: "c" },
      { name: "C++", role: "Coursework at ESTIN", icon: "cplusplus" },
      { name: "Java", role: "Coursework at ESTIN", icon: "java" },
    ],
  },
  {
    title: "machine learning & data",
    items: [
      { name: "PyTorch", role: "ResNet18 chest X-ray model & MaskablePPO routing policy", icon: "pytorch" },
      { name: "TensorFlow / Keras", role: "Deep learning coursework and practice", icon: "tensorflow" },
      { name: "scikit-learn", role: "Baselines, calibration and cross-validation", icon: "scikitlearn" },
      { name: "XGBoost", role: "Tuned model for heart disease risk", icon: "xgboost" },
      { name: "SHAP", role: "Per-patient feature attributions for clinical risk", icon: "shap" },
      { name: "pandas", role: "Cleaning and feature work", icon: "pandas" },
      { name: "NumPy", role: "Arrays under everything", icon: "numpy" },
      { name: "OpenCV", role: "Medical image preprocessing", icon: "opencv" },
      { name: "MLflow", role: "Experiment tracking", icon: "mlflow" },
      { name: "Streamlit", role: "Public and clinical review demos", icon: "streamlit" },
      { name: "Qdrant", role: "Vector store for SupportPilot RAG", icon: "qdrant" },
    ],
  },
  {
    title: "web, databases & mobile",
    items: [
      { name: "Next.js", role: "Hospital portal, SupportPilot, clinic app", icon: "nextjs" },
      { name: "React", role: "UI for web apps and Maze Solver", icon: "react" },
      { name: "Node.js", role: "Fi Tri9i and Blockchain-Js", icon: "nodejs" },
      { name: "Express", role: "REST APIs and server-rendered apps", icon: "express" },
      { name: "Tailwind CSS", role: "Styling across web apps and this site", icon: "tailwind" },
      { name: "Prisma", role: "Typed access to PostgreSQL", icon: "prisma" },
      { name: "Auth.js", role: "RBAC and JWT sessions in hospital & clinic portals", icon: "authjs" },
      { name: "Zod", role: "Server-side schema validation", icon: "zod" },
      { name: "Vitest", role: "161 tests in SupportPilot", icon: "vitest" },
      { name: "PostgreSQL", role: "Main relational database with tsvector search", icon: "postgresql" },
      { name: "MongoDB", role: "Fi Tri9i and SupportPilot", icon: "mongodb" },
      { name: "Redis", role: "Login rate limiting", icon: "redis" },
      { name: "Stripe", role: "Subscriptions and signed webhooks", icon: "stripe" },
      { name: "Jetpack Compose", role: "Material 3 Android UI in Sahl", icon: "jetpackcompose" },
      { name: "Android", role: "Offline-first app architecture with Room & Hilt", icon: "android" },
      { name: "Gradle", role: "10 isolated feature modules in Sahl", icon: "gradle" },
    ],
  },
];
