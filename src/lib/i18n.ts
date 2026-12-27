"use client";

import { useSyncExternalStore } from "react";

export type Locale = "en" | "fr";

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "fr";
}

function readDomLocale(): Locale {
  if (typeof document === "undefined") return DEFAULT_LOCALE;
  const lang = document.documentElement.dataset.locale;
  return isLocale(lang) ? lang : DEFAULT_LOCALE;
}

function subscribeLocale(onStoreChange: () => void): () => void {
  const onEvent = () => onStoreChange();
  window.addEventListener("portfolio:locale-changed", onEvent);
  window.addEventListener("storage", onEvent);
  return () => {
    window.removeEventListener("portfolio:locale-changed", onEvent);
    window.removeEventListener("storage", onEvent);
  };
}

export function setLocale(next: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.locale = next;
  document.documentElement.lang = next;
  try {
    localStorage.setItem("portfolio-locale", next);
  } catch {
    // ignore storage errors in private browsing
  }
  window.dispatchEvent(new CustomEvent("portfolio:locale-changed"));
}

export function toggleLocale() {
  setLocale(readDomLocale() === "en" ? "fr" : "en");
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribeLocale, readDomLocale, () => DEFAULT_LOCALE);
}

export const UI_COPY = {
  en: {
    navLabels: {
      about: "about",
      experience: "exp",
      projects: "systems",
      labs: "labs",
      skills: "stack",
      education: "edu",
      contact: "contact",
    } as Record<string, string>,
    themeMenuTitle: "desktop theme",
    themePresets: "4 presets",
    heroRole: "Security, Cloud & Systems Engineer",
    heroSummary:
      "Hardening network infrastructure, auditing cloud posture in Go, and shipping production intranet software & leak-free ML systems.",
    exploreProjects: "Explore Projects",
    sideDomainsLink: "side domains →",
    sections: {
      about: { eyebrow: "PROFILE", heading: "Profile" },
      experience: { eyebrow: "INFRASTRUCTURE", heading: "Infrastructure & Experience" },
      projects: {
        eyebrow: "SYSTEMS & SECURITY",
        heading: "Systems & Security",
        subtitle:
          "Filter by engineering track or inspect any project for architecture, verification, and design decisions.",
      },
      labs: {
        eyebrow: "SIDE DOMAINS & LABS",
        heading: "Side Domains & Labs",
        subtitle:
          "Secondary tracks beyond security and infrastructure: production full-stack & mobile shipping, applied ML/RL, and CTF write-ups.",
      },
      skills: {
        eyebrow: "TOOLCHAIN",
        heading: "Toolchain",
        subtitle:
          "Hover, focus, or click any technology to inspect where it was applied in production or labs.",
      },
      education: { eyebrow: "EDUCATION", heading: "Education" },
      contact: { eyebrow: "CONTACT", heading: "Contact" },
    },
    inspectSpec: "Inspect Spec",
    architecture: "Architecture",
    alsoOnGithub: "Also on GitHub",
    skillsHint: "Hover, focus, or tap a technology above to inspect its verified production or lab usage.",
    coursework: "Core Coursework",
    certifications: "Certifications",
    languages: "Languages",
    degreeFrNote: null as string | null,
    pfeFrNote: null as string | null,
    copy: "Copy",
    copied: "Copied",
    email: "Email",
    shortcutsHint: "1–7 jump · 0 top · t theme",
    dock: {
      home: "Home (0)",
      projects: "Systems (3)",
      terminal: "Terminal",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyEmail: "Copy email",
      emailCopied: "Email copied",
      theme: "Switch theme (t)",
      palette: "Command palette (Ctrl+K)",
    },
  },
  fr: {
    navLabels: {
      about: "profil",
      experience: "exp",
      projects: "systèmes",
      labs: "labs",
      skills: "outils",
      education: "études",
      contact: "contact",
    } as Record<string, string>,
    themeMenuTitle: "thème bureau",
    themePresets: "4 thèmes",
    heroRole: "Ingénieur Sécurité, Cloud & Systèmes",
    heroSummary:
      "Durcissement d'infrastructures réseau, audit de posture cloud en Go, logiciels intranet en production et systèmes ML sans fuite de données.",
    exploreProjects: "Voir les projets",
    sideDomainsLink: "autres domaines →",
    sections: {
      about: { eyebrow: "PROFIL", heading: "Profil" },
      experience: { eyebrow: "INFRASTRUCTURE", heading: "Infrastructure & Expérience" },
      projects: {
        eyebrow: "SYSTÈMES & SÉCURITÉ",
        heading: "Systèmes & Sécurité",
        subtitle:
          "Filtrez par domaine ou inspectez chaque projet pour son architecture, sa vérification et ses choix techniques.",
      },
      labs: {
        eyebrow: "AUTRES DOMAINES & LABS",
        heading: "Autres Domaines & Labs",
        subtitle:
          "Projets complémentaires : web full-stack et mobile en production, RL appliqué à la défense réseau et write-ups CTF.",
      },
      skills: {
        eyebrow: "OUTILS",
        heading: "Stack Technique",
        subtitle:
          "Survolez ou cliquez sur une technologie pour voir son usage concret en production ou en labo.",
      },
      education: { eyebrow: "FORMATION", heading: "Formation" },
      contact: { eyebrow: "CONTACT", heading: "Contact" },
    },
    inspectSpec: "Voir la fiche",
    architecture: "Architecture",
    alsoOnGithub: "Aussi sur GitHub",
    skillsHint: "Survolez ou cliquez sur une technologie ci-dessus pour voir son usage vérifié.",
    coursework: "Modules principaux",
    certifications: "Certifications",
    languages: "Langues",
    degreeFrNote: "Diplôme d'Ingénieur d'État, Intelligence Artificielle & Science des Données · Béjaïa, Algérie",
    pfeFrNote:
      "Projet de fin d'études (PFE) : Diagnostic de pannes et maintenance prédictive d'équipements industriels à partir de données SCADA/DCS temps réel (détection d'anomalies et estimation du risque de défaillance).",
    copy: "Copier",
    copied: "Copié",
    email: "Envoyer un e-mail",
    shortcutsHint: "1–7 naviguer · 0 haut · t thème",
    dock: {
      home: "Accueil (0)",
      projects: "Systèmes (3)",
      terminal: "Terminal",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyEmail: "Copier l'e-mail",
      emailCopied: "E-mail copié",
      theme: "Changer de thème (t)",
      palette: "Palette de commandes (Ctrl+K)",
    },
  },
} as const;
