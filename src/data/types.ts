export type IllustrationKey =
  | "university-utm"
  | "raft-kv-k8s"
  | "gcp-posture-scanner"
  | "netflow-ids-xai"
  | "bittorrent-go"
  | "packet-router-rl"
  | "hospital-portal"
  | "ctf-writeups"
  | "sahl-android"
  | "supportpilot";

export interface NavCommand {
  id: string;
  command: string;
  label: string;
  description: string;
}

export interface TerminalEntry {
  command: string;
  output: string;
}

export interface HighlightMetric {
  label: string;
  before: string;
  after: string;
}

export interface ExperienceItem {
  title: string;
  period: string;
  organization: string;
  location: string;
  bullets: string[];
  stack: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface TechGroup {
  group: string;
  items: string[];
}

export interface ArchitectureNode {
  title: string;
  detail: string;
  accent?: boolean;
}

export interface ArchitectureStage {
  stage: string;
  nodes: ArchitectureNode[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  metric: string;
  stack: string[];
  illustration: IllustrationKey;
  repoNote?: string;
  links: ProjectLink[];
  details: {
    metrics: string[];
    problem: string;
    whatItDoes: string[];
    verification: string[];
    techGroups: TechGroup[];
  };
  architecture: {
    stages: ArchitectureStage[];
    walkthrough: string[];
    decisions: string[];
  };
}

export interface AlsoBuiltItem {
  name: string;
  detail?: string;
  href: string;
}

export interface SkillItem {
  name: string;
  usage: string;
}

export interface SkillCategory {
  category: string;
  skills: SkillItem[];
}

export interface CertificationItem {
  issuer: string;
  title: string;
  detail: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface EducationData {
  school: string;
  shortName: string;
  period: string;
  degree: string;
  coursework: string[];
  pfe: string;
  certifications: CertificationItem[];
  languages: LanguageItem[];
}
