"use client";

import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { skillCategories } from "@/data/skills";
import type { SkillItem } from "@/data/types";
import { UI_COPY, useLocale } from "@/lib/i18n";

export default function SkillsSection() {
  const locale = useLocale();
  const copy = UI_COPY[locale];
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const [pinnedSkill, setPinnedSkill] = useState<SkillItem | null>(null);

  const activeSkill = hoveredSkill ?? pinnedSkill;

  return (
    <section id="skills" className="scroll-mt-16">
      <SectionHeader
        index="05"
        eyebrow={copy.sections.skills.eyebrow}
        heading={copy.sections.skills.heading}
        subtitle={copy.sections.skills.subtitle}
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((group, idx) => (
          <div key={group.category} className="hypr-pane p-5">
            <h3 className="mb-3.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span className="text-primary" aria-hidden="true">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-border" aria-hidden="true">
                {"//"}
              </span>
              <span className="text-foreground">{group.category}</span>
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => {
                const isPinned = pinnedSkill?.name === skill.name;
                const isActive = activeSkill?.name === skill.name;

                return (
                  <button
                    key={skill.name}
                    type="button"
                    aria-pressed={isPinned}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onFocus={() => setHoveredSkill(skill)}
                    onBlur={() => setHoveredSkill(null)}
                    onClick={() =>
                      setPinnedSkill((prev) => (prev?.name === skill.name ? null : skill))
                    }
                    className={`rounded-[4px] border px-2.5 py-1 font-mono text-xs transition-colors ${
                      isPinned
                        ? "border-primary bg-primary font-semibold text-primary-foreground"
                        : isActive
                          ? "border-primary bg-primary/15 text-primary"
                          : "border-border/80 bg-secondary/80 text-foreground hover:border-primary/70 hover:text-primary"
                    }`}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div
        aria-live="polite"
        data-active={Boolean(activeSkill)}
        className="hypr-pane-static mt-3 flex items-start gap-3 px-4 py-3.5"
      >
        <span
          className={`mt-0.5 shrink-0 font-mono text-xs font-semibold ${
            activeSkill ? "text-status-live" : "text-primary"
          }`}
          aria-hidden="true"
        >
          {activeSkill ? "[MAP]" : "❯"}
        </span>
        {activeSkill ? (
          <p className="font-sans text-sm leading-relaxed text-foreground/95">
            <span className="font-mono text-xs font-semibold text-primary">
              {activeSkill.name}
            </span>
            <span className="mx-2 text-muted-foreground" aria-hidden="true">
              —
            </span>
            <span>{activeSkill.usage}</span>
          </p>
        ) : (
          <p className="font-sans text-sm text-muted-foreground">
            {copy.skillsHint}
          </p>
        )}
      </div>
    </section>
  );
}
