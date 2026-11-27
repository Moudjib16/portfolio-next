/**
 * Tools I have actually used, from the CVs and the project repos.
 * `icon` is a key in src/lib/icons.tsx; add a new key there for a new tool.
 * Two rows of the marquee: the first two groups, then the last two.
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
      { name: "GitHub Actions", role: "CI for Fi Tri9i, SupportPilot and the clinic app", icon: "githubactions" },
      { name: "Git", role: "Everything is in a repo", icon: "git" },
      { name: "Vercel", role: "Demo deployments and this site", icon: "vercel" },
    ],
  },
  {
    title: "languages",
    items: [
      { name: "Go", role: "BitTorrent client", icon: "go" },
      { name: "Python", role: "Models, data and CTF scripts", icon: "python" },
      { name: "TypeScript", role: "Every web app I build", icon: "typescript" },
      { name: "JavaScript", role: "Node services and browser extensions", icon: "javascript" },
      { name: "C", role: "Coursework at ESTIN", icon: "c" },
      { name: "C++", role: "Coursework at ESTIN", icon: "cplusplus" },
      { name: "Java", role: "Coursework at ESTIN", icon: "java" },
      { name: "SQL", role: "PostgreSQL full-text search and reporting", icon: "sql" },
    ],
  },
  {
    title: "machine learning & data",
    items: [
      { name: "PyTorch", role: "Fine-tuned ResNet18 for chest X-rays", icon: "pytorch" },
      { name: "TensorFlow / Keras", role: "Deep learning coursework and practice", icon: "tensorflow" },
      { name: "scikit-learn", role: "Baselines and cross-validation", icon: "scikitlearn" },
      { name: "XGBoost", role: "Tuned model for heart disease risk", icon: "xgboost" },
      { name: "pandas", role: "Cleaning and feature work", icon: "pandas" },
      { name: "NumPy", role: "Arrays under everything", icon: "numpy" },
      { name: "OpenCV", role: "Image preprocessing", icon: "opencv" },
      { name: "MLflow", role: "Experiment tracking", icon: "mlflow" },
      { name: "Streamlit", role: "Demos people can try", icon: "streamlit" },
      { name: "Qdrant", role: "Vector store for retrieval", icon: "qdrant" },
    ],
  },
  {
    title: "web & databases",
    items: [
      { name: "Next.js", role: "Hospital portal, SupportPilot, clinic app", icon: "nextjs" },
      { name: "React", role: "UI for everything above", icon: "react" },
      { name: "Node.js", role: "Fi Tri9i and Blockchain-Js", icon: "nodejs" },
      { name: "Express", role: "REST APIs", icon: "express" },
      { name: "Tailwind CSS", role: "Styling, including this site", icon: "tailwind" },
      { name: "Prisma", role: "Typed access to PostgreSQL", icon: "prisma" },
      { name: "PostgreSQL", role: "Main relational database", icon: "postgresql" },
      { name: "MongoDB", role: "Fi Tri9i and SupportPilot", icon: "mongodb" },
      { name: "Redis", role: "Login rate limiting", icon: "redis" },
      { name: "Stripe", role: "Subscriptions and signed webhooks", icon: "stripe" },
    ],
  },
];
